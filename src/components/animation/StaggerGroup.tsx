"use client";

import { useRef, type ReactNode, type Ref } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Reveals its direct children one after another. */
export function StaggerGroup({
  children,
  stagger = 0.1,
  className,
  as = "div",
}: {
  children: ReactNode;
  stagger?: number;
  className?: string;
  as?: "div" | "ul";
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as "div";

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(ref.current!.children, {
        autoAlpha: 0,
        y: 24,
        stagger,
        duration: 0.6,
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });
    });
  });

  return (
    <Tag ref={ref as Ref<HTMLDivElement>} className={className}>
      {children}
    </Tag>
  );
}
