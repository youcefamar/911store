#!/usr/bin/env python3
"""
OpenStore DZ — Cash-on-Delivery Refusal Risk Training Pipeline (Phase 2).

Safeguard:
Requires at least 5,000 completed orders before training activates.
Until 5,000 orders exist, this script exits cleanly and the admin dashboard
automatically stays on Phase 1 deterministic heuristics.
"""

import os
import sys

MIN_ORDERS_REQUIRED = 5000


def main():
    supabase_url = os.environ.get("SUPABASE_URL")
    supabase_key = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")

    if not supabase_url or not supabase_key:
        print("[OpenStore DZ ML] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.")
        sys.exit(1)

    try:
        from supabase import create_client
        import pandas as pd
    except ImportError:
        print("[OpenStore DZ ML] Required packages not found. Install: pip install supabase pandas scikit-learn")
        sys.exit(1)

    print(f"[OpenStore DZ ML] Connecting to Supabase at {supabase_url}...")
    supabase = create_client(supabase_url, supabase_key)

    # 1. Fetch completed orders (delivered, refused, returned)
    response = (
        supabase.table("orders")
        .select("id, wilaya, delivery_method, subtotal, delivery_fee, total, status, created_at, address")
        .in_("status", ["delivered", "refused", "returned"])
        .execute()
    )

    orders = response.data or []
    order_count = len(orders)
    print(f"[OpenStore DZ ML] Retrieved {order_count} completed orders from database.")

    # 2. Threshold Guard: Don't train on insufficient sample size
    if order_count < MIN_ORDERS_REQUIRED:
        print(
            f"[OpenStore DZ ML] Threshold guard active: {order_count} / {MIN_ORDERS_REQUIRED} orders. "
            "Insufficient data for reliable statistical machine learning. "
            "Phase 1 deterministic heuristics remain active in the dashboard. Exiting cleanly."
        )
        sys.exit(0)

    print(f"[OpenStore DZ ML] Order count ({order_count}) satisfies 5,000+ threshold! Training model...")

    df = pd.DataFrame(orders)
    df["target"] = df["status"].isin(["refused", "returned"]).astype(int)
    df["is_stopdesk"] = (df["delivery_method"] == "stopdesk").astype(int)
    df["address_len"] = df["address"].fillna("").astype(str).str.len()
    df["order_hour"] = pd.to_datetime(df["created_at"]).dt.hour

    feature_cols = ["subtotal", "delivery_fee", "total", "is_stopdesk", "address_len", "order_hour"]
    X = df[feature_cols].fillna(0)
    y = df["target"]

    from sklearn.ensemble import GradientBoostingClassifier
    from sklearn.model_selection import train_test_split
    from sklearn.metrics import roc_auc_score

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    model = GradientBoostingClassifier(n_estimators=100, max_depth=3, random_state=42)
    model.fit(X_train, y_train)

    probs = model.predict_proba(X_test)[:, 1]
    auc = roc_auc_score(y_test, probs)
    print(f"[OpenStore DZ ML] Model trained. Holdout ROC-AUC Score: {auc:.4f}")

    # 3. Score any active pending orders in the database
    pending_resp = (
        supabase.table("orders")
        .select("id, subtotal, delivery_fee, total, delivery_method, address, created_at")
        .eq("status", "pending")
        .execute()
    )

    pending_orders = pending_resp.data or []
    if pending_orders:
        pdf = pd.DataFrame(pending_orders)
        pdf["is_stopdesk"] = (pdf["delivery_method"] == "stopdesk").astype(int)
        pdf["address_len"] = pdf["address"].fillna("").astype(str).str.len()
        pdf["order_hour"] = pd.to_datetime(pdf["created_at"]).dt.hour
        pX = pdf[feature_cols].fillna(0)

        pred_probs = model.predict_proba(pX)[:, 1]
        for order_id, prob in zip(pdf["id"], pred_probs):
            score = int(round(prob * 100))
            supabase.table("orders").update({"risk_score": score}).eq("id", order_id).execute()

        print(f"[OpenStore DZ ML] Scored and updated {len(pending_orders)} pending orders in dashboard.")

    print("[OpenStore DZ ML] Phase 2 monthly training completed successfully.")


if __name__ == "__main__":
    main()
