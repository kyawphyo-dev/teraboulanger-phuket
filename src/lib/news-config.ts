/**
 * News, promotions and seasonal collections for the What's News page.
 *
 * This module is the single source of truth for the page's content. Everything
 * lives here — types, content, and the date/selection logic — so the public UI
 * never holds content of its own. That keeps the page ready for a future admin
 * dashboard: swap this file for an API or database later and the components do
 * not need to change.
 *
 * ## Date behaviour (mirrors `events-config`)
 *
 * "Today" is resolved in the Phuket timezone (`Asia/Bangkok`) — never UTC — so
 * nothing appears a day early or lingers a day late. Every item resolves to one
 * status based on its dates:
 *
 *   Draft / Archived     → never shown publicly
 *   publishDate > today  → "scheduled" and hidden until its publication day
 *   endDate < today      → "expired" — promotions stop appearing automatically
 *   otherwise            → "published" and shown
 *
 * Publication date (`publishDate`) is deliberately separate from the validity
 * window (`startDate`/`endDate`) so a promotion can be published now and still
 * end on its own without anyone editing the UI.
 *
 * ## Adding content
 *
 * Copy the template blocks at the bottom of each array, give the entry a unique
 * `id`/`slug`, fill in the details and set its status. Delete `isPlaceholder`
 * once the content is confirmed. No layout changes are ever required.
 *
 * IMPORTANT: every entry below is clearly-labelled SAMPLE content. Nothing here
 * implies a confirmed product, promotion or event. Replace it with verified
 * information before launch.
 */

import { formatEventDateRange } from "./events-config";

// Reuse the shared, Phuket-aware date helpers rather than re-implementing them.
export { bangkokISODate } from "./events-config";
export { formatEventDateRange } from "./events-config";

/** Formats a single ISO `YYYY-MM-DD` date the same way the rest of the site does. */
export function formatNewsDate(iso: string): string {
  return formatEventDateRange(iso, iso);
}

// ——— Types ———

