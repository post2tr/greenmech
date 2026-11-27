# Web Design Guidelines Tracker — GreenMech Automation (`greenmech.in`)

**Reference Skill:** `vercel-labs/agent-skills/web-design-guidelines` (`vercel-labs/web-interface-guidelines`)  
**Audit Date:** 2026-11-28  
**Last Updated:** 2026-11-28  
**Verification:** `npm run lint` (0 errors/warnings) & `npm run build` (17/17 static routes built) passed on `2026-11-28`.

---

## Status Summary

| ID | Priority | Category | Improvement | Status | Date Stamp |
| :--- | :--- | :--- | :--- | :--- | :--- |
| UI-01 | High | Accessibility | Add skip-to-content link & `#main-content` landmarks on homepage and service pages | Completed | 2026-11-28 |
| UI-02 | High | Accessibility | Upgrade portfolio lightbox to proper modal (`role="dialog"`, `aria-modal`, focus trap, focus return, body scroll lock, `overscroll-contain`) | Completed | 2026-11-28 |
| UI-03 | High | Accessibility | Add `aria-expanded`, `aria-controls`, `Escape` dismissal, and `type="button"` on mobile nav; add `type="button"` & `aria-hidden` across decorative icons/SVGs | Completed | 2026-11-28 |
| UI-04 | High | Forms | Fix iOS Safari auto-zoom (`16px` mobile inputs), add `name` & `inputMode` attributes, `try/catch` network error recovery, loading spinner, and `role="status"` / `role="alert"` live regions | Completed | 2026-11-28 |
| UI-05 | High | Contrast & Focus | Raise dark-surface text contrast to WCAG AA (`text-white/60–75` instead of `/25–45`) and add global high-contrast `:focus-visible` ring | Completed | 2026-11-28 |
| UI-06 | Medium | Touch & Targets | Enlarge hero carousel dot hit targets (`>= 28px`), add `aria-current`, add `touch-action: manipulation`, and `overscroll-x-contain` on horizontal carousels | Completed | 2026-11-28 |
| UI-07 | Medium | Motion & A11y | Replace all `transition-all` wildcards with explicit properties and honor `prefers-reduced-motion` across CSS animations, spinning logos, smooth scroll, hero auto-advance, and stat count-up | Completed | 2026-11-28 |
| UI-08 | Medium | Performance | Convert hero `scanLine`, `sweepH`, and `sweepV` CSS animations from `top`/`left` to GPU-composited `transform: translate3d(...)` | Completed | 2026-11-28 |
| UI-09 | Medium | Layout & Scroll | Add `scroll-margin-top` for anchored sections under fixed navbar, scope `color-scheme` properly, add safe-area insets, and prevent mobile hero badge/scroll overlap | Completed | 2026-11-28 |
| UI-10 | Low | Typography | Add `tabular-nums` to machinery count readouts and lightbox counter | Completed | 2026-11-28 |

---

## Detailed Log

### UI-01 — Skip-to-Content Link & Main Landmarks
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Added a keyboard-accessible `"Skip to main content"` link (`sr-only focus:not-sr-only`) in `src/app/layout.tsx`.
  - Added `id="main-content"` to `<main>` in `src/app/page.tsx` and `src/app/services/[slug]/page.tsx`.

### UI-02 — Accessible Portfolio Lightbox Dialog
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Updated the lightbox in `src/components/PortfolioSection.tsx` with `role="dialog"`, `aria-modal="true"`, `aria-label="Portfolio image viewer"`, and `overscroll-contain`.
  - Locked `document.body.style.overflow = "hidden"` while open, moved initial focus to the close button, added keyboard `Tab`/`Shift+Tab` focus trapping, and restored focus to the triggering thumbnail button on close.

