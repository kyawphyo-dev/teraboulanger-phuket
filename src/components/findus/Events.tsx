import Image from "next/image";
import {
  EVENT_CATEGORY_LABELS,
  EVENTS_CONFIG,
  bangkokISODate,
  formatEventDateRange,
  formatEventTime,
  selectActiveEvents,
  type Event,
} from "@/lib/events-config";
import Reveal from "@/components/animations/Reveal";
import StaggerContainer from "@/components/animations/StaggerContainer";
import StaggerItem from "@/components/animations/StaggerItem";

const BRAND_SYMBOL = "/Brand_Identity/Logo/logo_symbol_orange.png";

/**
 * Events — the "What's Happening" section of the Find Us page.
 *
 * Temporary Tera appearances around Phuket, split into what is taking place
 * today and what is still to come. Which events appear is decided entirely from
 * the dates in `events-config.ts`, resolved in the Phuket timezone, so finished
 * events drop out on their own and nothing needs editing when a date passes.
 *
 * This is a server component: "today" is resolved once at render/revalidation
 * time (see `revalidate` on the Find Us page), so the HTML already contains the
 * correct listing and there is no server/client date mismatch to hydrate.
 */
export default function Events() {
  const {
    label,
    heading,
    description,
    currentHeading,
    upcomingHeading,
    emptyMessage,
    ownerNote,
    events,
  } = EVENTS_CONFIG;

  const { current, upcoming } = selectActiveEvents(events, bangkokISODate());
  const hasEvents = current.length > 0 || upcoming.length > 0;

  return (
    <section
      id="whats-happening"
      aria-labelledby="whats-happening-heading"
      className="scroll-mt-20 bg-bg py-16 text-text sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* ——— Introduction — above the content, left-aligned ——— */}
        <Reveal effect="fade-up" className="max-w-2xl">
          <p className="flex items-center gap-3 text-[10px] font-bold tracking-[0.3em] text-brand uppercase sm:text-xs">
            <SparkIcon className="h-3.5 w-3.5 shrink-0" />
            {label}
            <span aria-hidden="true" className="h-px w-8 bg-brand/40" />
          </p>
          <h2
            id="whats-happening-heading"
            className="mt-5 font-serif text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-tight"
          >
            {heading}
          </h2>
          <p className="mt-5 font-sans text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </Reveal>

        {hasEvents ? (
          <div className="mt-10 flex flex-col gap-14 sm:mt-12 sm:gap-16 lg:mt-14">
            {current.length > 0 && (
              <EventGroup
                id="currently-happening"
                heading={currentHeading}
                events={current}
                live
              />
            )}
            {upcoming.length > 0 && (
              <EventGroup
                id="coming-up"
                heading={upcomingHeading}
                events={upcoming}
              />
            )}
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
            <p className="max-w-md font-sans text-sm leading-relaxed text-muted sm:text-base">
              {emptyMessage}
            </p>
          </Reveal>
        )}

        {/* ——— Placeholder disclosure ——— */}
        <div className="mx-auto mt-10 max-w-4xl rounded-sm border border-dashed border-border bg-surface/60 px-4 py-3 sm:mt-12">
          <p className="text-[12px] leading-relaxed text-subtle">
            <span className="font-semibold text-brand">
              Note for the owner:
            </span>{" "}
            {ownerNote}
          </p>
        </div>
      </div>
    </section>
  );
}

// ——— Subsection (Currently Happening / Coming Up) ———

function EventGroup({
  id,
  heading,
  events,
  live = false,
}: {
  id: string;
  heading: string;
  events: Event[];
  live?: boolean;
}) {
  return (
    <section aria-labelledby={`${id}-heading`}>
      <Reveal effect="fade-up" className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {live && <LiveDot />}
        <h3
          id={`${id}-heading`}
          className="font-serif text-[22px] leading-tight tracking-tight sm:text-[26px]"
        >
          {heading}
        </h3>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-border/60 sm:block" />
      </Reveal>

      <StaggerContainer className="mt-6 grid grid-cols-1 gap-6 sm:mt-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {events.map((event) => (
          <StaggerItem key={event.id} className="h-full">
            <EventCard event={event} live={live} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

/** A small, still "happening now" indicator used beside the live heading. */
function LiveDot() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full bg-brand/25"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
    </span>
  );
}

