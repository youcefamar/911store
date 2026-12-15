import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n-context";
import { useStoreSettings } from "@/lib/queries";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { cn } from "@/lib/utils";

/**
 * Storefront header.
 *
 * The cart count is an aria-live region so a screen-reader user hears the basket
 * change when they add something, which is otherwise a silent state change.
 */
export function SiteHeader() {
  const { t } = useI18n();
  const { count, openCart } = useCart();
  const { data: settings } = useStoreSettings();
  const [menuOpen, setMenuOpen] = useState(false);

  const storeName = settings?.name?.trim() || "Boutique 911";

  const links = [
    { to: "/catalogue", label: t("nav.shop") },
    { to: "/", label: t("home.newArrivals") },
    { to: "/track", label: t("nav.trackOrder") },
  ] as const;

  return (
    <header className="sticky top-0 z-30 border-b border-outline bg-nav-bg/95 backdrop-blur supports-[backdrop-filter]:bg-nav-bg/80">
      <div className="container-page flex h-16 sm:h-20 items-center justify-between gap-1 sm:gap-4">
        {/* Left: Navigation links on desktop, Hamburger on mobile */}
        <div className="flex items-center gap-2 md:flex-1">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-xs text-on-surface hover:bg-surface-mid md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t("common.close") : t("nav.shop")}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>

          <nav className="hidden items-center gap-5 lg:gap-8 md:flex" aria-label="Main">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[12px] font-sans font-medium uppercase tracking-[0.2em] text-on-surface-muted transition-colors hover:text-on-surface [dir=rtl]:tracking-normal"
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "text-on-surface font-semibold" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center: Brand Identity */}
        <div className="flex min-w-0 justify-center md:flex-1 text-center">
          <Link
            to="/"
            className="flex items-center justify-center min-w-0 font-display text-sm min-[390px]:text-lg sm:text-2xl font-normal tracking-normal min-[390px]:tracking-[0.25em] text-on-surface uppercase [dir=rtl]:tracking-normal"
          >
            {settings?.logo_url ? (
              <img
                src={settings.logo_url}
                alt={storeName}
                className="h-8 w-full max-w-[140px] object-contain"
              />
            ) : (
              <span className="line-clamp-2 break-words">{storeName}</span>
            )}
          </Link>
        </div>

        {/* Right: Search, Language, Theme, Cart */}
        <div className="flex items-center justify-end gap-0 min-[390px]:gap-1.5 sm:gap-2.5 md:flex-1">
          <Link
            to="/search"
            className="inline-flex size-10 items-center justify-center rounded-xs text-on-surface hover:bg-surface-mid"
            aria-label="Search"
          >
            <Search size={18} aria-hidden="true" />
          </Link>

          <LocaleSwitcher className="hidden sm:block" />
          <ThemeToggle />

          <button
            type="button"
            onClick={openCart}
            data-testid="cart-open"
            className="relative inline-flex size-10 items-center justify-center rounded-xs text-on-surface hover:bg-surface-mid"
            aria-label={t("cart.title")}
          >
            <ShoppingBag size={19} aria-hidden="true" />
            <span className="sr-only" aria-live="polite">
              {count > 0 ? t("cart.itemMany", { count }) : ""}
            </span>
            {count > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-1 end-1 grid size-4.5 place-items-center rounded-xs bg-primary font-mono text-[0.62rem] font-semibold text-on-primary"
              >
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-outline transition-[max-height] duration-300 ease-out-soft md:hidden",
          menuOpen ? "max-h-56" : "max-h-0",
        )}
      >
        <nav className="container-page flex flex-col gap-1 py-3" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="rounded-xs px-3 py-2.5 text-xs font-sans uppercase tracking-wider text-on-surface hover:bg-surface-mid [dir=rtl]:tracking-normal"
            >
              {link.label}
            </Link>
          ))}
          <LocaleSwitcher className="mt-2 sm:hidden" />
        </nav>
      </div>
    </header>
  );
}
