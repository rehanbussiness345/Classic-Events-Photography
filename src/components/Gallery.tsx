import { useEffect, useMemo, useState } from "react";
import { portfolio, type Category } from "../data/studio";

const categories: ("All" | Category)[] = [
  "All",
  "Weddings",
  "Pre-Weddings",
  "Engagements",
  "Events",
  "Maternity",
  "Fashion",
  "Commercial",
  "Products",
  "Portraits",
];

export function Gallery({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo(() => {
    const filtered =
      filter === "All" ? portfolio : portfolio.filter((p) => p.category === filter);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [filter, limit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i! + 1) % items.length);
      if (e.key === "ArrowLeft") setLightbox((i) => (i! - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, items.length]);

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-5 py-2 text-[13px] tracking-wide transition-all duration-300 ${
              filter === c
                ? "bg-[#111827] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-[#d4a373]/15 hover:text-[#111827]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Masonry */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
        {items.map((item, i) => (
          <button
            key={item.src}
            onClick={() => setLightbox(i)}
            className="group relative mb-6 block w-full overflow-hidden rounded-xl break-inside-avoid"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span className="text-[#d4a373] text-[11px] tracking-[0.25em] uppercase">
                {item.category}
              </span>
            </div>
            <div className="absolute top-4 right-4 h-9 w-9 grid place-items-center rounded-full bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <svg className="h-4 w-4 text-[#111827]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7"/></svg>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 backdrop-blur-sm p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-5 right-5 h-11 w-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
          <button
            className="absolute left-4 md:left-8 h-12 w-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i! - 1 + items.length) % items.length); }}
            aria-label="Previous"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <figure className="max-w-5xl max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={items[lightbox].src}
              alt={items[lightbox].alt}
              className="max-h-[80vh] w-auto mx-auto rounded-lg object-contain"
            />
            <figcaption className="text-center text-white/70 text-sm mt-4">
              <span className="text-[#d4a373] tracking-[0.2em] uppercase text-xs">
                {items[lightbox].category}
              </span>
            </figcaption>
          </figure>
          <button
            className="absolute right-4 md:right-8 h-12 w-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i! + 1) % items.length); }}
            aria-label="Next"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      )}
    </div>
  );
}
