import Image from "next/image";
import Reveal from "@/components/animations/Reveal";

/**
 * Find Us closing band — "See you soon in Phuket!".
 *
 * A warm, editorial sign-off that sits between the events listing and the
 * site Footer. A bakery photograph carries the section, softened by graduated
 * overlays so the cream type stays legible over it in both themes — mirroring
 * the hero's treatment and giving the page a deliberate close rather than a
 * generic CTA card. The official brand symbol is never recoloured.
 */
const CLOSING_IMAGE = "/images/menu/hero/croissants-counter.jpg";
const BRAND_SYMBOL = "/Brand_Identity/Logo/logo_symbol_orange.png";

export default function FindUsClosing() {
  return (
    <section
      aria-labelledby="find-us-closing-heading"
      className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-inverse text-inverse-text sm:min-h-[480px] lg:min-h-[540px]"
    >
      <Image
        src={CLOSING_IMAGE}
        alt="Freshly baked croissants arranged on a warm bakery counter"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Graduated overlays keep the cream type readable in both themes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/40"
      />

      <div className="relative mx-auto w-full max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24 lg:py-28">
        <Reveal effect="fade-up" distance={22} duration={0.9}>
          {/* Brand symbol */}
          <Image
            src={BRAND_SYMBOL}
            alt=""
            aria-hidden="true"
            width={72}
            height={72}
            className="mx-auto h-11 w-auto select-none sm:h-12"
            draggable={false}
          />

          <p className="mt-7 flex items-center justify-center gap-3 text-[10px] font-semibold tracking-[0.3em] text-cream/80 uppercase sm:text-xs">
            <span aria-hidden="true" className="h-px w-8 bg-cream/50" />
            Until next time
            <span aria-hidden="true" className="h-px w-8 bg-cream/50" />
          </p>

          <h2
            id="find-us-closing-heading"
            className="mt-6 font-serif text-[clamp(2.5rem,7vw,5rem)] font-medium leading-[1.02] tracking-tight text-cream italic"
          >
            See you soon in Phuket!
          </h2>

          <p className="mx-auto mt-6 max-w-lg font-sans text-sm leading-relaxed text-cream/85 sm:text-base">
            Warm croissants, good coffee and a welcome that feels like home —
            wherever in Phuket you find us.
          </p>

          {/* Brand wordmark */}
          <p className="mt-10 font-serif text-[13px] tracking-[0.42em] text-cream/75 uppercase sm:text-sm">
            Tera Boulanger
          </p>
        </Reveal>
      </div>
    </section>
  );
}
