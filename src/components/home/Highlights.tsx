import Image from "next/image";
import { ImageReveal } from "@/components/animation/ImageReveal";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import type { Slide } from "@content/types";

export function Highlights({ slides }: { slides: Slide[] }) {
  return (
    <section className="section">
      <div className="container-page">
        <StaggerGroup as="ul" className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {slides.map((slide, i) => (
            <li key={slide.text} className={`group relative flex flex-col ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <ImageReveal className="relative aspect-[16/9] overflow-hidden bg-navy">
                {slide.image && (
                  <Image src={slide.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                )}
              </ImageReveal>
              {slide.title && <h2 className="mt-5 text-xl font-bold">{slide.title}</h2>}
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-navy/80">{slide.text}</p>
              <p className="mt-auto pt-4">
                <a href={slide.cta.href} className="text-link card-link">
                  {slide.cta.label}
                </a>
              </p>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
