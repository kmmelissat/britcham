import Image from "next/image";
import { useTranslations } from "next-intl";
import { contact } from "@content/site";
import { ScrubImage } from "@/components/animation/ScrollEffects";
import { SplitHeading } from "@/components/animation/SplitHeading";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contacto" className="bg-surface">
      <div className="grid lg:grid-cols-2">
        <ScrubImage className="relative min-h-64 overflow-hidden">
          <Image src="/images/home/contacto-londres-noria.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </ScrubImage>
        <div className="section px-5 sm:px-8 lg:px-16">
          <div className="max-w-lg">
            <SplitHeading text={t("title")} className="section-title" />
            <ContactForm email={contact.email} />
          </div>
        </div>
      </div>
    </section>
  );
}
