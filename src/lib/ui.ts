import type { PointerEvent } from "react";

// The design's stylesheets match state on string attributes - data-on="1", data-open="0" - so a
// boolean is written as "1" or "0" rather than left to React, which would drop a false.
export const flag = (on: boolean) => (on ? "1" : "0");

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

// A phone, or any screen scrolled by a finger. Safari on such a screen paints what changes mid-scroll late or
// only once the scrolling stops, so the page keeps its blocks drawn there instead of fading them in. The
// stylesheets repeat this query wherever they relax a reveal.
export const TOUCH = "(max-width: 760px), (hover: none) and (pointer: coarse)";

// A CSS cubic-bezier() timing function, for motion that is drawn by script: progress 0-1 in, eased 0-1 out
export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, t: number) =>
    3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let t = x;
    for (let i = 0; i < 20; i++) {
      t = (lo + hi) / 2;
      if (at(x1, x2, t) < x) lo = t;
      else hi = t;
    }
    return at(y1, y2, t);
  };
}

// Whether any part of an element is inside the window, by a margin given as a fraction of its height:
// inView(el, 0.9) is true once the element's top is above 90% of the window and its bottom below 10%.
export function inView(el: Element | null, f = 1) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  return r.top < vh * f && r.bottom > vh * (1 - f);
}

// A card lit where the pointer is: its stylesheet draws a glow centred on --mx / --my. Only a mouse
// lights it: a finger's tap would leave the glow stuck where it touched.
export function spotlight(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`);
  el.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`);
}

export function spotlightOut(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--mx", "-999px");
  e.currentTarget.style.setProperty("--my", "-999px");
}
