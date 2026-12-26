import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages serves the site from https://strlst.github.io/portfolio/
  base: "/portfolio/",
  plugins: [solid({ ssr: true })],
});
