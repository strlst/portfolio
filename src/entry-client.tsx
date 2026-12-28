import { hydrate, render } from "@solidjs/web";
import { App } from "./App";
import { locales } from "./content/locales";
import "./styles.css";

const root = document.getElementById("root")!;
const locale = location.pathname.startsWith(import.meta.env.BASE_URL + locales.ja.path) ? "ja" : "en";
const app = () => <App locale={locale} />;

// The build prerenders the page; the dev server starts from an empty root.
if (root.firstElementChild) {
  hydrate(app, root);
} else {
  root.textContent = "";
  render(app, root);
}
