# Performance Audit — Mrunal Bhavsar Portfolio

> **Audit Scope:** Phase 1 Baseline Audit (read-only)  
> **Repository:** `/home/avoxb/Documents/Codes/port aaloo/mrunal-portfolio-main`  
> **Baseline Captured:** 2026-12-30

---

## 1. Detected Tech Stack

| Layer | Detected | Notes |
| --- | --- | --- |
| **Framework** | React `^19.0.0` / React DOM `^19.0.0` | Client-side SPA (`StrictMode` root in `src/main.jsx`) |
| **Build Tool / Bundler** | Vite `^6.1.0` (Rollup under the hood) | `@vitejs/plugin-react` `^4.3.4`; default `vite.config.js` with no `manualChunks` or custom build config |
| **Module Format** | ESM (`"type": "module"`) | Standard Vite ES module build |
| **Styling** | Vanilla CSS (`src/styles/variables.css`, `src/styles/global.css`, per-component `.css`) | No Tailwind, Sass, or CSS-in-JS |
| **Animation / Graphics** | `motion` `^15.0.3` (`motion/react`), `ogl` `^1.0.11` (WebGL) | `gsap` `^3.15.1` is listed in `package.json` but unused |
| **Icons** | Inline SVG components (`src/components/Contact.jsx`, etc.) | `@hugeicons/core-free-icons` & `@hugeicons/react` listed in `package.json` but unused |
| **Typography** | Google Fonts: `Plus Jakarta Sans` (`wght@400;500;600;700;800`) | Preconnected in `index.html`; `font-weight: 400..800` used across CSS |
| **Hosting / Headers** | Static SPA (`public/_headers` present for Netlify/Cloudflare-style hosts) | No `vercel.json`, `netlify.toml`, or `firebase.json` |
| **Backend / Database / API** | **None** | Pure static portfolio; zero `fetch()`, `axios`, WebSocket, SSE, or DB calls |

---

## 2. Folder Structure & Key File Sizes

### `src/` (~185 KB total across 40 files)

| Path | Size | Role |
| --- | --- | --- |
| `src/main.jsx` | 270 B | React root mount, imports `variables.css`, `global.css`, `App` |
| `src/App.jsx` | 1.3 KB | Top-level layout composing all sections eagerly (no `React.lazy` or `ErrorBoundary`) |
| `src/data/portfolioData.js` | 6.0 KB | Centralized static portfolio content |
| `src/hooks/useCardTilt.js` | 1.4 KB | Desktop-only card tilt effect (respects `prefers-reduced-motion`) |
| `src/hooks/useReveal.js` | 768 B | Intersection-based reveal hook (respects `prefers-reduced-motion`) |
| `src/styles/variables.css` | 2.4 KB | Design tokens / CSS custom properties |
| `src/styles/global.css` | 7.6 KB | Global resets, typography, utility styles |
| `src/components/FlexCarousel.jsx` | **41 KB** | Largest source file; WebGL carousel using `ogl` (`1,280` lines) |
| `src/components/FlexCarousel.css` | 2.4 KB | Carousel styles |
| `src/components/DecryptedText.jsx` | **18 KB** | Text scramble animation (`motion/react`) |
| `src/components/TargetCursor.jsx` | **13 KB** | Custom interactive cursor (CSS: 734 B) |
| `src/components/Education.jsx` | **12 KB** | Education & Infosys internship section (`motion/react`, `AgentRelay`, `TrueFocus`; CSS: 9.8 KB) |
| `src/components/RotatingText.jsx` | **11 KB** | Hero rotating text (`motion/react`; CSS: 777 B) |
| `src/components/FloatingGlassStage.jsx` | 9.1 KB | Scroll-linked 3D floating glass background stage (CSS: 5.1 KB) |
| `src/components/Contact.jsx` | 8.1 KB | Contact section + `SocialIcon` export (CSS: 7.3 KB) |
| `src/components/AgentRelay.jsx` | 7.6 KB | Animated relay component inside `Education` (CSS: 4.6 KB) |
| `src/components/Skills.jsx` | 7.0 KB | Skills section hosting `FlexCarousel` (CSS: 1.5 KB) |
| `src/components/TrueFocus.jsx` | 6.8 KB | Word focus animation (`motion/react`; CSS: 1.8 KB) |
| `src/components/Hero.jsx` | 5.6 KB | Above-the-fold hero section (CSS: 4.8 KB) |
| `src/components/Navbar.jsx` | 5.4 KB | Navigation bar (CSS: 8.5 KB) |
| `src/components/Projects.jsx` | 3.3 KB | Projects section (CSS: 4.2 KB) |
| `src/components/About.jsx` | 3.0 KB | About section using `DecryptedText` (CSS: 2.8 KB) |
| `src/components/Footer.jsx` | 2.4 KB | Footer reusing `SocialIcon` from `Contact` (CSS: 2.6 KB) |
| `src/components/LoadingScreen.jsx` | 1.8 KB | Blocking 1.55 s intro overlay using `LiquidGlass` (CSS: 2.5 KB) |
| `src/components/LiquidGlass.jsx` | 919 B | Decorative glass orbs for `LoadingScreen` (CSS: 5.0 KB) |

