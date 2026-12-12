import Image from "next/image";
import { ScrubImage } from "@/components/animation/ScrollEffects";
import { Reveal } from "@/components/animation/Reveal";
import { SplitHeading } from "@/components/animation/SplitHeading";
import type { Slide } from "@content/types";

/** The "Doing Business" guide: a single, self-explanatory call to download it. */
export function Guide({ slide }: { slide: Slide }) {
  return (
    <section className="section">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {slide.image && (
          <ScrubImage className="relative aspect-[3/2] overflow-hidden rounded-3xl">
            <Image src={slide.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </ScrubImage>
        )}
        <div>
          <SplitHeading text={slide.title ?? ""} className="section-title" />
          <Reveal>
            <p className="mt-4 max-w-md text-lg text-navy/80">{slide.text}</p>
            <a href={slide.cta.href} className="btn-red mt-8">
              {slide.cta.label} (PDF)
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
