"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

type Props = { children: ReactNode; className?: string };

/** A block that grows from an inset rounded card to full width as it scrolls in. */
export function ExpandPanel({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(0% 6% 0% 6% round 48px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top 95%", end: "top 20%", scrub: true } },
      );
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Heading whose words light up as the reader scrolls through it. */
export function ScrubHeading({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 90%", end: "top 40%", scrub: true } });
      return () => split.revert();
    });
  });
  return (
    <h2 ref={ref} className={className}>
      {text}
    </h2>
  );
}

/** Content drifts and fades while its section leaves the screen. */
export function ScrollAway({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 1024px)`, () => {
      gsap.to(ref.current, { y: -120, opacity: 0, ease: "none", scrollTrigger: { trigger: ref.current!.closest("section"), start: "top 80px", end: "bottom 30%", scrub: true } });
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Slow zoom and drift of an image inside its frame. The frame must clip (overflow-hidden). */
export function ScrubImage({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(ref.current!.firstElementChild, { scale: 1.25, yPercent: -8 }, { scale: 1.05, yPercent: 8, ease: "none", scrollTrigger: { trigger: ref.current, scrub: true } });
    });
  });
  return (
    <div ref={ref} className={className}>
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}

/** Cards that pile up with CSS sticky; each one shrinks a little as the next covers it. */
export function StackCards({ children, className }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const cards = Array.from(ref.current!.children) as HTMLElement[];
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.firstElementChild, {
          scale: 1 - (cards.length - 1 - i) * 0.03,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top 85%", end: "top 25%", scrub: true },
        });
      });
    });
  });
  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}

/** 3D tilt that follows the mouse. */
export function Tilt({ children, className }: Props) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !window.matchMedia(MOTION_OK).matches) return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    gsap.to(el, {
      rotateY: ((e.clientX - box.left) / box.width - 0.5) * 10,
      rotateX: (0.5 - (e.clientY - box.top) / box.height) * 10,
      transformPerspective: 900,
      duration: 0.5,
    });
  };
  return (
    <div className={className} onPointerMove={move} onPointerLeave={(e) => gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 0.8 })}>
      {children}
    </div>
  );
}
