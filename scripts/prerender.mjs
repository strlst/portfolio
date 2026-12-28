// Writes one rendered page per language to dist/, so the site is readable without JavaScript.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { renderPages } from "../.ssr/entry-server.js";

const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");

for (const { path, lang, head, html } of renderPages()) {
  let page = template;
  for (const [marker, value] of [
    ['<html lang="en">', `<html lang="${lang}">`],
    ["<!--head-->", head],
    ["<!--app-->", html],
  ]) {
    if (!page.includes(marker)) throw new Error(`${marker} is missing from dist/index.html`);
    page = page.replace(marker, () => value);
  }

  const directory = new URL(path, dist);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL("index.html", directory), page);
}

await rm(new URL("../.ssr", import.meta.url), { recursive: true });
