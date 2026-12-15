import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { productImage, priceRange, type CatalogueProduct } from "@/lib/queries";
import { LookbookCard, type LookbookItem } from "./lookbook-card";

function extractItems(products: CatalogueProduct[]): LookbookItem[] {
  const items: LookbookItem[] = [];
  for (const p of products) {
    for (const v of p.product_variants) {
      for (const img of v.variant_images) {
        if (img.url && !items.some((i) => i.imageUrl === img.url)) {
          items.push({
            id: `${p.id}-${v.id}-${img.url}`,
            slug: p.slug,
            name: p.name,
            imageUrl: img.url,
            price: v.price,
          });
        }
      }
    }
    if (!items.some((i) => i.slug === p.slug)) {
      const img = productImage(p);
      if (img) {
        items.push({
          id: p.id,
          slug: p.slug,
          name: p.name,
          imageUrl: img,
          price: priceRange(p)?.min ?? 0,
        });
      }
    }
  }
  return items;
}

export function LookbookCarousel({ products }: { products: CatalogueProduct[] }) {
  const [isPaused, setIsPaused] = useState(false);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const items = extractItems(products);
  const total = items.length;

  // Smart layout: 1 row if <= 4 items, 2 rows if > 4 items
  const isSingleRow = total <= 4;
  const isScrollable = total > 8;

  let row1: LookbookItem[] = items;
  let row2: LookbookItem[] = [];

  if (!isSingleRow) {
    if (total <= 8) {
      const half = Math.ceil(total / 2);
      row1 = items.slice(0, half);
      row2 = items.slice(half);
    } else {
      row1 = items.filter((_, idx) => idx % 2 === 0);
      row2 = items.filter((_, idx) => idx % 2 !== 0);
    }
  }

  const scroll = (delta: number) => {
    row1Ref.current?.scrollBy({ left: delta, behavior: "smooth" });
    row2Ref.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  useEffect(() => {
    if (isPaused || !isScrollable) return;
    const interval = setInterval(() => {
      const r1 = row1Ref.current;
      if (!r1) return;
      if (r1.scrollLeft + r1.clientWidth >= r1.scrollWidth - 20) {
        r1.scrollTo({ left: 0, behavior: "smooth" });
        row2Ref.current?.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scroll(260);
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, isScrollable]);

  if (total === 0) return null;

  return (
    <div
      className="relative w-full overflow-hidden py-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Navigation Arrows (shown only when horizontally scrollable) */}
      {isScrollable && (
        <div className="pointer-events-none absolute inset-y-0 left-4 right-4 z-20 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scroll(-300)}
            aria-label="Previous"
            className="pointer-events-auto size-11 rounded-full bg-white/95 text-neutral-900 shadow-md border border-neutral-200/80 grid place-items-center hover:bg-neutral-100 transition-all active:scale-95 cursor-pointer"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll(300)}
            aria-label="Next"
            className="pointer-events-auto size-11 rounded-full bg-white/95 text-neutral-900 shadow-md border border-neutral-200/80 grid place-items-center hover:bg-neutral-100 transition-all active:scale-95 cursor-pointer"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Grid Rows: centered in middle */}
      <div className="flex flex-col gap-3 sm:gap-4 items-center">
        <div
          ref={row1Ref}
          className={`flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-6 w-full ${
            !isScrollable ? "justify-center" : ""
          }`}
        >
          {row1.map((item) => (
            <LookbookCard key={item.id} item={item} singleRow={isSingleRow} />
          ))}
        </div>
        {row2.length > 0 && (
          <div
            ref={row2Ref}
            className={`flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-6 w-full ${
              !isScrollable ? "justify-center" : ""
            }`}
          >
            {row2.map((item) => (
              <LookbookCard key={item.id} item={item} singleRow={isSingleRow} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
