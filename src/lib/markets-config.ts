/**
 * Weekly market listings for the Find Us page.
 *
 * Data lives here — never inside the presentation components — so it can later
 * be migrated to a database or an admin dashboard without touching the UI.
 *
 * A market may run on more than one weekday (`days` is an array), and any
 * number of markets may share the same day.
 *
 * IMPORTANT: every listing below is an unconfirmed SAMPLE. Market names,
 * schedules, addresses and map links are placeholders awaiting verified
 * business information. `isPlaceholder` keeps the UI honest by badging those
 * entries, and the section shows a note for the owner.
 */

export type Weekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface WeekdayMeta {
  id: Weekday;
  /** Full name — used for accessible labels. */
  label: string;
  /** Compact tab label. */
  short: string;
}

/** Display order, Monday first — the order of the tab row. */
export const WEEKDAYS: readonly WeekdayMeta[] = [
  { id: "monday", label: "Monday", short: "Mon" },
  { id: "tuesday", label: "Tuesday", short: "Tue" },
  { id: "wednesday", label: "Wednesday", short: "Wed" },
  { id: "thursday", label: "Thursday", short: "Thu" },
  { id: "friday", label: "Friday", short: "Fri" },
  { id: "saturday", label: "Saturday", short: "Sat" },
  { id: "sunday", label: "Sunday", short: "Sun" },
];

