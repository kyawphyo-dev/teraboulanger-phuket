import Image from "next/image";
import Link from "next/link";
import { NEWS_CONFIG } from "@/lib/news-config";
import Reveal from "@/components/animations/Reveal";

/**
 * Closing call to action — "See You Soon in Phuket".
 *
 * The final band before the site Footer: a storefront photograph carrying a
 * short invitation and a single call to action. The image is never recoloured;
 * graduated black overlays keep the cream type legible in both themes.
 */
export default function NewsCTA() {
  const { heading, description, ctaLabel, ctaUrl, image } = NEWS_CONFIG.cta;

  return (
    <section
      aria-labelledby="news-cta-heading"
      className="relative isolate flex min-h-[380px] items-center overflow-hidden bg-black sm:min-h-[440px] lg:min-h-[500px]"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/40"
      />

      <div className="relative mx-auto w-full max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <Reveal effect="fade-up" distance={22} duration={0.9}>
          <h2
            id="news-cta-heading"
            className="font-serif text-[clamp(2.25rem,6vw,4.5rem)] italic leading-[1.02] tracking-tight text-cream"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-cream/85 sm:text-base">
            {description}
          </p>
          <Link
            href={ctaUrl}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-brand-contrast transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {ctaLabel}
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Link>
        </Reveal>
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
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}
