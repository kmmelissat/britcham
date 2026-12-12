"use client";

import { useRef } from "react";
import { ENTER, gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

export function SplitHeading({ text, as: Tag = "h2", className }: { text: string; as?: "h1" | "h2" | "h3"; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, {
        type: "lines,words",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.words, {
            yPercent: 100,
            stagger: 0.04,
            duration: ENTER.duration,
            ease: ENTER.ease,
            scrollTrigger: { trigger: ref.current, start: ENTER.start, once: true },
          }),
      });
      return () => split.revert();
    });
  });

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
}
