import { useEffect, useState, type RefObject } from "react";

import { prefersReducedMotion, TOUCH } from "../lib/ui";

// A part that keeps moving while it is in view, as ClickUp's dashboards do. The element gets data-lv="1"
// while any of it is on screen and "0" once it is off, so its stylesheet can hold what loops instead of
// spending frames on it off screen. "On screen" starts a tenth of a screen early.
// With a period it also counts: the step moves on every `period` ms
// while the element is on screen (the first time `first` ms after it comes in), through `count` values -
// the numbers a dashboard ticks through. Nothing counts under reduced motion.
//
// On a touch screen the part is live from the start and stays so, as ClickUp's loops run on a phone:
// Safari scrolled by a thumb repaints late whatever starts or stops moving mid-scroll, so a dashboard
// switched on as it arrived went blank for a moment (use-reveal.ts).
export function useLive(
  ref: RefObject<HTMLElement | null>,
  {
    period = 0,
    count = 1,
    first = period,
  }: { period?: number; count?: number; first?: number } = {},
) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const counts = period > 0 && count > 1 && !prefersReducedMotion();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let seen = false;
    const tick = () => {
      setStep((s) => (s + 1) % count);
      timer = setTimeout(tick, period);
    };
    if (window.matchMedia(TOUCH).matches) {
      el.setAttribute("data-lv", "1");
      if (counts) timer = setTimeout(tick, first);
      return () => clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        const on = entry.isIntersecting;
        el.setAttribute("data-lv", on ? "1" : "0");
        clearTimeout(timer);
        if (on && counts) timer = setTimeout(tick, seen ? period : first);
        if (on) seen = true;
      },
      { rootMargin: "10% 0px 10% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [ref, period, count, first]);

  return step;
}
