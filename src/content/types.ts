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
    /** `title` replaces the title from site.ts where a language needs its own. */
    featured: Record<
      FeaturedId,
      { title?: string; kind: string; result: string; resultLabel: string; text: string; captions?: string[] }
    >;
    gallery: { label: string; previous: string; next: string };
    moreTitle: string;
    showMore: (count: number) => string;
    showFewer: string;
    more: Record<MoreId, string>;
    /** Titles that replace the ones from site.ts. */
    moreTitles?: Partial<Record<MoreId, string>>;
    slides: { title: string; note: string };
  };
  experience: { title: string; jobs: Entry[]; educationTitle: string; education: Entry[] };
  skills: { title: string; groups: { label: string; items: string }[] };
  footer: { title: string; text: string };
  /**
   * Text around the heart and the links, including any spaces:
   * {made}♥{place}Claude{madeEnd} and {built}Solid 2.0{hosted}GitHub Pages{hostedEnd}
   */
  credits: {
    made: string;
    love: string;
    place: string;
    madeEnd: string;
    built: string;
    hosted: string;
    hostedEnd: string;
  };
}
