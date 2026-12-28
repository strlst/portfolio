import { generateHydrationScript, renderToString } from "@solidjs/web";
import { App } from "./App";
import { localeCodes, locales, type Locale } from "./content/locales";
import { NAME, SITE_URL, links } from "./content/site";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const pageUrl = (locale: Locale) => SITE_URL + locales[locale].path;

function renderPage(locale: Locale) {
  const { content, ogLocale, path } = locales[locale];
  const url = pageUrl(locale);
  const title = escapeHtml(content.meta.title);
  const description = escapeHtml(content.meta.description);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: NAME,
    jobTitle: content.hero.role,
    url: SITE_URL,
    sameAs: links.map((link) => link.href),
  };

  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...localeCodes.map((code) => `<link rel="alternate" hreflang="${code}" href="${pageUrl(code)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}images/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(person)}</script>`,
    generateHydrationScript(),
  ].join("\n    ");

  return { path, lang: locale, head, html: renderToString(() => <App locale={locale} />) };
}

export const renderPages = () => localeCodes.map(renderPage);
