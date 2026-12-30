# PROJECT HANDOVER — Tera Boulanger Phuket

> **Last updated:** 2026-12-24
> **Audit method:** direct read of every source file under `src/`, `public/`, and all root config files; `npm run build` and `npm run lint` executed successfully.
> **Build status:** ✅ `next build` passes (Next.js 16.3.8, Turbopack). 16 static routes generated.
> **Confidence:** Every statement below is backed by an actual file path. Verified facts are marked **[Verified]**; inferences are marked **[Inference]**.

---

## 1. Project Overview

| Item | Value | Evidence |
| --- | --- | --- |
| Project name | `teraboulanger-phuket` | `package.json` `name` **[Verified]** |
| Type | Marketing / brand & business-information website (NOT e-commerce) | `package.json`, all pages are informational **[Verified]** |
| Purpose | Present Tera Boulanger — a French-inspired artisan bakery & café in Phuket, Thailand — with a premium editorial design | `src/app/layout.tsx` metadata, page content **[Verified]** |
| Target users | Local customers, tourists, wholesale / business partners, event organisers in Phuket | Page copy (`/contact`, `/findus`, `/whatsnews`) **[Verified]** |
| Current stage | **Multi-page frontend build — substantially progressed.** All primary pages exist; several routes still point to non-existent pages; most business content (contact details, menu pricing, branch addresses, partners, events) is placeholder/demo data. | Route inventory + data files **[Verified]** |

### Business activities the website supports

- Laminated-dough croissants and viennoiserie.
- Cakes, cookies, and assorted pastries.
- Coffee and beverages.
- Artisan breads (sourdough, brioche, shokupan, baguette).
- Customized croissants on request.
- Wholesale bakery services.
- Daily breakfast supplies for businesses.
- Event snack boxes / catering.
- Delivery services.
- Shop promotions and special events.
- Weekly pop-up markets and temporary events around Phuket.

> The website is a **branding, marketing, and business-information platform**. There is no shopping cart, checkout, payment, or online ordering. **[Verified]** — no commerce code anywhere in `src/`.

---

## 2. Business Background and Website Goals

Tera Boulanger is a croissant and café brand in Phuket, Thailand. The website exists to:

1. **Brand and market** the bakery — showcase craft, ingredients, and the "French-inspired, made in Phuket" identity.
2. **Provide business information** — store locations, opening hours, contact channels, and wholesale/contact entry points.
3. **Announce activity** — new menu items, promotions, seasonal collections, weekly market appearances, and temporary events.
4. **Drive visits and enquiries** — "Visit Us", "Get Directions", contact form, and wholesale enquiry CTAs.

It is **not** an e-commerce site. There is no transactional functionality.

---

## 3. Technology Stack

Verified from `package.json` and a successful `npm run build`.

| Layer | Choice | Version | Purpose |
| --- | --- | --- | --- |
| Framework | Next.js (App Router, Turbopack) | `16.3.8` | Routing, rendering, build, metadata, image optimization |
| UI library | React / React DOM | `19.2.8` | Component runtime |
| Language | TypeScript | `^5` | Strict-mode typed source |
| Styling | Tailwind CSS | `^4` | Utility-first via `@import "tailwindcss"` + `@theme inline` tokens |
| Tailwind bridge | `@tailwindcss/postcss` | `^4` | PostCSS integration (`postcss.config.mjs`) |
| Animations | `motion` (Motion One for React) | `^12` | `motion/react` — reveal, stagger, page transitions, layout animations |
| Linting | ESLint + `eslint-config-next` | `^9` / `16.3.8` | Core Web Vitals + TS rules |
| React Compiler | `babel-plugin-react-compiler` | `1.0.0` | Enabled via `reactCompiler: true` in `next.config.ts` |
| Fonts | `next/font/google` (Playfair Display, Inter) | bundled | Headings (`--font-didot`), body (`--font-adman`) |
| Types | `@types/node`, `@types/react`, `@types/react-dom` | `^20` / `^19` | TypeScript types |

### Not present (important negative facts) — confirmed by `Grep` over `src/`

- **No database / ORM** (no Prisma, Drizzle, MySQL, Postgres, Supabase).
- **No API routes** (`src/app/api/**` does not exist).
- **No Server Actions** (`"use server"` not present).
- **No authentication or authorization**.
- **No test framework or test files** (`**/*.{test,spec}.*` → none).
- **No `.env*` files** (`.gitignore` excludes them; no env vars referenced).
- **No `middleware.ts`**.
- **No state-management library** — only local React state + Theme Context.
- **No e-commerce / cart / payment** code.

Runtime toolchain on this machine: Node `v20.19.5`, npm `11.13.0`. **[Verified]**

---

## 4. Project Architecture and Directory Structure

