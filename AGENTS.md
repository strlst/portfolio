# Portfolio

Single-page portfolio built with Solid 2.0 and Vite, prerendered to static HTML.

- This is Solid 2.0, not React and not Solid 1.x. Read `node_modules/solid-js/CHEATSHEET.md` before writing components.
- Visible text lives in `src/content/en.ts` and `src/content/ja.ts`; change both together. `src/content/locales.ts` lists the languages, and the build prerenders one page for each. Links, tags and other language-neutral facts live in `src/content/site.ts`.
- The site is public. The only contact details on it are the email address and profile links in `site.ts`. Do not add others, confidential employer information or unverified numbers.
- Check changes with `npm run typecheck` and `npm run build`.
