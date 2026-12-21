/**
 * Temporary appearances — food festivals, special markets, pop-ups and other
 * events around Phuket, shown in the "What's Happening" section of the Find Us
 * page.
 *
 * This module is the single source of truth for event content. Data lives here
 * — never inside the presentation components — so it can later be migrated to a
 * database and managed from an admin dashboard without touching the public UI.
 *
 * Everything is driven by the event dates:
 *   • before `startDate`            → shown under "Coming Up"
 *   • `startDate`…`endDate` (incl.) → shown under "Currently Happening"
 *   • after `endDate`               → finished and hidden automatically
 *
 * Dates are plain ISO `YYYY-MM-DD` strings compared as strings, and "today" is
 * resolved in the Phuket timezone (`Asia/Bangkok`) — never UTC — so an event
 * never appears a day early or lingers a day late.
 *
 * To add an event, copy the template at the bottom of the `EVENTS` array, give
 * it a unique `id`/`slug`, fill in the details and set `published: true`.
 *
 * IMPORTANT: every entry below is an unconfirmed SAMPLE. Nothing here implies a
 * confirmed Tera Boulanger appearance. Replace the dates, venues, addresses and
 * links with verified information and delete `isPlaceholder` once confirmed.
 */

import type { LocationAddress, LocationImage } from "./markets-config";

/** The kinds of temporary appearance Tera makes. */
export type EventCategory =
  | "food-festival"
  | "market"
  | "pop-up"
  | "music-festival"
  | "community"
  | "food-drink"
  | "collaboration"
  | "other";

/** Human-readable label for each category, used as the small type tag. */
export const EVENT_CATEGORY_LABELS: Record<EventCategory, string> = {
  "food-festival": "Food Festival",
  market: "Special Market",
  "pop-up": "Pop-Up",
  "music-festival": "Music Festival",
  community: "Community Event",
  "food-drink": "Food & Drink",
  collaboration: "Collaboration",
  other: "Event",
};

export interface Event {
  /** Stable unique id — also used as the React key. */
  id: string;
  /** URL-safe identifier — reserved for future per-event detail pages. */
  slug: string;
  /** Event name. */
  title: string;
  /** Short description shown on the card. */
  description: string;

  /** Event poster / cover photograph. Optional — a brand panel is used when absent. */
  image?: LocationImage;
  /** Additional photographs — reserved for a future event detail view. */
  gallery?: LocationImage[];

  /** Inclusive start date, ISO `YYYY-MM-DD`. */
  startDate: string;
  /** Inclusive end date, ISO `YYYY-MM-DD` — equals `startDate` for single-day events. */
  endDate: string;
  /** Optional start time, free text, e.g. "11:00 AM". */
  startTime?: string;
  /** Optional end time, free text, e.g. "9:00 PM". */
  endTime?: string;

  /** Venue name. Required. */
  venue: string;
  /** Venue address. Optional. */
  address?: LocationAddress;
  /** Google Maps link for this exact location. */
  googleMapsUrl?: string;

  /** Official event page, if the organiser publishes one. */
  eventWebsite?: string;
  /** Instagram or other social announcement for the event. */
  socialUrl?: string;
  /** Organiser name — reserved for a future event detail view. */
  organizer?: string;
  /** Category — drives the small type tag on the card. */
  category?: EventCategory;

  /** Featured events get an extra highlight badge. */
  featured?: boolean;
  /** Only `true` events are ever shown publicly. Use `false` for drafts. */
  published: boolean;
  /** Extra visitor-facing note, e.g. "While stocks last". Optional. */
  notes?: string;

  /** Marks unconfirmed sample content so it is badged in the UI. */
  isPlaceholder?: boolean;
}