```
teraboulanger-phuket/
├─ AGENTS.md                 # Workspace rule: "This is NOT the Next.js you know"
├─ CLAUDE.md                 # "@AGENTS.md"
├─ README.md                 # Untouched create-next-app boilerplate
├─ eslint.config.mjs         # flat config: next core-web-vitals + typescript
├─ next.config.ts            # reactCompiler: true; images.remotePatterns: images.unsplash.com
├─ postcss.config.mjs        # @tailwindcss/postcss
├─ tsconfig.json             # strict; path alias @/* -> ./src/*
├─ PROJECT_HANDOVER.md       # this document
├─ public/
│  ├─ Brand_Identity/
│  │  ├─ Key_Visual/         # 01..11 illustrations + Tera_Phuket_Yellow_Building + visit_store_storefront.jpg
│  │  ├─ Logo/               # logo_symbol_orange, master_logo_{black,cream,orange}
│  │  └─ Tera_Pattern/       # 12_pattern_light, 13_pattern_orange
│  └─ images/
│     ├─ menu/               # stock product photography (temporary)
│     └─ partners/           # stock partner/storefront photography (temporary)
└─ src/
   ├─ app/
   │  ├─ layout.tsx          # Root layout: fonts, metadata, theme, chrome, MotionProvider
   │  ├─ page.tsx            # Home page
   │  ├─ globals.css         # Tailwind import + semantic token design system
   │  ├─ robots.ts           # /robots.txt
   │  ├─ sitemap.ts          # /sitemap.xml (currently only / and /findus)
   │  ├─ about/page.tsx
   │  ├─ our-story/page.tsx  # redirects to /about#our-story
   │  ├─ contact/page.tsx
   │  ├─ findus/page.tsx     # revalidate = 3600
   │  ├─ whatsnews/page.tsx  # revalidate = 3600
   │  └─ menu/
   │     ├─ layout.tsx
   │     ├─ page.tsx
   │     ├─ croissants/page.tsx
   │     ├─ pastries/page.tsx
   │     ├─ cakes/page.tsx
   │     └─ beverages/page.tsx
   ├─ components/
   │  ├─ ThemeProvider.tsx      # Theme context + anti-FOUC init script
   │  ├─ ThemeToggle.tsx
   │  ├─ AnnouncementBar.tsx
   │  ├─ Navbar.tsx
   │  ├─ Footer.tsx
   │  ├─ Hero.tsx
   │  ├─ BrandIntro.tsx
   │  ├─ SignatureProducts.tsx
   │  ├─ CraftIngredients.tsx
   │  ├─ VisitStore.tsx
   │  ├─ PartnersSection.tsx
   │  ├─ TestimonialsSection.tsx
   │  ├─ MenuHero.tsx
   │  ├─ CategoryNav.tsx
   │  ├─ MenuGrid.tsx
   │  ├─ MenuCategoryPage.tsx
   │  ├─ ContactMessageForm.tsx
   │  ├─ ContactScrollCue.tsx
   │  ├─ about/                 # 8 section components for the About page
   │  ├─ findus/                # FindUsHero, WeeklyMarkets, Events, MarketCard, FindUsClosing
   │  ├─ whatsnews/             # NewsHero, FeaturedNews, SeasonalCollections, LatestNews, UpcomingEventsPreview, SocialUpdates, NewsCTA
   │  ├─ animations/            # MotionProvider, PageTransition, Reveal, StaggerContainer, StaggerItem, ImageReveal, TextReveal
   │  └─ navigation/            # AnimatedNavLink, ActiveUnderline
   └─ lib/
      ├─ theme.ts
      ├─ motion-presets.ts
      ├─ menu-config.ts
      ├─ menu-category-config.ts
      ├─ news-config.ts
      ├─ events-config.ts
      ├─ markets-config.ts
      ├─ store-config.ts
      ├─ partners-config.ts
      └─ testimonials-config.ts
```

### Architecture principles

- **Frontend-only, mostly static-rendered.** Most pages are prerendered as static content (`○ (Static)`). `/findus` and `/whatsnews` use `revalidate = 3600` (1 hour) so date-driven content (events, markets, seasonal collections) stays fresh without a rebuild.
- **Rendering model:** Pages and data-loading modules are Server Components; interactive UI (Navbar, Footer, carousels, filters, forms, theme) are Client Components marked `"use client"`.
- **Composition:** `app/layout.tsx` wraps everything in `ThemeProvider → MotionProvider → AnnouncementBar → Navbar → main(PageTransition → children) → Footer`.
- **Styling:** a single semantic token system in `globals.css` (see §5). Components use semantic Tailwind utilities (`bg-bg`, `text-text`, `text-muted`, `text-brand`, `bg-surface`, `border-border`, `bg-inverse`…), never hardcoded theme colors.
- **Communication:** components communicate only via props and the Theme Context. No network calls except `next/image` fetching `images.unsplash.com` at runtime.

---

## 5. Brand Identity and Design Guidelines

### Official brand assets

All official brand artwork lives in `public/Brand_Identity/`:

- **Logos** (`Logo/`): `master_logo_orange.png` (primary, used in Navbar & Footer), `master_logo_black.png`, `master_logo_cream.png`, `logo_symbol_orange.png` (symbol mark, used as favicon and fallback).
- **Key visuals** (`Key_Visual/`): `01_vase_flowers`, `02_phoenix`, `03_cherub`, `04_woman_shell`, `05_woman_blue_skirt`, `06_ornate_mirror`, `07_sun_crown`, `08_cloud_panel`, `09_croissant`, `10_building_green`, `11_building_gold`, `Tera_Phuket_Yellow_Building`, `visit_store_storefront.jpg`.
- **Patterns** (`Tera_Pattern/`): `12_pattern_light`, `13_pattern_orange`. **Note:** these pattern files are present but **not currently referenced** anywhere in `src/` **[Verified]**.

### Color system (semantic tokens — `src/app/globals.css`)

Immutable brand palette:

| Token | Value |
| --- | --- |
| `--cream` | `#fff1cc` |
| `--orange` | `#f77908` |
| `--black` | `#000000` |

| Semantic token | Light mode | Dark mode |
| --- | --- | --- |
| `--bg` (canvas) | warm cream `#fbf4e5` | black `#000000` |
| `--surface` | `#f6eddb` | `#0e0e0e` |
| `--surface-alt` | `#fffaf0` | `#171717` |
| `--text` | black `#000` | cream `#fff1cc` |
| `--text-muted` | `rgba(0,0,0,0.68)` | `rgba(255,241,204,0.72)` |
| `--brand` (accent) | orange `#f77908` | orange `#f77908` |
| `--brand-hover` | `#e06a00` | `#ff8a22` |
| `--brand-contrast` | black | black |
| `--border` | `rgba(0,0,0,0.14)` | `rgba(255,241,204,0.16)` |

**Default mode is dark.** `ThemeProvider` is mounted with `defaultMode="dark"` (`layout.tsx`). An inline `ThemeInitScript` in `<head>` applies the persisted (or system) theme before first paint to avoid FOUC.

### Typography

- **Headings:** Playfair Display (`--font-didot`) → `font-serif`. Weights 400–700.
- **Body:** Inter (`--font-adman`) → `font-sans`. Weights 300–600.
- Editorial style: large serif display type, generous whitespace, hairline borders, rounded-full CTAs, uppercase tracked eyebrows.

### Project-wide design requirements (must be preserved)

1. Follow the official brand book and assets inside `public/Brand_Identity/Key_Visual`.
2. Maintain the warm cream-and-orange identity.
3. Support **both light and dark modes**; default to dark.
4. Ensure text, backgrounds, borders, and other elements have appropriate contrast in both themes — use semantic tokens, never hardcode theme colors.
5. Preserve the original logo colors across themes (the orange master logo is used in both modes).
6. Every page must be responsive across desktop, tablet, and mobile.
7. Maintain consistent typography, spacing, image treatments, and visual hierarchy.
8. Use reusable components wherever appropriate.
9. Avoid introducing unnecessary design changes to existing completed pages.
10. The site should maintain a **premium bakery and café** aesthetic.