Every component in `src/components/` is imported in the active component graph (zero orphaned `.jsx` files).

### `public/` (~498 KB total)

| File | Size | Referenced? |
| --- | --- | --- |
| `public/certificates/infosys-certificate.pdf` | 209,672 B (~205 KB) | **Yes** — `src/data/portfolioData.js:99` |
| `public/segmented.js` | 152,568 B (~149 KB) | **No** — 0 references in `src/` or `index.html` |
| `public/copy.js` | 146,871 B (~144 KB) | **No** — 0 references in `src/` or `index.html` |
| `public/_headers` | 310 B | Host header/caching config (added concurrently during audit) |

### `dist/` (Baseline Build Snapshot)

| File | Raw Size | Gzip Size |
| --- | --- | --- |
| `dist/index.html` | 856 B | — |
| `dist/assets/index-A12Rkkto.js` | **504,265 B (~493 KB / >500 kB decimal)** | 166,481 B (~163 KB) |
| `dist/assets/index-C92Lboug.css` | 57,832 B (~57 KB) | 11,985 B (~12 KB) |
| `dist/assets/layout-fetched-BT0ZE5Ue.js` | 39,364 B (~39 KB) | 12,558 B (~13 KB) |
| `dist/assets/drag-measure-DhFhDvDl.js` | 15,518 B (~16 KB) | 5,578 B (~5.5 KB) |
| `dist/assets/measure-BGcKg4UR.js` | 3,134 B (~3.1 KB) | 1,383 B (~1.4 KB) |
| `dist/certificates/infosys-certificate.pdf` | 209,672 B (~205 KB) | — |
| `dist/segmented.js` | 152,568 B (~149 KB) | — |
| `dist/copy.js` | 146,871 B (~144 KB) | — |

---

## 3. Dependency & Public Asset Usage Check

### `package.json` Dependencies

| Package | Version | Status | Evidence |
| --- | --- | --- | --- |
| `react` | `^19.0.0` | **Used** | Core runtime across all components |
| `react-dom` | `^19.0.0` | **Used** | `src/main.jsx` (`createRoot`) |
| `motion` | `^15.0.3` | **Used** | `DecryptedText.jsx`, `Education.jsx`, `RotatingText.jsx`, `TrueFocus.jsx` (`motion/react`) |
| `ogl` | `^1.0.11` | **Used** | `FlexCarousel.jsx` (`Renderer, Program, Mesh, Triangle, Plane, Texture, RenderTarget`) |
| `gsap` | `^3.15.1` | **Unused** | 0 imports in `src/` |
| `@hugeicons/react` | `^1.1.11` | **Unused** | 0 imports in `src/` |
| `@hugeicons/core-free-icons` | `^4.5.2` | **Unused** | 0 imports in `src/` |

