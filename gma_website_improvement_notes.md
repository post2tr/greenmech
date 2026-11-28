# GreenMech Automation (`greenmech.in`) — Website Improvement Handoff Notes

**Prepared On:** 2026-11-29  
**Work Period Covered:** 2026-11-28 to 2026-11-29  
**Repository:** `/Users/rajendrant/projects/greenmech` (`https://github.com/post2tr/greenmech.git`)  
**Tech Stack:** Next.js `16.1.6` (App Router / Turbopack), React `19.2.3`, Tailwind CSS v4, TypeScript, `resend`  
**Current Git State:** Branch `master` at commit `80bfc5b` (synced with `origin/master`)

---

## 1. Executive Handoff Summary

All planned **Technical SEO**, **On-Page & Multi-Page SEO**, **Vercel Web Design Guidelines (UI/UX & Accessibility)**, **Corey Haines `seo-audit` Quick Wins**, and the **STEER World customer logo addition** have been implemented, verified, committed, and pushed to `origin/master`.

### Commits Pushed
| Commit | Message | Scope |
| :--- | :--- | :--- |
| `3c89172` | `refactor: update assets, site configuration, and SEO metadata` | 76 files changed (+1794 / -552): all SEO-01–SEO-16, UI-01–UI-10, new `/services/[slug]` pages, custom `not-found.tsx`, OG/Twitter cards, square favicons, renamed/compressed assets, published PDF profile, and trackers (`seo_improvements.md`, `web_design_improvements.md`) |
| `80bfc5b` | `feat: add STEER World logo to valued customers` | 3 files changed: added `public/steerworld.svg`, appended STEER World to `CUSTOMERS` in `src/app/page.tsx`, removed stale `src/components/.HeroSection.tsx.swp` |

### Latest Verification Status
- **ESLint (`npm run lint`):** Passed with **0 errors, 0 warnings**.
- **Production Build (`npm run build`):** Passed cleanly — **0 TypeScript errors**, **17/17 static & SSG routes** built:
  - `/`
  - `/_not-found`
  - `/api/contact` (Dynamic)
  - `/apple-icon.png`, `/icon.png`, `/manifest.webmanifest`
  - `/opengraph-image`, `/twitter-image`
  - `/robots.txt`, `/sitemap.xml`
  - `/services/vmc-machining`, `/services/surface-grinding`, `/services/cnc-turning`, `/services/heavy-rough-milling`, `/services/m1tr-machining`

---

## 2. Summary of Completed Workstreams

### A. Initial SEO Audit & Core SEO Implementation (`SEO-01` – `SEO-09`)
Tracked in `seo_improvements.md`:
- **Entity & Link Hygiene (`SEO-01`):** Removed generic platform homepage placeholders from `LD_JSON.sameAs` in `src/app/layout.tsx` and removed 5 dead `href="#"` social links from the footer in `src/app/page.tsx`.
- **Hero `<h1>` & Accessibility (`SEO-02`):** Upgraded the primary `<h1>` in `src/components/HeroSection.tsx` from `"Perfection in Precision."` to `"Precision CNC & VMC Machining."` with Coimbatore & ISO 9001 subcopy, keeping `<h1>` accessible across carousel rotations.
- **Social Sharing Cards (`SEO-03`):** Created dynamic `1200×630` PNG cards via `next/og` in `src/app/opengraph-image.tsx` and `src/app/twitter-image.tsx` and switched Twitter cards to `summary_large_image`.
- **Compliant Icons & Schema Logo (`SEO-04`):** Generated square `public/greenmech-logo-512.png` (512×512), `src/app/icon.png` (96×96), `src/app/apple-icon.png` (180×180), square 48×48 `src/app/favicon.ico`, and `src/app/manifest.ts`.
- **Image SEO & Asset Cleanup (`SEO-05`):**
  - Renamed 5 capability PNGs to hyphenated SEO slugs (`vmc-machining-coimbatore.png`, `surface-grinding-hmi.png`, `cnc-turning-machining.png`, `heavy-rough-milling.png`, `m1tr-dro-milling.png`).
  - Fixed `public/indus-value.jpeg` → `public/indus-valve.jpeg`.
  - Renamed all 39 `WhatsApp Image ...jpeg` portfolio files to `precision-machined-component-01.jpeg` through `39.jpeg` and kept all 39 in SSR DOM (`loading="lazy"`) with descriptive `alt` text.
  - Compressed `public/sfo-technologies.png` from **688 KB → 39.5 KB** (94% reduction).
  - Removed 5 unused Next.js starter SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).
