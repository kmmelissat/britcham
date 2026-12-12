import Image from "next/image";
import { ExpandPanel } from "@/components/animation/ScrollEffects";
import { SplitHeading } from "@/components/animation/SplitHeading";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import type { HomeContent } from "@content/types";

export function Committees({ title, items }: HomeContent["committees"]) {
  return (
    <section>
      <ExpandPanel className="section bg-navy text-white">
        <div className="container-page">
          <SplitHeading text={title} className="section-title" />
          {/* Desktop: panels that open on hover or keyboard focus. */}
          <StaggerGroup as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:flex lg:h-[34rem]">
            {items.map((item) => (
              <li key={item.title} className="group relative flex min-h-80 min-w-0 flex-col justify-end overflow-hidden rounded-3xl lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-out lg:hover:grow-[3.5] lg:focus-within:grow-[3.5]">
                <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy from-15% via-navy/50 to-transparent" />
                <div className="relative p-5">
                  <span aria-hidden className="block h-1 w-8 bg-red transition-all duration-500 group-hover:w-20" />
                  <h3 className="mt-4 text-xl font-bold leading-tight lg:rotate-180 lg:whitespace-nowrap lg:[writing-mode:vertical-rl] lg:group-focus-within:rotate-0 lg:group-focus-within:[writing-mode:horizontal-tb] lg:group-hover:rotate-0 lg:group-hover:[writing-mode:horizontal-tb]">
                    {item.href ? (
                      <a href={item.href} className="card-link">
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85 lg:max-h-0 lg:w-80 lg:overflow-hidden lg:opacity-0 lg:transition-all lg:duration-500 lg:group-focus-within:max-h-40 lg:group-focus-within:opacity-100 lg:group-hover:max-h-40 lg:group-hover:opacity-100">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </StaggerGroup>
        </div>
      </ExpandPanel>
    </section>
  );
}
