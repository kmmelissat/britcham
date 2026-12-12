import Image from "next/image";
import { SplitHeading } from "@/components/animation/SplitHeading";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import type { HomeContent } from "@content/types";

export function Committees({ title, items }: HomeContent["committees"]) {
  return (
    <section className="section bg-navy text-white">
      <div className="container-page">
        <SplitHeading text={title} className="section-title" />
        <StaggerGroup as="ul" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.title} className="group relative flex min-h-80 flex-col justify-end overflow-hidden">
              <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy from-20% via-navy/55 via-50% to-transparent" />
              <div className="relative p-6">
                <span aria-hidden className="block h-1 w-10 bg-red transition-all duration-500 group-hover:w-20" />
                <h3 className="mt-4 text-2xl font-bold">
                  {item.href ? (
                    <a href={item.href} className="card-link">
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{item.text}</p>
              </div>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