/** `Date#getDay()` order (0 = Sunday) → weekday id. */
const JS_DAY_ORDER: readonly Weekday[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

/** Maps the visitor's local `Date#getDay()` value to a weekday id. */
export function weekdayFromJsDay(jsDay: number): Weekday {
  return JS_DAY_ORDER[((jsDay % 7) + 7) % 7];
}

export interface LocationAddress {
  line1: string;
  line2?: string;
}

export interface LocationImage {
  src: string;
  alt: string;
}

export interface WeeklyMarket {
  /** Stable unique id — also used as the React key. */
  id: string;
  name: string;
  /** Every weekday this market runs on. */
  days: Weekday[];
  /** Operating hours, e.g. "5:00 PM – 10:00 PM". */
  hours: string;
  address: LocationAddress;
  /** Short description of the setting — omit rather than inventing copy. */
  description?: string;
  /** Market photograph. Optional — a brand panel is shown when absent. */
  image?: LocationImage;
  /** Google Maps deep link for this exact market. */
  mapsUrl: string;
  /** Marks unconfirmed sample content so it is badged in the UI. */
  isPlaceholder?: boolean;
}

const MARKETS: WeeklyMarket[] = [
  // ——— SAMPLE — Sunday walking street market ———
  {
    id: "sample-sunday-walking-street",
    name: "Sample Sunday Walking Street Market",
    days: ["sunday"],
    hours: "5:00 PM – 10:00 PM",
    address: {
      line1: "[Street name], Phuket Old Town",
      line2: "Phuket [postcode], Thailand",
    },
    description:
      "Sample listing — replace with the confirmed market details once verified.",
    image: {
      src: "/images/partners/demo-partner-hero.jpg",
      alt: "Sample market photograph — not a confirmed Tera Boulanger stall",
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Phuket+Old+Town", // Placeholder
    isPlaceholder: true,
  },

  // ——— SAMPLE — weekend farmers market, runs Saturday and Sunday ———
  {
    id: "sample-weekend-farmers-market",
    name: "Sample Weekend Farmers Market",
    days: ["saturday", "sunday"],
    hours: "7:00 AM – 12:00 PM",
    address: {
      line1: "[Street name], [District]",
      line2: "Phuket [postcode], Thailand",
    },
    description: "Sample listing — a market that appears on more than one day.",
    image: {
      src: "/images/partners/demo-hospitality-patio.jpg",
      alt: "Sample market photograph — not a confirmed Tera Boulanger stall",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Phuket+Weekend+Market", // Placeholder
    isPlaceholder: true,
  },

  // ——— SAMPLE — artisan bazaar, second market on Saturday and Sunday ———
  {
    id: "sample-artisan-bazaar",
    name: "Sample Old Town Artisan Bazaar",
    days: ["saturday", "sunday"],
    hours: "4:00 PM – 9:00 PM",
    address: {
      line1: "[Street name], Phuket Old Town",
      line2: "Phuket [postcode], Thailand",
    },
    description:
      "Sample listing — demonstrates several markets sharing the same day.",
    image: {
      src: "/images/partners/demo-retail-pastries.jpg",
      alt: "Sample market photograph — not a confirmed Tera Boulanger stall",
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Phuket+Old+Town", // Placeholder
    isPlaceholder: true,
  },

  // ——— SAMPLE — weekday markets ———
  {
    id: "sample-monday-morning-market",
    name: "Sample Monday Morning Market",
    days: ["monday"],
    hours: "7:00 AM – 11:00 AM",
    address: {
      line1: "[Street name], [District]",
      line2: "Phuket [postcode], Thailand",
    },
    image: {
      src: "/images/partners/demo-cafe-exterior.jpg",
      alt: "Sample market photograph — not a confirmed Tera Boulanger stall",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Phuket+Morning+Market", // Placeholder
    isPlaceholder: true,
  },
  {
    id: "sample-tuesday-night-market",
    name: "Sample Tuesday Night Market",
    days: ["tuesday"],
    hours: "5:30 PM – 10:00 PM",
    address: {
      line1: "[Street name], [District]",
      line2: "Phuket [postcode], Thailand",
    },
    image: {
      src: "/images/menu/hero/croissants-counter.jpg",
      alt: "Sample market photograph — not a confirmed Tera Boulanger stall",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Phuket+Night+Market", // Placeholder
    isPlaceholder: true,
  },
  {
    id: "sample-wednesday-community-market",
    name: "Sample Wednesday Community Market",
    days: ["wednesday"],
    hours: "8:00 AM – 1:00 PM",
    address: {
      line1: "[Street name], [District]",
      line2: "Phuket [postcode], Thailand",
    },
    image: {
      src: "/images/partners/demo-wholesale-bakery.jpg",
      alt: "Sample market photograph — not a confirmed Tera Boulanger stall",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Phuket+Community+Market", // Placeholder
    isPlaceholder: true,
  },
  {
    id: "sample-thursday-twilight-market",
    name: "Sample Thursday Twilight Market",
    days: ["thursday"],
    hours: "5:00 PM – 9:00 PM",
    address: {
      line1: "[Street name], [District]",
      line2: "Phuket [postcode], Thailand",
    },
    image: {
      src: "/images/partners/demo-restaurant-croissant.jpg",
      alt: "Sample market photograph — not a confirmed Tera Boulanger stall",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Phuket+Twilight+Market", // Placeholder
    isPlaceholder: true,
  },
  {
    id: "sample-friday-harbour-market",
    name: "Sample Friday Harbour Market",
    days: ["friday"],
    hours: "4:00 PM – 9:30 PM",
    address: {
      line1: "[Street name], [District]",
      line2: "Phuket [postcode], Thailand",
    },
    image: {
      src: "/images/menu/hero/menu_hero.jpg",
      alt: "Sample market photograph — not a confirmed Tera Boulanger stall",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Phuket+Harbour+Market", // Placeholder
    isPlaceholder: true,
  },

  // ——— TEMPLATE — additional market ———
  // Replace every bracket value with *verified* information and delete
  // `isPlaceholder` once the market is confirmed. Each market must keep its own
  // `mapsUrl`, and `days` accepts any combination of the seven weekdays.
  //
  // {
  //   id: "market-id",
  //   name: "[Market name]",
  //   days: ["saturday"],
  //   hours: "[0:00 AM – 0:00 PM]",
  //   address: {
  //     line1: "[Street address]",
  //     line2: "[City, postcode, country]",
  //   },
  //   description: "[Short description]",
  //   image: {
  //     src: "/images/markets/market-name.jpg",
  //     alt: "[Photograph description]",
  //   },
  //   mapsUrl: "https://www.google.com/maps/search/?api=1&query=[Market+name+Phuket]",
  //   isPlaceholder: true,
  // },
];

/** Markets scheduled on a given weekday, in config order. */
export function marketsForDay(
  markets: readonly WeeklyMarket[],
  day: Weekday,
): WeeklyMarket[] {
  return markets.filter((market) => market.days.includes(day));
}

/** Human-readable schedule label, e.g. "Every Sunday" or "Sat & Sun". */
export function formatMarketDays(days: readonly Weekday[]): string {
  const selected = new Set(days);
  const ordered = WEEKDAYS.filter((weekday) => selected.has(weekday.id));

  if (ordered.length === 0) return "";
  if (ordered.length === WEEKDAYS.length) return "Every day";
  if (ordered.length === 1) return `Every ${ordered[0].label}`;

  const labels = ordered.map((weekday) => weekday.short);
  return `${labels.slice(0, -1).join(", ")} & ${labels[labels.length - 1]}`;
}

export const MARKETS_CONFIG = {
  label: "Weekly Markets",
  heading: "Find Tera at the Markets",
  description:
    "Discover where to find our freshly baked treats throughout the week.",
  ownerNote:
    "The market listings below are clearly-labelled samples that preview this directory. Names, schedules, addresses and map links will be replaced with confirmed details.",
  emptyMessage: "No markets are scheduled for this day.",
  markets: MARKETS,
};
