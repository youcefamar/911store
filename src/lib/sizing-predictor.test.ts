import { describe, expect, it } from "vitest";
import { estimateBodyDimensions, isPredictableGuide, predictSize } from "./sizing-predictor";
import type { SizeGuide } from "./size-guides";

const SHIRT_GUIDE: SizeGuide = {
  id: "guide-shirt",
  product_id: null,
  name: "دليل مقاسات القمصان",
  headers: ["المقاس", "الصدر (سم)", "الخصر (سم)", "الطول (سم)"],
  rows: [
    ["S", "96", "80", "68"],
    ["M", "100", "84", "70"],
    ["L", "104", "88", "72"],
    ["XL", "108", "92", "74"],
  ],
  note: null,
  note_fr: null,
  sort_order: 0,
};

const TROUSER_GUIDE: SizeGuide = {
  id: "guide-trousers",
  product_id: null,
  name: "دليل مقاسات البناطيل",
  headers: ["المقاس", "الخصر (سم)", "الورك (سم)", "الطول الداخلي (سم)"],
  rows: [
    ["38", "76", "96", "78"],
    ["40", "80", "100", "79"],
    ["42", "84", "104", "80"],
    ["44", "88", "108", "81"],
  ],
  note: null,
  note_fr: null,
  sort_order: 1,
};

const SHOE_GUIDE: SizeGuide = {
  id: "guide-shoes",
  product_id: null,
  name: "دليل مقاسات الأحذية",
  headers: ["المقاس الأوروبي", "طول القدم (سم)"],
  rows: [
    ["40", "25.5"],
    ["41", "26.2"],
    ["42", "26.9"],
    ["43", "27.6"],
  ],
  note: null,
  note_fr: null,
  sort_order: 2,
};

describe("estimateBodyDimensions", () => {
  it("calculates proportional adult anthropometric values", () => {
    const est = estimateBodyDimensions(178, 72);
    // 178cm, 72kg => chest ~98cm, waist ~80cm, foot ~26.9cm
    expect(est.chest).toBeGreaterThan(95);
    expect(est.chest).toBeLessThan(102);
    expect(est.waist).toBeGreaterThan(76);
    expect(est.waist).toBeLessThan(84);
    expect(est.foot).toBeCloseTo(26.9, 0.5);
  });
});

describe("isPredictableGuide", () => {
  it("recognizes guides with dimensional metric columns", () => {
    expect(isPredictableGuide(SHIRT_GUIDE)).toBe(true);
    expect(isPredictableGuide(TROUSER_GUIDE)).toBe(true);
    expect(isPredictableGuide(SHOE_GUIDE)).toBe(true);
  });

  it("rejects empty or text-only guides", () => {
    expect(isPredictableGuide(null)).toBe(false);
    expect(
      isPredictableGuide({
        ...SHIRT_GUIDE,
        headers: ["المقاس", "اللون", "الخامة"],
        rows: [["M", "أزرق", "قطن"]],
      }),
    ).toBe(false);
  });
});

describe("predictSize", () => {
  it("recommends appropriate shirt size for height and weight", () => {
    // 178cm, 72kg (chest est ~98cm + 8cm regular ease = 106cm target -> L at 104 or XL at 108)
    const recL = predictSize(SHIRT_GUIDE, 178, 72, "regular");
    expect(recL).not.toBeNull();
    expect(["L", "XL"]).toContain(recL?.size);
    expect(recL?.confidence).toBeGreaterThan(80);

    // Slimmer buyer (170cm, 58kg) should recommend S or M
    const recS = predictSize(SHIRT_GUIDE, 170, 58, "regular");
    expect(recS?.size).toBe("S");
  });

  it("shifts recommendation when fit preference changes", () => {
    const slim = predictSize(SHIRT_GUIDE, 175, 68, "slim");
    const loose = predictSize(SHIRT_GUIDE, 175, 68, "loose");
    expect(slim).not.toBeNull();
    expect(loose).not.toBeNull();
    // Loose fit recommendation should be larger than or equal to slim fit
    expect(["S", "M"]).toContain(slim?.size);
    expect(["L", "XL"]).toContain(loose?.size);
  });

  it("predicts trouser sizes from waist measurements", () => {
    const recPants = predictSize(TROUSER_GUIDE, 178, 72, "regular");
    expect(recPants).not.toBeNull();
    expect(["40", "42"]).toContain(recPants?.size);
  });

  it("predicts shoe sizes based on foot length", () => {
    const recShoes = predictSize(SHOE_GUIDE, 178, 72);
    expect(recShoes).not.toBeNull();
    expect(recShoes?.size).toBe("42");
  });
});
