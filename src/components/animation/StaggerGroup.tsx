"use client";

import { useRef, type ReactNode, type Ref } from "react";
import { ENTER, gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Reveals its direct children as each one scrolls into view; those arriving together are staggered. */
export function StaggerGroup({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "ul" }) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as "div";

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const items = Array.from(ref.current!.children);
      gsap.set(items, { autoAlpha: 0, y: ENTER.y });
      ScrollTrigger.batch(items, {
        start: ENTER.start,
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: ENTER.duration, ease: ENTER.ease, stagger: ENTER.stagger }),
      });
    });
  });

  return (
    <Tag ref={ref as Ref<HTMLDivElement>} className={className}>
      {children}
    </Tag>
  );
}
