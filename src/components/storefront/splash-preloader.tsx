import { useEffect, useState } from "react";

const STORAGE_KEY = "openstore_splash_seen";

/**
 * 0-100% splash preloader matching Boutique26 aesthetic.
 * Runs once per browser session so return navigation is instant.
 */
export function SplashPreloader({ storeName }: { storeName?: string | null }) {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const [percent, setPercent] = useState(0);

  const name = storeName?.trim() || "BOUTIQUE 911";
  const initial = name.slice(0, 3).toUpperCase();

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(STORAGE_KEY);
      if (!seen) {
        setVisible(true);
      }
    } catch {
      // Storage unavailable (e.g. strict privacy mode), skip
      setVisible(false);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;

    const timer = setInterval(() => {
      setPercent((curr) => {
        if (curr >= 100) {
          clearInterval(timer);
          try {
            sessionStorage.setItem(STORAGE_KEY, "1");
          } catch {
            // ignore
          }
          setTimeout(() => setFading(true), 250);
          setTimeout(() => setVisible(false), 750);
          return 100;
        }
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(100, curr + step);
      });
    }, 45);

    return () => clearInterval(timer);
  }, [visible]);

  if (!visible) return null;

  const handleDismiss = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    setFading(true);
    setTimeout(() => setVisible(false), 300);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Loading"
      onClick={handleDismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white text-neutral-900 transition-opacity duration-500 cursor-pointer ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="mb-6 grid size-14 place-items-center rounded-full border border-neutral-300 text-xs font-display text-neutral-700 uppercase tracking-widest">
        {initial}
      </div>

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal tracking-[0.25em] uppercase text-neutral-900 [dir=rtl]:tracking-normal">
        {name}
      </h2>

      <div className="my-5 h-px w-36 bg-neutral-900/70" />

      <div className="font-mono text-sm tracking-[0.25em] font-medium text-neutral-800">
        {percent}%
      </div>
    </div>
  );
}