- **Multi-Page Service Architecture (`SEO-06`):** Centralized site catalog data in `src/data/siteData.ts` and created 5 statically generated service pages (`src/app/services/[slug]/page.tsx`) with unique metadata, `Service` + `BreadcrumbList` JSON-LD, machine fleet cards, and cross-links. Updated `NavbarClient.tsx` to use Next.js `<Link href="/#...">` for cross-page navigation.
- **NAP, SSR Stats & Verified GPS Pin (`SEO-07`):**
  - Rendered real SSR hero stats (`500+`, `26+`, `9+`) instead of `0` and aligned machine count to `26+`.
  - Surfaced clickable `mailto:greenmechcbe@gmail.com` in Contact & Footer to match JSON-LD and `llms.txt`.
  - Extracted exact factory place pin coordinates (`11.0508172, 76.9833319`) from the official Google Maps URL (`!3d`/`!4d` parameters) and wired `hasMap` in `LocalBusiness` JSON-LD.
- **Schema, FAQ, Crawl & AI Discovery (`SEO-08`):** Added `hasOfferCatalog` to `LocalBusiness`, added an on-page FAQ section (`#faq`) with `FAQPage` JSON-LD, disallowed `/api/` in `src/app/robots.ts`, added all `/services/*` routes with a stable `lastModified` (`2026-11-28`) in `src/app/sitemap.ts`, and updated `public/llms.txt`.
- **Fonts & Heading Structure (`SEO-09`):** Fixed literal font-family names in `src/app/globals.css` to use Next.js CSS variables (`var(--font-bebas-neue)`, `var(--font-rajdhani)`, `var(--font-share-tech-mono)`) and fixed footer heading hierarchy (`<h4>` → `<h3>`).

### B. Vercel `web-design-guidelines` Audit & Remediation (`UI-01` – `UI-10`)
Tracked in `web_design_improvements.md`:
- **Skip Link & Landmarks (`UI-01`):** Added keyboard `"Skip to main content"` link in `src/app/layout.tsx` targeting `<main id="main-content">` on `/` and `/services/[slug]`.
- **Accessible Lightbox Modal (`UI-02`):** Upgraded `PortfolioSection.tsx` lightbox with `role="dialog"`, `aria-modal="true"`, `overscroll-contain`, body scroll lock, initial focus on Close button, `Tab`/`Shift+Tab` focus trap, and focus restoration on close.
- **ARIA & Button Hygiene (`UI-03`):** Added `aria-expanded`, `aria-controls`, and `Escape` dismissal to mobile nav; added `type="button"` across all non-submit buttons and `aria-hidden="true"` on decorative SVGs/canvas.
- **Form Resilience & Mobile Safety (`UI-04`):** Changed `ContactForm.tsx` inputs to `text-base sm:text-sm` (16px on mobile to prevent iOS Safari auto-zoom), added `name` and `inputMode` attributes, added `try/catch` offline error recovery, added a submit loading spinner, and added `role="status"` / `role="alert"` live regions.
- **WCAG AA Contrast & Focus (`UI-05`):** Added global high-contrast `:focus-visible` ring (`2px solid #F47920`) and replaced all low-contrast `text-white/25–45` classes on dark sections with `text-white/60–85`.
- **Touch & Scroll Containment (`UI-06`):** Enlarged hero carousel dot hit targets to `>= 28×28 px` with `aria-current`, added `touch-action: manipulation` on interactive controls, and added `overscroll-x-contain` on horizontal machinery carousels.
- **Motion & Reduced Motion (`UI-07`, `UI-08`):** Removed all 3 `transition-all` wildcards; honored `prefers-reduced-motion` across spinning logos, About gear, smooth scroll, hero auto-advance (plus pause on hover/focus), and stat count-up; converted hero `scanLine`/`sweepH`/`sweepV` CSS animations from `top`/`left` to GPU-composited `transform: translate3d(...)`.
- **Layout, Safe Areas & Numerics (`UI-09`, `UI-10`):** Added `section[id] { scroll-margin-top: 5rem; }`, scoped `color-scheme: light dark` (+ `[color-scheme:light]` on Contact form), added `env(safe-area-inset-*)` padding, fixed `< 640px` mobile hero overlap, and added `tabular-nums` on machinery counts and lightbox counter.

