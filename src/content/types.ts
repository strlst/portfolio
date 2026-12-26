import type { FeaturedId, MoreId } from "./site";

interface Entry {
  period: string;
  title: string;
  place: string;
  text: string;
}

export interface Content {
  meta: { title: string; description: string };
  skipLink: string;
  nav: { work: string; experience: string; skills: string; contact: string };
  hero: { role: string; lead: string; accent: string; intro: string; cta: string; contact: string };
  work: {
    title: string;
    featured: Record<FeaturedId, { kind: string; result: string; resultLabel: string; text: string; captions?: string[] }>;
    gallery: { label: string; previous: string; next: string };
    moreTitle: string;
    showMore: (count: number) => string;
    showFewer: string;
    more: Record<MoreId, string>;
    slides: { title: string; note: string };
  };
  experience: { title: string; jobs: Entry[]; educationTitle: string; education: Entry[] };
  skills: { title: string; groups: { label: string; items: string }[] };
  footer: { title: string; text: string };
  /** Text around the links to Solid, GitHub Pages and Claude. */
  credits: { made: string; love: string; place: string; built: string; hosted: string };
}
