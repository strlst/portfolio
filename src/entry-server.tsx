import { generateHydrationScript, renderToString } from "@solidjs/web";
import { App } from "./App";
import { en } from "./content/en";
import { NAME, SITE_URL, links } from "./content/site";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function renderPage() {
  const title = escapeHtml(en.meta.title);
  const description = escapeHtml(en.meta.description);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: NAME,
    jobTitle: en.hero.role,
    url: SITE_URL,
    sameAs: links.map((link) => link.href),
  };

  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${SITE_URL}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${SITE_URL}" />`,
    `<meta property="og:image" content="${SITE_URL}images/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(person)}</script>`,
    generateHydrationScript(),
  ].join("\n    ");

  return { head, html: renderToString(() => <App content={en} />) };
}
