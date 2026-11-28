# SEO Improvements Tracker — GreenMech Automation (`greenmech.in`)

**Audit Date:** 2026-11-28  
**Last Updated:** 2026-11-28  
**Verification:** `npm run lint` (0 errors/warnings) & `npm run build` (17/17 static routes built) passed on `2026-11-28`.

---

## Status Summary

| ID | Priority | Improvement | Status | Date Stamp |
| :--- | :--- | :--- | :--- | :--- |
| SEO-01 | High | Remove placeholder `sameAs` URLs in JSON-LD & dead `#` footer social links | Completed | 2026-11-28 |
| SEO-02 | High | Make hero `<h1>` keyword-rich & always accessible (avoid hiding `<h1>` on rotation) | Completed | 2026-11-28 |
| SEO-03 | High | Add proper `1200×630` Open Graph & Twitter (`summary_large_image`) cards | Completed | 2026-11-28 |
| SEO-04 | High | Generate compliant `512×512` schema logo, square favicon (`48×48`/`96×96`), `apple-icon`, and `manifest.ts` | Completed | 2026-11-28 |
| SEO-05 | High | Clean up image SEO: descriptive hyphenated filenames, fix `indus-value` typo, improve portfolio alt text & crawlability, optimize `sfo-technologies.png`, remove unused starter SVGs | Completed | 2026-11-28 |
| SEO-06 | Medium | Add dedicated static service landing pages (`/services/[slug]`) with unique metadata, `Service` & `BreadcrumbList` schema, and internal links | Completed | 2026-11-28 |
| SEO-07 | Medium | Fix NAP, hero SSR stats (`0` → real counts), machine count alignment (`26+`), visible email parity, and Chinnavedampatti geo coordinates | Completed | 2026-11-28 |
| SEO-08 | Medium | Enhance structured data (`OfferCatalog` + homepage FAQ section with `FAQPage` JSON-LD) and update `robots.ts`, `sitemap.ts`, and `llms.txt` | Completed | 2026-11-28 |
| SEO-09 | Low | Fix hero CSS font-family variables in `globals.css` and footer heading hierarchy (`<h4>` → `<h3>`) | Completed | 2026-11-28 |
| SEO-10 | High | Shorten `/services/[slug]` `metaTitle` strings to stay `< 60 chars` with `%s \| GreenMech Automation` template | Completed | 2026-11-28 |
| SEO-11 | High | Add custom branded `src/app/not-found.tsx` (404 recovery page) with navigation to Home, Services & Contact | Completed | 2026-11-28 |
| SEO-12 | Medium | Surface visible `"View on Google Maps →"` / directions links in Contact card & Footer | Completed | 2026-11-28 |
| SEO-13 | Medium | Pause Hero spark `<canvas>` when scrolled offscreen (`IntersectionObserver`) & disable `shadowBlur` on mobile for INP | Completed | 2026-11-28 |
| SEO-14 | Medium | Compress `public/greenmech-logo-512.png` (`238 KB → 64.5 KB`) & add `Cache-Control`, HSTS & `Permissions-Policy` in `next.config.ts` | Completed | 2026-11-28 |
| SEO-15 | High | Publish `public/greenmech-automation-company-profile.pdf` & add download CTAs in About, Footer, Service pages & `llms.txt` | Completed | 2026-11-28 |
| SEO-16 | High | Display the 5 real factory machine photos (`01-VMC-CVM-800.webp` .. `05-LMW-LL-20T-L5.png`) in Machinery Showroom & `/services/*` for E-E-A-T | Completed | 2026-11-28 |

---

## Detailed Log

### SEO-01 — Remove Placeholder `sameAs` URLs & Dead `#` Social Links
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Removed bare platform homepage placeholder URLs (`facebook.com/`, `twitter.com/`, `instagram.com/`, `youtube.com/`, `linkedin.com/`) from `LD_JSON.sameAs` in `src/app/layout.tsx`.
  - Removed the 5 dead `href="#"` social anchor elements from the footer in `src/app/page.tsx`.

