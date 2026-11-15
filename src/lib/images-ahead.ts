// Pictures load and decode well before they scroll into view, on every page.
//
// Safari fetches an <img loading="lazy"> only once it is about to be painted, and a picture decoded off
// the main thread (decoding="async") is painted a frame or more after the block around it - so on a phone
// a block scrolled in with an empty space where its picture belonged, and the picture popped in after it.
// Each picture within two screens of the window is switched to load now and is decoded ahead; the ones
// further down still wait, as loading="lazy" means them to.
export function loadImagesAhead(): () => void {
  if (!("IntersectionObserver" in window)) return () => {};

  const load = (img: HTMLImageElement) => {
    ahead.unobserve(img);
    if (img.loading === "lazy") img.loading = "eager";
    img.decode?.().catch(() => {});
  };

  // A picture in a row that scrolls or slides sideways is cut off by the row, so it never counts as near:
  // the whole row loads with the first of its pictures that does
  const row = (img: Element) => {
    for (let el = img.parentElement; el && el !== document.body; el = el.parentElement) {
      if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== "visible")
        return el;
    }
    return null;
  };

  const ahead = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const img = entry.target as HTMLImageElement;
        load(img);
        const sideways = row(img);
        if (sideways) for (const other of sideways.querySelectorAll("img")) load(other);
      }
    },
    { rootMargin: "200% 0px 200% 0px" },
  );

  const watch = (root: ParentNode) => {
    for (const img of root.querySelectorAll("img")) ahead.observe(img);
  };
  watch(document);

  // Pictures drawn later - a tab switched in, a page opened - are watched as they appear
  const added = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node instanceof HTMLImageElement) ahead.observe(node);
        else if (node instanceof Element) watch(node);
      }
    }
  });
  added.observe(document.body, { childList: true, subtree: true });

  return () => {
    ahead.disconnect();
    added.disconnect();
  };
}