---

## 6. Website Sitemap and Page Overview

### Existing routes (verified by `next build`)

| Route | Status | Page file |
| --- | --- | --- |
| `/` | ✅ Exists | `src/app/page.tsx` |
| `/about` | ✅ Exists | `src/app/about/page.tsx` |
| `/our-story` | ✅ Exists (**redirects to `/about#our-story`**) | `src/app/our-story/page.tsx` |
| `/contact` | ✅ Exists | `src/app/contact/page.tsx` |
| `/findus` | ✅ Exists (revalidate 1h) | `src/app/findus/page.tsx` |
| `/menu` | ✅ Exists | `src/app/menu/page.tsx` |
| `/menu/croissants` | ✅ Exists | `src/app/menu/croissants/page.tsx` |
| `/menu/pastries` | ✅ Exists | `src/app/menu/pastries/page.tsx` |
| `/menu/cakes` | ✅ Exists | `src/app/menu/cakes/page.tsx` |
| `/menu/beverages` | ✅ Exists | `src/app/menu/beverages/page.tsx` |
| `/whatsnews` | ✅ Exists (revalidate 1h) | `src/app/whatsnews/page.tsx` |

### Missing routes that are **linked from the UI** (cause 404s) **[Verified]**

| Route | Linked from | Impact |
| --- | --- | --- |
| `/wholesale` | Navbar (`Navbar.tsx` L15) | Main nav item → 404 |
| `/privacy` | Footer `LEGAL_LINKS` | 404 |
| `/terms` | Footer `LEGAL_LINKS` | 404 |
| `/cookies` | Footer `LEGAL_LINKS` | 404 |

### Broken anchor links (href target exists but anchor does not) **[Verified]**

Footer `MENU_LINKS` (`Footer.tsx` L18–25) point to:

- `/menu#bread`, `/menu#viennoiserie`, `/menu#pastries`, `/menu#cakes`, `/menu#seasonal`, `/menu#catering`

The actual menu section IDs are `Croissant`, `Pastry`, `Cake`, `Beverage` (from `MENU_CONFIG.sections` in `menu-config.ts`). **None of the footer anchors match**, so they scroll to the top of the menu page rather than a section.

---

## 7. Detailed Implementation Status

Legend: **✅ Completed** (verified working) · **🟡 Partially completed** · **🔴 Not started / missing** · **⚠ Known issue**

### 7.1 Homepage (`/`) — 🟡 Mostly complete

**File:** `src/app/page.tsx`
**Sections composed:** `Hero → BrandIntro → SignatureProducts → CraftIngredients`

| Section | Status | Notes |
| --- | --- | --- |
| `Hero` | 🟡 | Manual slideshow (4 Unsplash slides), prev/next + dots + keyboard. No auto-advance (intentional). CTAs point to `/menu` and `/contact` (both exist). Images are Unsplash placeholders. |
| `BrandIntro` | ✅ | 3-column asymmetric photo collage + phoenix key visual + philosophy copy. CTA → `/our-story` (redirects to `/about#our-story`). |
| `SignatureProducts` | ⚠ | Horizontal scroll carousel, arrows appear only when scrollable. **Duplicate content:** products with `id` 5 and 6 are both "Croissant Waffle" with identical text & image (different ids, so no React key error, but the same product renders twice). Images are Unsplash placeholders. |
| `CraftIngredients` | ✅ | Editorial 1+2 photo collage + craft copy. CTA → `/about#our-craft` (anchor exists in `about/ArtBehindCreations.tsx`). |

**Homepage overall:** structure and interactions are complete; photography is placeholder; one duplicate product card needs cleanup.

### 7.2 About page (`/about`) — 🟡 Complete structure, demo content

**File:** `src/app/about/page.tsx`
**Sections:** `AboutHero → OurStory → OurPhilosophy → WhatWeDo → ArtBehindCreations → TeraExperience → OurCommunity → VisitTera`

- All 8 section components exist under `src/components/about/`.
- Key deep-links resolve: `#our-story` (`OurStory.tsx` L61), `#our-craft` (`ArtBehindCreations.tsx` L39).
- Content is intentionally generic/placeholder pending owner confirmation (founder dates, milestones noted as missing in component comments).
- **Status:** structure complete; copy needs real business content.

### 7.3 Our Story route (`/our-story`) — ✅ Implemented as redirect

**File:** `src/app/our-story/page.tsx`
Uses `redirect("/about#our-story")` from `next/navigation`. Resolves correctly to the About page's story section.

### 7.4 Menu page (`/menu`) + sub-pages — 🟡 Complete structure, placeholder data

**Files:** `src/app/menu/page.tsx`, `src/app/menu/layout.tsx`, `src/app/menu/{croissants,pastries,cakes,beverages}/page.tsx`

Main menu page sections: `MenuHero → CategoryNav → MenuGrid → VisitStore`.

- `CategoryNav` (`CategoryNav.tsx`): sticky horizontal category filter (All, Croissant, Pastry, Cake, Beverage) with active-underline animation.
- `MenuGrid` (`MenuGrid.tsx`): renders sections from `MENU_CONFIG`; each section `id` becomes the section's DOM id.
- Sub-pages share `MenuCategoryPage.tsx` (hero + breadcrumbs + editorial grid + coffee-promotion band), fed by `menu-category-config.ts`.

**Data:** 12 menu items across 4 categories in `menu-config.ts`. Names, descriptions, and prices are placeholder ("120.-", etc.); photography is stock in `public/images/menu/`.
**Status:** structure and filtering complete; menu content and photography are placeholders.

### 7.5 Contact page (`/contact`) — 🟡 UI complete, form not wired

**File:** `src/app/contact/page.tsx`

Sections: hero → contact-information (3 channels) → business-enquiries + message form → `VisitStore` → Instagram gallery.

