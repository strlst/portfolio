import { hydrate, render } from "@solidjs/web";
import { App } from "./App";
import { en } from "./content/en";
import "./styles.css";

const root = document.getElementById("root")!;
const app = () => <App content={en} />;

// The build prerenders the page; the dev server starts from an empty root.
if (root.firstElementChild) {
  hydrate(app, root);
} else {
  root.textContent = "";
  render(app, root);
}
