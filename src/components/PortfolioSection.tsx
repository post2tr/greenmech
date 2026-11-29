"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

const DISPLAY = { fontFamily: "var(--font-rajdhani)", textWrap: "balance" as const } as const;
const PREVIEW_COUNT = 12;
const LIGHTBOX_SIZES = "(max-width: 768px) 100vw, 80vw";

export interface PortfolioItem {
  src: string;
  alt: string;
  caption?: string;
  num?: string;
  width?: number;
  height?: number;
}

interface PortfolioSectionProps {
  items: ReadonlyArray<PortfolioItem>;
}

function ExpandIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

function Chevron({ dir, className }: { dir: "left" | "right" | "down" | "up"; className?: string }) {
  const d = { left: "M15 18l-6-6 6-6", right: "M9 18l6-6-6-6", down: "M19 9l-7 7-7-7", up: "M5 15l7-7 7 7" }[dir];
  return (
    <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d={d} />
    </svg>
  );
}

export default function PortfolioSection({ items }: PortfolioSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const len = items.length;
  const hasMore = len > PREVIEW_COUNT;
  const isOpen = openIndex !== null;

  const go = useCallback(
    (delta: number) => setOpenIndex((i) => (i === null ? null : (i + delta + len) % len)),
    [len]
  );

  const close = useCallback(() => {
    setOpenIndex(null);
    requestAnimationFrame(() => lastTriggerRef.current?.focus());
  }, []);

  const collapse = () => {
    setShowAll(false);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Body scroll lock, focus trap and keyboard navigation while the lightbox is open.
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key === "ArrowRight") return go(1);
      if (e.key === "ArrowLeft") return go(-1);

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
  }, [isOpen, go, close]);

  // Keep the active thumbnail visible in the filmstrip.
  useEffect(() => {
    if (openIndex === null || !thumbsRef.current) return;
    const thumb = thumbsRef.current.children[openIndex] as HTMLElement | undefined;
    thumb?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [openIndex]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  };

  const current = openIndex !== null ? items[openIndex] : null;
  const neighbours = openIndex !== null && len > 1 ? [items[(openIndex + 1) % len], items[(openIndex - 1 + len) % len]] : [];

  return (
    <section ref={sectionRef} id="portfolio" aria-labelledby="portfolio-heading" className="relative py-24 bg-[#050D16] overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 hero-grid opacity-20 pointer-events-none" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -translate-x-1/2 w-[48rem] h-[24rem] rounded-full bg-[#1B72B8]/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#F47920] text-xs font-bold tracking-widest uppercase mb-3">Our Work</p>
          <h2 id="portfolio-heading" className="text-4xl lg:text-5xl font-bold text-white section-title-center" style={DISPLAY}>
            Design Portfolio
          </h2>
          <p className="mt-6 text-white/70 max-w-xl mx-auto">
            A showcase of precision-machined components crafted to exacting tolerances — quality you can see.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F47920]" aria-hidden="true" />
            {len} shop-floor photos · tap any image to enlarge
          </p>
        </div>

        <div className="relative">
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4">
            {items.map((item, i) => {
              const hidden = !showAll && i >= PREVIEW_COUNT;
              const caption = item.caption ?? item.alt;
              return (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`View larger: ${caption}`}
                  className={`${hidden ? "hidden" : "block"} group relative w-full mb-3 sm:mb-4 break-inside-avoid overflow-hidden rounded-xl bg-[#0A1628] ring-1 ring-white/10 hover:ring-[#F47920]/70 focus-visible:ring-[#F47920] transition-[box-shadow] duration-300 cursor-zoom-in text-left`}
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setOpenIndex(i);
                  }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width ?? 400}
                    height={item.height ?? 300}
                    loading="lazy"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-[#050D16]/90 via-[#050D16]/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                  />
                  {item.num && (
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 left-2.5 rounded-md bg-[#050D16]/70 backdrop-blur-sm px-2 py-0.5 font-mono text-[10px] tracking-wider text-white/85 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                    >
                      #{item.num}
                    </span>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-[opacity,transform] duration-300 motion-reduce:translate-y-0"
                  >
                    <span className="text-white text-xs sm:text-sm font-semibold leading-snug line-clamp-2" style={DISPLAY}>
                      {caption}
                    </span>
                    <span className="shrink-0 w-8 h-8 rounded-full bg-[#F47920] text-white flex items-center justify-center shadow-lg">
                      <ExpandIcon className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {hasMore && !showAll && (
            <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-[#050D16] via-[#050D16]/85 to-transparent pointer-events-none flex items-end justify-center pb-2">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="pointer-events-auto inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#F47920] hover:bg-[#ff8a33] text-white text-sm font-semibold tracking-wider shadow-lg shadow-[#F47920]/20 transition-colors duration-300"
              >
                View All {len} Photos
                <Chevron dir="down" className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {hasMore && showAll && (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={collapse}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/25 text-white/85 hover:text-white hover:border-white/60 transition-[color,border-color] duration-300 text-sm font-medium tracking-wider"
            >
              Show Less
              <Chevron dir="up" className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {current && openIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio image viewer"
          className="fixed inset-0 z-100 flex flex-col bg-[#03080E]/97 backdrop-blur-md overscroll-contain pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          onClick={close}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 sm:py-4" onClick={(e) => e.stopPropagation()}>
            <div className="min-w-0">
              <p className="text-[#F47920] font-mono text-xs tracking-widest tabular-nums" aria-live="polite">
                {String(openIndex + 1).padStart(2, "0")} <span className="text-white/40">/ {String(len).padStart(2, "0")}</span>
              </p>
              <p className="text-white text-sm sm:text-base font-semibold truncate" style={DISPLAY}>
                {current.caption ?? current.alt}
              </p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close image viewer"
              className="shrink-0 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              onClick={close}
            >
              <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Stage */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-20" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="relative w-full h-full">
              {loadedSrc !== current.src && (
                <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                  <span className="w-8 h-8 rounded-full border-2 border-white/15 border-t-[#F47920] animate-spin" />
                </div>
              )}
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes={LIGHTBOX_SIZES}
                onLoad={() => setLoadedSrc(current.src)}
                className={`object-contain transition-opacity duration-300 ${loadedSrc === current.src ? "opacity-100" : "opacity-0"}`}
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            {len > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#F47920] items-center justify-center text-white transition-colors"
                  onClick={(e) => { e.stopPropagation(); go(-1); }}
                >
                  <Chevron dir="left" className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#F47920] items-center justify-center text-white transition-colors"
                  onClick={(e) => { e.stopPropagation(); go(1); }}
                >
                  <Chevron dir="right" className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Preload neighbours so next/prev feel instant */}
            {neighbours.map((n) => (
              <Image key={`pre-${n.src}`} src={n.src} alt="" fill sizes={LIGHTBOX_SIZES} loading="eager" aria-hidden="true" className="hidden" />
            ))}
          </div>

          {/* Bottom: mobile nav + filmstrip */}
          <div className="px-4 sm:px-6 pt-3 pb-4" onClick={(e) => e.stopPropagation()}>
            {len > 1 && (
              <div className="flex sm:hidden items-center justify-center gap-6 mb-3">
                <button type="button" aria-label="Previous image" onClick={() => go(-1)} className="w-11 h-11 rounded-full bg-white/10 active:bg-[#F47920] flex items-center justify-center text-white">
                  <Chevron dir="left" className="w-5 h-5" />
                </button>
                <span className="text-white/50 text-xs">Swipe to browse</span>
                <button type="button" aria-label="Next image" onClick={() => go(1)} className="w-11 h-11 rounded-full bg-white/10 active:bg-[#F47920] flex items-center justify-center text-white">
                  <Chevron dir="right" className="w-5 h-5" />
                </button>
              </div>
            )}
            <div
              ref={thumbsRef}
              className="flex gap-2 overflow-x-auto overscroll-x-contain mx-auto max-w-5xl py-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`Go to image ${i + 1}`}
                  aria-current={i === openIndex ? "true" : undefined}
                  onClick={() => setOpenIndex(i)}
                  className={`shrink-0 w-14 h-10 sm:w-16 sm:h-12 rounded-md overflow-hidden transition-[opacity,box-shadow] duration-200 ${i === openIndex ? "ring-2 ring-[#F47920] opacity-100" : "opacity-40 hover:opacity-80"}`}
                >
                  <Image src={item.src} alt="" width={64} height={48} loading="lazy" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
