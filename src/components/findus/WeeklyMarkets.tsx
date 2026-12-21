"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MARKETS_CONFIG,
  WEEKDAYS,
  marketsForDay,
  weekdayFromJsDay,
  type Weekday,
} from "@/lib/markets-config";
import { MOTION, MOTION_EASE } from "@/lib/motion-presets";
import Reveal from "@/components/animations/Reveal";
import MarketCard from "./MarketCard";

/**
 * Reads the visitor's local weekday on the client only.
 *
 * `useSyncExternalStore` is the sanctioned way to expose a client-only value:
 * React renders the server snapshot during SSR *and* hydration, then switches
 * to the client snapshot — so the local day never causes a hydration mismatch,
 * and no state-setting effect is needed. The store never changes, hence the
 * no-op subscription; weekday ids are strings, so the snapshot compares by
 * value and stays stable.
 */
const subscribeToDay = () => () => {};
const getClientWeekday = () => weekdayFromJsDay(new Date().getDay());
const getServerWeekday = (): Weekday | null => null;

/**
 * Weekly Markets — the day-tabbed market directory.
 *
 * The visitor's local day becomes the initially selected tab with a small
 * "Today" indicator. Every other day stays selectable, several markets can
 * share a day, and a market that runs on more than one weekday appears under
 * each of them.
 *
 * The tab row follows the ARIA tabs pattern: roving `tabIndex`, arrow/Home/End
 * keyboard navigation and a single controlled panel.
 */
export default function WeeklyMarkets() {
  const { label, heading, description, ownerNote, emptyMessage, markets } =
    MARKETS_CONFIG;

  // `null` until the visitor picks a day, so the local day stays the default
  // without an effect; an explicit choice always wins.
  const today = useSyncExternalStore(
    subscribeToDay,
    getClientWeekday,
    getServerWeekday,
  );
  const [selectedDay, setSelectedDay] = useState<Weekday | null>(null);
  const activeDay = selectedDay ?? today ?? WEEKDAYS[0].id;

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const dayMarkets = marketsForDay(markets, activeDay);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const last = WEEKDAYS.length - 1;
    let next: number;

    switch (event.key) {
      case "ArrowRight":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    setSelectedDay(WEEKDAYS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="weekly-markets"
      aria-labelledby="weekly-markets-heading"
      className="relative scroll-mt-20 overflow-hidden bg-surface-alt py-16 text-text sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* ——— Introduction — above the content, centred ——— */}
        <Reveal effect="fade-up" className="flex flex-col items-center text-center">
          <p className="flex items-center gap-2.5 text-[10px] font-bold tracking-[0.3em] text-brand uppercase sm:text-xs">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
            {label}
          </p>
          <h2
            id="weekly-markets-heading"
            className="mt-5 max-w-2xl font-serif text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-tight"
          >
            {heading}
          </h2>
          <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </Reveal>

        {/* ——— Compact day tabs ——— */}
        <Reveal effect="fade-up" delay={0.08} className="mt-10 sm:mt-12">
          <div className="scrollbar-hide -mx-5 overflow-x-auto px-5 pb-7 sm:mx-0 sm:px-0">
            <div
              role="tablist"
              aria-label="Choose a day"
              className="flex w-max min-w-full items-start justify-start gap-2 sm:justify-center"
            >
              {WEEKDAYS.map((day, index) => {
                const isActive = day.id === activeDay;
                const isToday = day.id === today;

                return (
                  <button
                    key={day.id}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    id={`market-tab-${day.id}`}
                    aria-selected={isActive}
                    aria-controls="market-panel"
                    aria-label={`${day.label}${isToday ? ", today" : ""}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setSelectedDay(day.id)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={`relative inline-flex h-10 shrink-0 items-center justify-center rounded-full border px-4 text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt sm:h-11 sm:px-5 sm:text-[13px] ${
                      isActive
                        ? "border-brand"
                        : "border-border text-muted hover:border-brand/50 hover:text-brand"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="market-day-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-brand"
                        transition={{
                          duration: MOTION.duration.fast,
                          ease: MOTION_EASE,
                        }}
                      />
                    )}
                    <span
                      className={`relative z-10 ${
                        isActive ? "text-brand-contrast" : ""
                      }`}
                    >
                      {day.short}
                    </span>
                    {isToday && (
                      <span
                        aria-hidden="true"
                        className="absolute top-full left-1/2 mt-2 -translate-x-1/2 text-[9px] font-bold tracking-[0.18em] text-brand uppercase whitespace-nowrap"
                      >
                        Today
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* ——— Markets for the selected day ——— */}
        <div id="market-panel" role="tabpanel" aria-labelledby={`market-tab-${activeDay}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: MOTION.duration.fast, ease: MOTION_EASE }}
              className="flex flex-col gap-6 sm:gap-7"
            >
              {dayMarkets.length > 0 ? (
                dayMarkets.map((market) => (
                  <MarketCard key={market.id} market={market} />
                ))
              ) : (
                <p className="rounded-sm border border-dashed border-border px-5 py-10 text-center font-sans text-sm text-muted">
                  {emptyMessage}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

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

function MapPinIcon({ className = "" }: { className?: string }) {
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
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