const EVENTS: Event[] = [
  // ——— SAMPLE — single-day pop-up (shares its start date with the sample below) ———
  {
    id: "sample-old-town-popup",
    slug: "sample-old-town-popup",
    title: "Sample Pop-Up: Old Town Morning Market",
    description:
      "Sample event — awaiting confirmation of Tera's appearance, dates and venue.",
    image: {
      src: "/images/partners/demo-cafe-exterior.jpg",
      alt: "Sample event photograph — not a confirmed Tera Boulanger appearance",
    },
    startDate: "2027-02-05",
    endDate: "2027-02-05",
    startTime: "9:00 AM",
    endTime: "2:00 PM",
    venue: "[Venue name pending]",
    address: {
      line1: "[Street name], Phuket Old Town",
      line2: "Phuket [postcode], Thailand",
    },
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Phuket+Old+Town", // Placeholder
    eventWebsite: "https://example.com/sample-event", // Placeholder
    category: "pop-up",
    featured: true,
    published: true,
    isPlaceholder: true,
  },

  // ——— SAMPLE — three-day festival booth (same start date as the sample above) ———
  {
    id: "sample-phuket-food-festival",
    slug: "sample-phuket-food-festival",
    title: "Sample Festival Booth: Phuket Food Festival",
    description:
      "Sample event — a multi-day appearance showing how a longer run is listed.",
    image: {
      src: "/images/partners/demo-restaurant-croissant.jpg",
      alt: "Sample event photograph — not a confirmed Tera Boulanger appearance",
    },
    startDate: "2027-02-05",
    endDate: "2027-02-07",
    startTime: "11:00 AM",
    endTime: "9:00 PM",
    venue: "[Venue name pending]",
    address: {
      line1: "[Grounds / hall name]",
      line2: "[District], Phuket [postcode], Thailand",
    },
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Phuket+Food+Festival", // Placeholder
    socialUrl: "https://www.instagram.com/", // Placeholder
    category: "food-festival",
    published: true,
    isPlaceholder: true,
  },

  // ——— SAMPLE — multi-day market crossing into the new year (no image, no links) ———
  {
    id: "sample-new-year-market",
    slug: "sample-new-year-market",
    title: "Sample Stand: New Year Community Market",
    description:
      "Sample event — demonstrates a run that crosses the year boundary, with no poster and no links.",
    startDate: "2026-12-30",
    endDate: "2027-01-02",
    venue: "[Venue name pending]",
    category: "market",
    published: true,
    isPlaceholder: true,
  },

  // ——— SAMPLE — draft: keep `published: false` and it never appears publicly ———
  {
    id: "sample-draft-event",
    slug: "sample-draft-event",
    title: "Sample Draft: Unconfirmed Appearance",
    description:
      "Draft sample — hidden from the website until `published` is set to true.",
    startDate: "2027-03-20",
    endDate: "2027-03-21",
    startTime: "10:00 AM",
    endTime: "4:00 PM",
    venue: "[Venue name pending]",
    category: "community",
    published: false,
    isPlaceholder: true,
  },

  // ——— TEMPLATE — add a new event by copying the block below ———
  // Replace every bracket value with *verified* information, set `published`
  // to `true` to make it live, and delete `isPlaceholder` once confirmed.
  // `endDate` is inclusive — a single-day event simply repeats `startDate`.
  //
  // {
  //   id: "unique-event-id",
  //   slug: "unique-event-slug",
  //   title: "[Event name]",
  //   description: "[One or two sentences for the card]",
  //   image: {
  //     src: "/images/events/event-name.jpg",
  //     alt: "[Photograph description]",
  //   },
  //   startDate: "YYYY-MM-DD",
  //   endDate: "YYYY-MM-DD",
  //   startTime: "[11:00 AM]",      // optional
  //   endTime: "[9:00 PM]",         // optional
  //   venue: "[Venue name]",
  //   address: {
  //     line1: "[Street address]",
  //     line2: "[City, postcode, country]",   // optional
  //   },
  //   googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=[Venue+Phuket]",
  //   eventWebsite: "https://[organiser-site]",
  //   socialUrl: "https://www.instagram.com/p/[post]",
  //   organizer: "[Organiser name]",
  //   category: "pop-up",
  //   featured: false,
  //   published: true,
  //   notes: "[Anything visitors should know]",
  // },
];

// ——— Date helpers (Phuket timezone) ———

const BANGKOK_DATE_PARTS = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Bangkok",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * "Today" in Phuket (Asia/Bangkok, UTC+7) as an ISO `YYYY-MM-DD` string.
 *
 * `Intl` resolves the date in the target timezone directly, so there is no
 * manual UTC offset arithmetic and no risk of an event appearing or expiring a
 * day early. Thailand has no daylight saving, but the formatter handles it
 * regardless.
 */
export function bangkokISODate(date: Date = new Date()): string {
  const values: Record<string, string> = {};
  for (const part of BANGKOK_DATE_PARTS.formatToParts(date)) {
    values[part.type] = part.value;
  }
  return `${values.year}-${values.month}-${values.day}`;
}

/** Parses an ISO `YYYY-MM-DD` string as a local date (never UTC-shifted). */
function parseISODate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

const DAY_ONLY = new Intl.DateTimeFormat("en-GB", { day: "numeric" });
const DAY_MONTH = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
});
const MONTH_YEAR = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
});
const FULL_DATE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/**
 * Formats an inclusive date range without repeating shared parts:
 *   single day   → "21 December 2026"
 *   same month   → "21–23 December 2026"
 *   same year    → "30 January – 2 February 2027"
 *   across years → "28 December 2026 – 2 January 2027"
 */
export function formatEventDateRange(start: string, end: string): string {
  const from = parseISODate(start);
  const to = parseISODate(end);

  if (from.getTime() === to.getTime()) {
    return FULL_DATE.format(from);
  }

  const sameYear = from.getFullYear() === to.getFullYear();

  if (sameYear && from.getMonth() === to.getMonth()) {
    return `${DAY_ONLY.format(from)}–${DAY_ONLY.format(to)} ${MONTH_YEAR.format(to)}`;
  }

  if (sameYear) {
    return `${DAY_MONTH.format(from)} – ${DAY_MONTH.format(to)} ${to.getFullYear()}`;
  }

  return `${FULL_DATE.format(from)} – ${FULL_DATE.format(to)}`;
}

