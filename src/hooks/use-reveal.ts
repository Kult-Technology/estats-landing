import { useEffect, type RefObject } from "react";

import { prefersReducedMotion } from "../lib/ui";

type RevealOptions = { threshold?: number; rootMargin?: string };

// On a phone a block is revealed a little before it scrolls into view rather than once it is well inside
// the window: pushed along by a thumb, a section otherwise sat as an empty space for a moment and then
// popped in. The short rise the stylesheets give it there is over, or nearly, by the time it arrives.
const PHONE = "(max-width: 760px)";
const PHONE_REVEAL: IntersectionObserverInit = { threshold: 0, rootMargin: "0px 0px 25% 0px" };

// Scroll reveal: an element marked data-rv rises into place the first time it comes into view. The
// stylesheet hides such elements only under [data-js], which is set here, so without script (or with
// reduced motion) the page is simply shown as it is.
export function useReveal(
  rootRef: RefObject<HTMLElement | null>,
  { threshold = 0.08, rootMargin = "0px 0px -5% 0px" }: RevealOptions = {},
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    const phone = window.matchMedia(PHONE).matches;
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
      phone ? PHONE_REVEAL : { threshold, rootMargin },
    );
    const watch = () => {
      for (const el of root.querySelectorAll("[data-rv]:not([data-in]):not([data-ob])")) {
        el.setAttribute("data-ob", "1");
        observer.observe(el);
      }
    };

    // What the server already painted on screen stays put, rather than vanishing and rising back in - on a
    // phone, so does what is about to scroll in
    const vh = window.innerHeight * (phone ? 1.25 : 1);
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
