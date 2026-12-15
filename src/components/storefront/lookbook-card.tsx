import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ImageOff } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { formatDzd } from "@/lib/format";

export type LookbookItem = {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  price: number;
};

/**
 * Interactive card with subtle 3D cursor tilt and reflection.
 */
export function LookbookCard({ item, singleRow }: { item: LookbookItem; singleRow: boolean }) {
  const { locale } = useI18n();
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    // Elegant moderate tilt (max 5-6 deg)
    setTilt({
      x: (y - 0.5) * -10,
      y: (x - 0.5) * 10,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, active: false });
  };

  const cardSizing = singleRow
    ? "w-[44vw] sm:w-[240px] md:w-[280px] lg:w-[300px] max-w-[320px]"
    : "w-[42vw] sm:w-[220px] md:w-[240px] lg:w-[260px] max-w-[280px]";

  return (
    <Link
      ref={cardRef}
      to="/product/$slug"
      params={{ slug: item.slug }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-4px) scale(1.02)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)",
        transition: tilt.active ? "transform 0.1s ease-out" : "transform 0.35s ease-out",
      }}
      className={`group relative shrink-0 ${cardSizing} aspect-[3/4] rounded-2xl md:rounded-3xl overflow-hidden border border-neutral-200/90 bg-neutral-100 shadow-xs hover:shadow-xl block select-none`}
    >
      {item.imageUrl ? (
        <img
          src={item.imageUrl}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full grid place-items-center text-neutral-400">
          <ImageOff size={32} aria-hidden="true" />
        </div>
      )}

      {/* Gentle dynamic light reflection following cursor */}
      {tilt.active && (
        <div
          className="pointer-events-none absolute inset-0 mix-blend-overlay transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle at ${(tilt.y / 10 + 0.5) * 100}% ${(tilt.x / -10 + 0.5) * 100}%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
          }}
        />
      )}

      {/* Hover metadata overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
        <span className="text-xs font-sans font-medium uppercase tracking-wider line-clamp-1">
          {item.name}
        </span>
        <span className="font-mono text-[11px] text-neutral-200 mt-0.5">
          {formatDzd(item.price, locale)}
        </span>
      </div>
    </Link>
  );
}