/** Joins the optional start/end times, or `null` when neither is set. */
export function formatEventTime(
  event: Pick<Event, "startTime" | "endTime">,
): string | null {
  const { startTime, endTime } = event;
  if (startTime && endTime) return `${startTime} – ${endTime}`;
  if (startTime) return `From ${startTime}`;
  if (endTime) return `Until ${endTime}`;
  return null;
}

// ——— Selection & ordering ———

/**
 * Parses a free-text time such as "7:00 AM", "11:00am" or "17:30" into minutes
 * past midnight so events on the same day can be ordered by the clock rather
 * than alphabetically ("7:00 AM" must come before "10:00 AM"). Returns `null`
 * when the text cannot be understood.
 */
function timeToMinutes(value?: string): number | null {
  if (!value) return null;

  const match = value.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!match) return null;

  let hours = Number(match[1]);
  const minutes = match[2] ? Number(match[2]) : 0;
  const meridiem = match[3]?.toLowerCase();

  if (meridiem === "pm" && hours < 12) hours += 12;
  if (meridiem === "am" && hours === 12) hours = 0;

  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

/** Events with a readable time come first; the rest stay in a stable order. */
function orderByTime(a: Event, b: Event): number {
  const aMinutes = timeToMinutes(a.startTime);
  const bMinutes = timeToMinutes(b.startTime);

  if (aMinutes !== null && bMinutes !== null) return aMinutes - bMinutes;
  if (aMinutes !== null) return -1;
  if (bMinutes !== null) return 1;
  return (a.startTime ?? "").localeCompare(b.startTime ?? "");
}

/** Coming Up — earliest start date, then start time, then title. */
function compareUpcoming(a: Event, b: Event): number {
  return (
    a.startDate.localeCompare(b.startDate) ||
    orderByTime(a, b) ||
    a.title.localeCompare(b.title)
  );
}

/** Currently Happening — earliest end date, then start date/time, then title. */
function compareCurrent(a: Event, b: Event): number {
  return (
    a.endDate.localeCompare(b.endDate) ||
    a.startDate.localeCompare(b.startDate) ||
    orderByTime(a, b) ||
    a.title.localeCompare(b.title)
  );
}

export interface ActiveEvents {
  /** Taking place today (start ≤ today ≤ end), soonest to finish first. */
  current: Event[];
  /** Future events (start > today), nearest first. */
  upcoming: Event[];
}

/**
 * Splits the published events into the two active lists for a given Phuket
 * calendar day. Finished events (and unpublished drafts) are excluded entirely;
 * their records remain in the data file for reuse.
 */
export function selectActiveEvents(
  events: readonly Event[],
  todayISO: string,
): ActiveEvents {
  const published = events.filter((event) => event.published);

  return {
    current: published
      .filter(
        (event) => event.startDate <= todayISO && event.endDate >= todayISO,
      )
      .sort(compareCurrent),
    upcoming: published
      .filter((event) => event.startDate > todayISO)
      .sort(compareUpcoming),
  };
}

/**
 * Development-only guard against malformed entries. It warns rather than
 * throwing so a typo can never take the site down; production output is
 * unaffected.
 */
function warnOnInvalidEvents(events: readonly Event[]): void {
  const seen = new Set<string>();

  for (const event of events) {
    const problems: string[] = [];

    if (!event.id) problems.push("missing id");
    if (seen.has(event.id)) problems.push(`duplicate id "${event.id}"`);
    seen.add(event.id);
    if (!event.title?.trim()) problems.push("missing title");
    if (!event.venue?.trim()) problems.push("missing venue");

    const iso = /^\d{4}-\d{2}-\d{2}$/;
    if (!iso.test(event.startDate)) problems.push(`invalid startDate "${event.startDate}"`);
    if (!iso.test(event.endDate)) problems.push(`invalid endDate "${event.endDate}"`);
    if (iso.test(event.startDate) && iso.test(event.endDate) && event.startDate > event.endDate) {
      problems.push("startDate is after endDate");
    }

    if (problems.length > 0) {
      console.warn(
        `[events-config] "${event.id || event.title}": ${problems.join("; ")}`,
      );
    }
  }
}

if (process.env.NODE_ENV !== "production") {
  warnOnInvalidEvents(EVENTS);
}

export const EVENTS_CONFIG = {
  label: "Events & Pop-Ups",
  heading: "What's Happening",
  description:
    "Beyond our stores and weekly markets, we pop up at festivals, markets and community events around Phuket. Here's where to find us next.",
  /** Sub-heading for events taking place today. */
  currentHeading: "Currently Happening",
  /** Sub-heading for events that have not started yet. */
  upcomingHeading: "Coming Up",
  /** Shown when there is nothing happening and nothing scheduled. */
  emptyMessage:
    "Nothing scheduled at the moment. Stay tuned for our next appearance around Phuket!",
  ownerNote:
    "The events below are clearly-labelled samples that preview this section. Replace their dates, venues and links with confirmed appearances — events drop out of the listing automatically once their end date has passed.",
  events: EVENTS,
};
