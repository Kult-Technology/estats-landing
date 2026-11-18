import { useEffect, type RefObject } from "react";

import { prefersReducedMotion, TOUCH } from "../lib/ui";

type RevealOptions = { threshold?: number; rootMargin?: string };

// On a touch screen the blocks are not faded in at all (each page's stylesheet keeps them drawn under
// TOUCH): Safari pushed along by a thumb painted a block that started fading mid-scroll only once the
// scrolling stopped, so a section sat as an empty space and then appeared at once, its motion already
// over. What still moves there is inside the blocks - the pieces of a dashboard, the tiles of a picture -
// and they are started a tenth of a screen before they arrive, so they are moving as they come into view.
const TOUCH_REVEAL: IntersectionObserverInit = { threshold: 0, rootMargin: "0px 0px 10% 0px" };

// Scroll reveal: an element marked data-rv rises into place the first time it comes into view (the
// stylesheet's part) and gets data-in, which also sets off the motion inside it. The stylesheet hides such
// elements only under [data-js], which is set here, so without script (or with reduced motion) the page is
// simply shown as it is.
export function useReveal(
  rootRef: RefObject<HTMLElement | null>,
  { threshold = 0.08, rootMargin = "0px 0px -5% 0px" }: RevealOptions = {},
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    const touch = window.matchMedia(TOUCH).matches;
    let reported = false;
    const observer = new IntersectionObserver(
      (entries) => {
        reported = true;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "1");
          observer.unobserve(entry.target);
        }
      },
      touch ? TOUCH_REVEAL : { threshold, rootMargin },
    );
    const watch = () => {
      for (const el of root.querySelectorAll("[data-rv]:not([data-in]):not([data-ob])")) {
        el.setAttribute("data-ob", "1");
        observer.observe(el);
      }
    };

    // What the server already painted on screen stays put, rather than vanishing and rising back in. Only
    // what is on screen: a block just below it is left to move as it is scrolled to.
    const vh = window.innerHeight;
    for (const el of root.querySelectorAll("[data-rv]")) {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.setAttribute("data-in", "1");
    }
    root.setAttribute("data-js", "1");
    watch();

    // Parts drawn later - a tab switched in - are watched as they appear
    const mutations = new MutationObserver(watch);
    mutations.observe(root, { childList: true, subtree: true });

    // An observer that never reports (a frame that is never laid out): show everything rather than
    // keep it hidden. A tab opened in the background gets no reports until it is shown, so the wait
    // starts when the page is visible.
    let safety: ReturnType<typeof setTimeout> | undefined;
    const arm = () => {
      if (document.visibilityState !== "visible" || safety) return;
      document.removeEventListener("visibilitychange", arm);
      safety = setTimeout(() => {
        if (reported) return;
        root.removeAttribute("data-js");
        observer.disconnect();
      }, 1500);
    };
    document.addEventListener("visibilitychange", arm);
    arm();

    return () => {
      clearTimeout(safety);
      document.removeEventListener("visibilitychange", arm);
      observer.disconnect();
      mutations.disconnect();
    };
  }, [rootRef, threshold, rootMargin]);
}
