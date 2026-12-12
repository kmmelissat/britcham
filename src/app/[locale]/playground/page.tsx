import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Parallax } from "@/components/animation/Parallax";
import { Reveal } from "@/components/animation/Reveal";
import { SplitHeading } from "@/components/animation/SplitHeading";
import { StaggerGroup } from "@/components/animation/StaggerGroup";

export const metadata: Metadata = { title: "Playground", robots: { index: false } };

export default async function Playground({ params }: PageProps<"/[locale]/playground">) {
  setRequestLocale((await params).locale);

  return (
    <div className="space-y-[60vh] p-8">
      <SplitHeading as="h1" text="SplitHeading: título dividido por palabras" className="text-5xl" />
      <Reveal>
        <p className="text-2xl">Reveal</p>
      </Reveal>
      <StaggerGroup className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="bg-muted p-8">
            StaggerGroup {n}
          </div>
        ))}
      </StaggerGroup>
      <Parallax className="overflow-hidden bg-surface py-24">
        <p className="text-center text-4xl text-red">Parallax</p>
      </Parallax>
      <div className="h-screen" />
    </div>
  );
}
