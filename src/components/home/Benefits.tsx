import Image from "next/image";
import { SplitHeading } from "@/components/animation/SplitHeading";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import type { HomeContent } from "@content/types";

export function Benefits({ title, items }: HomeContent["benefits"]) {
  return (
    <section className="section bg-surface">
      <div className="container-page">
        <SplitHeading text={title} className="section-title max-w-3xl" />
        <StaggerGroup as="ul" className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.title} className="group border-t-2 border-navy pt-6 transition-colors duration-300 hover:border-red">
              <Image src={item.image} alt="" width={48} height={48} className="transition-transform duration-500 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-110" />
              <h3 className="mt-6 text-lg font-bold leading-snug">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/80">{item.text}</p>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
