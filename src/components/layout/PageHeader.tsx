import Image from "next/image";
import { SplitHeading } from "@/components/animation/SplitHeading";

/** Inner page header: the home hero's split layout, only shorter. Title on navy, photo with a slanted edge. */
export function PageHeader({ title, image }: { title: string; image: string }) {
  return (
    <section className="grid overflow-hidden border-b-[6px] border-red bg-navy text-white lg:h-80 lg:grid-cols-[minmax(26rem,1fr)_2fr]">
      <div className="flex items-center px-5 py-8 sm:px-8 lg:pl-12 lg:pr-6 2xl:pl-20">
        <SplitHeading as="h1" text={title} className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl" />
      </div>
      <div className="relative h-56 overflow-hidden sm:h-72 lg:h-full lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]">
        <div className="hero-wipe absolute inset-0 overflow-hidden">
          <Image src={image} alt="" fill preload sizes="(min-width: 1024px) 66vw, 100vw" className="hero-zoom object-cover object-[50%_25%]" />
        </div>
        {/* Red and white bands along the slanted edge, a nod to the Union Jack. */}
        <div aria-hidden className="hero-stripe pointer-events-none absolute inset-0 hidden bg-red [--delay:0.6s] [clip-path:polygon(10%_0,12%_0,2%_100%,0_100%)] lg:block" />
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="hero-stripe absolute inset-0 bg-white [--delay:0.85s] [clip-path:polygon(12.8%_0,13.4%_0,3.4%_100%,2.8%_100%)]" />
        </div>
      </div>
    </section>
  );
}
