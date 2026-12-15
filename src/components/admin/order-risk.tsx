import { AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n-context";
import { formatDzd } from "@/lib/format";
import type { PhoneHistory } from "@/lib/admin-phones";
import type { OrderRiskAssessment, RiskFactor } from "@/lib/order-risk";
import type { TranslationKey, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Pill badge for order risk.
 *
 * Placed in the order row for pending orders so staff know which orders need
 * thorough phone confirmation vs. quick validation.
 */
export function OrderRiskBadge({ assessment }: { assessment: OrderRiskAssessment }) {
  const { t } = useI18n();
  const hasMl = assessment.mlScore !== null && assessment.mlScore !== undefined;
  const mlLabel = hasMl ? t("admin.risk.mlBadge", { percent: assessment.mlScore as number }) : null;

  if (assessment.level === "high") {
    return (
      <Badge tone="danger">
        <ShieldAlert size={12} aria-hidden="true" />
        {mlLabel ?? t("admin.risk.high")}
      </Badge>
    );
  }

  if (assessment.level === "medium") {
    return (
      <Badge tone="warning">
        <AlertCircle size={12} aria-hidden="true" />
        {mlLabel ?? t("admin.risk.medium")}
      </Badge>
    );
  }

  if (assessment.isTrustedCustomer) {
    return (
      <Badge tone="positive">
        <CheckCircle2 size={12} aria-hidden="true" />
        {t("admin.risk.trusted")}
      </Badge>
    );
  }

  if (hasMl) {
    return (
      <Badge tone="positive">
        <CheckCircle2 size={12} aria-hidden="true" />
        {mlLabel}
      </Badge>
    );
  }

  return null;
}

function renderFactorText(
  factor: RiskFactor,
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string,
  locale: Locale,
): string {
  if (factor.key === "high_value" && factor.params?.amount) {
    return t("admin.risk.factor.high_value", {
      amount: formatDzd(Number(factor.params.amount), locale),
    });
  }
  const translationKey = `admin.risk.factor.${factor.key}` as TranslationKey;
  return t(translationKey, factor.params);
}

/** Detailed breakdown of risk factors shown inside the expanded order detail. */
export function OrderRiskCard({
  assessment,
  history,
}: {
  assessment: OrderRiskAssessment;
  history?: PhoneHistory;
}) {
  const { t, locale } = useI18n();

  if (assessment.factors.length === 0 && !assessment.isTrustedCustomer) {
    return null;
  }

  if (assessment.isTrustedCustomer && assessment.factors.length === 0) {
    return (
      <div className="flex items-start gap-2 rounded-[10px] border border-positive/30 bg-positive/10 p-3 text-xs text-positive">
        <CheckCircle2 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">{t("admin.risk.trusted")}</p>
          <p className="mt-0.5 text-on-surface">
            {t("admin.risk.factor.trusted_body", { count: history?.delivered ?? 0 })}
          </p>
        </div>
      </div>
    );
  }

  const isHigh = assessment.level === "high";
  const hasMl = assessment.mlScore !== null && assessment.mlScore !== undefined;
  const levelTitle = isHigh ? t("admin.risk.high") : t("admin.risk.medium");
  const title = hasMl
    ? `${levelTitle} (${t("admin.risk.mlProbability", { percent: assessment.mlScore as number })})`
    : levelTitle;

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-[10px] border p-3 text-xs",
        isHigh
          ? "border-error/30 bg-error/5 text-error"
          : "border-tertiary/40 bg-tertiary/10 text-tertiary",
      )}
    >
      <div className="flex items-center gap-1.5 font-semibold">
        {isHigh ? (
          <ShieldAlert size={14} aria-hidden="true" />
        ) : (
          <AlertCircle size={14} aria-hidden="true" />
        )}
        <span>{title}</span>
      </div>
      <ul className="flex list-inside list-disc flex-col gap-1 text-on-surface">
        {assessment.factors.map((factor, index) => (
          <li key={index}>{renderFactorText(factor, t, locale)}</li>
        ))}
      </ul>
    </div>
  );
}