### SEO-02 — Keyword-Rich, Accessible Hero `<h1>`
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Updated the primary hero `<h1>` in `src/components/HeroSection.tsx` to `"Precision CNC & VMC Machining."` with location & certification subcopy (`"Perfection in Precision — ISO 9001 certified CNC turning, VMC milling & surface grinding in Coimbatore."`) and updated the hero badge to `"ISO 9001 CERTIFIED · COIMBATORE, INDIA"`.
  - Kept the primary `<h1>` slide accessible (`aria-hidden` no longer hides slide 0; `.hero-slide--primary` retains `visibility: visible` in `src/app/globals.css`).

### SEO-03 — `1200×630` Open Graph & Twitter `summary_large_image` Cards
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Added `src/app/opengraph-image.tsx` and `src/app/twitter-image.tsx` generating branded `1200×630` PNG social preview cards via `next/og`.
  - Updated `src/app/layout.tsx` to use `twitter.card: "summary_large_image"` and removed the undersized 111×118 logo override from OG/Twitter metadata.

### SEO-04 — Compliant Schema Logo, Square Favicon, Apple Icon & Web Manifest
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Generated square `public/greenmech-logo-512.png` (512×512 PNG) and referenced it in `LD_JSON.logo` (`ImageObject`) and `src/app/manifest.ts`.
  - Generated square `src/app/icon.png` (96×96), `src/app/apple-icon.png` (180×180), and replaced `src/app/favicon.ico` with a compliant square 48×48 ICO.
  - Added `src/app/manifest.ts` serving `/manifest.webmanifest`.

### SEO-05 — Image SEO & Asset Cleanup
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Renamed capability images to clean hyphenated slugs: `vmc-machining-coimbatore.png`, `surface-grinding-hmi.png`, `cnc-turning-machining.png`, `heavy-rough-milling.png`, `m1tr-dro-milling.png`.
  - Renamed `public/indus-value.jpeg` → `public/indus-valve.jpeg`.
  - Renamed all 39 `public/designportfolio/WhatsApp Image ...jpeg` files to `precision-machined-component-01.jpeg` through `precision-machined-component-39.jpeg`.
  - Updated `src/components/PortfolioSection.tsx` and `src/data/siteData.ts` so all 39 portfolio images remain in the SSR DOM (with `loading="lazy"` and CSS `hidden` until expanded) with descriptive, component-specific `alt` text.
  - Compressed `public/sfo-technologies.png` from 688 KB to 39.5 KB (94% reduction).
  - Removed unused Next.js starter SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).

### SEO-06 — Dedicated Service Landing Pages (`/services/[slug]`)
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Centralized site, capability, machinery, FAQ, and portfolio data in `src/data/siteData.ts`.
  - Added statically generated (`generateStaticParams`) pages in `src/app/services/[slug]/page.tsx` for:
    - `/services/vmc-machining`
    - `/services/surface-grinding`
    - `/services/cnc-turning`
    - `/services/heavy-rough-milling`
    - `/services/m1tr-machining`
  - Each page includes unique `generateMetadata`, canonical URL, `Service` + `BreadcrumbList` JSON-LD, filtered machine fleet cards, target industries, and sibling service links.
  - Added internal links from Capabilities cards and the Footer on `/` and updated `src/components/NavbarClient.tsx` to use Next.js `<Link href="/#...">` for smooth cross-page navigation.

### SEO-07 — NAP Consistency, SSR Hero Stats & Chinnavedampatti Geo Coordinates
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Updated `src/components/HeroSection.tsx` so SSR HTML renders real stat targets (`500+`, `26+`, `9+`) instead of `0`, aligning `PRECISION MACHINES` to `26+` to match the 26 total units in Machinery Showroom.
  - Exposed clickable `mailto:greenmechcbe@gmail.com` in both the Contact section and Footer of `src/app/page.tsx` to match JSON-LD and `llms.txt`.
  - Updated `CONTACT_INFO.geo` in `src/data/siteData.ts` (used by `src/app/layout.tsx`) to the exact verified Google Maps pin (`11.0508172, 76.9833319`) and added `hasMap` linking to the GreenMech Automation Google Maps listing.

### SEO-08 — Richer Structured Data, Homepage FAQ, `robots.ts`, `sitemap.ts` & `llms.txt`
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Added `hasOfferCatalog` to `LocalBusiness` JSON-LD in `src/app/layout.tsx` referencing all 5 service pages.
  - Added an on-page FAQ section (`#faq`) with native `<details>/<summary>` markup and matching `FAQPage` JSON-LD in `src/app/page.tsx`.
  - Updated `src/app/robots.ts` to disallow `/api/`.
  - Updated `src/app/sitemap.ts` to include `/` and all 5 `/services/*` URLs with a stable `lastModified` date (`2026-11-28`).
  - Updated `public/llms.txt` with all service page URLs and machine fleet summary.