### `public/` Assets

| Asset | Size | Status | Notes |
| --- | --- | --- | --- |
| `public/copy.js` | 144 KB | **Unused** | Standalone "Sakuga Impact Frame Copy Pill" script; not referenced anywhere; copied needlessly into `dist/` |
| `public/segmented.js` | 149 KB | **Unused** | Standalone "Sakuga Flash-Step Segmented Bar" script; not referenced anywhere; copied needlessly into `dist/` |
| `public/certificates/infosys-certificate.pdf` | 205 KB | **Used** | Linked from `src/data/portfolioData.js:99` (`certificateUrl: '/certificates/infosys-certificate.pdf'`) |

Removing `public/copy.js` and `public/segmented.js` trims **~293 KB (299,439 B)** from deployed `dist/` artifacts immediately.

---

## 4. Baseline Bundle Analysis

- **Total JS in `dist/assets/`:** `562,281 B` raw (~549 KB) / `186,000 B` gzip (~182 KB).
- **Single-entry chunk warning:** `dist/assets/index-A12Rkkto.js` is `504,265 B` raw (**504.27 kB**), crossing Vite's default `chunkSizeWarningLimit` of **500 kB**.
- **Root causes of the monolithic entry chunk:**
  1. `App.jsx` statically imports all above-the-fold and below-the-fold sections (`About`, `Education`, `Skills`, `Projects`, `Contact`, `Footer`).
  2. `FlexCarousel.jsx` (41 KB source) pulls all of `ogl` directly into the main entry chunk, even though it sits inside the below-the-fold `Skills` section.
  3. `motion` (`motion/react`) is bundled directly into the main chunk alongside React 19 and React DOM, with no `manualChunks` vendor separation in `vite.config.js`.
  4. `LoadingScreen.jsx` blocks initial visual reveal for `1550 ms` (`1050 ms` hold + `500 ms` exit), inflating perceived LCP/FCP regardless of how fast the bundle loads.
- **Note on extra chunks:** `layout-fetched-*.js` (39 KB), `drag-measure-*.js` (16 KB), and `measure-*.js` (3.1 KB) are automatically emitted internal chunks from `motion` v15.

---

## 5. Identified Bottlenecks (Phases 2–5)

### Phase 2 — Code Splitting & Lazy Loading
1. **Eager below-the-fold sections in `src/App.jsx`:** Wrap `About`, `Education`, `Skills`, `Projects`, `Contact`, and `Footer` (or heavy subtrees like `FlexCarousel` inside `Skills.jsx`) in `React.lazy` + `Suspense` so `ogl` and non-critical section code defer off the critical path.
2. **Missing `ErrorBoundary`:** Wrap lazy/WebGL subtrees (especially `FlexCarousel` and main app content) in a React `ErrorBoundary` with a clean fallback so chunk-load or WebGL errors cannot crash the entire SPA.
3. **Heavy WebGL defaults in `FlexCarousel.jsx`:** Contains 12 unused Unsplash `DEFAULT_ITEMS` URLs (`https://images.unsplash.com/...`) that should only be kept if actually needed, and WebGL initialization runs immediately on mount when rendered.

### Phase 3 — Dead Code, Unused Dependencies & Assets
1. **Unused npm dependencies:** Remove `gsap`, `@hugeicons/react`, and `@hugeicons/core-free-icons` from `package.json` / `package-lock.json` to shrink install size and dependency surface.
2. **Unused `public/` scripts:** Delete `public/copy.js` (144 KB) and `public/segmented.js` (149 KB) to cut ~293 KB from `dist/`.
3. **Google Fonts weight audit:** `index.html` requests `Plus Jakarta Sans` weights `400;500;600;700;800`. CSS across `src/` uses `400` (`FlexCarousel.css`), `500`, `600`, `700`, and `800`. Verify whether `400` is genuinely needed (used only once in `FlexCarousel.css:58`) and consider keeping only necessary weights or ensuring `font-display: swap` remains explicit.
4. **Blocking `LoadingScreen.jsx`:** Consider shortening or eliminating the artificial `1550 ms` timer (`no-scroll` + overlay) to improve perceived load and LCP.

