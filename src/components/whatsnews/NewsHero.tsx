import Image from "next/image";
import { NEWS_CONFIG } from "@/lib/news-config";
import Reveal from "@/components/animations/Reveal";

/**
 * What's News hero — a bold, image-led opening.
 *
 * A single bakery photograph fills the band while the headline sits over it on
 * graduated dark overlays, so the cream type stays legible in both themes. The
 * photograph is never recoloured; the section keeps a black fallback so the
 * cream copy is readable even before the image paints.
 */
export default function NewsHero() {
  const { eyebrow, heading, description, image } = NEWS_CONFIG.hero;

  return (
    <section
      aria-labelledby="news-hero-heading"
      className="relative isolate flex min-h-[440px] items-center overflow-hidden bg-black sm:min-h-[520px] lg:min-h-[64vh]"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Legibility overlays — heavier on the left where the type sits */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <Reveal effect="fade-up" distance={20} duration={0.8} className="max-w-2xl">
          <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream sm:text-xs">
            <span aria-hidden="true" className="inline-block h-px w-10 bg-cream/70" />
            {eyebrow}
          </p>

          <h1
            id="news-hero-heading"
            className="mt-6 max-w-2xl font-serif text-[clamp(2.6rem,8vw,5.5rem)] leading-[0.98] tracking-tight text-cream"
          >
            {heading}
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-cream/90 sm:text-base sm:leading-7">
            {description}
          </p>

          <span aria-hidden="true" className="mt-7 block h-px w-24 bg-brand" />
        </Reveal>
      </div>
    </section>
  );
}
