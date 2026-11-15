import { useEffect, type RefObject } from "react";

import { prefersReducedMotion } from "../../lib/ui";

type ScrollScenes = {
  rootRef: RefObject<HTMLElement | null>;
  // The floating 3D stack in "Flipuj w zespole": it rises (--st) and fans out (--sp) as it scrolls in
  sceneRef: RefObject<HTMLElement | null>;
  // The product window in the hero: --mp is how far it has risen into view
  stageRef: RefObject<HTMLElement | null>;
  // The rows of step pills: --fo slides them apart while the section passes
  fanRef: RefObject<HTMLElement | null>;
  // The dark security band: --bleed takes it from a card to full width while it fills the window
  bleedRef: RefObject<HTMLElement | null>;
};

const clamp = (v: number) => Math.max(0, Math.min(1, v));

// The home page's scroll-linked motion. Every value eases towards its target on animation frames
// and the loop stops once everything has settled, to start again on the next scroll.
export function useScrollScenes({ rootRef, sceneRef, stageRef, fanRef, bleedRef }: ScrollScenes) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    // Elements marked data-par drift against the scroll by their factor
    const parallax = [...root.querySelectorAll<HTMLElement>("[data-par]")].map((el) => ({
      el,
      factor: parseFloat(el.getAttribute("data-par") ?? "") || 0,
      offset: 0,
    }));

    // -1: not measured yet. Each value starts where it belongs, so a page restored mid-way on reload
    // is drawn in place rather than easing into it
    const current = { sp: -1, st: -1, mp: -1, fo: -1, bleed: -1 };
    let gutter = -1;
    let frame = 0;

    const tick = () => {
      const vh = window.innerHeight || 800;
      const scene = sceneRef.current;
      const stage = stageRef.current;
      const fan = fanRef.current;
      const bleed = bleedRef.current;
      let sp = 0;
      let st = 1;
      let mp = 1;
      let fo = 0.5;
      let r: DOMRect;

      if (scene) {
        r = scene.getBoundingClientRect();
        sp = clamp((vh * 0.55 - r.top) / (vh * 0.8));
        st = clamp((vh - r.top) / (vh * 0.62));
      }
      if (stage) {
        r = stage.getBoundingClientRect();
        mp = clamp((vh - r.top) / (vh * 0.3));
      }
      if (fan) {
        r = fan.getBoundingClientRect();
        fo = clamp((vh - r.top) / (vh + r.height));
      }

      // The dark card is full width while its top is above 24% of the window and its bottom below
      // 55%; it narrows back to a card outside that
      let bt = 0;
      if (bleed) {
        const width = root.clientWidth;
        if (width > 900) {
          r = bleed.getBoundingClientRect();
          if (r.bottom > -0.2 * vh && r.top < 1.2 * vh) {
            const comeIn = clamp((0.5 * vh - r.top) / (0.26 * vh));
            const goOut = clamp((r.bottom - 0.34 * vh) / (0.21 * vh));
            bt = Math.min(comeIn, goOut);
          }
        }
        const gut = 20 + Math.max(0, (width - 1440) / 2);
        if (gut !== gutter) {
          gutter = gut;
          bleed.style.setProperty("--gut", `${gut.toFixed(1)}px`);
        }
        if (current.bleed < 0) current.bleed = bt;
        current.bleed += (bt - current.bleed) * 0.16;
        if (Math.abs(bt - current.bleed) < 0.0005) current.bleed = bt;
        bleed.style.setProperty("--bleed", current.bleed.toFixed(4));
      }

      if (current.sp < 0) current.sp = sp;
      if (current.mp < 0) current.mp = mp;
      if (current.st < 0) current.st = st;
      if (current.fo < 0) current.fo = fo;
      current.sp += (sp - current.sp) * 0.12;
      current.st += (st - current.st) * 0.12;
      current.mp += (mp - current.mp) * 0.14;
      current.fo += (fo - current.fo) * 0.14;

      if (scene) {
        scene.style.setProperty("--sp", current.sp.toFixed(4));
        scene.style.setProperty("--st", current.st.toFixed(4));
      }
      if (stage) stage.style.setProperty("--mp", current.mp.toFixed(4));
      if (fan) fan.style.setProperty("--fo", current.fo.toFixed(4));

      for (const p of parallax) {
        r = p.el.getBoundingClientRect();
        const d = Math.max(-1, Math.min(1, (r.top - p.offset + r.height / 2 - vh / 2) / vh));
        const v = d * p.factor * 100;
        if (Math.abs(v - p.offset) > 0.25) {
          p.offset = v;
          p.el.style.setProperty("--par", `${v.toFixed(1)}px`);
        }
      }

      const settled =
        Math.abs(sp - current.sp) < 0.001 &&
        Math.abs(st - current.st) < 0.001 &&
        Math.abs(mp - current.mp) < 0.001 &&
        Math.abs(fo - current.fo) < 0.001 &&
        Math.abs(bt - current.bleed) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", wake, { capture: true, passive: true });
    window.addEventListener("resize", wake);
    wake();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake, { capture: true });
      window.removeEventListener("resize", wake);
    };
  }, [rootRef, sceneRef, stageRef, fanRef, bleedRef]);
}

// The product window is drawn at 1080 px and scaled to the width it gets (--ws)
export function useStageScale(stageRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let width = 0;
    const fit = () => {
      const w = stage.clientWidth;
      if (w && w !== width) {
        width = w;
        stage.style.setProperty("--ws", (w / 1080).toFixed(4));
      }
    };
    fit();
    if (!("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stageRef]);
}
