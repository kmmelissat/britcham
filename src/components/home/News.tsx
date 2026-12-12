import Image from "next/image";
import { SplitHeading } from "@/components/animation/SplitHeading";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import type { HomeContent } from "@content/types";

export function News({ title, items, more }: HomeContent["news"]) {
  return (
    <section className="section bg-surface">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SplitHeading text={title} className="section-title" />
          <a href={more.href} className="btn-outline">
            {more.label}
          </a>
        </div>
        <StaggerGroup as="ul" className="mt-12 grid gap-x-12 md:grid-cols-2">
          {items.map((item) => (
            <li key={item.href} className="border-t border-navy/15">
              <article className="group relative grid grid-cols-[6rem_1fr] gap-5 py-6 sm:grid-cols-[10rem_1fr]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={item.image} alt={item.alt} fill sizes="160px" className="object-cover" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-red">{item.date}</p>
                  <h3 className="mt-2 font-bold leading-snug group-hover:underline">
                    <a href={item.href} className="card-link">
                      {item.title}
                    </a>
                  </h3>
                  {item.excerpt && <p className="mt-2 hidden text-sm leading-relaxed text-navy/70 sm:block">{item.excerpt}</p>}
                </div>
              </article>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