- `ContactMessageForm` (`ContactMessageForm.tsx`): renders name, email, enquiry-type, subject, message fields. On submit it calls `event.preventDefault()` and shows a notice: *"This form is not connected to a message service yet. Your message has not been sent."* **No backend, no email, no API.**
- Contact details (phone, email, Instagram handle) are literal placeholders: `"[Phone number pending confirmation]"`, etc.
- Instagram follow button is `disabled` ("Coming soon") because the handle is unconfirmed.
- **Status:** layout complete; form is non-functional; contact details missing.

### 7.6 Find Us page (`/findus`) — 🟡 Complete structure, placeholder branch data

**File:** `src/app/findus/page.tsx` (`revalidate = 3600`)
Sections: `FindUsHero → VisitStore → WeeklyMarkets → Events → FindUsClosing`

- `VisitStore` (`VisitStore.tsx`): data-driven from `STORE_CONFIG.branches`. Currently 2 branches:
  - "Tera Boulanger Phuket" (Phuket Old Town) — address is a placeholder (`123/45 Phuket Old Town`), maps URL is a generic Google Maps search.
  - "Tera Boulanger Central Phuket" — marked `isPlaceholder: true` (demo branch), all details bracketed placeholders.
- `WeeklyMarkets` (`findus/WeeklyMarkets.tsx`): day-tabbed market directory. Visitor's local day is the default tab (via `useSyncExternalStore`), ARIA tabs pattern, multiple markets per day supported. Data in `markets-config.ts` (placeholder).
- `Events` (`findus/Events.tsx`): splits events into "Currently Happening" and "Coming Up" based on Phuket-timezone dates; expired events hide automatically. Server component (date resolved at render). Data in `events-config.ts` (sample events).
- **Status:** logic (auto-expiry, multi-market, multi-day) is complete and verified; store/market/event data is sample/placeholder.

### 7.7 What's News page (`/whatsnews`) — 🟡 Complete structure, sample content

**File:** `src/app/whatsnews/page.tsx` (`revalidate = 3600`)
Sections: `NewsHero → FeaturedNews → SeasonalCollections → LatestNews → UpcomingEventsPreview → SocialUpdates → NewsCTA`

- `FeaturedNews`: single highlighted story (the one `featured: true` published item from `news-config.ts`).
- `SeasonalCollections`: active collections first, then upcoming; expired collections drop out automatically based on Phuket dates.
- `LatestNews`: client-side category filter (All, New Menu, Promotions, Events, Seasonal Collections, Stories, Collaborations, Announcements) with empty state.
- `UpcomingEventsPreview`: reuses `events-config.ts` data; shows the next few appearances; links to `/findus#whats-happening`.
- `SocialUpdates`: Instagram image gallery + disabled follow button (handle unconfirmed).
- **Date logic:** all content status is derived from ISO dates resolved in `Asia/Bangkok` timezone (`bangkokISODate` in `events-config.ts`). Scheduled items appear on their publish date; expired promotions/collections vanish automatically.
- **Status:** content-management logic is complete; all entries are clearly-labelled SAMPLE content.

### 7.8 Navigation (Navbar) — ✅ Complete

**File:** `src/components/Navbar.tsx`

- Sticky header; translucent blur background after `scrollY > 12`.
- Desktop nav links: Home, Our Menu, What's News, Find Us, **Wholesale (⚠ dead)**, Our Story, Contact.
- Theme toggle + "Visit Us" CTA (→ `/contact#visit-us`).
- Mobile: hamburger → full-screen `role="dialog"` menu with staggered animations, Escape-to-close, body-scroll lock.
- Active route highlighting (`isActiveRoute`) — nested routes keep parent highlighted.
- Uses `AnimatedNavLink` (`navigation/AnimatedNavLink.tsx`) for hover/active underline.
- Logo: `master_logo_orange.png` in both themes (no separate dark variant).

### 7.9 Footer — 🟡 Complete structure, placeholders + dead links

**File:** `src/components/Footer.tsx`

- CTA band → brand + Explore / Our Bakery / Visit Us columns → legal → copyright.
- **Placeholders:** address, phone, email, hours are `[Phuket Address]`, `[Phone Number]`, etc.; social + maps URLs = `"#"`.
- **Dead links:** `MENU_LINKS` anchors don't match menu section IDs; `LEGAL_LINKS` (`/privacy`, `/terms`, `/cookies`) don't exist.
- Newsletter section is **commented out** (no newsletter functionality).
- "Get Directions" button is **commented out** (only "Discover Our Menu" CTA is active).
- Woman-with-shell key visual (`04_woman_shell.png`) renders in the right column.

### 7.10 Shared components and animations — ✅ Implemented

**Animation system** (`src/components/animations/`):
- `MotionProvider` — wraps app with Motion's `LazyMotion` / reduced-motion handling.
- `PageTransition` — route-level fade/slide transition.
- `Reveal` — scroll-triggered reveal (fade-up, fade, clip effects).
- `StaggerContainer` / `StaggerItem` — staggered entrance animation.
- `ImageReveal` — image clip/zoom reveal on scroll.
- `TextReveal` — per-word/line text reveal.
- All respect `prefers-reduced-motion`.

**Shared utility components:**
- `ThemeProvider` / `ThemeToggle` — theme system (§8).
- `AnnouncementBar` — 4 rotating announcements, pause on hover/focus, dismissible (session-only, not persisted).
- `VisitStore` — reused on Home, Menu, Contact, Find Us, About pages.
- `navigation/AnimatedNavLink`, `navigation/ActiveUnderline` — animated nav underlines.

### 7.11 Responsive design — ✅ Implemented across pages

All pages use responsive Tailwind breakpoints (`sm:`, `md:`, `lg:`, `xl:`). Verified mobile menus, responsive grids, and fluid typography (`clamp()`). **No browser screenshot verification performed** (static audit only).

### 7.12 Light and dark modes — ✅ Implemented

- 3 modes: `dark`, `light`, `system`. Default `dark`.
- `ThemeInitScript` (inline in `<head>`) prevents FOUC by reading `localStorage` before paint.
- `ThemeProvider` persists to `localStorage` key `teraboulanger.theme`, syncs `matchMedia` for system mode, applies `.dark` class + `colorScheme`.
- `ThemeToggle` cycles `dark → light → system`.
- All colors driven by CSS variables (`:root` vs `.dark`).

### 7.13 SEO and performance

