"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function Parallax({ children, distance = 60, className }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        ref.current!.firstElementChild,
        { y: -distance },
        { y: distance, ease: "none", scrollTrigger: { trigger: ref.current, scrub: true } },
      );
    });
  });

  return (
    <div ref={ref} className={className}>
      <div>{children}</div>
    </div>
  );
}
