import { For, createSignal } from "solid-js";

interface Slide {
  src: string;
  width: number;
  height: number;
  caption: string;
}

/** Images side by side in a scrolling strip: swipe, scroll, or use the buttons. */
export function Gallery(props: {
  label: string;
  previous: string;
  next: string;
  slides: Slide[];
}) {
  let strip!: HTMLUListElement;
  const [index, setIndex] = createSignal(0);

  const show = (target: number) => strip.scrollTo({ left: target * strip.clientWidth });

  return (
    <div class="gallery" role="group" aria-label={props.label}>
      <ul
        class="gallery-strip"
        ref={strip}
        tabindex="0"
        aria-label={props.label}
        onScroll={() => setIndex(Math.round(strip.scrollLeft / strip.clientWidth))}
      >
        <For each={props.slides} keyed={(slide) => slide.src}>
          {(slide) => (
            <li>
              <figure>
                <a href={slide().src}>
                  <img src={slide().src} width={slide().width} height={slide().height} alt={slide().caption} loading="lazy" />
                </a>
                <figcaption>{slide().caption}</figcaption>
              </figure>
            </li>
          )}
        </For>
      </ul>
      <div class="gallery-controls">
        <button type="button" aria-label={props.previous} disabled={index() === 0} onClick={() => show(index() - 1)}>
          <Arrow d="M15 5l-7 7 7 7" />
        </button>
        <span aria-live="polite">
          {index() + 1} / {props.slides.length}
        </span>
        <button
          type="button"
          aria-label={props.next}
          disabled={index() === props.slides.length - 1}
          onClick={() => show(index() + 1)}
        >
          <Arrow d="M9 5l7 7-7 7" />
        </button>
      </div>
    </div>
  );
}

function Arrow(props: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d={props.d} fill="none" stroke="currentColor" stroke-width="1.75" />
    </svg>
  );
}