### C. Corey Haines `seo-audit` (5-Pillar) Quick Wins (`SEO-10` – `SEO-16`)
Tracked in `seo_improvements.md`:
- **Title Length Compliance (`SEO-10`):** Shortened all 5 `/services/[slug]` `metaTitle` values so rendered titles with ` | GreenMech Automation` stay 45–53 chars (`< 60`).
- **404 Recovery Page (`SEO-11`):** Added branded `src/app/not-found.tsx` linking back to Homepage, Quote, Phone, and all 5 services.
- **Visible Local Maps Links (`SEO-12`):** Added `"View on Google Maps →"` / `"Directions on Google Maps →"` links in Contact & Footer and `public/llms.txt`.
- **Hero Canvas INP Optimization (`SEO-13`):** Paused Hero spark `<canvas>` offscreen via `IntersectionObserver` and disabled `ctx.shadowBlur` on `< 768px` viewports.
- **Logo Compression & Security/Cache Headers (`SEO-14`):** Compressed `public/greenmech-logo-512.png` (`238 KB → 64.5 KB`) and added `Cache-Control` for static images/PDFs + `Strict-Transport-Security` and `Permissions-Policy` in `next.config.ts`.
- **Company Profile PDF Publication (`SEO-15`):** Published `GREENMECH-AUTOMATION PROFILE 2025.pdf` to `public/greenmech-automation-company-profile.pdf` with download CTAs in About, Footer, `/services/*`, and `llms.txt`.
- **Original Equipment E-E-A-T Photos (`SEO-16`):** Wired the 5 existing machine photos (`01-VMC-CVM-800.webp` .. `05-LMW-LL-20T-L5.png`) into Machinery Showroom and `/services/*` fleet cards.

### D. Customer Logo Update
- Downloaded official STEER World vector logo (`https://steerworld.com/logo-blue.svg`) to `public/steerworld.svg` (4 KB, `#01328C`, `98×28` viewBox) and appended it to the end of `CUSTOMERS` in `src/app/page.tsx`.

---

## 3. Summary of User Prompts & Actions Taken

| # | Prompt / Instruction Provided | Summary of Outcome |
| :--- | :--- | :--- |
| 1 | `inspect SEO for this site and give me the current status` | Completed initial SEO inspection of `greenmech.in` (codebase, metadata, structured data, assets, and Google indexing) and delivered a prioritized status report (~65/100 baseline). |
| 2 | `create seo_improvements.md file based on above improvements recommended and address the improvements one by one and update the status in seo_improvements.md file with date stamp.` | Created `seo_improvements.md`, implemented `SEO-01` through `SEO-09` (hero `<h1>` & SSR stats, 1200×630 OG/Twitter cards, square favicons & 512px schema logo, renamed/compressed images, 5 static `/services/[slug]` landing pages, FAQ section + `FAQPage` schema, `robots.ts`/`sitemap.ts`/`llms.txt`, font CSS variables), verified build/lint, and logged all items as `Completed (2026-11-28)`. |
| 3 | `how to get this Exact Factory GPS Pin to update in sitedata.ts file ?` | Provided step-by-step desktop and mobile Google Maps instructions for capturing exact factory latitude and longitude coordinates. |
| 4 | `get the coordinates from this URL "https://www.google.com/maps/place/GreenMech+Automation/@11.0508172,76.980757,17z/..."` | Extracted the exact factory place pin (`11.0508172, 76.9833319` from `!3d`/`!4d`), updated `CONTACT_INFO.geo` & `googleMapsUrl` in `src/data/siteData.ts`, added `hasMap` to `LocalBusiness` JSON-LD in `src/app/layout.tsx`, and marked the GPS pin item completed in `seo_improvements.md`. |
| 5 | `https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines` — verify `greenmech.in` current design and provide recommendations for improvements | Audited the UI against Vercel Labs' `web-design-guidelines` checklist and reported 22 findings across accessibility, modal/keyboard UX, forms, WCAG AA contrast, `:focus-visible`, animations, `prefers-reduced-motion`, and layout/safe areas. |
| 6 | `yes` *(create `web_design_improvements.md` and implement the Vercel Web Design Guidelines recommendations)* | Created `web_design_improvements.md`, implemented `UI-01` through `UI-10` (skip-to-content link, accessible lightbox dialog with focus trap & scroll lock, mobile nav ARIA, 16px mobile inputs & offline error recovery, WCAG AA dark-mode contrast & `:focus-visible`, enlarged dot targets, removed `transition-all`, GPU-composited hero sweeps, full reduced-motion coverage, `scroll-margin-top`, safe areas, `tabular-nums`), and marked all `Completed (2026-11-28)`. |
| 7 | `https://www.skills.sh/coreyhaines31/marketingskills/seo-audit` — verify `greenmech.in` and provide recommendations for improvements | Audited the site using Corey Haines' 5-pillar `seo-audit` framework (Crawlability, Technical/CWV, On-Page, Content/E-E-A-T, Authority/Local) and produced an impact-ranked Quick Wins & Growth plan. |
| 8 | `yes` *(implement the 7 `seo-audit` Quick Wins and track them in `seo_improvements.md`)* | Implemented `SEO-10` through `SEO-16` (shortened `/services/*` `<title>` tags under 60 chars, custom `src/app/not-found.tsx`, visible Google Maps links, offscreen Hero canvas pause & mobile INP optimization, compressed 512px logo + static cache/HSTS headers, published `greenmech-automation-company-profile.pdf` with download CTAs, wired 5 real machine photos into Machinery Showroom & `/services/*`), and updated `seo_improvements.md` (`2026-11-28`). |
| 9 | `download the latest logo from https://steerworld.com/en and add this to the Customers list at the last logo` | Saved the official STEER World vector logo to `public/steerworld.svg` and added it as the last entry in `CUSTOMERS` in `src/app/page.tsx`. |
| 10 | `commit and push changes` | Committed the STEER World customer logo update (`80bfc5b`) and pushed `master` to `origin/master`. |
| 11 | `prepare the handsoff nodes and summarize each commands executed and generate as gma_website_improvement_notes.md` | Generated this handoff summary document. |

