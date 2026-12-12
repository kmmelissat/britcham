"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Curtain wipe with a slow zoom-out when the image enters the viewport. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } })
        .fromTo(ref.current, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "power4.inOut" })
        .from(ref.current!.firstElementChild, { scale: 1.35, duration: 1.4, ease: "power3.out" }, 0);
    });
  });

  return (
    <div ref={ref} className={className}>
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}
