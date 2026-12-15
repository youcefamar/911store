import { Link } from "@tanstack/react-router";
import { Banknote, Headphones, RotateCcw, Truck } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import type { CatalogueProduct, StoreSettings } from "@/lib/queries";
import { LookbookCarousel } from "./lookbook-carousel";

/**
 * Storefront hero lookbook showcase.
 *
 * Displays a multi-card 2-row lookbook carousel of products inspired by UPGRADE,
 * preserving full garment silhouette and proportions without cropping.
 */
export function HomeHero({
  settings,
  products,
}: {
  settings: StoreSettings | null;
  products: CatalogueProduct[];
}) {
  const { t, locale } = useI18n();
  const name = settings?.name?.trim() || "BOUTIQUE 911";
  const tagline = (locale === "ar" ? settings?.tagline : settings?.tagline_fr)?.trim();

  return (
    <section className="relative flex flex-col items-center justify-center border-b border-outline bg-surface pt-6 pb-8 sm:pt-10 sm:pb-12 text-center overflow-hidden">
      {/* Brand Header */}
      <div className="mb-4 sm:mb-6 px-4">
        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-normal tracking-[0.25em] text-on-surface uppercase [dir=rtl]:tracking-normal">
          {name}
        </h1>
        {tagline && (
          <p className="mt-2 font-sans text-xs sm:text-sm tracking-[0.2em] text-neutral-400 uppercase [dir=rtl]:tracking-normal">
            {tagline}
          </p>
        )}
      </div>

      {/* Lookbook 2-Row Carousel */}
      <LookbookCarousel products={products} />

      {/* Action CTA */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a href="#catalogue" className="btn btn-primary btn-sm px-6">
          {t("home.promo.cta")}
        </a>
        <Link to="/track" className="btn btn-secondary btn-sm px-6">
          {t("nav.trackOrder")}
        </Link>
      </div>
    </section>
  );
}

/**
 * Trust bar.
 * Cash on delivery, 58 wilayas delivery, returns window, phone/chat support.
 */
export function TrustBar({ returnsDays }: { returnsDays: number }) {
  const { t } = useI18n();

  const items = [
    { icon: Banknote, title: t("home.trust.cod.title"), body: t("home.trust.cod.body") },
    {
      icon: Truck,
      title: t("home.trust.delivery.title"),
      body: t("home.trust.delivery.body"),
    },
    {
      icon: RotateCcw,
      title: t("home.trust.returns.title", { days: returnsDays }),
      body: t("home.trust.returns.body"),
    },
    { icon: Headphones, title: t("home.trust.support.title"), body: t("home.trust.support.body") },
  ] as const;

  return (
    <section className="border-b border-outline bg-surface">
      <div className="container-page grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xs border border-outline bg-primary/5 text-primary">
              <item.icon size={18} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{item.title}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-on-surface-muted">
                {item.body}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
