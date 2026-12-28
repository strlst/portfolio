import { locales, type Locale } from "./content/locales";

/**
 * A link to the same page in the other language. With JavaScript it switches in place,
 * which keeps the scroll position; without it, or in a new tab, it is an ordinary link.
 */
export function LanguageToggle(props: { locale: Locale; onSelect: (locale: Locale) => void }) {
  const other = (): Locale => (props.locale === "en" ? "ja" : "en");
  const href = () => import.meta.env.BASE_URL + locales[other()].path;

  const select = (event: MouseEvent) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, "", href() + location.hash);
    props.onSelect(other());
  };

  return (
    <a class="language" href={href()} hreflang={other()} lang={other()} onClick={select}>
      {locales[other()].name}
    </a>
  );
}
