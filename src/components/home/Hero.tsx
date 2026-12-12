import Image from "next/image";
import { Parallax } from "@/components/animation/Parallax";
import { SplitHeading } from "@/components/animation/SplitHeading";
import type { Cta, Slide } from "@content/types";

export function Hero({ slide, membership }: { slide: Slide; membership: Cta }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Diagonal bands borrowed from the Union Jack. */}
      <div aria-hidden className="pointer-events-none absolute -left-10 bottom-0 top-0 hidden w-64 lg:block">
        <div className="hero-stripe absolute inset-0 bg-red/90 [--delay:0.5s] [clip-path:none] [mask-image:linear-gradient(115deg,transparent_8%,black_8%,black_11%,transparent_11%,transparent_14%,black_14%,black_15%,transparent_15%)]" />
      </div>
      <div className="grid lg:min-h-[38rem] lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col justify-center px-5 py-20 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
          <SplitHeading as="h1" text={slide.title ?? ""} className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl" />
          <p className="hero-rise mt-6 max-w-md [--delay:0.35s] text-lg leading-relaxed text-white/85">{slide.text}</p>
          <div className="hero-rise [--delay:0.55s] mt-10 flex flex-wrap gap-3">
            <a href={membership.href} className="btn-red">
              {membership.label}
            </a>
            <a href={slide.cta.href} className="btn border border-white/50 hover:bg-white hover:text-navy">
              {slide.cta.label}
            </a>
          </div>
        </div>
        {slide.image && (
          <div className="relative min-h-72 overflow-hidden lg:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
            <div className="hero-wipe absolute inset-0 overflow-hidden">
            <Parallax distance={16} className="absolute -inset-y-4 inset-x-0 [&>div]:relative [&>div]:h-full">
              <Image src={slide.image} alt="" fill preload sizes="(min-width: 1024px) 60vw, 100vw" className="hero-zoom object-cover object-[60%_20%]" />
            </Parallax>
            </div>
          </div>
        )}
      </div>
      <div aria-hidden className="h-1.5 bg-red" />
    </section>
  );
}
