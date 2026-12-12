import type { Locale } from "@/i18n/routing";
import data from "./membership.json";

export type MembershipContent = {
  title: string;
  benefits: { title: string; items: { title: string; text: string[] }[] };
  eligibility: string;
  plans: { name: string; image: string; annual: string; monthly: string; note: string }[];
};

export const membership: Record<Locale, MembershipContent> = data;