### SEO-09 — Hero Font CSS Variables & Footer Heading Hierarchy
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Replaced literal font family strings (`'Bebas Neue'`, `'Rajdhani'`, `'Share Tech Mono'`) in `src/app/globals.css` with their `next/font/google` CSS variables (`var(--font-bebas-neue)`, `var(--font-rajdhani)`, `var(--font-share-tech-mono)`).
  - Updated footer section headings in `src/app/page.tsx` from `<h4>` to `<h3>` to eliminate heading level skips.

### SEO-10 — Shorten Service Page `<title>` Tags Under 60 Chars (`coreyhaines31/seo-audit`)
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Tightened all 5 `metaTitle` strings in `src/data/siteData.ts` so full rendered titles with ` | GreenMech Automation` stay between 45 and 53 characters (preventing SERP truncation).

### SEO-11 — Custom Branded 404 Recovery Page (`not-found.tsx`)
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Created `src/app/not-found.tsx` with `NavbarClient`, clear recovery actions (Homepage, Quote, Call), and links to all 5 `/services/[slug]` pages.

### SEO-12 — Visible Google Maps & Directions Links
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Added clickable `"View on Google Maps →"` / `"Directions on Google Maps →"` links using `CONTACT_INFO.googleMapsUrl` in the Contact Info Panel and Footer of `src/app/page.tsx` and in `public/llms.txt`.

### SEO-13 — Hero Canvas Offscreen Pausing & Mobile INP Optimization
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Added `IntersectionObserver` to `src/components/HeroSection.tsx` so the spark `<canvas>` pauses `requestAnimationFrame` when scrolled out of view and skips `ctx.shadowBlur` on viewports `< 768px`.

### SEO-14 — Schema Logo Compression & Static Asset Cache/Security Headers
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Compressed `public/greenmech-logo-512.png` from 238 KB to 64.5 KB (73% reduction).
  - Added `Cache-Control` for static images/PDFs (`/:all*(svg|jpg|jpeg|png|webp|ico|pdf)`), `Strict-Transport-Security`, and `Permissions-Policy` in `next.config.ts`.

### SEO-15 — Publish Company Profile PDF & Download CTAs
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Published `GREENMECH-AUTOMATION PROFILE 2025.pdf` to `public/greenmech-automation-company-profile.pdf` and added `"Company Profile (PDF) ↓"` download CTAs in the About section, Footer, all `/services/[slug]` pages, and `public/llms.txt`.

### SEO-16 — Display Original Factory Machine Photos for E-E-A-T
- **Status:** Completed (`2026-11-28`)
- **Changes Made:**
  - Wired the 5 existing machine photos (`01-VMC-CVM-800.webp`, `02-VMC-CVM-1160.webp`, `03-BFW-Model-BMV-70.webp`, `04-VMC-HURCO-VMX-42.png`, `05-LMW-LL-20T-L5.png`) into `MACHINERY_CATEGORIES` in `src/data/siteData.ts` and rendered them on the Machinery Showroom cards (`src/app/page.tsx`) and Dedicated Machine Fleet cards (`src/app/services/[slug]/page.tsx`).

---

## Follow-Up Items Requiring Owner Input
- **Real Social Media Profile URLs:** Updated (`2026-11-29`) — added official Facebook (`https://www.facebook.com/profile.php?id=61596884857047`) and Instagram (`https://www.instagram.com/greenmech.automation/`) profiles to `SOCIAL_LINKS`, `LD_JSON.sameAs`, Footer, and `public/llms.txt`. Additional profiles (LinkedIn, YouTube, IndiaMART) can be appended to `SOCIAL_LINKS` once available.
- **Exact Factory GPS Pin:** Completed (`2026-11-28`) — verified from Google Maps (`11.0508172, 76.9833319`) and added `hasMap` to `LocalBusiness` JSON-LD.
- **Google Search Console & Branded Email:** Verify `greenmech.in` in Google Search Console (DNS or meta tag), submit `https://greenmech.in/sitemap.xml`, and consider transitioning from Gmail to a domain email (e.g., `sales@greenmech.in`).