---

## 4. Key Files Created & Updated

| File | Role / Changes |
| :--- | :--- |
| `src/data/siteData.ts` | Single source of truth for contact NAP, verified GPS pin (`11.0508172, 76.9833319`), Google Maps URL, PDF URL, services, machines (with photos), FAQs, and 39 portfolio items |
| `src/app/layout.tsx` | Root metadata, `summary_large_image` Twitter config, `LocalBusiness` JSON-LD (`hasMap`, `hasOfferCatalog`, 512px `logo`), skip-to-content link |
| `src/app/page.tsx` | Homepage with `/services/*` links, FAQ section + `FAQPage` JSON-LD, visible email & Google Maps links, PDF download CTAs, real machine photos, STEER World customer logo, WCAG AA dark-mode contrast |
| `src/app/services/[slug]/page.tsx` | 5 statically generated service landing pages with `Service` + `BreadcrumbList` JSON-LD, machine fleet cards, and sibling links |
| `src/app/not-found.tsx` | Custom branded 404 recovery page linking back to Home, Services & Contact |
| `src/app/opengraph-image.tsx`, `src/app/twitter-image.tsx` | Branded `1200×630` PNG social cards via `next/og` |
| `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico`, `src/app/manifest.ts` | Compliant square icons (`96×96`, `180×180`, `48×48`) and Web App Manifest |
| `src/app/robots.ts`, `src/app/sitemap.ts`, `public/llms.txt` | Crawl rules (`/api/` disallowed), full sitemap (6 URLs), and AI discovery file |
| `src/app/globals.css` | Next.js font CSS variables, `:focus-visible`, `scroll-margin-top`, `touch-action`, GPU-composited hero sweeps, full `prefers-reduced-motion`, mobile safe areas |
| `src/components/NavbarClient.tsx`, `HeroSection.tsx`, `PortfolioSection.tsx`, `ContactForm.tsx` | Accessible nav/modal/form/carousel upgrades, offscreen canvas pause, iOS-safe inputs, offline error handling |
| `next.config.ts` | Static image/PDF `Cache-Control`, HSTS, and `Permissions-Policy` headers |
| `seo_improvements.md`, `web_design_improvements.md` | Date-stamped audit and completion trackers |

---

## 5. Recommended Next Steps (Post-Handoff)

1. **Deploy & Verify Live Production (`https://greenmech.in`):**
   - Confirm deployment of commit `80bfc5b` (and commit/push this handoff file `gma_website_improvement_notes.md` if you want it tracked in git).
   - Verify `https://www.greenmech.in` 301/308 redirects to `https://greenmech.in`.
2. **Google Search Console & Rich Results Validation:**
   - Submit `https://greenmech.in/sitemap.xml` in Google Search Console and request indexing for `/` and all 5 `/services/*` routes.
   - Run **Google Rich Results Test** on `/` and `/services/vmc-machining` to validate `LocalBusiness`, `FAQPage`, `Service`, and `BreadcrumbList` JSON-LD in a rendered browser context.
3. **Owner Content & Off-Page Growth Items:**
   - Add verified **IndiaMART, LinkedIn, Justdial, and social URLs** to `LD_JSON.sameAs` in `src/app/layout.tsx` (and re-enable footer social links once live).
   - Consider building dedicated `/industries/[slug]` landing pages (Aerospace, Oil & Gas, Valve Components, Jigs & Fixtures, Wind Energy, Automobiles, Automation).
   - Add confirmed **materials machined, achievable tolerances (`Ra` / `±mm`), CAD drawing formats, MOQ, ISO 9001 certificate number, and a WhatsApp RFQ CTA** to further lift B2B conversion and E-E-A-T.
   - Collect Google Business Profile reviews from existing OEM customers and consider migrating contact email to a branded domain address (e.g., `sales@greenmech.in`).
