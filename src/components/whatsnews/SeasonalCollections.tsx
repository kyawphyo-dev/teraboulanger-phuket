import Image from "next/image";
import Link from "next/link";
import {
  NEWS_CONFIG,
  formatEventDateRange,
  type SeasonalCollection,
} from "@/lib/news-config";
import Reveal from "@/components/animations/Reveal";
import StaggerContainer from "@/components/animations/StaggerContainer";
import StaggerItem from "@/components/animations/StaggerItem";

/**
 * Seasonal collections — "Celebrate the Season with Tera".
 *
 * The collections that are running now come first, followed by the ones still
 * to come; anything finished is left out entirely. Which list each collection
 * falls into is resolved in the Phuket timezone in `news-config`, so a season
 * drops out on its own once its end date passes and nothing here needs editing.
 */
export default function SeasonalCollections({
  active,
  upcoming,
}: {
  active: SeasonalCollection[];
  upcoming: SeasonalCollection[];
}) {
  const { label, heading, description, ctaLabel, ctaUrl, emptyMessage } =
    NEWS_CONFIG.seasonal;

  const collections = [...active, ...upcoming];
  const activeIds = new Set(active.map((collection) => collection.id));

  return (
    <section
      aria-labelledby="seasonal-heading"
      className="bg-bg py-16 text-text sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal effect="fade-up" className="lg:col-span-4">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-brand sm:text-xs">
              {label}
              <span aria-hidden="true" className="h-px w-9 bg-brand/50" />
            </p>
            <h2
              id="seasonal-heading"
              className="mt-5 max-w-sm font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.04] tracking-tight"
            >
              {heading}
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
            {ctaUrl && (
              <Link
                href={ctaUrl}
                className="group/link mt-7 inline-flex w-fit items-center gap-2 rounded-sm text-[12px] font-bold uppercase tracking-[0.16em] text-brand transition-colors duration-200 hover:text-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                {ctaLabel}
                <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5" />
              </Link>
            )}
          </Reveal>

          <div className="lg:col-span-8">
            {collections.length > 0 ? (
              <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {collections.map((collection) => (
                  <StaggerItem key={collection.id} className="h-full">
                    <CollectionCard
                      collection={collection}
                      status={
                        activeIds.has(collection.id) ? "active" : "upcoming"
                      }
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            ) : (
              <Reveal
                effect="fade-up"
                className="flex h-full flex-col items-center justify-center gap-4 rounded-sm border border-dashed border-border bg-surface/50 px-6 py-14 text-center"
              >
                <Image
                  src="/Brand_Identity/Logo/logo_symbol_orange.png"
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
        </div>
      </div>
    </section>
  );
}

function CollectionCard({
  collection,
  status,
}: {
  collection: SeasonalCollection;
  status: "active" | "upcoming";
}) {
  const badge = NEWS_CONFIG.seasonal.statusLabels[status];
  const dateRange = formatEventDateRange(
    collection.startDate,
    collection.endDate,
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border/60 bg-surface transition-colors duration-300 hover:border-brand/40">
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-surface-alt">
        <Image
          src={collection.coverImage.src}
          alt={collection.coverImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 30vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cream backdrop-blur-sm">
          {badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-[20px] leading-tight tracking-tight text-text sm:text-[22px]">
          {collection.title}
        </h3>
        <p className="mt-3 text-[13px] leading-relaxed text-muted sm:text-sm">
          {collection.description}
        </p>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
          <time dateTime={collection.startDate}>{dateRange}</time>
        </p>

        {collection.ctaUrl && (
          <Link
            href={collection.ctaUrl}
            aria-label={`${collection.ctaLabel ?? "Explore the collection"}: ${collection.title}`}
            className="group/link mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand transition-colors duration-200 hover:text-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {collection.ctaLabel ?? "Explore the Collection"}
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
