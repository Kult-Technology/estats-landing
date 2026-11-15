import { prefersReducedMotion } from "./ui";

// The question lists (FAQ) are native <details>: they open and close without any script. With script,
// a press on a summary is taken over so the answer slides open and shut instead of jumping. While a
// list closes it is still [open] and carries data-closing, which the stylesheets use to turn the icon
// back at once.

const DURATION = 380;
const EASING = "cubic-bezier(.4,0,.2,1)";

const running = new WeakMap<HTMLDetailsElement, Animation[]>();

// The height of the list with only its summary showing, borders and padding included
function closedHeight(details: HTMLDetailsElement, summary: HTMLElement) {
  const d = getComputedStyle(details);
  const s = getComputedStyle(summary);
  return (
    summary.offsetHeight +
    parseFloat(s.marginTop) +
    parseFloat(s.marginBottom) +
    parseFloat(d.paddingTop) +
    parseFloat(d.paddingBottom) +
    parseFloat(d.borderTopWidth) +
    parseFloat(d.borderBottomWidth)
  );
}

function settle(details: HTMLDetailsElement) {
  details.style.removeProperty("height");
  details.style.removeProperty("overflow");
  details.style.removeProperty("box-sizing");
  running.delete(details);
}

function toggle(details: HTMLDetailsElement, summary: HTMLElement) {
  // Where it is now, mid-way through an earlier slide included
  const from = details.getBoundingClientRect().height;
  running.get(details)?.forEach((a) => a.cancel());

  const closing = details.open && !details.hasAttribute("data-closing");
  details.removeAttribute("data-closing");
  details.open = true;
  details.style.removeProperty("height");
  const to = closing ? closedHeight(details, summary) : details.offsetHeight;
  if (closing) details.setAttribute("data-closing", "");

  details.style.boxSizing = "border-box";
  details.style.overflow = "hidden";
  const timing = { duration: DURATION, easing: EASING };
  const animations = [details.animate({ height: [`${from}px`, `${to}px`] }, timing)];
  for (const child of details.children) {
    if (child === summary) continue;
    animations.push(
      child.animate(
        { opacity: closing ? [1, 0] : [0, 1] },
        { duration: closing ? DURATION * 0.6 : DURATION, easing: EASING, fill: "both" },
      ),
    );
  }
  running.set(details, animations);

  animations[0].onfinish = () => {
    if (closing) {
      details.open = false;
      details.removeAttribute("data-closing");
    }
    animations.forEach((a) => a.cancel());
    settle(details);
  };
}

// Listens on the document, so every list on every page is covered, including those drawn later
export function animateDetails(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
    return;
  const target = e.target as Element | null;
  const summary = target?.closest?.("summary");
  const details = summary?.parentElement;
  if (!summary || !(details instanceof HTMLDetailsElement)) return;
  // A link inside a summary still works as a link
  if (target?.closest("a")) return;
  if (prefersReducedMotion() || typeof details.animate !== "function") return;
  e.preventDefault();
  toggle(details, summary);
}
