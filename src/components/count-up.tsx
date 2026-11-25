import { useEffect, useRef, useState } from "react";

import { cubicBezier, inView, prefersReducedMotion } from "../lib/ui";

const DURATION = 2000;
// The stylesheets' --ease
const EASE = cubicBezier(0.2, 0.7, 0.2, 1);

// A number that counts up from 0 as it comes into view, the first time. It is counted by script: drawn by a
// CSS counter from an animated custom property, Safari never painted the numbers in between, so a stat sat
// at 0 while on screen and then jumped. The server draws the final number, and it stays as drawn without
// script, under reduced motion, and when it is already on screen as the page starts.
export function CountUp({ to, format }: { to: number; format?: (value: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window) || inView(el)) return;
    setValue(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / DURATION);
          setValue(Math.round(EASE(p) * to));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      // Once it is a little way up from the foot of the window: on a wide screen its block has started
      // to rise in by then (use-reveal.ts), and on a phone the 0 is seen before it counts
      { rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return <span ref={ref}>{format ? format(value) : value}</span>;
}
