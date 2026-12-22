import Link from "next/link";
import { NEWS_CONFIG, formatNewsDate, type NewsItem } from "@/lib/news-config";
import ImageReveal from "@/components/animations/ImageReveal";
import Reveal from "@/components/animations/Reveal";

/**
 * Featured news — the single highlighted story, shown directly below the hero.
 *
 * An editorial image-and-text pairing: the photograph on one side, the story on
 * the other. Which item appears here is decided in `news-config` (the only
 * `featured: true` item that is published today), so this component never
 * chooses content of its own and only one item is ever shown.
 */
export default function FeaturedNews({ item }: { item: NewsItem }) {
  const ctaLabel = item.ctaLabel ?? "Discover More";

  return (
    <section
      aria-labelledby="featured-news-heading"
      className="bg-bg py-16 text-text sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal effect="fade-up" className="mb-7 flex items-center gap-3 sm:mb-9">
          <span aria-hidden="true" className="h-px w-8 bg-brand/40" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand sm:text-xs">
            {NEWS_CONFIG.featured.label}
          </span>
        </Reveal>

        <article className="group grid grid-cols-1 overflow-hidden rounded-sm border border-border/60 bg-surface lg:grid-cols-12">
          <div className="relative h-full lg:col-span-7">
            <ImageReveal
              src={item.coverImage.src}
              alt={item.coverImage.alt}
              effect="clip"
              zoom
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[420px]"
              imageClassName="object-cover object-center"
            />
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-contrast">
                {NEWS_CONFIG.featured.label}
              </span>
              <span className="rounded-full border border-border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-subtle">
                {item.category}
              </span>
            </div>

            <h2
              id="featured-news-heading"
              className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] tracking-tight"
            >
              {item.title}
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              {item.summary}
            </p>

            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
              <time dateTime={item.publishDate}>
                {formatNewsDate(item.publishDate)}
              </time>
            </p>

            {item.ctaUrl && (
              <Link
                href={item.ctaUrl}
                className="group/link mt-7 inline-flex w-fit items-center gap-2 rounded-sm text-[12px] font-bold uppercase tracking-[0.16em] text-brand transition-colors duration-200 hover:text-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                {ctaLabel}
                <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5" />
              </Link>
            )}
          </div>
        </article>
      </div>
    </section>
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
