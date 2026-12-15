import { useMemo, useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n-context";
import type { SizeGuide } from "@/lib/size-guides";
import { predictSize, type FitPreference, type FitRecommendation } from "@/lib/sizing-predictor";

type SizePredictorDialogProps = {
  open: boolean;
  onClose: () => void;
  guide: SizeGuide;
  onSelectSize: (size: string) => void;
};

const FIT_OPTIONS: FitPreference[] = ["slim", "regular", "loose"];

function RecommendationCard({
  recommendation,
  onApply,
}: {
  recommendation: FitRecommendation;
  onApply: () => void;
}) {
  const { t } = useI18n();
  const fitFeelMessage =
    recommendation.fitFeel === "snug"
      ? t("store.fitSnug")
      : recommendation.fitFeel === "relaxed"
        ? t("store.fitRelaxed")
        : t("store.fitComfortable");

  return (
    <div className="mt-2 flex flex-col gap-3 rounded-[14px] border border-primary/20 bg-primary/5 p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-on-surface-muted">
          {t("store.recommendedSize")}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
          <Sparkles size={12} aria-hidden="true" />
          {t("store.matchAccuracy", { pct: recommendation.confidence })}
        </span>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="font-display text-3xl font-bold text-on-surface">
          {recommendation.size}
        </span>
        <span className="text-xs text-on-surface-muted">({fitFeelMessage})</span>
      </div>

      <Button
        type="button"
        variant="primary"
        size="sm"
        onClick={onApply}
        className="mt-1 w-full justify-center gap-2"
      >
        <Check size={14} aria-hidden="true" />
        {t("store.applySize")} ({recommendation.size})
      </Button>
    </div>
  );
}

export function SizePredictorDialog({
  open,
  onClose,
  guide,
  onSelectSize,
}: SizePredictorDialogProps) {
  const { t } = useI18n();
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(72);
  const [fit, setFit] = useState<FitPreference>("regular");

  const recommendation = useMemo(
    () => predictSize(guide, height, weight, fit),
    [guide, height, weight, fit],
  );

  const handleApply = () => {
    if (recommendation?.size) {
      onSelectSize(recommendation.size);
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t("store.sizePredictor")}
      description={t("store.predictorDesc")}
      className="max-w-md"
    >
      <div className="flex flex-col gap-5 py-2">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="height-range" className="font-medium text-on-surface">
              {t("store.heightCm")}
            </label>
            <span className="font-semibold text-primary" dir="ltr">
              {height} cm
            </span>
          </div>
          <input
            id="height-range"
            type="range"
            min={145}
            max={205}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-primary"
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="weight-range" className="font-medium text-on-surface">
              {t("store.weightKg")}
            </label>
            <span className="font-semibold text-primary" dir="ltr">
              {weight} kg
            </span>
          </div>
          <input
            id="weight-range"
            type="range"
            min={45}
            max={130}
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-primary"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-on-surface">{t("store.fitPreference")}</span>
          <div className="grid grid-cols-3 gap-2">
            {FIT_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFit(opt)}
                className={
                  "rounded-[10px] border px-3 py-2 text-xs font-medium transition-colors " +
                  (fit === opt
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-outline bg-surface text-on-surface-muted hover:bg-surface-mid")
                }
              >
                {opt === "slim"
                  ? t("store.fitSlim")
                  : opt === "loose"
                    ? t("store.fitLoose")
                    : t("store.fitRegular")}
              </button>
            ))}
          </div>
        </div>

        {recommendation ? (
          <RecommendationCard recommendation={recommendation} onApply={handleApply} />
        ) : null}
      </div>
    </Dialog>
  );
}
