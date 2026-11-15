import { useEffect, type RefObject } from "react";

// A list of steps where only the open one shows its description, and the descriptions differ in
// length. Each step gets --even: how far its description falls short of the longest one, which its
// stylesheet adds below the text. So the list keeps one height as the steps take turns, and nothing
// below it jumps when the walk moves on or starts over. Measured again whenever the list's width
// changes (the text wraps differently) and once the fonts are in.
//   step - the selector of a step within the list
//   text - the selector, within a step, of the box its description's height is read from
export function useEvenSteps(listRef: RefObject<HTMLElement | null>, step: string, text: string) {
  useEffect(() => {
    const list = listRef.current;
    if (!list || !("ResizeObserver" in window)) return;
    let width = 0;
    const even = () => {
      if (list.clientWidth === width) return;
      width = list.clientWidth;
      const steps = [...list.querySelectorAll<HTMLElement>(step)];
      steps.forEach((s) => s.style.removeProperty("--even"));
      const heights = steps.map((s) => s.querySelector(text)?.scrollHeight ?? 0);
      const tallest = Math.max(...heights);
      steps.forEach((s, i) => s.style.setProperty("--even", `${tallest - heights[i]}px`));
    };
    const observer = new ResizeObserver(even);
    observer.observe(list);
    let live = true;
    document.fonts?.ready.then(() => {
      if (!live) return;
      width = 0;
      even();
    });
    return () => {
      live = false;
      observer.disconnect();
    };
  }, [listRef, step, text]);
}
