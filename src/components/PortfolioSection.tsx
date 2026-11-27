"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

const DISPLAY = { fontFamily: "var(--font-rajdhani)", textWrap: "balance" as const } as const;

export interface PortfolioItem {
  src: string;
  alt: string;
}

interface PortfolioSectionProps {
  items: ReadonlyArray<PortfolioItem>;
}

export default function PortfolioSection({ items }: PortfolioSectionProps) {
  const [portfolioOpen, setPortfolioOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeLightbox = useCallback(() => {
    setPortfolioOpen(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const isLightboxOpen = portfolioOpen !== null;
  useEffect(() => {
    if (!isLightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const len = items.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
        return;
      }
      if (e.key === "ArrowRight") setPortfolioOpen((i) => (i !== null ? (i + 1) % len : null));
      if (e.key === "ArrowLeft") setPortfolioOpen((i) => (i !== null ? (i - 1 + len) % len : null));

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isLightboxOpen, items.length, closeLightbox]);

  return (
    <section id="portfolio" className="py-24 bg-[#050D16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F47920] text-xs font-bold tracking-widest uppercase mb-3">Our Work</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white section-title-center" style={DISPLAY}>
            Design Portfolio
          </h2>
          <p className="mt-6 text-white/70 max-w-xl mx-auto">
            A showcase of precision-machined components crafted to exacting tolerances — quality you can see.
          </p>
        </div>

        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {items.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-label={`View ${item.alt}`}
              className={`${!showAll && i >= 12 ? "hidden" : "block"} w-full break-inside-avoid relative group cursor-pointer overflow-hidden rounded-xl bg-[#0A1628]`}
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setPortfolioOpen(i);
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={400}
                height={300}
                loading="lazy"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ height: "auto" }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-[background-color] duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                  <svg aria-hidden="true" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" d="M15 3h6m0 0v6m0-6L10 14M9 3H3v18h18v-6" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>

        {!showAll && items.length > 12 && (
          <div className="text-center mt-12">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/25 text-white/85 hover:text-white hover:border-white/60 transition-[color,border-color] duration-300 text-sm font-medium tracking-wider"
            >
              View All {items.length} Photos
              <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {portfolioOpen !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio image viewer"
          className="fixed inset-0 z-100 bg-black/95 backdrop-blur-sm flex items-center justify-center overscroll-contain p-[env(safe-area-inset-top)_env(safe-area-inset-right)_env(safe-area-inset-bottom)_env(safe-area-inset-left)]"
          onClick={closeLightbox}
        >
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors z-10"
            onClick={closeLightbox}
          >
            <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <div className="absolute top-6 left-1/2 -translate-x-1/2 text-white/75 text-xs tracking-widest font-mono tabular-nums">
            {portfolioOpen + 1} / {items.length}
          </div>

          <button
            type="button"
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); setPortfolioOpen((i) => (i !== null ? (i - 1 + items.length) % items.length : null)); }}
          >
            <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <Image
            src={items[portfolioOpen].src}
            alt={items[portfolioOpen].alt}
            width={1200}
            height={900}
            className="max-h-[82vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            style={{ width: "auto", height: "auto" }}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); setPortfolioOpen((i) => (i !== null ? (i + 1) % items.length : null)); }}
          >
            <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5 overflow-x-auto overscroll-x-contain max-w-[90vw] px-2 pb-1">
            {items.map((item, i) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === portfolioOpen ? "true" : undefined}
                onClick={(e) => { e.stopPropagation(); setPortfolioOpen(i); }}
                className={`shrink-0 w-12 h-9 rounded overflow-hidden transition-opacity duration-200 ${i === portfolioOpen ? "ring-2 ring-[#F47920] opacity-100" : "opacity-45 hover:opacity-80"}`}
              >
                <Image src={item.src} alt="" width={48} height={36} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
