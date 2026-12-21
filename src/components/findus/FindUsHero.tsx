import Image from "next/image";
import Reveal from "@/components/animations/Reveal";

/**
 * Find Us hero — immersive bakery photograph with a left-aligned editorial
 * headline, echoing the reference art direction. The headline sits beside a
 * hairline rule (the mockup's vertical accent) over graduated dark overlays so
 * it stays legible in both themes; the photograph itself is never recoloured.
 */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&fm=jpg&q=85&w=2400";

export default function FindUsHero() {
  return (
    <section
      aria-labelledby="find-us-hero-heading"
      className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-inverse text-inverse-text sm:min-h-[600px] lg:min-h-[68vh]"
    >
      <Image
        src={HERO_IMAGE}
        alt="Golden croissants freshly baked on a warm bakery counter"
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Legibility overlays — heavier on the left where the headline sits */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <Reveal effect="fade-up" distance={20} duration={0.8}>
          <div className="flex items-stretch gap-5 sm:gap-7">
            <span
              aria-hidden="true"
              className="w-px shrink-0 bg-cream/60 sm:w-[2px]"
            />
            <div>
              <h1
                id="find-us-hero-heading"
                className="font-serif text-[clamp(3rem,9vw,6.25rem)] font-medium leading-[0.95] tracking-tight text-cream"
              >
                Find Us
              </h1>
              <p className="mt-5 max-w-md font-serif text-[clamp(1.05rem,2.6vw,1.5rem)] italic leading-snug text-cream/90 sm:mt-6">
                Wherever you are in Phuket, there&apos;s a chance to find us.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
