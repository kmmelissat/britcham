"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * On large screens, pins the section and turns vertical scroll into horizontal movement.
 * Without JavaScript (or with reduced motion) the row is a normal scrollable area.
 */
export function HorizontalScroll({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 640px)`, () => {
      const view = viewport.current!;
      const list = track.current!;
      const distance = () => list.scrollWidth - view.clientWidth;
      view.style.overflow = "hidden";

      const tween = gsap.to(list, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          scrub: 0.5,
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
        },
      });

      // Keyboard users: bring the focused card into view by scrolling the page.
      const onFocus = (e: FocusEvent) => {
        const card = (e.target as HTMLElement).closest("li");
        const st = tween.scrollTrigger!;
        if (!card) return;
        view.scrollLeft = 0;
        window.scrollTo({ top: st.start + Math.min(card.offsetLeft, distance()) });
      };
      list.addEventListener("focusin", onFocus);

      return () => {
        list.removeEventListener("focusin", onFocus);
        view.style.overflow = "";
      };
    });
  });

  return (
    <div ref={root} className="flex flex-col justify-center py-20 lg:min-h-screen">
      <div className="container-page">{heading}</div>
      <div ref={viewport} className="container-page mt-12 overflow-x-auto">
        <ul ref={track} className="flex w-max gap-6 pb-4">
          {children}
        </ul>
      </div>
    </div>
  );
}
