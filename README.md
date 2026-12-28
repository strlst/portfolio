# Portfolio

My portfolio website, built with [Solid 2.0](https://www.solidjs.com) and [Vite](https://vite.dev). The page is prerendered to static HTML and deployed to GitHub Pages on every push to `master`.

Live at [strlst.github.io/portfolio](https://strlst.github.io/portfolio/).

```sh
npm install
npm run dev        # development server
npm run typecheck
npm run build      # static site in dist/
npm run preview    # serve the build locally
```

The page is available in English and in Japanese (at `/portfolio/ja/`). Text is in `src/content/en.ts` and `src/content/ja.ts`; links and project data are in `src/content/site.ts`.
