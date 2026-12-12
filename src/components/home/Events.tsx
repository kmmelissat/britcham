import Image from "next/image";
import { Tilt } from "@/components/animation/ScrollEffects";
import { SplitHeading } from "@/components/animation/SplitHeading";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import type { HomeContent } from "@content/types";

export function Events({ title, intro, items, more }: HomeContent["events"]) {
  return (
    <section className="section">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SplitHeading text={title} className="section-title" />
            {intro && <p className="mt-3 text-navy/80">{intro}</p>}
          </div>
          <a href={more.href} className="btn-outline">
            {more.label}
          </a>
        </div>
        <StaggerGroup as="ul" className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.href}>
              <Tilt>
              <article className="group relative">
                <div className="relative aspect-[2/1] overflow-hidden bg-surface">
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug group-hover:text-red">
                  <a href={item.href} className="card-link">
                    {item.title}
                  </a>
                </h3>
                {/* Each "Label:\nvalue" pair from the source reads on one line. */}
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy/75">{item.details.replace(/:\n/g, ": ")}</p>
              </article>
              </Tilt>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
