import Image from "next/image";
import { NEWS_CONFIG } from "@/lib/news-config";
import Reveal from "@/components/animations/Reveal";
import StaggerContainer from "@/components/animations/StaggerContainer";
import StaggerItem from "@/components/animations/StaggerItem";

/**
 * Social updates — "A Little More Tera".
 *
 * A small image gallery plus a follow prompt. The official Instagram profile is
 * still awaiting confirmation (the project stores a placeholder URL), so the
 * button is shown as unavailable rather than linking to an invented account.
 * Swapping in the real profile later is a one-line change in `store-config`.
 */
export default function SocialUpdates() {
  const { label, heading, description, ctaLabel, comingSoonNote, gallery } =
    NEWS_CONFIG.social;

  return (
    <section
      aria-labelledby="news-social-heading"
      className="bg-bg py-16 text-text sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <Reveal effect="fade-up" className="lg:col-span-4">
          <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-brand sm:text-xs">
            {label}
            <span aria-hidden="true" className="h-px w-9 bg-brand/50" />
          </p>
          <h2
            id="news-social-heading"
            className="mt-5 font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.04] tracking-tight"
          >
            {heading}
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>

          <button
            type="button"
            disabled
            title={comingSoonNote}
            className="mt-7 inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-subtle disabled:opacity-70"
          >
            <InstagramIcon className="h-4 w-4" />
            {ctaLabel}
            <span className="text-[10px] uppercase tracking-wider">
              (Coming soon)
            </span>
          </button>
        </Reveal>

        <StaggerContainer className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8 xl:grid-cols-5">
          {gallery.map((image, index) => (
            <StaggerItem
              key={`${image.src}-${index}`}
              className={`group relative aspect-square overflow-hidden rounded-sm bg-surface ${
                index === 4 ? "hidden xl:block" : ""
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 44vw, (max-width: 1024px) 28vw, 16vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function InstagramIcon({ className = "" }: { className?: string }) {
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
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" />
    </svg>
  );
}
