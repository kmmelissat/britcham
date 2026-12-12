"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";

/** Eases wheel scrolling and keeps ScrollTrigger in step. Touch devices keep native scrolling. */
export function SmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      // -80 keeps anchor targets below the sticky header.
      const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -80 } });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, []);

  return null;
}
