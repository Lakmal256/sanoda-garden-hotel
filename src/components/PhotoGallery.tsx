import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryCategory, GalleryItem } from "../data/images";

interface PhotoGalleryProps {
  items: GalleryItem[];
  categories: GalleryCategory[];
}

export default function PhotoGallery({ items, categories }: PhotoGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  const activePhoto =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Gallery Categories"
        className="mb-10 flex flex-wrap items-center justify-center gap-2"
      >
        {(["All", ...categories] as const).map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                isActive
                  ? "bg-forest-900 text-cream-50 shadow-soft"
                  : "border border-sand-300/80 bg-cream-50 text-charcoal-800 hover:border-forest-900/40 hover:bg-cream-200/70"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Masonry-inspired Responsive Grid */}
      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {filteredItems.map((item, idx) => (
          <motion.button
            key={item.id}
            layout
            type="button"
            onClick={() => setLightboxIndex(idx)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-forest-950 text-left shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="inline-block rounded-full bg-gold-500/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-forest-950">
                {item.category}
              </span>
              <p className="mt-2 text-sm font-medium text-cream-50">
                {item.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/92 p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream-50/20 bg-forest-900/80 text-cream-50 transition hover:bg-forest-800 sm:right-6 sm:top-6"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Prev Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream-50/20 bg-forest-900/80 text-cream-50 transition hover:bg-forest-800 sm:left-6"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            )}

            {/* Next Button */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream-50/20 bg-forest-900/80 text-cream-50 transition hover:bg-forest-800 sm:right-6"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            )}

            {/* Active Image Container */}
            <motion.figure
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-5xl flex-col items-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-3 text-center">
                <span className="rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-gold-300">
                  {activePhoto.category}
                </span>
                <span className="text-sm text-cream-100">
                  {activePhoto.caption}
                </span>
                <span className="text-xs text-cream-200/60">
                  ({lightboxIndex + 1} / {filteredItems.length})
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