/** The kinds of update Tera publishes. Also drives the category filters. */
export const NEWS_CATEGORIES = [
  "New Menu",
  "Promotions",
  "Events",
  "Seasonal Collections",
  "Stories",
  "Collaborations",
  "Announcements",
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

/** Every filter option, including the "show everything" option. */
export type NewsFilter = "All" | NewsCategory;

export const NEWS_FILTERS: readonly NewsFilter[] = ["All", ...NEWS_CATEGORIES];

/**
 * Editorial status. `Draft` and `Archived` are manual; `Scheduled`, `Expired`
 * and the live/published state are derived from the dates at render time (see
 * `resolveNewsStatus`), so dates never need to be edited when they pass.
 */
export type NewsStatus =
  | "Draft"
  | "Scheduled"
  | "Published"
  | "Expired"
  | "Archived";

/** A cover photograph (or video poster) with its accessible description. */
export interface NewsImage {
  src: string;
  alt: string;
}

export interface NewsItem {
  /** Stable unique id — also used as the React key. */
  id: string;
  /** URL-safe identifier — reserved for future per-article pages. */
  slug: string;
  /** Headline. */
  title: string;
  /** Drives the category filter and the small type tag. */
  category: NewsCategory;
  /** One or two sentences shown on the card. */
  summary: string;
  /** Long-form body — reserved for a future article page. */
  content?: string;
  /** Cover photograph. */
  coverImage: NewsImage;

  /** Publication date, ISO `YYYY-MM-DD`. Content never shows before this. */
  publishDate: string;
  /** Optional validity start for a promotion/collection, ISO `YYYY-MM-DD`. */
  startDate?: string;
  /** Optional validity end, ISO `YYYY-MM-DD` — the item expires after this. */
  endDate?: string;

  /** Marks the single item highlighted in the featured section. */
  featured?: boolean;
  /** Editorial status. Draft and Archived never appear publicly. */
  status: NewsStatus;

  /** Optional call-to-action label and destination. */
  ctaLabel?: string;
  ctaUrl?: string;

  /** Marks unconfirmed sample content so it is badged in the UI. */
  isPlaceholder?: boolean;
}

/** A seasonal collection's lifecycle position. */
export type SeasonalCollectionStatus = "active" | "upcoming" | "past";

export interface SeasonalCollection {
  /** Stable unique id — also used as the React key. */
  id: string;
  /** URL-safe identifier — reserved for future collection pages. */
  slug: string;
  /** Collection name, e.g. "Christmas Collection". */
  title: string;
  /** One or two sentences describing the collection. */
  description: string;
  /** Cover photograph. */
  coverImage: NewsImage;

  /** Inclusive start date, ISO `YYYY-MM-DD`. */
  startDate: string;
  /** Inclusive end date, ISO `YYYY-MM-DD`. */
  endDate: string;

  /** Optional call-to-action label and destination. */
  ctaLabel?: string;
  ctaUrl?: string;
  /** Slugs of related news items — reserved for a future collection page. */
  relatedNewsSlugs?: string[];

  /** Marks unconfirmed sample content so it is badged in the UI. */
  isPlaceholder?: boolean;
}

// ——— Content ———

const NEWS: NewsItem[] = [
  // ——— The single featured item (newest `featured: true` wins) ———
  {
    id: "new-matcha-croissant",
    slug: "new-matcha-croissant",
    title: "New Matcha Croissant",
    category: "New Menu",
    summary: "A perfect blend of French pastry and premium matcha.",
    coverImage: {
      src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&fm=jpg&q=85&w=1600",
      alt: "Golden butter croissants fresh from the oven",
    },
    publishDate: "2026-12-05",
    featured: true,
    status: "Published",
    ctaLabel: "Explore the Croissants",
    ctaUrl: "/menu/croissants",
    isPlaceholder: true,
  },

  // ——— Active promotion — expires automatically after `endDate` ———
  {
    id: "buy-2-get-1-croissants",
    slug: "buy-2-get-1-croissants",
    title: "Buy 2 Get 1 Free on Croissants",
    category: "Promotions",
    summary: "Share the morning — pick any three classic croissants and pay for two.",
    coverImage: {
      src: "/images/menu/croissant-classic.jpg",
      alt: "A tray of freshly baked classic croissants",
    },
    publishDate: "2026-12-08",
    startDate: "2026-12-08",
    endDate: "2027-01-15",
    status: "Published",
    ctaLabel: "See the Menu",
    ctaUrl: "/menu/croissants",
    isPlaceholder: true,
  },

  // ——— Event announcement ———
  {
    id: "sunday-night-market",
    slug: "sunday-night-market",
    title: "See You at Sunday Night Market",
    category: "Events",
    summary:
      "Find our stall among the lanterns at Phuket's beloved Sunday Walking Street.",
    coverImage: {
      src: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&fm=jpg&q=85&w=1600",
      alt: "A warmly lit evening market street lined with stalls",
    },
    publishDate: "2026-12-10",
    status: "Published",
    ctaLabel: "See Where We'll Be",
    ctaUrl: "/findus#whats-happening",
    isPlaceholder: true,
  },

  // ——— Seasonal collection announcement ———
  {
    id: "christmas-collection-2026",
    slug: "christmas-collection-2026",
    title: "The Christmas Collection Is Here",
    category: "Seasonal Collections",
    summary:
      "Warm spice, berries and a little gold dust — our festive bakes have arrived.",
    coverImage: {
      src: "/images/menu/cake-strawberry-shortcake.jpg",
      alt: "A festive layered cake topped with fresh berries",
    },
    publishDate: "2026-12-01",
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    status: "Published",
    ctaLabel: "Explore the Menu",
    ctaUrl: "/menu",
    isPlaceholder: true,
  },

  // ——— Stories ———
  {
    id: "our-bakery-journey",
    slug: "our-bakery-journey",
    title: "Our Bakery Journey",
    category: "Stories",
    summary:
      "From a small counter in Phuket Old Town to a morning ritual for the island.",
    coverImage: {
      src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&fm=jpg&q=85&w=1600",
      alt: "Artisan bread loaves and croissants on a bakery counter",
    },
    publishDate: "2026-12-02",
    status: "Published",
    ctaLabel: "Read Our Story",
    ctaUrl: "/our-story",
    isPlaceholder: true,
  },
  {
    id: "a-day-at-tera",
    slug: "a-day-at-tera",
    title: "A Day at Tera",
    category: "Stories",
    summary:
      "A quiet look at the hours before the doors open, told in coffee and dough.",
    coverImage: {
      src: "/images/menu/beverage-latte.jpg",
      alt: "A latte with delicate latte art on a café table",
    },
    publishDate: "2026-11-24",
    status: "Published",
    ctaLabel: "Read Our Story",
    ctaUrl: "/our-story",
    isPlaceholder: true,
  },

  // ——— New menu item ———
  {
    id: "new-pistachio-danish",
    slug: "new-pistachio-danish",
    title: "A New Pistachio Danish",
    category: "New Menu",
    summary: "Toasted pistachio cream folded through our flakiest pastry.",
    coverImage: {
      src: "/images/menu/pastry-berry-danish.jpg",
      alt: "A golden danish pastry topped with fresh berries",
    },
    publishDate: "2026-11-28",
    status: "Published",
    ctaLabel: "See the Menu",
    ctaUrl: "/menu/pastries",
    isPlaceholder: true,
  },

  // ——— Collaboration ———
  {
    id: "local-roaster-collab",
    slug: "local-roaster-collab",
    title: "A New Coffee Collaboration",
    category: "Collaborations",
    summary:
      "We've teamed up with a Phuket roaster to bring a house blend to our espresso bar.",
    coverImage: {
      src: "/images/partners/demo-wholesale-bakery.jpg",
      alt: "A barista preparing coffee behind a bakery counter",
    },
    publishDate: "2026-11-18",
    status: "Published",
    ctaLabel: "Get in Touch",
    ctaUrl: "/contact",
    isPlaceholder: true,
  },

  // ——— Business announcement ———
  {
    id: "new-morning-hours",
    slug: "new-morning-hours",
    title: "Earlier Mornings, Fresher Croissants",
    category: "Announcements",
    summary:
      "We now open at 7:00 AM so the first bake is ready when the island wakes up.",
    coverImage: {
      src: "/images/partners/demo-cafe-exterior.jpg",
      alt: "A café storefront opening for the morning",
    },
    publishDate: "2026-11-05",
    status: "Published",
    ctaLabel: "Visit Us",
    ctaUrl: "/findus",
    isPlaceholder: true,
  },

  // ——— SAMPLE — draft: `status: "Draft"` keeps it hidden from the website ———
  {
    id: "sample-draft-news",
    slug: "sample-draft-news",
    title: "Sample Draft: Unconfirmed Announcement",
    category: "Announcements",
    summary:
      "Draft sample — hidden from the website until its status is set to Published.",
    coverImage: {
      src: "/images/partners/demo-retail-pastries.jpg",
      alt: "Sample photograph — not confirmed Tera Boulanger content",
    },
    publishDate: "2026-12-15",
    status: "Draft",
    isPlaceholder: true,
  },

  // ——— SAMPLE — scheduled: appears on its own once `publishDate` arrives ———
  {
    id: "sample-scheduled-news",
    slug: "sample-scheduled-news",
    title: "Sample Scheduled: New Year Collection",
    category: "Seasonal Collections",
    summary:
      "Scheduled sample — appears automatically once its publish date arrives.",
    coverImage: {
      src: "/images/menu/croissant-pain-au-chocolat.jpg",
      alt: "Sample photograph — not confirmed Tera Boulanger content",
    },
    publishDate: "2027-01-01",
    status: "Scheduled",
    isPlaceholder: true,
  },

  // ——— SAMPLE — expired: a promotion that has passed its end date ———
  {
    id: "sample-expired-promo",
    slug: "sample-expired-promo",
    title: "Sample Expired Promotion",
    category: "Promotions",
    summary:
      "Expired sample — a promotion that has passed its end date and no longer shows.",
    coverImage: {
      src: "/images/menu/pastry-cinnamon-roll.jpg",
      alt: "Sample photograph — not confirmed Tera Boulanger content",
    },
    publishDate: "2026-10-01",
    startDate: "2026-10-01",
    endDate: "2026-10-31",
    status: "Published",
    isPlaceholder: true,
  },

  // ——— TEMPLATE — add a news item by copying the block below ———
  // Replace every value with *verified* information, give it a unique `id` and
  // `slug`, and delete `isPlaceholder` once confirmed.
  //
  // {
  //   id: "unique-news-id",
  //   slug: "unique-news-slug",
  //   title: "[Headline]",
  //   category: "New Menu",              // one of NEWS_CATEGORIES
  //   summary: "[One or two sentences]",
  //   content: "[Long-form body — optional]",
  //   coverImage: { src: "/images/news/[file].jpg", alt: "[Description]" },
  //   publishDate: "YYYY-MM-DD",
  //   startDate: "YYYY-MM-DD",           // optional — promotions/collections
  //   endDate: "YYYY-MM-DD",             // optional — hides the item after this
  //   featured: false,
  //   status: "Published",               // Draft | Scheduled | Published
  //   ctaLabel: "[Read More]",
  //   ctaUrl: "/[destination]",
  // },
];

const SEASONAL_COLLECTIONS: SeasonalCollection[] = [
  // ——— Active (today falls inside the window) ———
  {
    id: "christmas-collection",
    slug: "christmas-collection",
    title: "Christmas Collection",
    description: "Festive bakes, warm spice and a little sparkle for the season.",
    coverImage: {
      src: "/images/menu/cake-strawberry-shortcake.jpg",
      alt: "A festive layered cake topped with fresh berries",
    },
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    ctaLabel: "Explore the Collection",
    ctaUrl: "/menu",
    isPlaceholder: true,
  },

  // ——— Upcoming (window starts in the future) ———
  {
    id: "new-year-collection",
    slug: "new-year-collection",
    title: "New Year Collection",
    description: "A bright start to the year — light pastries and celebratory cakes.",
    coverImage: {
      src: "/images/menu/cake-chocolate.jpg",
      alt: "A celebration chocolate cake",
    },
    startDate: "2026-12-26",
    endDate: "2027-01-05",
    ctaLabel: "Explore the Collection",
    ctaUrl: "/menu",
    isPlaceholder: true,
  },
  {
    id: "valentines-collection",
    slug: "valentines-collection",
    title: "Valentine's Day Collection",
    description: "Something sweet for someone sweet — berries, cream and chocolate.",
    coverImage: {
      src: "/images/menu/pastry-berry-danish.jpg",
      alt: "A berry-topped pastry",
    },
    startDate: "2027-02-01",
    endDate: "2027-02-14",
    ctaLabel: "Explore the Collection",
    ctaUrl: "/menu",
    isPlaceholder: true,
  },
  {
    id: "songkran-collection",
    slug: "songkran-collection",
    title: "Songkran Collection",
    description: "Cool, refreshing treats to celebrate the Thai New Year.",
    coverImage: {
      src: "/images/menu/beverage-matcha-latte.jpg",
      alt: "An iced matcha latte",
    },
    startDate: "2027-04-10",
    endDate: "2027-04-16",
    ctaLabel: "Explore the Collection",
    ctaUrl: "/menu",
    isPlaceholder: true,
  },

  // ——— Archived (past): kept for reference, never shown as current ———
  {
    id: "vegetarian-festival-collection",
    slug: "vegetarian-festival-collection",
    title: "Vegetarian Festival Collection",
    description: "Plant-based pastries created for Phuket's Vegetarian Festival.",
    coverImage: {
      src: "/images/menu/cake-matcha.jpg",
      alt: "A green matcha cake",
    },
    startDate: "2026-10-10",
    endDate: "2026-10-20",
    isPlaceholder: true,
  },

  // ——— TEMPLATE — add a collection by copying the block below ———
  // Collections are added manually and never assumed to repeat every year.
  //
  // {
  //   id: "unique-collection-id",
  //   slug: "unique-collection-slug",
  //   title: "[Collection name]",
  //   description: "[One or two sentences]",
  //   coverImage: { src: "/images/collections/[file].jpg", alt: "[Description]" },
  //   startDate: "YYYY-MM-DD",
  //   endDate: "YYYY-MM-DD",
  //   ctaLabel: "Explore the Collection",
  //   ctaUrl: "/menu",
  // },
];

// ——— Date & selection logic ———

/** The resolved, date-aware status of an item. */
export type ResolvedNewsStatus = "draft" | "archived" | "scheduled" | "published" | "expired";

/**
 * Resolves an item's real status for a given Phuket calendar day. Manual
 * drafts/archives always win; everything else follows the dates.
 */
export function resolveNewsStatus(
  item: NewsItem,
  todayISO: string,
): ResolvedNewsStatus {
  if (item.status === "Draft") return "draft";
  if (item.status === "Archived") return "archived";
  if (item.publishDate > todayISO) return "scheduled";
  if (item.endDate && item.endDate < todayISO) return "expired";
  return "published";
}

/** `true` only when the item should be visible on the public page today. */
export function isNewsPublished(item: NewsItem, todayISO: string): boolean {
  return resolveNewsStatus(item, todayISO) === "published";
}

/** Newest publication first, then title — a stable, predictable order. */
function compareByPublishDateDesc(a: NewsItem, b: NewsItem): number {
  return (
    b.publishDate.localeCompare(a.publishDate) || a.title.localeCompare(b.title)
  );
}

/** Every currently visible item, newest first. */
export function selectPublishedNews(
  news: readonly NewsItem[],
  todayISO: string,
): NewsItem[] {
  return news
    .filter((item) => isNewsPublished(item, todayISO))
    .sort(compareByPublishDateDesc);
}

/**
 * The single item highlighted in the featured section. When more than one item
 * is flagged, the most recently published one wins so only one is ever shown.
 */
export function selectFeaturedNews(
  news: readonly NewsItem[],
  todayISO: string,
): NewsItem | undefined {
  return selectPublishedNews(news, todayISO).find((item) => item.featured);
}

/** Narrows a list to a single category; `"All"` returns the list unchanged. */
export function filterNewsByCategory(
  news: readonly NewsItem[],
  category: NewsFilter,
): NewsItem[] {
  if (category === "All") return [...news];
  return news.filter((item) => item.category === category);
}

/** Where a collection sits in its lifecycle for a given day. */
export function resolveCollectionStatus(
  collection: SeasonalCollection,
  todayISO: string,
): SeasonalCollectionStatus {
  if (todayISO < collection.startDate) return "upcoming";
  if (todayISO > collection.endDate) return "past";
  return "active";
}

export interface ActiveCollections {
  /** Running now, soonest to finish first. */
  active: SeasonalCollection[];
  /** Starting later, soonest first. */
  upcoming: SeasonalCollection[];
}

/**
 * Splits the collections into what is running now and what is still to come.
 * Past collections are excluded so they can never show as current; their
 * records stay in the data file for reuse.
 */
export function selectActiveCollections(
  collections: readonly SeasonalCollection[],
  todayISO: string,
): ActiveCollections {
  const active: SeasonalCollection[] = [];
  const upcoming: SeasonalCollection[] = [];

  for (const collection of collections) {
    const status = resolveCollectionStatus(collection, todayISO);
    if (status === "active") active.push(collection);
    if (status === "upcoming") upcoming.push(collection);
  }

  active.sort(
    (a, b) => a.endDate.localeCompare(b.endDate) || a.title.localeCompare(b.title),
  );
  upcoming.sort(
    (a, b) =>
      a.startDate.localeCompare(b.startDate) || a.title.localeCompare(b.title),
  );

  return { active, upcoming };
}

/**
 * Development-only guard against malformed entries. It warns rather than
 * throwing so a typo can never take the site down; production is unaffected.
 */
function warnOnInvalidNews(
  news: readonly NewsItem[],
  collections: readonly SeasonalCollection[],
): void {
  const iso = /^\d{4}-\d{2}-\d{2}$/;
  const seenNews = new Set<string>();

  for (const item of news) {
    const problems: string[] = [];
    if (!item.id) problems.push("missing id");
    if (seenNews.has(item.id)) problems.push(`duplicate id "${item.id}"`);
    seenNews.add(item.id);
    if (!item.title?.trim()) problems.push("missing title");
    if (!item.coverImage?.src) problems.push("missing coverImage");
    if (!iso.test(item.publishDate)) problems.push(`invalid publishDate "${item.publishDate}"`);
    if (item.endDate && !iso.test(item.endDate)) problems.push(`invalid endDate "${item.endDate}"`);
    if (
      item.startDate &&
      item.endDate &&
      iso.test(item.startDate) &&
      iso.test(item.endDate) &&
      item.startDate > item.endDate
    ) {
      problems.push("startDate is after endDate");
    }
    if (problems.length > 0) {
      console.warn(`[news-config] "${item.id || item.title}": ${problems.join("; ")}`);
    }
  }

  const seenCollections = new Set<string>();
  for (const collection of collections) {
    const problems: string[] = [];
    if (!collection.id) problems.push("missing id");
    if (seenCollections.has(collection.id)) problems.push(`duplicate id "${collection.id}"`);
    seenCollections.add(collection.id);
    if (!collection.title?.trim()) problems.push("missing title");
    if (!iso.test(collection.startDate)) problems.push(`invalid startDate "${collection.startDate}"`);
    if (!iso.test(collection.endDate)) problems.push(`invalid endDate "${collection.endDate}"`);
    if (
      iso.test(collection.startDate) &&
      iso.test(collection.endDate) &&
      collection.startDate > collection.endDate
    ) {
      problems.push("startDate is after endDate");
    }
    if (problems.length > 0) {
      console.warn(
        `[news-config] collection "${collection.id || collection.title}": ${problems.join("; ")}`,
      );
    }
  }
}

if (process.env.NODE_ENV !== "production") {
  warnOnInvalidNews(NEWS, SEASONAL_COLLECTIONS);
}

// ——— Page copy ———

export const NEWS_CONFIG = {
  hero: {
    eyebrow: "WHAT'S NEWS",
    heading: "Discover What's Happening at Tera",
    description:
      "A little something new is always happening at Tera. Explore our latest creations, special offers and events.",
    image: {
      src: "/images/menu/hero/croissants-counter.jpg",
      alt: "Freshly baked croissants arranged on a warm bakery counter",
    },
  },
  featured: {
    label: "Featured",
  },
  seasonal: {
    label: "Seasonal Collections",
    heading: "Celebrate the Season with Tera",
    description: "Special creations and moments inspired by the seasons, made with love.",
    ctaLabel: "Explore Our Collections",
    ctaUrl: "/menu",
    statusLabels: {
      active: "Now",
      upcoming: "Coming Soon",
    },
    emptyMessage:
      "No seasonal collections right now — something new is always on its way.",
  },
  latest: {
    label: "Latest News",
    heading: "Latest News From Our Bakery",
    description:
      "Stay updated with our latest news, from new menus to special offers.",
    emptyMessage:
      "Nothing here yet for this category. Try another filter — new stories are always on the way.",
  },
  events: {
    label: "Upcoming Event",
    heading: "See You Around Phuket",
    description:
      "A quick look at where you can find us next. The full calendar lives on our Find Us page.",
    ctaLabel: "Explore All Events",
    ctaUrl: "/findus#whats-happening",
    emptyMessage:
      "We're between appearances right now. Check back soon for our next market or festival.",
    maxItems: 2,
  },
  social: {
    label: "Follow Our Journey",
    heading: "A Little More Tera",
    description: "Follow us for daily moments, new creations and more.",
    ctaLabel: "Follow us on Instagram",
    comingSoonNote: "The official Instagram profile is awaiting confirmation.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1758634553713-8130e8a5761d?auto=format&fit=crop&fm=jpg&q=85&w=900",
        alt: "Golden croissant and pastry served on a plate",
      },
      {
        src: "https://images.unsplash.com/photo-1763683944413-731050054d3a?auto=format&fit=crop&fm=jpg&q=85&w=900",
        alt: "Croissant with berries arranged for a café treat",
      },
      {
        src: "https://images.unsplash.com/photo-1769138886199-7cc55bf86da5?auto=format&fit=crop&fm=jpg&q=85&w=900",
        alt: "Croissant and coffee on a café table",
      },
      {
        src: "https://images.unsplash.com/photo-1761065110228-803e1fbc3d0a?auto=format&fit=crop&fm=jpg&q=85&w=900",
        alt: "Welcoming café storefront with baked goods inside",
      },
      {
        src: "https://images.unsplash.com/photo-1769138886199-7cc55bf86da5?auto=format&fit=crop&fm=jpg&q=85&w=900",
        alt: "Coffee and pastry in a relaxed café setting",
      },
    ],
  },
  cta: {
    heading: "See You Soon in Phuket",
    description: "Experience the taste of France, right here in Phuket.",
    ctaLabel: "Visit Us",
    ctaUrl: "/findus",
    image: {
      src: "/Brand_Identity/Key_Visual/visit_store_storefront.jpg",
      alt: "Tera Boulanger storefront in Phuket Old Town",
    },
  },
  ownerNote:
    "Everything on this page is clearly-labelled sample content that previews the layout. Replace the titles, dates, images and links with confirmed information — promotions disappear on their own once their end date passes, and draft or scheduled items stay hidden automatically.",
  categories: NEWS_CATEGORIES,
  filters: NEWS_FILTERS,
  news: NEWS,
  collections: SEASONAL_COLLECTIONS,
} as const;
