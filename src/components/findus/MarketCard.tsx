import Image from "next/image";
import { formatMarketDays, type WeeklyMarket } from "@/lib/markets-config";

const BRAND_SYMBOL = "/Brand_Identity/Logo/logo_symbol_orange.png";

/**
 * MarketCard — one entry in the weekly market directory.
 *
 * Wide directory-style card: photograph, schedule/address details and an
 * optional description column separated by a hairline rule. It never renders an
 * empty field — a market with no photograph falls back to a discreet brand
 * panel, and a market with no description simply drops that column.
 */
export default function MarketCard({ market }: { market: WeeklyMarket }) {
  const { name, days, hours, address, description, image, mapsUrl } = market;

  const addressLines = [address.line1, address.line2].filter(
    (line): line is string => Boolean(line && line.trim()),
  );
  const hasDescription = Boolean(description && description.trim());
  const hasImage = Boolean(image);

  return (
    <article className="group overflow-hidden rounded-sm border border-border/60 bg-surface transition-colors duration-300 hover:border-brand/40">
      <div className="grid md:grid-cols-12">
        {/* ——— Photograph ——— */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt md:col-span-4 md:aspect-auto md:min-h-[240px]">
          {hasImage && image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
              <Image
                src={BRAND_SYMBOL}
                alt=""
                aria-hidden="true"
                width={120}
                height={120}
                className="h-10 w-auto object-contain opacity-60"
              />
              <span className="text-center font-sans text-[10px] tracking-[0.2em] text-subtle uppercase">
                Photo to come
              </span>
            </div>
          )}

          {market.isPlaceholder && (
            <span className="absolute top-3 left-3 z-10 rounded-full bg-black/70 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-cream uppercase backdrop-blur-sm">
              Sample listing
            </span>
          )}
        </div>

        {/* ——— Schedule & location ——— */}
        <div
          className={`flex flex-col p-6 sm:p-7 ${
            hasDescription ? "md:col-span-5" : "md:col-span-8"
          }`}
        >
          <p className="text-[10px] font-bold tracking-[0.28em] text-brand uppercase">
            {formatMarketDays(days)}
          </p>

          <h3 className="mt-3 font-serif text-[22px] leading-tight tracking-tight text-text sm:text-[26px]">
            {name}
          </h3>

          <dl className="mt-5 flex flex-col gap-3.5">
            <div className="flex items-start gap-3">
              <dt className="sr-only">Operating hours</dt>
              <dd className="flex items-start gap-3 font-sans text-sm leading-relaxed text-muted sm:text-[15px]">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{hours}</span>
              </dd>
            </div>

            {addressLines.length > 0 && (
              <div className="flex items-start gap-3">
                <dt className="sr-only">Location</dt>
                <dd className="flex items-start gap-3 font-sans text-sm leading-relaxed text-muted sm:text-[15px]">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <address className="not-italic">
                    {addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
            )}
          </dl>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get directions to ${name} on Google Maps`}
            className="group/link mt-auto inline-flex min-h-10 items-center gap-2 pt-6 text-[12px] font-bold tracking-[0.18em] text-brand uppercase transition-colors duration-200 hover:text-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Get Directions
            <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5" />
          </a>
        </div>

        {/* ——— Description ——— */}
        {hasDescription && (
          <div className="flex items-center border-t border-border/40 p-6 sm:p-7 md:col-span-3 md:border-t-0 md:border-l">
            <p className="font-sans text-[13px] leading-relaxed text-muted sm:text-sm">
              {description}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

// ——— Internal icons ———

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

function ArrowRightIcon({ className = "" }: { className?: string }) {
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
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}