| Item | Status | Notes |
| --- | --- | --- |
| Root metadata (title template, description, OG, Twitter, robots, icons) | ✅ | `layout.tsx` |
| Per-page `metadata` | ✅ | About, Contact, Find Us, What's News, menu sub-pages export `metadata` |
| Canonical URLs | 🟡 | `/findus` and `/whatsnews` set canonical; others inherit root `/` |
| `robots.ts` | ✅ | allow all, points to sitemap |
| `sitemap.ts` | ⚠ | Only lists `/` and `/findus` — **missing `/about`, `/contact`, `/menu` (+subpages), `/whatsnews`** |
| `next/image` optimization | ✅ | All images use `next/image` with `sizes`; Unsplash whitelisted in `next.config.ts` |
| Reduced-motion | ✅ | Globally + per-animation |
| Accessibility (ARIA) | ✅ | Carousels, tabs, mobile dialog, `aria-hidden` decor art, `aria-live` regions, focus rings |

**Performance:** build succeeds; no Lighthouse measurement performed in this audit.

---

## 8. Shared Components and Functionality

### Theme system

- `src/lib/theme.ts` — types, `THEME_STORAGE_KEY`, `DEFAULT_MODE = "dark"`, `resolveTheme`, `applyTheme`.
- `src/components/ThemeProvider.tsx` — context (`mode`, `resolved`, `setMode`, `cycle`), `ThemeInitScript` (inline pre-paint script).
- `src/components/ThemeToggle.tsx` — cycles dark → light → system.

### Animation system

- `src/lib/motion-presets.ts` — `MOTION` preset object, `MOTION_EASE`, `withRevealClass`.
- `src/components/animations/` — `MotionProvider`, `PageTransition`, `Reveal`, `StaggerContainer`, `StaggerItem`, `ImageReveal`, `TextReveal`.

### Reusable section components

| Component | Used on | Data source |
| --- | --- | --- |
| `VisitStore` | Home, Menu, Contact, Find Us, About | `store-config.ts` |
| `PartnersSection` | Home | `partners-config.ts` |
| `TestimonialsSection` | Home | `testimonials-config.ts` |
| `MenuCategoryPage` | All 4 menu sub-pages | `menu-category-config.ts` + `menu-config.ts` |
| `ContactMessageForm` | Contact | (internal state only) |

### Navigation components

- `navigation/AnimatedNavLink` — link with animated underline (used in Navbar desktop + mobile).
- `navigation/ActiveUnderline` — the animated underline element itself.

### Icon duplication (technical debt)

Inline SVG icons are **duplicated per file** rather than shared. `ArrowRightIcon` exists in `Hero`, `SignatureProducts`, `CraftIngredients`, `Footer`, `MenuCategoryPage`, `PartnersSection`, `TestimonialsSection`, and the `whatsnews/*` components. `MapPinIcon`, `ClockIcon`, `ArrowLeftIcon`, `InstagramIcon` are similarly duplicated. There is **no shared icon module**. This is a maintainability concern, not a bug.

---

## 9. Content Management Approach

### How content is currently managed

**All content is stored in local TypeScript data files under `src/lib/`.** There is no database, no CMS, and no external API.

| Content | Location | Type |
| --- | --- | --- |
| Menu items & sections | `src/lib/menu-config.ts` | Local data file |
| Menu sub-page configs | `src/lib/menu-category-config.ts` | Local data file |
| News, promotions, seasonal collections | `src/lib/news-config.ts` | Local data file |
| Temporary events / pop-ups | `src/lib/events-config.ts` | Local data file |
| Weekly markets | `src/lib/markets-config.ts` | Local data file |
| Store branches | `src/lib/store-config.ts` | Local data file |
| Partners | `src/lib/partners-config.ts` | Local data file |
| Testimonials | `src/lib/testimonials-config.ts` | Local data file |
| Announcement bar text | `src/components/AnnouncementBar.tsx` | Hardcoded in component |
| Navbar / footer links | `Navbar.tsx`, `Footer.tsx` | Hardcoded in component |
| Contact page details | `src/app/contact/page.tsx` | Hardcoded in component |
| Homepage hero slides | `src/components/Hero.tsx` | Hardcoded in component |
| Homepage signature products | `src/components/SignatureProducts.tsx` | Hardcoded in component |

**No content is retrieved from external services.** No content is managed through a database or CMS. **[Verified]**

### Strengths of the current approach

- **Zero backend cost** — fully static, deployable anywhere.
- **Type-safe** — content is typed TypeScript; changes are compiler-checked.
- **Version-controllable** — content changes are git diffs.
- **Date-aware logic already built** — events, markets, seasonal collections, and news auto-expire based on Phuket-timezone dates; nothing needs manual removal after an end date.

### Limitations

1. **Requires a developer** to update any content — even a price change means editing source, rebuilding, and redeploying.
2. **No non-technical admin interface** — the owner cannot edit menu, events, or announcements without code access.
3. **Hardcoded content scattered** — announcement bar, hero slides, signature products, and contact details live inside components rather than data files, making them less consistent to update.
4. **Sample/placeholder data is extensive** — most config files contain clearly-labelled demo content that must be replaced before launch.

### Recommended future content-management architecture

> **Do not implement this as part of any task unless explicitly asked.** This is planning only.

For a small bakery brand, a **headless CMS** is the most suitable next step:

1. **Short term (no backend):** Move all remaining hardcoded content (announcements, hero slides, signature products, contact details, navbar/footer links) into `src/lib/*.ts` config files so content is centralized and type-safe. This can be done without a CMS.
2. **Medium term (admin editing):** Adopt a headless CMS — options:
   - **Sanity** or **Payload** (self-hosted or managed) — good for structured content like menu items, events, branches.
   - **Strapi** (open-source, self-hosted) — free, customizable.
   - **Notion / Airtable** via API — simplest for non-technical owners but less structured.
3. **Integration:** Replace each `src/lib/*.ts` data source with a fetch from the CMS (API route or direct fetch in Server Components). The presentation components (`VisitStore`, `WeeklyMarkets`, `Events`, etc.) are already data-driven and will not need UI changes — only the data layer changes.
4. **Admin dashboard:** A future admin dashboard (mentioned in business requirements) would sit on top of the CMS or a dedicated backend to manage menu, announcements, events, branches, and seasonal collections without editing source code.

