import { useCallback, useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "../lib/ui";

type AutoAdvanceOptions = {
  count: number;
  // How long each item stays, in ms
  duration: number | ((index: number) => number);
  // Only advances while this holds - typically "the section is on screen". Checked on every tick.
  active: () => boolean;
  // After an item is picked by hand it holds this long before advancing resumes; without it, a pick
  // stops the advancing for good
  resumeAfter?: number;
  // Progress through the current item, 0 to 1, for a progress bar; 1 while a picked item holds
  onProgress?: (progress: number) => void;
};

// How often the clock moves, in ms. A progress bar eased in CSS takes this as its transition's length.
export const TICK = 100;

// A set of tabs or steps that walks through its items by itself while it is on screen, the way the
// design's product showcases do. Nothing advances under reduced motion.
export function useAutoAdvance({
  count,
  duration,
  active,
  resumeAfter,
  onProgress,
}: AutoAdvanceOptions) {
  const [index, setIndex] = useState(0);
  const options = useRef({ count, duration, active, resumeAfter, onProgress });
  options.current = { count, duration, active, resumeAfter, onProgress };
  const clock = useRef({ elapsed: 0, auto: true, holdUntil: 0, index: 0 });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = setInterval(() => {
      const o = options.current;
      const c = clock.current;
      if (!c.auto && c.holdUntil && Date.now() > c.holdUntil) {
        c.auto = true;
        c.holdUntil = 0;
        c.elapsed = 0;
      }
      if (!c.auto || !o.active()) return;
      const length = typeof o.duration === "function" ? o.duration(c.index) : o.duration;
      c.elapsed += TICK;
      if (c.elapsed >= length) {
        c.elapsed = 0;
        c.index = (c.index + 1) % o.count;
        setIndex(c.index);
      }
      o.onProgress?.(c.elapsed / length);
    }, TICK);
    return () => clearInterval(timer);
  }, []);

  const pick = useCallback((next: number) => {
    const c = clock.current;
    const { resumeAfter: hold, onProgress: progress } = options.current;
    c.auto = false;
    c.elapsed = 0;
    c.holdUntil = hold ? Date.now() + hold : 0;
    c.index = next;
    progress?.(1);
    setIndex(next);
  }, []);

  return [index, pick] as const;
}
