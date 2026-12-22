"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  NEWS_CONFIG,
  NEWS_FILTERS,
  formatNewsDate,
  type NewsFilter,
  type NewsItem,
} from "@/lib/news-config";
import Reveal from "@/components/animations/Reveal";
import StaggerContainer from "@/components/animations/StaggerContainer";
import StaggerItem from "@/components/animations/StaggerItem";

const BRAND_SYMBOL = "/Brand_Identity/Logo/logo_symbol_orange.png";

/**
 * Latest news — the browsable feed ("Latest News From Our Bakery").
 *
 * The category filters actually work: choosing one narrows the cards below
 * without a reload, and a sensible empty state appears when a category has no
 * stories yet. The list itself is assembled on the server (already filtered by
 * date and sorted), so this component only holds the selected filter — there is
 * no client/server date mismatch to hydrate.
 *
 * The pills are buttons with `aria-pressed`, so they are keyboard navigable and
 * announce their state; the result count is exposed through a live region.
 */
export default function LatestNews({ items }: { items: NewsItem[] }) {
  const [active, setActive] = useState<NewsFilter>("All");
  const { label, heading, description, emptyMessage } = NEWS_CONFIG.latest;

  const visible =
    active === "All"
      ? items
      : items.filter((item) => item.category === active);

  return (
    <section
      aria-labelledby="latest-news-heading"
      className="bg-bg py-16 text-text sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <Reveal effect="fade-up" className="max-w-xl">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-brand sm:text-xs">
              {label}
              <span aria-hidden="true" className="h-px w-9 bg-brand/50" />
            </p>
            <h2
              id="latest-news-heading"
              className="mt-5 font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.04] tracking-tight"
            >
              {heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
          </Reveal>

          <NewsFilterBar active={active} onChange={setActive} />
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? "update" : "updates"} shown
          {active === "All" ? "." : ` for ${active}.`}
        </p>

        {visible.length > 0 ? (
          <StaggerContainer
            key={active}
            className="mt-10 grid grid-cols-1 gap-7 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {visible.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <NewsCard item={item} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <Reveal
            effect="fade-up"
            className="mt-10 flex flex-col items-center gap-5 rounded-sm border border-dashed border-border bg-surface/50 px-6 py-14 text-center sm:mt-12"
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
            <button
              type="button"
              onClick={() => setActive("All")}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-[12px] font-semibold text-text transition-colors duration-200 hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              Show all news
            </button>
          </Reveal>
        )}
      </div>
    </section>
  );
}

// ——— Category filters ———

function NewsFilterBar({
  active,
  onChange,
}: {
  active: NewsFilter;
  onChange: (filter: NewsFilter) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Filter news by category"
      className="scrollbar-hide -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:justify-end"
    >
      {NEWS_FILTERS.map((filter) => {
        const isActive = filter === active;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filter)}
            className={`shrink-0 rounded-full border px-4 py-2 text-[12px] font-semibold tracking-[0.02em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
              isActive
                ? "border-brand bg-brand text-brand-contrast"
                : "border-border bg-transparent text-muted hover:border-brand/50 hover:text-brand"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}

// ——— News card ———

function NewsCard({ item }: { item: NewsItem }) {
  const ctaLabel = item.ctaLabel ?? "Read More";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border/60 bg-surface transition-colors duration-300 hover:border-brand/40">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt">
        <Image
          src={item.coverImage.src}
          alt={item.coverImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cream backdrop-blur-sm">
          {item.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-[19px] leading-tight tracking-tight text-text sm:text-[21px]">
          {item.title}
        </h3>
        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
          <time dateTime={item.publishDate}>
            {formatNewsDate(item.publishDate)}
          </time>
        </p>
        <p className="mt-3 text-[13px] leading-relaxed text-muted sm:text-sm">
          {item.summary}
        </p>

        {item.ctaUrl && (
          <Link
            href={item.ctaUrl}
            aria-label={`${ctaLabel}: ${item.title}`}
            className="group/link mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand transition-colors duration-200 hover:text-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {ctaLabel}
            <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5" />
          </Link>
        )}
      </div>
    </article>
  );
}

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
