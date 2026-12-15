import type { AdminOrder } from "./admin";
import type { PhoneHistory } from "./admin-phones";

type RiskLevel = "low" | "medium" | "high";

type RiskFactorKey =
  | "blocked_phone"
  | "refused_history"
  | "vague_address"
  | "high_value"
  | "bulk_quantity"
  | "late_night";

export type RiskFactor = {
  key: RiskFactorKey;
  params?: Record<string, string | number>;
};

export type OrderRiskAssessment = {
  level: RiskLevel;
  score: number;
  factors: RiskFactor[];
  isTrustedCustomer: boolean;
  mlScore?: number | null;
};

/**
 * Heuristic risk assessment for cash-on-delivery orders.
 *
 * Refusal and return on delivery destroys profit margins in Algerian e-commerce.
 * Rather than complex ML, deterministic signals predict 80% of refusal risk:
 * phone track record, address completeness, cart anomalies, and order timing.
 */
export function assessOrderRisk(order: AdminOrder, history?: PhoneHistory): OrderRiskAssessment {
  const factors: RiskFactor[] = [];
  let score = 0;

  if (history?.blocked) {
    factors.push({ key: "blocked_phone" });
    score += 70;
  }

  if (history && history.refused > 0) {
    factors.push({ key: "refused_history", params: { count: history.refused } });
    score += 50;
  }

  const trimmedAddress = order.address.trim();
  const addressWords = trimmedAddress.split(/\s+/).filter(Boolean);
  if (trimmedAddress.length < 10 || addressWords.length <= 1) {
    factors.push({ key: "vague_address" });
    score += 25;
  }

  if (order.total >= 20000) {
    factors.push({ key: "high_value", params: { amount: order.total } });
    score += 20;
  }

  const totalQuantity = (order.order_items ?? []).reduce((sum, item) => sum + item.quantity, 0);
  const maxItemQuantity = (order.order_items ?? []).reduce(
    (max, item) => Math.max(max, item.quantity),
    0,
  );
  if (totalQuantity >= 5 || maxItemQuantity >= 4) {
    factors.push({ key: "bulk_quantity", params: { count: totalQuantity } });
    score += 20;
  }

  const date = new Date(order.created_at);
  if (!Number.isNaN(date.getTime())) {
    // Algeria is fixed UTC+1 (CET) all year round
    const algeriaHour = (date.getUTCHours() + 1) % 24;
    if (algeriaHour >= 1 && algeriaHour < 5) {
      const timeStr = `${String(algeriaHour).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
      factors.push({ key: "late_night", params: { time: timeStr } });
      score += 15;
    }
  }

  const isTrustedCustomer = Boolean(
    history && history.delivered >= 1 && history.refused === 0 && !history.blocked,
  );

  if (isTrustedCustomer) {
    score = Math.max(0, score - 40);
  }

  if (order.delivery_method === "stopdesk") {
    score = Math.max(0, score - 15);
  }

  const mlScore = typeof order.risk_score === "number" ? order.risk_score : null;

  let level: RiskLevel = "low";
  if (mlScore !== null) {
    score = mlScore;
    if (mlScore >= 60 || history?.blocked || (history?.refused ?? 0) > 0) {
      level = "high";
    } else if (mlScore >= 30) {
      level = "medium";
    }
  } else {
    if (score >= 50 || history?.blocked || (history?.refused ?? 0) > 0) {
      level = "high";
    } else if (score >= 25) {
      level = "medium";
    }
  }

  return {
    level,
    score,
    factors,
    isTrustedCustomer,
    mlScore,
  };
}