### Phase 4 — Build Config & Chunk Splitting
1. **No `manualChunks` in `vite.config.js`:** Add Rollup `output.manualChunks` to isolate `react`/`react-dom`, `motion`, and `ogl` into independently cacheable vendor chunks, eliminating the >500 kB single-chunk warning and maximizing long-term browser cache hits across deploys.
2. **Verify `chunkSizeWarningLimit` & production sourcemaps/minification:** Confirm clean build output with zero warnings after splitting.

### Phase 5 — Caching Headers, Web Vitals & Resilience
1. **Caching & security headers (`public/_headers`):** Ensure immutable long-term caching on `/assets/*` (`max-age=31536000, immutable`), revalidation on `/` and `/index.html` (`no-cache, must-revalidate`), sensible TTL on `/certificates/*`, and baseline security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy`). *(Note: a `public/_headers` file appeared during this audit; verify completeness and host compatibility.)*
2. **Core Web Vitals observability:** No `web-vitals` or `PerformanceObserver` instrumentation currently exists. Add lightweight optional reporting or dev-mode logging for LCP, CLS, INP, and FCP if desired.
3. **Error handling:** No `ErrorBoundary` or `componentDidCatch` exists anywhere in `src/`.

### Not Applicable (N/A)
- **Backend / Database / ORM query optimization:** N/A — no backend or database.
- **API calls / caching / deduplication / retry logic:** N/A — zero `fetch`/`axios`/WebSocket requests.
- **Server-side rendering (SSR) / Edge caching:** N/A — pure static Vite SPA.
- **Search / debouncing / pagination / virtualized lists:** N/A — small static datasets (3 projects, 4 education items, 5 skills).
- **AI / LLM streaming or token optimization:** N/A — no AI integration.

---

## Implementation Summary (Updated After All Phases)

All 5 phases completed with zero design/copy changes and zero build warnings/errors (`vite build` in `12.31s`).

### Before vs After (Production Build)

| Metric | Before | After | Change |
| --- | --- | --- | --- |
| Initial entry JS (`index-*.js`) | `504.27 kB` (`166.91 kB` gz) | `30.39 kB` (`11.10 kB` gz) | **-94%** |
| Critical entry CSS (`index-*.css`) | `57.83 kB` (`12.01 kB` gz) | `27.71 kB` (`6.65 kB` gz) | **-52%** |
| Unused `public/` assets | `copy.js` (144 KB) + `segmented.js` (149 KB) | Removed | **-293 KB** |
| Unused npm packages | `gsap`, `@hugeicons/react`, `@hugeicons/core-free-icons` | Uninstalled | **-3 deps** |
| Build warnings (>500 kB chunk) | 1 warning | **0 warnings** | Resolved |

### Split Vendor & Section Chunks

- `vendor-react`: `223.06 kB` (`69.18 kB` gz)
- `vendor-motion`: `179.49 kB` (`63.44 kB` gz)
- `vendor-ogl`: `54.08 kB` (`15.11 kB` gz)
- Lazy section chunks: `About` (`10.67 kB`), `Education` (`14.32 kB`), `Skills` (`28.68 kB`), `Projects` (`2.18 kB`), `Contact` (`5.39 kB`), `Footer` (`1.64 kB`), `TargetCursor` (`6.61 kB`, desktop hover devices only)

### Files Modified / Created / Removed

- **Created:** `PERFORMANCE_AUDIT.md`, `public/_headers`, `src/utils/webVitals.js`, `src/components/ErrorBoundary.jsx`
- **Modified:** `src/App.jsx`, `src/main.jsx`, `index.html`, `vite.config.js`, `package.json`, `package-lock.json`, `src/components/FloatingGlassStage.jsx`, `src/components/About.jsx`, `src/components/Education.jsx`, `src/components/Projects.jsx`, `src/components/Contact.jsx`, `src/components/Footer.jsx`
- **Removed (0 references):** `public/copy.js`, `public/segmented.js`, `src/hooks/useCardTilt.js`

### Checklist (Completed vs Skipped)

| # | Item | Status | Notes |
| --- | --- | --- | --- |
| 1–3 | Phase 1 Audit & `PERFORMANCE_AUDIT.md` | Completed | Full stack, deps, assets, and bundle audited |
| 4 | Skeleton loading / zero-CLS placeholders | Completed | `SectionFallback` placeholders added in `src/App.jsx` |
| 5 | WebP/AVIF images | Skipped (N/A) | No local raster images (`public/` only has PDF certificate) |
| 6 | Lazy-load below-the-fold sections & desktop-only cursor | Completed | `React.lazy` + `Suspense`; `TargetCursor` gated behind `(hover: hover) and (pointer: fine)` |
| 7 | Debounce search/autocomplete | Skipped (N/A) | No search or autocomplete inputs exist |
| 8–9 | Paginate / virtualize large lists | Skipped (N/A) | Static small datasets (3 projects, 4 education, 5 skills) |
| 10 | Code-splitting / dynamic imports | Completed | Section-level lazy imports + `manualChunks` vendor splitting |
| 11 | Prevent unnecessary re-renders | Completed | `React.memo` & `useCallback` on key components/handlers |
| 12 | Self-host fonts / limit weights / `display=swap` | Partial | Kept `display=swap` and verified all 5 weights (`400–800`) are used in CSS; self-hosting optional manual step |
| 13 | Defer third-party scripts | Skipped (N/A) | No third-party analytics/chat/ad scripts exist |
| 14 | Optimistic UI updates | Skipped (N/A) | No mutating server actions (clipboard copy is already instant) |
| 15 | Remove unused deps & imports | Completed | Uninstalled `gsap`, `@hugeicons/react`, `@hugeicons/core-free-icons`; deleted `copy.js`, `segmented.js`, `useCardTilt.js` |
| 16–18 | Compression, caching headers, CDN-ready | Completed | `public/_headers` added; Brotli/Gzip enabled automatically on Netlify/Cloudflare Pages/Vercel |
| 19–20 | Parallel API / dedupe / cache | Skipped (N/A) | Zero `fetch`/`axios`/API calls in repo |
| 21 | `preconnect` & `dns-prefetch` | Completed | Added `dns-prefetch` alongside `preconnect` for Google Fonts in `index.html` |
| 22–30 | Phase 4 Backend & DB (items 19–27) | Skipped (N/A) | Pure client-side static Vite SPA; no backend, DB, Redis, queue, LLM, or SSR |
| 31 | Web Vitals tracking (LCP, CLS, INP, FCP, TTFB) | Completed | Zero-dependency `src/utils/webVitals.js` scheduled lazily in `src/main.jsx` |
| 32 | Error handling (`ErrorBoundary`) | Completed | `src/components/ErrorBoundary.jsx` wraps `<App />` |
| 33 | Slow network / CLS / responsive check | Completed | Verified on `http://localhost:5173/` across desktop & mobile |

### Manual Steps (Optional, When Deploying)

- **Hosting & Brotli/Gzip:** Deploy `dist/` to Netlify or Cloudflare Pages to apply `public/_headers` automatically with Brotli/Gzip compression. (For Vercel, mirror the same headers in `vercel.json`.)
- **Self-hosted fonts (optional):** Download `Plus Jakarta Sans` `.woff2` variable font into `public/fonts/` if you want zero external Google Fonts requests.
- **Analytics hook (optional):** Pass an `onReport` callback to `initWebVitals({ onReport })` in `src/main.jsx` once analytics is added.
