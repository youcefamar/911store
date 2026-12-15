import { describe, expect, it } from "vitest";
import { assessOrderRisk } from "./order-risk";
import type { AdminOrder } from "./admin";
import type { PhoneHistory } from "./admin-phones";

function createMockOrder(overrides: Partial<AdminOrder> = {}): AdminOrder {
  return {
    id: "order-1",
    public_token: "token-1",
    customer_name: "Walid Benali",
    phone: "0555123456",
    wilaya: "Alger",
    commune: "Bab El Oued",
    address: "Rue Colonel Lotfi N 12",
    note: null,
    delivery_method: "home",
    stopdesk_id: null,
    stopdesk_name: null,
    subtotal: 4500,
    delivery_fee: 500,
    total: 5000,
    status: "pending",
    confirmed_at: null,
    refused_at: null,
    refused_reason: null,
    carrier: null,
    tracking_number: null,
    tracking_url: null,
    risk_score: null,
    created_at: "2026-10-27T14:30:00Z", // 15:30 in Algeria (daytime)
    order_items: [
      {
        id: "item-1",
        product_name: "T-Shirt",
        variant_label: "L",
        quantity: 1,
        unit_price: 4500,
      },
    ],
    ...overrides,
  };
}

describe("assessOrderRisk — Phase 1 heuristics", () => {
  it("marks a standard daytime order with clean address as low risk", () => {
    const order = createMockOrder();
    const result = assessOrderRisk(order);
    expect(result.level).toBe("low");
    expect(result.score).toBe(0);
    expect(result.factors).toEqual([]);
    expect(result.isTrustedCustomer).toBe(false);
  });

  it("flags blocked phone as high risk", () => {
    const order = createMockOrder();
    const history: PhoneHistory = {
      phone: "0555123456",
      orders: 2,
      refused: 0,
      delivered: 0,
      blocked: true,
    };
    const result = assessOrderRisk(order, history);
    expect(result.level).toBe("high");
    expect(result.factors).toContainEqual({ key: "blocked_phone" });
  });

  it("flags customer with refusal history as high risk", () => {
    const order = createMockOrder();
    const history: PhoneHistory = {
      phone: "0555123456",
      orders: 3,
      refused: 2,
      delivered: 1,
      blocked: false,
    };
    const result = assessOrderRisk(order, history);
    expect(result.level).toBe("high");
    expect(result.factors).toContainEqual({
      key: "refused_history",
      params: { count: 2 },
    });
  });

  it("flags vague/short addresses with medium risk", () => {
    const order = createMockOrder({ address: "Alger" });
    const result = assessOrderRisk(order);
    expect(result.level).toBe("medium");
    expect(result.factors).toContainEqual({ key: "vague_address" });
  });

  it("flags high cart total and bulk quantity", () => {
    const order = createMockOrder({
      total: 25000,
      order_items: [
        {
          id: "item-1",
          product_name: "Jacket",
          variant_label: "XL",
          quantity: 5,
          unit_price: 5000,
        },
      ],
    });
    const result = assessOrderRisk(order);
    expect(result.factors).toContainEqual({
      key: "high_value",
      params: { amount: 25000 },
    });
    expect(result.factors).toContainEqual({
      key: "bulk_quantity",
      params: { count: 5 },
    });
  });

  it("flags late night orders placed between 1 AM and 5 AM Algeria time", () => {
    // 02:15 UTC is 03:15 Algeria time (UTC+1)
    const order = createMockOrder({ created_at: "2026-10-27T02:15:00Z" });
    const result = assessOrderRisk(order);
    expect(result.factors).toContainEqual({
      key: "late_night",
      params: { time: "03:15" },
    });
  });

  it("combines multiple warning signals into high risk", () => {
    // Late night (15) + vague address (25) + high value (20) = 60 => high risk
    const order = createMockOrder({
      address: "Oran",
      total: 22000,
      created_at: "2026-10-27T02:00:00Z",
    });
    const result = assessOrderRisk(order);
    expect(result.level).toBe("high");
    expect(result.score).toBeGreaterThanOrEqual(50);
  });

  it("recognizes trusted returning customers and mitigates risk score", () => {
    const order = createMockOrder({ address: "Oran" }); // vague address (+25)
    const history: PhoneHistory = {
      phone: "0555123456",
      orders: 4,
      refused: 0,
      delivered: 4,
      blocked: false,
    };
    const result = assessOrderRisk(order, history);
    expect(result.isTrustedCustomer).toBe(true);
    expect(result.level).toBe("low"); // 25 - 40 = 0
  });

  it("gives stopdesk delivery a safety discount", () => {
    const order = createMockOrder({
      address: "Stopdesk",
      delivery_method: "stopdesk",
    });
    const result = assessOrderRisk(order);
    // Vague address is +25, stopdesk is -15, score = 10 -> low risk
    expect(result.level).toBe("low");
    expect(result.score).toBe(10);
  });
});

describe("assessOrderRisk — Phase 2 ML activation", () => {
  it("activates Phase 2 ML probability when risk_score is present", () => {
    const highRiskOrder = createMockOrder({ risk_score: 82 });
    const highResult = assessOrderRisk(highRiskOrder);
    expect(highResult.mlScore).toBe(82);
    expect(highResult.score).toBe(82);
    expect(highResult.level).toBe("high");

    const mediumRiskOrder = createMockOrder({ risk_score: 45 });
    const mediumResult = assessOrderRisk(mediumRiskOrder);
    expect(mediumResult.mlScore).toBe(45);
    expect(mediumResult.level).toBe("medium");

    const lowRiskOrder = createMockOrder({ risk_score: 12 });
    const lowResult = assessOrderRisk(lowRiskOrder);
    expect(lowResult.mlScore).toBe(12);
    expect(lowResult.level).toBe("low");
  });
});
