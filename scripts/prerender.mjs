// Fills dist/index.html with the rendered page, so it is readable without JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { renderPage } from "../.ssr/entry-server.js";

const file = new URL("../dist/index.html", import.meta.url);
const { head, html } = renderPage();

let page = await readFile(file, "utf8");
for (const [marker, value] of [["<!--head-->", head], ["<!--app-->", html]]) {
  if (!page.includes(marker)) throw new Error(`${marker} is missing from dist/index.html`);
  page = page.replace(marker, () => value);
}

await writeFile(file, page);
await rm(new URL("../.ssr", import.meta.url), { recursive: true });