**Important:** The current date-driven auto-expiry logic (events, seasonal collections, promotions) must be preserved when migrating to a CMS — each content type should keep its `startDate`/`endDate`/`publishDate` fields.

---

## 10. SEO and Performance

### SEO implementation

- **Root metadata** (`layout.tsx`): title template `%s | Tera Boulanger Phuket`, description, keywords, OpenGraph, Twitter card, robots directives, icons (logo symbol), `metadataBase = https://teraboulanger.com`.
- **Per-page metadata:** About, Contact, Find Us, What's News, and all 4 menu sub-pages export `metadata`.
- **Canonical:** `/findus` and `/whatsnews` set their own canonical; other pages inherit root canonical `/` (should be per-page).
- **robots.txt:** allows all, references sitemap.
- **sitemap.xml:** ⚠ only `/` and `/findus` — missing all other pages.
- **Semantic HTML:** proper `<header>`, `<main>`, `<footer>`, `<section aria-labelledby>`, `<article>`, `<address>`, `<time datetime>` on events/news.
- **Images:** `next/image` with descriptive `alt` text; decorative art uses `aria-hidden` + `alt=""`.

### Performance

- **Static rendering** for most pages; ISR (`revalidate: 3600`) for date-driven pages (`/findus`, `/whatsnews`).
- **next/image** optimization with explicit `sizes` on every image.
- **React Compiler** enabled (`reactCompiler: true`) for automatic memoization.
- **Reduced-motion** support everywhere.
- **No measurement taken** in this audit (no Lighthouse run).

### SEO gaps to address

1. Expand `sitemap.ts` to include all routes (`/about`, `/contact`, `/menu`, sub-pages, `/whatsnews`).
2. Add per-page canonical URLs to `/about`, `/contact`, `/menu`, and sub-pages.
3. Verify `master_logo_orange.png` dimensions against the declared `968×563` in OG metadata.
4. Add structured data (JSON-LD) for `Bakery` / `CafeOrCoffeeShop` with address, hours, and menu — would improve Google Maps / local search visibility.
5. Confirm production domain `https://teraboulanger.com` (hardcoded in `layout.tsx`, `robots.ts`, `sitemap.ts`).

---

## 11. Known Issues and Technical Debt

### Confirmed issues (verified from source)

| # | Issue | Location | Severity |
| --- | --- | --- | --- |
| 1 | **`/wholesale` route does not exist** but is a main Navbar item → 404 | `Navbar.tsx` L15 | High |
| 2 | **Legal pages missing** (`/privacy`, `/terms`, `/cookies`) linked in Footer → 404 | `Footer.tsx` L27–31 | High |
| 3 | **Footer menu anchor links broken** — `#bread`, `#viennoiserie`, `#pastries`, `#cakes`, `#seasonal`, `#catering` don't match menu section IDs | `Footer.tsx` L18–25 | Medium |
| 4 | **Sitemap incomplete** — only `/` and `/findus` listed | `sitemap.ts` | Medium |
| 5 | **Contact form not connected** — shows "not sent" notice; no email/API | `ContactMessageForm.tsx` | High (business) |
| 6 | **Contact details are placeholders** — phone, email, Instagram handle unconfirmed | `contact/page.tsx`, `Footer.tsx` | High (business) |
| 7 | **Store branch data is placeholder** — Old Town address `123/45 Phuket Old Town`, Central Phuket is a demo branch | `store-config.ts` | High (business) |
| 8 | **SignatureProducts duplicate content** — products id 5 & 6 are identical "Croissant Waffle" | `SignatureProducts.tsx` L57–75 | Low |
| 9 | **Announcement bar dismissal not persisted** — reappears on reload | `AnnouncementBar.tsx` | Low |
| 10 | **PartnersSection slider controls are visual-only** — prev/next buttons have no `onClick` | `PartnersSection.tsx` L104–117 | Low |
| 11 | **All product/partner photography is placeholder** — Unsplash + `public/images/{menu,partners}` stock | multiple | High (business) |
| 12 | **All menu/news/event/market content is sample data** — clearly labelled but not real | `src/lib/*.ts` | High (business) |
| 13 | **Social links are `#` placeholders** — Instagram, Facebook, TikTok, maps URL | `Footer.tsx`, `store-config.ts` | Medium |
| 14 | **Icon components duplicated across files** — no shared icon module | multiple | Low (tech debt) |
| 15 | **No custom 404 page** — uses default Next `/_not-found` | (no `not-found.tsx`) | Low |
| 16 | **Tera_Pattern assets unused** — `12_pattern_light.png`, `13_pattern_orange.png` exist but unreferenced | `public/Brand_Identity/Tera_Pattern/` | Low |
| 17 | **Unused `ArrowRightIcon` in Footer** — lint warning (`@typescript-eslint/no-unused-vars`) | `Footer.tsx` L194 | Low (cleanup) |

### No automated tests

Zero test coverage. Nothing guards theme logic, carousel geometry, date filtering, or category filtering. `npm run lint` passes with **0 errors, 1 warning** (unused `ArrowRightIcon` in `Footer.tsx`). `tsc --noEmit` passes cleanly.

---

## 12. Remaining Development Tasks

### Content tasks (require business input — cannot be completed by a developer alone)

- Real menu items, descriptions, and prices.
- Real store branch addresses, hours, and Google Maps URLs.
- Real contact details (phone, email, Instagram handle).
- Real partner list (or decide to hide the Partners section).
- Real testimonials (or decide to hide the Testimonials section).
- Real weekly market schedule and event listings.
- Official product and storefront photography (replace all Unsplash + stock).

### Technical tasks (developer can complete)

See §13 for the prioritized roadmap.

---

## 13. Prioritized Development Roadmap

### Priority 1 — Essential unfinished work

