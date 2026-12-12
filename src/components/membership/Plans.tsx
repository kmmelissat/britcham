import Image from "next/image";
import { Reveal } from "@/components/animation/Reveal";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import type { MembershipContent } from "@content/membership";

export function Plans({ eligibility, plans }: Pick<MembershipContent, "eligibility" | "plans">) {
  return (
    <section className="bg-surface py-12 lg:py-16">
      <div className="container-page">
        <Reveal>
          <p className="mx-auto max-w-3xl text-balance text-center text-lg font-semibold leading-relaxed">{eligibility}</p>
        </Reveal>
        <StaggerGroup as="ul" className="mt-8 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <li key={plan.name} className="group flex flex-col overflow-hidden rounded-3xl bg-white text-navy ring-1 ring-navy/10">
              <div className="relative aspect-[5/2] overflow-hidden">
                <Image src={plan.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <h2 className="text-xl font-bold leading-snug lg:min-h-14">{plan.name}</h2>
                <p className="mt-6 text-3xl font-bold text-red">{plan.annual}</p>
                <p className="mt-1 font-semibold">{plan.monthly}</p>
                <p className="mt-6 border-t border-navy/10 pt-4 text-sm leading-relaxed text-navy/70">{plan.note}</p>
              </div>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
