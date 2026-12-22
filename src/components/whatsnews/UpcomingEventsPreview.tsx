import Image from "next/image";
import Link from "next/link";
import {
  EVENT_CATEGORY_LABELS,
  formatEventDateRange,
  type Event,
} from "@/lib/events-config";
import { NEWS_CONFIG } from "@/lib/news-config";
import Reveal from "@/components/animations/Reveal";

const BRAND_SYMBOL = "/Brand_Identity/Logo/logo_symbol_orange.png";

/**
 * Upcoming events preview — "See You Around Phuket".
 *
 * A short preview of where Tera will be next, not a second event system: it
 * reuses the same `events-config` data and the same Phuket date logic as the
 * Find Us page, and simply trims the list to the next one or two appearances.
 * "Explore All Events" points at the existing Find Us events section, so the
 * full calendar lives in one place only.
 */
export default function UpcomingEventsPreview({
  events,
  todayISO,
}: {
  events: Event[];
  todayISO: string;
}) {
  const { label, heading, description, ctaLabel, ctaUrl, emptyMessage } =
    NEWS_CONFIG.events;

  return (
    <section
      aria-labelledby="news-events-heading"
      className="bg-surface-alt py-16 text-text sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal effect="fade-up" className="max-w-xl">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-brand sm:text-xs">
              {label}
              <span aria-hidden="true" className="h-px w-9 bg-brand/50" />
            </p>
            <h2
              id="news-events-heading"
              className="mt-5 font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.04] tracking-tight"
            >
              {heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
          </Reveal>

          <Reveal effect="fade-up" className="shrink-0">
            <Link
              href={ctaUrl}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-bg px-6 py-3 text-[12px] font-semibold text-text transition-colors duration-200 hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt"
            >
              {ctaLabel}
              <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        {events.length > 0 ? (
          <div className="mt-10 flex flex-col gap-6 sm:mt-12">
            {events.map((event, index) => (
              <EventBanner
                key={event.id}
                event={event}
                live={event.startDate <= todayISO && event.endDate >= todayISO}
                delay={index * 0.08}
              />
            ))}
          </div>
        ) : (
          <Reveal
            effect="fade-up"
            className="mt-10 flex flex-col items-center gap-4 rounded-sm border border-dashed border-border bg-surface/50 px-6 py-14 text-center sm:mt-12"
          >
            <Image
              src={BRAND_SYMBOL}
              alt=""
              aria-hidden="true"
              width={120}
              height={120}
              className="h-9 w-auto object-contain opacity-50"
            />
            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
              {emptyMessage}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

// ——— Event banner ———

function EventBanner({
  event,
  live,
  delay,
}: {
  event: Event;
  live: boolean;
  delay: number;
}) {
  const dateRange = formatEventDateRange(event.startDate, event.endDate);
  const category = event.category
    ? EVENT_CATEGORY_LABELS[event.category]
    : undefined;

  return (
    <Reveal effect="fade-up" delay={delay}>
      <article className="group grid grid-cols-1 overflow-hidden rounded-sm border border-border/60 bg-bg sm:grid-cols-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface sm:col-span-5 sm:aspect-auto sm:min-h-[230px]">
          {event.image ? (
            <Image
              src={event.image.src}
              alt={event.image.alt}
              fill
              sizes="(max-width: 640px) 100vw, 40vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-surface-alt">
              <Image
                src={BRAND_SYMBOL}
                alt=""
                aria-hidden="true"
                width={120}
                height={120}
                className="h-10 w-auto object-contain opacity-60"
              />
            </div>
          )}

          {live && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-contrast shadow-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand-contrast"
              />
              Happening Now
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand sm:text-[12px]">
            <CalendarIcon className="h-3.5 w-3.5 shrink-0" />
            <time dateTime={event.startDate}>{dateRange}</time>
            {category && (
              <span className="font-sans font-semibold tracking-[0.14em] text-subtle">
                · {category}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-serif text-[22px] leading-tight tracking-tight sm:text-[26px]">
            {event.title}
          </h3>

          <p className="mt-3 flex items-start gap-2 text-[13px] leading-relaxed text-muted sm:text-sm">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>{event.venue}</span>
          </p>

          {event.description && (
            <p className="mt-3 text-[13px] leading-relaxed text-muted sm:text-sm">
              {event.description}
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}

// ——— Internal icons ———

function ArrowRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function CalendarIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  );
}

function MapPinIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
