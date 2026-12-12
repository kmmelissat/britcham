"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Giant word band that moves only while the page scrolls. Decorative. */
export function Marquee({ words }: { words: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
          gsap.fromTo(
            row,
            { xPercent: i ? -30 : 0 },
            { xPercent: i ? 0 : -30, ease: "none", scrollTrigger: { trigger: ref.current, scrub: 0.6 } },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden className="-rotate-2 scale-105 select-none overflow-hidden bg-red py-4 text-white">
      {[words, [...words].reverse()].map((row, i) => (
        <div
          key={i}
          data-row
          className={`flex w-max gap-8 whitespace-nowrap text-4xl font-extrabold uppercase leading-tight sm:text-6xl ${i ? "text-transparent [-webkit-text-stroke:1px_white]" : ""}`}
        >
          {[...row, ...row, ...row].map((word, j) => (
            <span key={j} className="flex items-center gap-8">
              {word}
              <span className="size-3 rotate-45 bg-white" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
