import type { PointerEvent } from "react";

// The design's stylesheets match state on string attributes - data-on="1", data-open="0" - so a
// boolean is written as "1" or "0" rather than left to React, which would drop a false.
export const flag = (on: boolean) => (on ? "1" : "0");

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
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
