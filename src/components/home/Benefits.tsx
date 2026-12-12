import Image from "next/image";
import { ScrubHeading, StackCards } from "@/components/animation/ScrollEffects";
import type { HomeContent } from "@content/types";

const tones = ["bg-navy text-white", "bg-red text-white", "bg-white text-navy ring-1 ring-navy/10", "bg-[#0e0a30] text-white"];

export function Benefits({ title, items }: HomeContent["benefits"]) {
  return (
    <section className="section bg-surface">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-40 lg:self-start">
          <ScrubHeading text={title} className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl" />
        </div>
        <StackCards className="space-y-8">
          {items.map((item, i) => (
            <li key={item.title} className="sticky" style={{ top: `${7 + i * 1.25}rem` }}>
              <div className={`flex min-h-72 origin-top flex-col justify-between rounded-3xl p-8 shadow-xl sm:p-10 ${tones[i % tones.length]}`}>
                <span className="flex size-16 items-center justify-center rounded-2xl bg-white">
                  <Image src={item.image} alt="" width={36} height={36} />
                </span>
                <div className="mt-8">
                  <h3 className="text-2xl font-bold leading-snug">{item.title}</h3>
                  <p className="mt-3 leading-relaxed opacity-85">{item.text}</p>
                </div>
              </div>
            </li>
          ))}
        </StackCards>
      </div>
    </section>
  );
}
