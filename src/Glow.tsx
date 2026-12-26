import { onSettled } from "solid-js";

/** Blue light that follows the mouse. It stays off on touch devices. */
export function Glow() {
  let glow!: HTMLDivElement;

  onSettled(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const draw = () => {
      frame = 0;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      glow.style.opacity = "1";
    };
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      frame ||= requestAnimationFrame(draw);
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      glow.style.opacity = "0";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  });

  return <div class="glow" ref={glow} aria-hidden="true" />;
}
