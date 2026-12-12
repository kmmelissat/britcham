export type Cta = { label: string; href: string };

export type Slide = { image: string | null; title?: string; text: string; cta: Cta };
export type Card = { image: string; title: string; text: string; href?: string };
export type EventItem = { image: string; alt: string; title: string; href: string; details: string };
export type NewsItem = {
  image: string;
  alt: string;
  title: string;
  href: string;
  date: string;
  excerpt?: string;
};

export type HomeContent = {
  slides: Slide[];
  benefits: { title: string; items: Card[] };
  events: { title: string; intro: string | null; items: EventItem[]; more: Cta };
  committees: { title: string; items: Card[] };
  news: { title: string; items: NewsItem[]; more: Cta };
};
