"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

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
            stagger: 0.05,
            duration: 0.7,
            scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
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
