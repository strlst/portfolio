import { For, Show, createSignal } from "solid-js";
import type { Content } from "./content/types";
import { EMAIL, NAME, credits, featured, links, more } from "./content/site";
import { Gallery } from "./Gallery";
import { Glow } from "./Glow";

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
          <a href={props.project.href}>{props.project.title}</a>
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
              <a href={project.href}>{project.title}</a>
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

export function App(props: { content: Content }) {
  return (
    <>
      <Glow />
      <a class="skip-link" href="#main">
        {props.content.skipLink}
      </a>

      <header class="site-header">
        <a class="brand" href="#top">
          strlst
        </a>
        <nav>
          <a href="#work">{props.content.nav.work}</a>
          <a href="#experience">{props.content.nav.experience}</a>
          <a href="#skills">{props.content.nav.skills}</a>
          <a href="#contact">{props.content.nav.contact}</a>
        </nav>
      </header>

      <main id="main">
        <section class="hero" id="top">
          <p class="role">{props.content.hero.role}</p>
          <h1>{NAME}</h1>
          <p class="lead">
            {props.content.hero.lead} <strong>{props.content.hero.accent}</strong>
          </p>
          <p class="intro">{props.content.hero.intro}</p>
          <div class="actions">
            <a class="button" href="#work">
              {props.content.hero.cta}
            </a>
            <a class="text-link" href={`mailto:${EMAIL}`}>
              {props.content.hero.contact}
            </a>
          </div>
        </section>

        <section class="section" id="work">
          <h2>{props.content.work.title}</h2>
          <For each={featured}>
            {(project) => <Project project={project} content={props.content.work} />}
          </For>

          <h3 class="subheading">{props.content.work.moreTitle}</h3>
          <MoreProjects content={props.content.work} />

          <a class="slides" href={asset("assets/fpga-experience.pdf")}>
            <strong>{props.content.work.slides.title}</strong>
            <span>{props.content.work.slides.note}</span>
          </a>
        </section>

        <section class="section" id="experience">
          <h2>{props.content.experience.title}</h2>
          <Entries items={props.content.experience.jobs} />
          <h3 class="subheading">{props.content.experience.educationTitle}</h3>
          <Entries items={props.content.experience.education} />
        </section>

        <section class="section" id="skills">
          <h2>{props.content.skills.title}</h2>
          <dl class="skills">
            <For each={props.content.skills.groups}>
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
        <h2>{props.content.footer.title}</h2>
        <p>{props.content.footer.text}</p>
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
            {props.content.credits.made}{" "}
            <span class="heart" role="img" aria-label={props.content.credits.love}>
              ♥
            </span>{" "}
            {props.content.credits.place} <a href={credits.claude.href}>{credits.claude.label}</a>.
          </p>
          <p>
            {props.content.credits.built} <a href={credits.solid.href}>{credits.solid.label}</a>,{" "}
            {props.content.credits.hosted} <a href={credits.hosting.href}>{credits.hosting.label}</a>.
          </p>
        </div>
      </footer>
    </>
  );
}