| # | Task | Description | Reason | Dependencies | Approach | Status |
| --- | --- | --- | --- | --- | --- | --- |
| P1-1 | **Fix or remove the `/wholesale` nav link** | Navbar links to `/wholesale` which 404s. Either create the page or remove/repoint the link. | Broken main navigation | None | Create `src/app/wholesale/page.tsx` (wholesale info + CTA to contact), or remove the link from `NAV_LINKS` in `Navbar.tsx`. | 🔴 Not started |
| P1-2 | **Create legal pages** (`/privacy`, `/terms`, `/cookies`) | Footer links to these; they 404. | Broken footer links + legal requirement | Owner-provided legal text | Create 3 minimal pages or a shared legal layout. Use placeholder text if no real copy, but pages must exist. | 🔴 Not started |
| P1-3 | **Fix footer menu anchor links** | Update `MENU_LINKS` anchors to match actual section IDs (`Croissant`, `Pastry`, `Cake`, `Beverage`) or repoint to `/menu` + category. | Broken in-page navigation | None | Edit `Footer.tsx` `MENU_LINKS` to `/menu#Croissant` etc., or link to sub-pages (`/menu/croissants`). | 🔴 Not started |
| P1-4 | **Replace placeholder contact details** | Fill real phone, email, Instagram handle in `contact/page.tsx` and `Footer.tsx`. | Business-critical info missing | Owner input | Update `CONTACT_METHODS` and footer `PLACEHOLDERS`. Enable Instagram button once handle confirmed. | 🔴 Not started |
| P1-5 | **Verify/fill store branch data** | Replace placeholder Old Town address and remove or confirm the Central Phuket demo branch. | Store info is misleading | Owner input | Edit `store-config.ts`. Remove `isPlaceholder` demo branch or fill with real data. | 🔴 Not started |
| P1-6 | **Fix SignatureProducts duplicate** | Remove or replace the duplicate "Croissant Waffle" (id 6). | Duplicate content | None | Edit `PRODUCTS` in `SignatureProducts.tsx` — give id 6 a distinct product or remove it. | 🔴 Not started |
| P1-7 | **Expand sitemap** | Add all existing routes to `sitemap.ts`. | SEO | None | Edit `sitemap.ts` to include `/about`, `/contact`, `/menu`, sub-pages, `/whatsnews`. | 🔴 Not started |

### Priority 2 — Important improvements

| # | Task | Description | Reason | Dependencies | Approach | Status |
| --- | --- | --- | --- | --- | --- | --- |
| P2-1 | **Wire up the contact form** | Connect `ContactMessageForm` to an email service (e.g. Resend, Formspree, EmailJS) or a Next.js API route. | Form currently does nothing | Email provider decision | Add an API route `src/app/api/contact/route.ts` or use a form service; replace the placeholder notice with success/error states. | 🔴 Not started |
| P2-2 | **Add per-page canonical URLs** | Set `alternates.canonical` on `/about`, `/contact`, `/menu`, and sub-pages. | SEO | None | Add `canonical` to each page's `metadata` export. | 🔴 Not started |
| P2-3 | **Add JSON-LD structured data** | Add `Bakery`/`CafeOrCoffeeShop` schema with address, hours, menu. | Google Maps / local SEO | Real store data | Add `<script type="application/ld+json">` in `layout.tsx` or via Next's `jsonLd` metadata. | 🔴 Not started |
| P2-4 | **Persist announcement bar dismissal** | Store dismissal in `localStorage` so it doesn't reappear on reload. | UX | None | Save a timestamp flag in `localStorage` on dismiss; check on mount. | 🔴 Not started |
| P2-5 | **Wire or remove PartnersSection slider controls** | The prev/next buttons have no handlers. Either implement scroll or remove them. | Misleading UI | None | Either attach scroll handlers to the partner grid or remove the control buttons. | 🔴 Not started |
| P2-6 | **Centralize hardcoded content** | Move announcement bar text, hero slides, signature products, contact details into `src/lib/*.ts` data files. | Consistency + future CMS migration | None | Create `announcements-config.ts`, `home-config.ts`, etc.; keep components data-driven. | 🔴 Not started |
| P2-7 | **Extract shared icon module** | Consolidate duplicated SVG icons into `src/components/icons/`. | Maintainability | None | Create shared icon components; replace duplicates. | 🔴 Not started |
| P2-8 | **Custom 404 page** | Create `src/app/not-found.tsx` matching brand design. | UX | None | Use existing components/design tokens. | 🔴 Not started |
| P2-9 | **Confirm OG image dimensions** | Verify `master_logo_orange.png` is actually 968×563; if not, update metadata. | SEO correctness | None | Check image dimensions; update `openGraph.images` in `layout.tsx`. | 🔴 Not started |

### Priority 3 — Future enhancements

| # | Task | Description | Reason | Dependencies | Approach | Status |
| --- | --- | --- | --- | --- | --- | --- |
| P3-1 | **Headless CMS integration** | Move content from `src/lib/*.ts` to a CMS (Sanity/Payload/Strapi). | Non-technical content editing | CMS selection + hosting | Replace data-file imports with CMS fetches in Server Components; preserve date fields. | 🔴 Not started |
| P3-2 | **Admin dashboard** | Build an admin UI for managing menu, announcements, events, branches, seasonal collections. | Business requirement | CMS/backend | Layer on top of CMS or a dedicated backend with auth. | 🔴 Not started |
| P3-3 | **Multi-branch support** | The `VisitStore` grid already supports 1/2/3+ branches; just add real branch data. | Business requirement (both branches) | Owner input | Add branch objects to `store-config.ts`. | 🟡 Infrastructure ready; data pending |
| P3-4 | **Seasonal collection management UI** | Already date-driven; needs an admin interface to create/edit collections. | Business requirement | CMS/admin | Already logic-complete in `news-config.ts`; expose via CMS. | 🟡 Logic complete |
| P3-5 | **Weekly market schedule management** | Already supports multiple markets per day, multi-day markets. | Business requirement | CMS/admin | Already logic-complete in `markets-config.ts`; expose via CMS. | 🟡 Logic complete |
| P3-6 | **Auto-expiring temporary events** | Events already auto-hide after `endDate` (Phuket timezone). | Business requirement | CMS/admin | Already logic-complete in `events-config.ts`; expose via CMS. | ✅ Logic complete |
| P3-7 | **What's New / What's On management system** | News, promotions, seasonal collections already exist with date logic. | Business requirement | CMS/admin | Already logic-complete in `news-config.ts`; expose via CMS. | 🟡 Logic complete |
| P3-8 | **Performance & accessibility audit** | Run Lighthouse, axe, and contrast checks; fix findings. | Quality | None | Use browser devtools / Lighthouse CI. | 🔴 Not started |
| P3-9 | **Automated tests** | Add unit tests for date-filtering logic (`events-config`, `news-config`, `markets-config`) and component tests. | Reliability | Test framework setup | Install Vitest + Testing Library; test pure functions first. | 🔴 Not started |

