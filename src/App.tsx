import { For, Show, createEffect, createSignal } from "solid-js";
import { locales, type Locale } from "./content/locales";
import type { Content } from "./content/types";
import { EMAIL, NAME, credits, featured, links, more } from "./content/site";
import { Gallery } from "./Gallery";
import { Glow } from "./Glow";
import { LanguageToggle } from "./LanguageToggle";

const VISIBLE_PROJECTS = 5;

const asset = (path: string) => import.meta.env.BASE_URL + path;

function Entries(props: { items: Content["experience"]["jobs"] }) {
  return (
    <ol class="entries">
      <For each={props.items}>
        {(entry) => (
          <li class="entry">
            <p class="entry-period">{entry.period}</p>
            <div>
              <h3>{entry.title}</h3>
              <p class="entry-place">{entry.place}</p>
              <p>{entry.text}</p>
            </div>
          </li>
        )}
      </For>
    </ol>
  );
}

function Project(props: { project: (typeof featured)[number]; content: Content["work"] }) {
  const text = () => props.content.featured[props.project.id];
  const slides = () => {
    const captions = text().captions;
    if (!captions || !("images" in props.project)) return undefined;
    return props.project.images.map((image, i) => ({ ...image, src: asset(image.src), caption: captions[i] }));
  };

  return (
    <article class="project">
      <div class="project-result">
        <p class="result">{text().result}</p>
        <p class="result-label">{text().resultLabel}</p>
      </div>
      <div class="project-body">
        <p class="kind">{text().kind}</p>
        <h3>
          <a href={props.project.href}>{text().title ?? props.project.title}</a>
        </h3>
        <p>{text().text}</p>
        <p class="tags">{props.project.tags.join(" · ")}</p>
      </div>
      <Show when={slides()}>
        {(items) => (
          <Gallery
            label={props.content.gallery.label}
            previous={props.content.gallery.previous}
            next={props.content.gallery.next}
            slides={items()}
          />
        )}
      </Show>
    </article>
  );
}

function MoreProjects(props: { content: Content["work"] }) {
  const [open, setOpen] = createSignal(false);

  return (
    <>
      <ul class="more" id="more-projects">
        <For each={more}>
          {(project, i) => (
            <li hidden={!open() && i() >= VISIBLE_PROJECTS}>
              <a href={project.href}>{props.content.moreTitles?.[project.id] ?? project.title}</a>
              <p>{props.content.more[project.id]}</p>
              <span>{project.tech}</span>
            </li>
          )}
        </For>
      </ul>
      <button
        type="button"
        class="show-more"
        aria-expanded={open() ? "true" : "false"}
        aria-controls="more-projects"
        onClick={() => setOpen((value) => !value)}
      >
        {open() ? props.content.showFewer : props.content.showMore(more.length - VISIBLE_PROJECTS)}
      </button>
    </>
  );
}

export function App(props: { locale: Locale }) {
  const [locale, setLocale] = createSignal(() => props.locale);
  const content = () => locales[locale()].content;

  // The prerendered page already has these; this keeps them right after a switch.
  createEffect(locale, (current) => {
    document.documentElement.lang = current;
    document.title = locales[current].content.meta.title;
  });

  return (
    <>
      <Glow />
      <a class="skip-link" href="#main">
        {content().skipLink}
      </a>

      <header class="site-header">
        <a class="brand" href="#top">
          strlst
        </a>
        <nav>
          <a href="#work">{content().nav.work}</a>
          <a href="#experience">{content().nav.experience}</a>
          <a href="#skills">{content().nav.skills}</a>
          <a href="#contact">{content().nav.contact}</a>
        </nav>
        <LanguageToggle locale={locale()} onSelect={setLocale} />
      </header>

      <main id="main">
        <section class="hero" id="top">
          <p class="role">{content().hero.role}</p>
          <h1>{NAME}</h1>
          <p class="lead">
            {content().hero.lead} <strong>{content().hero.accent}</strong>
          </p>
          <p class="intro">{content().hero.intro}</p>
          <div class="actions">
            <a class="button" href="#work">
              {content().hero.cta}
            </a>
            <a class="text-link" href={`mailto:${EMAIL}`}>
              {content().hero.contact}
            </a>
          </div>
        </section>

        <section class="section" id="work">
          <h2>{content().work.title}</h2>
          <For each={featured}>
            {(project) => <Project project={project} content={content().work} />}
          </For>

          <h3 class="subheading">{content().work.moreTitle}</h3>
          <MoreProjects content={content().work} />

          <a class="slides" href={asset("assets/fpga-experience.pdf")}>
            <strong>{content().work.slides.title}</strong>
            <span>{content().work.slides.note}</span>
          </a>
        </section>

        <section class="section" id="experience">
          <h2>{content().experience.title}</h2>
          <Entries items={content().experience.jobs} />
          <h3 class="subheading">{content().experience.educationTitle}</h3>
          <Entries items={content().experience.education} />
        </section>

        <section class="section" id="skills">
          <h2>{content().skills.title}</h2>
          <dl class="skills">
            <For each={content().skills.groups}>
              {(group) => (
                <div>
                  <dt>{group.label}</dt>
                  <dd>{group.items}</dd>
                </div>
              )}
            </For>
          </dl>
        </section>
      </main>

      <footer class="site-footer" id="contact">
        <h2>{content().footer.title}</h2>
        <p>{content().footer.text}</p>
        <a class="email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <ul>
          <For each={links}>
            {(link) => (
              <li>
                <a href={link.href} rel="me">
                  {link.label}
                </a>
              </li>
            )}
          </For>
        </ul>

        <div class="credits">
          <p>
            {content().credits.made}
            <span class="heart" role="img" aria-label={content().credits.love}>
              ♥
            </span>
            {content().credits.place}
            <a href={credits.claude.href}>{credits.claude.label}</a>
            {content().credits.madeEnd}
          </p>
          <p>
            {content().credits.built}
            <a href={credits.solid.href}>{credits.solid.label}</a>
            {content().credits.hosted}
            <a href={credits.hosting.href}>{credits.hosting.label}</a>
            {content().credits.hostedEnd}
          </p>
        </div>
      </footer>
    </>
  );
}
