import { useTranslations } from "next-intl";
import { ScrollAway } from "@/components/animation/ScrollEffects";
import { SplitHeading } from "@/components/animation/SplitHeading";
import type { Slide } from "@content/types";
import { HeroCarousel, type Photo } from "./HeroCarousel";

const photos: Photo[] = [
  { src: "/images/home/portada/miembros-en-jardin.jpg" },
  { src: "/images/home/portada/panelistas-en-escenario.jpg" },
  { src: "/images/home/portada/banderas-el-salvador-reino-unido.jpg" },
  { src: "/images/home/portada/liderazgo-femenino.jpg" },
  { src: "/images/home/portada/encuentro-de-miembros.jpg" },
];

export function Hero({ slide }: { slide: Slide }) {
  const t = useTranslations("carousel");
  const labels = { previous: t("previous"), next: t("next"), pause: t("pause"), play: t("play"), photo: t("photo") };

  return (
    <section className="relative flex min-h-[calc(100svh-5rem-1px)] flex-col overflow-hidden border-b-[6px] border-red bg-navy text-white">
      <div className="grid flex-1 grid-rows-[auto_1fr] lg:grid-cols-[minmax(26rem,1fr)_2fr] lg:grid-rows-1">
        <ScrollAway className="flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-16 lg:pl-12 lg:pr-6 2xl:pl-20">
          <SplitHeading as="h1" text={slide.title ?? ""} className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl" />
          <p className="hero-rise mt-4 max-w-md text-base leading-relaxed text-white/85 [--delay:0.35s] sm:mt-6 sm:text-lg">{slide.text}</p>
        </ScrollAway>
        <div className="relative min-h-64 overflow-hidden lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]">
          <div className="hero-wipe absolute inset-0 overflow-hidden">
            <HeroCarousel photos={photos} labels={labels} />
          </div>
          {/* Red and white bands along the slanted edge, a nod to the Union Jack. */}
          <div aria-hidden className="hero-stripe pointer-events-none absolute inset-0 hidden bg-red [--delay:0.6s] [clip-path:polygon(10%_0,12%_0,2%_100%,0_100%)] lg:block" />
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
            <div className="hero-stripe absolute inset-0 bg-white [--delay:0.85s] [clip-path:polygon(12.8%_0,13.4%_0,3.4%_100%,2.8%_100%)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
