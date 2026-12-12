import Image from "next/image";
import { SplitHeading } from "@/components/animation/SplitHeading";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import type { HomeContent } from "@content/types";

// Mosaic in the order of the content: two photo tiles and two solid ones.
const tiles = [
  { layout: "lg:col-span-7", tone: "text-white", photo: "/images/home/portada/banderas-el-salvador-reino-unido.jpg" },
  { layout: "lg:col-span-5", tone: "bg-red text-white" },
  { layout: "lg:col-span-5", tone: "bg-white text-navy ring-1 ring-navy/10" },
  { layout: "lg:col-span-7", tone: "text-white", photo: "/images/home/slides/eventos.jpg" },
];

export function Benefits({ title, items }: HomeContent["benefits"]) {
  return (
    <section className="section bg-surface">
      <div className="container-page">
        <SplitHeading text={title} className="section-title mx-auto max-w-3xl text-center" />
        <StaggerGroup as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {items.map((item, i) => {
            const tile = tiles[i % tiles.length];
            return (
              <li key={item.title} className={`group relative isolate flex min-h-80 flex-col justify-between gap-10 overflow-hidden rounded-3xl p-8 ${tile.layout} ${tile.tone}`}>
                {tile.photo && (
                  <>
                    <Image src={tile.photo} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/75 to-navy/20" />
                  </>
                )}
                <span className={`flex size-14 items-center justify-center rounded-2xl ${tile.tone.startsWith("bg-white") ? "bg-surface ring-1 ring-navy/10" : "bg-white"} transition-transform duration-500 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110`}>
                  <Image src={item.image} alt="" width={32} height={32} />
                </span>
                <div>
                  <h3 className="text-2xl font-bold leading-snug">{item.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed opacity-90">{item.text}</p>
                </div>
              </li>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
