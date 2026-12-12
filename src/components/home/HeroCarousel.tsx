"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ScrubImage } from "@/components/animation/ScrollEffects";
import { MOTION_OK } from "@/lib/gsap";

export type Photo = { src: string; position?: string };
type Labels = { previous: string; next: string; pause: string; play: string; photo: string };

const INTERVAL = 6000;

function subscribe(onChange: () => void) {
  const query = window.matchMedia(MOTION_OK);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Crossfading photos that fill their positioned parent. The first one is in the server HTML. */
export function HeroCarousel({ photos, labels }: { photos: Photo[]; labels: Labels }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const motion = useSyncExternalStore(subscribe, () => window.matchMedia(MOTION_OK).matches, () => false);
  const playing = motion && !paused;
  const go = (n: number) => setIndex((n + photos.length) % photos.length);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % photos.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, playing, photos.length]);

  const button = "flex size-10 items-center justify-center rounded-full border border-white/40 hover:bg-white hover:text-navy";

  return (
    <>
      <ScrubImage className="absolute inset-0">
      <div aria-hidden className="hero-zoom absolute inset-0">
        {photos.map((photo, i) => (
          <div key={photo.src} className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}>
            <Image
              src={photo.src}
              alt=""
              fill
              preload={i === 0}
              sizes="(min-width: 1024px) 67vw, 100vw"
              style={{ objectPosition: photo.position }}
              className={`object-cover transition-transform duration-[7000ms] ease-out motion-reduce:transition-none ${i === index ? "scale-100" : "scale-110"}`}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent to-25%" />
      </div>
      </ScrubImage>

      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-3 text-white">
        <button type="button" className={button} onClick={() => go(index - 1)} aria-label={labels.previous}>
          ‹
        </button>
        <div className="flex">
          {photos.map((photo, i) => (
            <button key={photo.src} type="button" onClick={() => go(i)} aria-label={`${labels.photo} ${i + 1}`} aria-current={i === index} className="group p-1.5">
              <span className="block h-1.5 w-5 bg-white/40 transition-colors group-aria-[current=true]:bg-red sm:w-8" />
            </button>
          ))}
        </div>
        <button type="button" className={button} onClick={() => go(index + 1)} aria-label={labels.next}>
          ›
        </button>
        {motion && (
          <button type="button" className={button} onClick={() => setPaused(!paused)} aria-label={paused ? labels.play : labels.pause}>
            <span aria-hidden className="text-xs">
              {paused ? "▶" : "❚❚"}
            </span>
          </button>
        )}
      </div>
    </>
  );
}
