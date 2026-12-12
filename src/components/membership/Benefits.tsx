"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/animation/Reveal";
import { SplitHeading } from "@/components/animation/SplitHeading";
import { ScrollTrigger } from "@/lib/gsap";
import type { MembershipContent } from "@content/membership";

// One chamber photo per benefit, in the order of the content.
const photos = [
  "/images/home/portada/miembros-en-jardin.jpg",
  "/images/home/portada/panelistas-en-escenario.jpg",
  "/images/home/slides/eventos.jpg",
  "/images/home/portada/banderas-el-salvador-reino-unido.jpg",
  "/images/home/portada/liderazgo-femenino.jpg",
];

/** A row of titles, and one benefit at a time in the panel below. */
export function Benefits({ title, items }: MembershipContent["benefits"]) {
  const [active, setActive] = useState(0);

  const move = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    e.currentTarget.querySelectorAll("button")[next].focus();
  };

  return (
    <section className="section">
      <div className="container-page">
        <SplitHeading text={title} className="section-title text-center" />
        <Reveal className="mt-10">
          <div role="tablist" aria-label={title} onKeyDown={move} className="flex flex-wrap justify-center gap-2">
            {items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                id={`benefit-tab-${i}`}
                aria-controls={`benefit-panel-${i}`}
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className="cursor-pointer rounded-full bg-surface px-5 py-3 text-sm font-semibold transition-colors hover:text-red aria-selected:bg-navy aria-selected:text-white"
              >
                {item.title}
              </button>
            ))}
          </div>
          {/* Panels share one grid cell, so the section keeps the height of the longest and nothing jumps. */}
          <div className="mt-8 grid">
            {items.map((item, i) => (
              <div
                key={item.title}
                role="tabpanel"
                id={`benefit-panel-${i}`}
                aria-labelledby={`benefit-tab-${i}`}
                className={`col-start-1 row-start-1 grid overflow-hidden lg:min-h-112 lg:grid-cols-2 rounded-3xl bg-surface ring-1 ring-navy/10 transition-[opacity,visibility] duration-500 ${i === active ? "visible opacity-100" : "invisible opacity-0"}`}
              >
                <div className="relative aspect-[3/2] lg:aspect-auto">
                  <Image src={photos[i % photos.length]} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" onLoad={() => ScrollTrigger.refresh()} className="object-cover" />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <h3 className="text-2xl font-bold leading-snug">{item.title}</h3>
                  {item.text.map((paragraph) => (
                    <p key={paragraph} className="mt-3 leading-relaxed text-navy/80">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
