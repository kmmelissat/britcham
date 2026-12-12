import Image from "next/image";
import { HorizontalScroll } from "@/components/animation/HorizontalScroll";
import { SplitHeading } from "@/components/animation/SplitHeading";
import type { HomeContent } from "@content/types";

export function Committees({ title, items }: HomeContent["committees"]) {
  return (
    <section className="overflow-hidden bg-navy text-white">
      <HorizontalScroll heading={<SplitHeading text={title} className="section-title" />}>
        {items.map((item, i) => (
          <li key={item.title} className="group relative h-[26rem] w-[78vw] max-w-sm shrink-0 overflow-hidden lg:h-[30rem] lg:w-[26rem] lg:max-w-none">
            <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 416px, 78vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-transparent" />
            <span aria-hidden className="absolute left-6 top-4 text-7xl font-extrabold text-transparent [-webkit-text-stroke:1.5px_white]">
              0{i + 1}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span aria-hidden className="block h-1 w-10 bg-red transition-all duration-500 group-hover:w-full" />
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
      </HorizontalScroll>
    </section>
  );
}
