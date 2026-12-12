"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(ref.current, {
        autoAlpha: 0,
        y: 32,
        delay,
        duration: 0.8,
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });
    });
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
