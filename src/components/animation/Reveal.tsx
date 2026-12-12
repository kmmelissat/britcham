"use client";

import { useRef, type ReactNode } from "react";
import { ENTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(ref.current, {
        autoAlpha: 0,
        y: ENTER.y,
        delay,
        duration: ENTER.duration,
        ease: ENTER.ease,
        scrollTrigger: { trigger: ref.current, start: ENTER.start, once: true },
      });
    });
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
