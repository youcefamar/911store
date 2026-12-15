import type { SizeGuide } from "./size-guides";
import { identifyDimension } from "./size-terms";

export type FitPreference = "slim" | "regular" | "loose";

export type BodyEstimate = {
  chest: number;
  waist: number;
  hip: number;
  foot: number;
};

export type FitRecommendation = {
  size: string;
  confidence: number;
  fitFeel: "snug" | "comfortable" | "relaxed";
  differenceCm: number;
};

/**
 * Anthropometric regression equations calibrated for standard adult unisex / Mediterranean populations.
 * Estimates core body dimensions in centimetres from height and weight.
 */
export function estimateBodyDimensions(heightCm: number, weightKg: number): BodyEstimate {
  const h = Math.min(230, Math.max(120, heightCm));
  const w = Math.min(200, Math.max(30, weightKg));

  const chest = Number((0.55 * w + 0.3 * h + 5.0).toFixed(1));
  const waist = Number((0.7 * w + 0.15 * h + 2.5).toFixed(1));
  const hip = Number((0.5 * w + 0.25 * h + 16.0).toFixed(1));
  const foot = Number((h / 6.62).toFixed(1));

  return { chest, waist, hip, foot };
}

/** Check if a size guide has recognizable measurement columns and rows. */
export function isPredictableGuide(guide: SizeGuide | null | undefined): boolean {
  if (!guide || guide.rows.length === 0 || guide.headers.length === 0) return false;
  const kinds = guide.headers.map(identifyDimension);
  const hasMetric = kinds.some(
    (k) => k === "chest" || k === "waist" || k === "hip" || k === "foot",
  );
  if (!hasMetric) return false;

  return guide.rows.some((row) =>
    row.some((cell, i) => {
      const k = kinds[i];
      if (k === "chest" || k === "waist" || k === "hip" || k === "foot") {
        const val = parseFloat(cell);
        return !isNaN(val) && val > 0;
      }
      return false;
    }),
  );
}

function calculateEase(fit: FitPreference) {
  switch (fit) {
    case "slim":
      return { chest: 4, waist: 0, hip: 3 };
    case "loose":
      return { chest: 14, waist: 5, hip: 12 };
    case "regular":
    default:
      return { chest: 8, waist: 2, hip: 7 };
  }
}

type GuideColumnMapping = {
  sizeIdx: number;
  chestIdx: number;
  waistIdx: number;
  hipIdx: number;
  footIdx: number;
};

function mapGuideColumns(headers: string[]): GuideColumnMapping {
  let sizeIdx = -1;
  let chestIdx = -1;
  let waistIdx = -1;
  let hipIdx = -1;
  let footIdx = -1;

  headers.forEach((h, idx) => {
    const dim = identifyDimension(h);
    if (dim === "size" && sizeIdx === -1) sizeIdx = idx;
    if (dim === "chest" && chestIdx === -1) chestIdx = idx;
    if (dim === "waist" && waistIdx === -1) waistIdx = idx;
    if (dim === "hip" && hipIdx === -1) hipIdx = idx;
    if (dim === "foot" && footIdx === -1) footIdx = idx;
  });

  return {
    sizeIdx: sizeIdx !== -1 ? sizeIdx : 0,
    chestIdx,
    waistIdx,
    hipIdx,
    footIdx,
  };
}

/**
 * Evaluates a size guide against user body metrics and returns the best matching size.
 */
export function predictSize(
  guide: SizeGuide,
  heightCm: number,
  weightKg: number,
  fit: FitPreference = "regular",
): FitRecommendation | null {
  if (!isPredictableGuide(guide)) return null;

  const body = estimateBodyDimensions(heightCm, weightKg);
  const ease = calculateEase(fit);
  const cols = mapGuideColumns(guide.headers);

  let bestSize: string | null = null;
  let minPenalty = Infinity;
  let bestDelta = 0;

  for (const row of guide.rows) {
    const sizeName = row[cols.sizeIdx]?.trim();
    if (!sizeName) continue;

    let penalty = 0;
    let primaryDelta = 0;
    let evaluated = false;

    if (cols.footIdx !== -1) {
      const footVal = parseFloat(row[cols.footIdx]);
      if (!isNaN(footVal)) {
        primaryDelta = footVal - body.foot;
        penalty += Math.pow(primaryDelta * 3, 2);
        evaluated = true;
      }
    } else if (cols.chestIdx !== -1) {
      const chestVal = parseFloat(row[cols.chestIdx]);
      if (!isNaN(chestVal)) {
        primaryDelta = chestVal - (body.chest + ease.chest);
        penalty += Math.pow(primaryDelta, 2);
        evaluated = true;
        if (cols.waistIdx !== -1) {
          const waistVal = parseFloat(row[cols.waistIdx]);
          if (!isNaN(waistVal)) {
            penalty += 0.4 * Math.pow(waistVal - (body.waist + ease.waist), 2);
          }
        }
      }
    } else if (cols.waistIdx !== -1) {
      const waistVal = parseFloat(row[cols.waistIdx]);
      if (!isNaN(waistVal)) {
        primaryDelta = waistVal - (body.waist + ease.waist);
        penalty += Math.pow(primaryDelta, 2);
        evaluated = true;
        if (cols.hipIdx !== -1) {
          const hipVal = parseFloat(row[cols.hipIdx]);
          if (!isNaN(hipVal)) {
            penalty += 0.5 * Math.pow(hipVal - (body.hip + ease.hip), 2);
          }
        }
      }
    }

    if (evaluated && penalty < minPenalty) {
      minPenalty = penalty;
      bestSize = sizeName;
      bestDelta = primaryDelta;
    }
  }

  if (!bestSize) return null;

  const confidence = Math.max(65, Math.min(98, Math.round(100 - Math.sqrt(minPenalty) * 2.5)));
  const fitFeel = bestDelta < -2 ? "snug" : bestDelta > 3 ? "relaxed" : "comfortable";

  return {
    size: bestSize,
    confidence,
    fitFeel,
    differenceCm: Math.round(bestDelta),
  };
}