---

## 14. Future Features and Business Requirements

The following business requirements were stated. Their current implementation status:

| Requirement | Status | Notes |
| --- | --- | --- |
| Manageable What's New / What's On announcements | 🟡 Logic complete | `news-config.ts` with publish/expiry dates; needs CMS for non-dev editing |
| Seasonal collections and promotional content | 🟡 Logic complete | `SeasonalCollections` component + `news-config.ts` collections with start/end dates |
| Weekly market schedules | 🟡 Logic complete | `WeeklyMarkets` with day tabs, multi-market-per-day, `markets-config.ts` |
| Temporary events that auto-disappear after end date | ✅ Logic complete | `Events` component filters by Phuket date; expired events hidden |
| Support for multiple simultaneous markets and events | ✅ Logic complete | Data model supports N markets per day and N concurrent events |
| Information for both Tera Boulanger branches | 🟡 Infrastructure ready | `VisitStore` supports 2 branches; currently 1 real-ish + 1 demo placeholder |
| Future admin dashboard for content management | 🔴 Not started | No backend; recommend headless CMS first |
| Improved SEO and Google Maps visibility | 🟡 Partial | Metadata + robots done; sitemap incomplete, no structured data |
| Performance and accessibility improvements | 🟡 Partial | Static rendering, next/image, reduced-motion, ARIA in place; no audit run |

---

## 15. Development Guidelines for AI Coding Agents

1. **Read this handover document** before starting any task. Then **inspect the relevant source files** — do not assume behavior from this document alone.
2. **Respect `AGENTS.md`:** this Next.js (16.3.8) has breaking changes from training data; consult `node_modules/next/dist/docs/` before writing Next-specific code.
3. **Follow the official brand book** and assets in `public/Brand_Identity/`. Do not invent brand colors or typography.
4. **Maintain consistency with existing pages and components.** Match the editorial style, spacing, eyebrow/heading patterns, rounded-full CTAs, and hairline borders.
5. **Support both light mode and dark mode.** Use semantic tokens (`bg-bg`, `text-text`, `text-brand`, `border-border`, etc.) — never hardcode theme colors. The brand palette (`--cream`, `--orange`, `--black`) is immutable.
6. **Implement responsive layouts** for desktop, tablet, and mobile. Test at multiple breakpoints.
7. **Reuse existing components and utilities** where possible: `VisitStore`, `Reveal`, `StaggerContainer`/`StaggerItem`, `ImageReveal`, `AnimatedNavLink`, `ActiveUnderline`, the `MOTION` presets.
8. **Avoid unnecessary modifications to completed pages.** The homepage, menu, about, findus, and whatsnews structures are in place — changes should be additive or targeted.
9. **Do not modify the existing Navbar or Footer unless explicitly requested.** (The wholesale link and dead footer links are known issues — fix only those specifically if asked.)
10. **Do not remove existing functionality** when implementing new features. Preserve manual-only carousels (no autoplay), reduced-motion support, ARIA patterns, and date-driven auto-expiry logic.
11. **Do not download temporary reference or placeholder images** unless explicitly instructed. Use existing brand assets or Unsplash via the whitelisted `images.unsplash.com` remote pattern.
12. **Do not introduce unnecessary dependencies.** The stack is Next.js + Tailwind + Motion. Add libraries only with strong justification.
13. **Test changes across relevant screen sizes and themes** (light + dark). Run `npm run lint` and `npm run build` before finishing.
14. **Update this handover document** whenever significant features are completed, routes are added/removed, dependencies change, or the project architecture changes.

### Coding conventions

- Server Components by default; add `"use client"` only for interactivity.
- TypeScript strict — no `any`.
- Tailwind utilities referencing semantic tokens only.
- `next/image` with explicit `sizes` on every image.
- Constants in `UPPER_SNAKE_CASE`; components in `PascalCase`.
- ARIA labels on all interactive elements; `aria-hidden` + `alt=""` on decorative imagery.
- Content belongs in `src/lib/*.ts` data files, not inside components, when it is likely to change.

---

## 16. Important Project References and Resources

### Key source files

| File | Purpose |
| --- | --- |
| `src/app/layout.tsx` | Root layout, metadata, theme, chrome |
| `src/app/globals.css` | Semantic design token system (light/dark) |
| `src/lib/theme.ts` | Theme types, storage, resolve/apply |
| `src/components/ThemeProvider.tsx` | Theme context + anti-FOUC init script |
| `src/lib/menu-config.ts` | Menu items, sections, categories |
| `src/lib/menu-category-config.ts` | Menu sub-page configs |
| `src/lib/news-config.ts` | News, promotions, seasonal collections |
| `src/lib/events-config.ts` | Temporary events (Phuket-date auto-expiry) |
| `src/lib/markets-config.ts` | Weekly pop-up markets |
| `src/lib/store-config.ts` | Store branches |
| `src/lib/partners-config.ts` | Wholesale / collaboration partners |
| `src/lib/testimonials-config.ts` | Testimonials |
| `src/lib/motion-presets.ts` | Animation presets |
| `src/components/animations/` | All animation primitives |
| `next.config.ts` | React Compiler + Unsplash image whitelist |

### Brand assets

`public/Brand_Identity/` — logos, key visuals, patterns. See §5.

### Commands

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # run production build
npm run lint     # ESLint
```

---

## 17. Last Updated Date and Change History

| Date | Changes |
| --- | --- |
| 2026-12-24 | **Full rewrite.** Previous handover described a single-page site (homepage only). This update reflects the current multi-page state: added About, Contact, Find Us, What's News, Menu + 4 sub-pages, data-driven content layers (`src/lib/*.ts`), auto-expiring events/markets/seasonal collections, Motion animation system, and identified all current broken links, placeholder content, and known issues. |
| (earlier) | Original handover at commit `990959c` — single homepage build. Superseded by this document. |

---

*End of handover. For any task, start at §15 (guidelines), then read the referenced files in §16.*