// ——— Event card ———

function EventCard({ event, live }: { event: Event; live: boolean }) {
  const {
    title,
    description,
    image,
    venue,
    address,
    category,
    featured,
    notes,
    isPlaceholder,
  } = event;

  const dateRange = formatEventDateRange(event.startDate, event.endDate);
  const time = formatEventTime(event);
  const addressLines = [address?.line1, address?.line2].filter(
    (line): line is string => Boolean(line && line.trim()),
  );

  // The event page (if any) is the card's main destination; social posts stand
  // in for it when there is no official page.
  const primaryUrl = event.eventWebsite ?? event.socialUrl;

  const actions: { label: string; href: string }[] = [];
  if (event.googleMapsUrl) {
    actions.push({ label: "Get Directions", href: event.googleMapsUrl });
  }
  if (event.eventWebsite) {
    actions.push({ label: "Event Details", href: event.eventWebsite });
  }
  if (event.socialUrl) {
    actions.push({ label: "Learn More", href: event.socialUrl });
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-border/60 bg-surface transition-colors duration-300 hover:border-brand/40 focus-within:border-brand/50">
      {/* ——— Poster / photograph ——— */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt sm:aspect-[16/10]">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface-alt p-6">
            <Image
              src={BRAND_SYMBOL}
              alt=""
              aria-hidden="true"
              width={120}
              height={120}
              className="h-10 w-auto object-contain opacity-60"
            />
            <span className="text-center font-sans text-[10px] tracking-[0.2em] text-subtle uppercase">
              Poster to come
            </span>
          </div>
        )}

        {/* Status / sample badges — top-left, stacked */}
        <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-2">
          {live && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 font-sans text-[10px] font-bold tracking-[0.16em] text-brand-contrast uppercase shadow-sm">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-contrast" />
              Happening Now
            </span>
          )}
          {isPlaceholder && (
            <span className="rounded-full bg-black/70 px-3 py-1 font-sans text-[10px] font-bold tracking-[0.2em] text-cream uppercase backdrop-blur-sm">
              Sample
            </span>
          )}
        </div>

        {featured && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-cream px-3 py-1 font-sans text-[10px] font-bold tracking-[0.16em] text-black uppercase shadow-sm">
            Featured
          </span>
        )}
      </div>

      {/* ——— Details ——— */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Date (the primary signal) + category type tag */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-brand uppercase sm:text-[12px]">
            <CalendarIcon className="h-3.5 w-3.5 shrink-0" />
            <time dateTime={event.startDate}>{dateRange}</time>
          </p>
          {category && (
            <span className="rounded-full border border-border px-2.5 py-0.5 font-sans text-[10px] font-semibold tracking-[0.14em] text-subtle uppercase">
              {EVENT_CATEGORY_LABELS[category]}
            </span>
          )}
        </div>

        <h4 className="mt-3 font-serif text-[20px] leading-tight tracking-tight text-text sm:text-[23px]">
          {title}
        </h4>

        {description && (
          <p className="mt-3 font-sans text-[13px] leading-relaxed text-muted sm:text-sm">
            {description}
          </p>
        )}

        <div className="mt-5 flex flex-col gap-3.5">
          <div className="flex items-start gap-2.5 font-sans text-[13px] leading-relaxed text-muted sm:text-sm">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <address className="not-italic">
              <span className="block font-medium text-text">{venue}</span>
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          {time && (
            <p className="flex items-start gap-2.5 font-sans text-[13px] leading-relaxed text-muted sm:text-sm">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{time}</span>
            </p>
          )}
        </div>

        {notes && (
          <p className="mt-4 font-sans text-[12px] leading-relaxed text-subtle italic">
            {notes}
          </p>
        )}

        {/* ——— Actions — only rendered when a real destination exists ——— */}
        {actions.length > 0 && (
          <div className="relative z-20 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/60 pt-5">
            {actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-brand uppercase transition-colors duration-200 hover:text-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                {action.label}
                <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Whole-card link — only when there is a meaningful destination */}
      {primaryUrl && (
        <a
          href={primaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open event details for ${title}`}
          className="absolute inset-0 z-10 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        />
      )}
    </article>
  );
}

// ——— Internal icons ———

function SparkIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </svg>
  );
}

function CalendarIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  );
}

function ClockIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

function MapPinIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