### UI-03 — Navbar ARIA State, Explicit Button Types & Decorative `aria-hidden`
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Updated `src/components/NavbarClient.tsx` mobile toggle with `type="button"`, `aria-expanded`, `aria-controls="mobile-nav-menu"`, `Escape` key closing, and `aria-hidden="true"` on menu/close SVGs.
  - Added `aria-hidden="true"` on decorative hero `<canvas>`, gear `<svg>`, crosshair sweeps, scroll indicator, and ContactForm success SVG.
  - Added explicit `type="button"` across all non-submit buttons in `HeroSection.tsx`, `PortfolioSection.tsx`, and `ContactForm.tsx`.

### UI-04 — Hardened Contact Form UX & Mobile Safety
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Updated `src/components/ContactForm.tsx` inputs to `text-base sm:text-sm` (`16px` on mobile to prevent iOS Safari zoom) and scoped `[color-scheme:light]` on the form.
  - Added `name` attributes to all 5 fields and `inputMode="email"` / `inputMode="tel"`.
  - Wrapped `fetch("/api/contact", ...)` in `try/catch` for clean offline error recovery, added a loading spinner SVG during `"sending"`, and added `role="status" aria-live="polite"` (success) and `role="alert"` (error).

### UI-05 — WCAG AA Dark-Mode Contrast & Global `:focus-visible`
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Added high-contrast global `:focus-visible` ring (`2px solid #F47920`, `outline-offset: 2px`) in `src/app/globals.css`.
  - Replaced all low-contrast `text-white/25`, `text-white/30`, `text-white/35`, `text-white/40`, and `text-white/45` classes on dark surfaces across `src/app/page.tsx`, `src/components/PortfolioSection.tsx`, and `src/app/services/[slug]/page.tsx` with WCAG AA-compliant `text-white/60`–`text-white/85`.

### UI-06 — Accessible Dot Hit Targets, `touch-action` & `overscroll-contain`
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Enlarged `.hero-dot-btn` touch hit targets to `>= 28×28 px` around an inner visual `.hero-dot-pill` in `src/app/globals.css` and `src/components/HeroSection.tsx`, with `aria-current="true"` on the active slide button.
  - Added `touch-action: manipulation` on `a, button, summary` in `src/app/globals.css` and `overscroll-x-contain` on horizontal Machinery Showroom carousels in `src/app/page.tsx`.

### UI-07 — Eliminate `transition-all` & Full `prefers-reduced-motion` Coverage
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Replaced all 3 `transition-all` wildcards in `NavbarClient.tsx`, `ContactForm.tsx`, and `src/app/services/[slug]/page.tsx` with explicit transition property lists.
  - Added `motion-reduce:animate-none` to spinning logos (`NavbarClient.tsx`, `page.tsx`), About gear (`page.tsx`), and form spinner (`ContactForm.tsx`).
  - Expanded `@media (prefers-reduced-motion: reduce)` in `src/app/globals.css` to disable utility animations and reset `html { scroll-behavior: auto; }`.
  - Updated `NavbarClient.tsx` and `HeroSection.tsx` to respect `prefers-reduced-motion` for `scrollIntoView`, hero slide auto-advance (plus pause on hover/focus), and stat count-up.

### UI-08 — GPU-Composited Hero Sweeps
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Refactored `scanLine`, `sweepH`, and `sweepV` keyframes in `src/app/globals.css` from layout-triggering `top`/`left` animation to GPU-composited `transform: translate3d(...)`.

### UI-09 — `scroll-margin-top`, `color-scheme`, Safe Areas & Mobile Hero Layout
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Added `section[id] { scroll-margin-top: 5rem; }` in `src/app/globals.css` so anchored sections clear the fixed navbar.
  - Updated `html` to `color-scheme: light dark` and scoped `[color-scheme:light]` on the white-background contact form.
  - Added `env(safe-area-inset-*)` support to the fixed navbar, hero badges/scroll indicator, and lightbox, and prevented mobile (`<= 640px`) overlap between hero stats, certification badges, and the scroll indicator.

### UI-10 — `tabular-nums` on Numeric Readouts
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Added `tabular-nums` to Machinery Showroom totals, category model/unit counters, machine indices, and the Portfolio lightbox image counter.
