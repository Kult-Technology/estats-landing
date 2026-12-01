// A page's own stylesheet, loaded before the page is drawn and switched on and off with its page.

// A stylesheet that is in the document, read, but applies nowhere (not even in print). Stylesheets are
// switched with media and never with the disabled attribute: Chrome can drop a disabled stylesheet and
// read it again when it is switched back on, and the page shows unstyled in between - logos and
// pictures at their full size. Media is the switch sites use to load CSS without blocking the page.
const OFF = "not all";

export function switchStylesheet(link: HTMLLinkElement, on: boolean) {
  if (on) {
    if (link.media === OFF) link.removeAttribute("media");
  } else if (link.media !== OFF) link.media = OFF;
}

// How long a slow connection holds the move before the page is drawn anyway
const WAIT_AT_MOST = 4000;

// Resolves once the stylesheet is in the document and read. The router hands a page's stylesheet to
// React, which puts it into the document only when it draws the page; opened from another page, the
// page would show unstyled until the file arrived. Each page's loader waits here instead, so the page
// on screen stays until the next one can be drawn whole. A stylesheet the document has never had is
// added switched off, so it does not touch the page still on screen; React takes this same element for
// the new page's head, and the root switches it on as it draws that page (useCurrentStylesheetsOnly in
// routes/__root.tsx).
export function stylesheetReady(href: string): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="stylesheet"][href="${href}"]`);
  // Already read (switched off after an earlier visit, too): it applies as soon as it is switched on
  if (link?.sheet) return Promise.resolve();
  if (!link) {
    link = document.createElement("link");
    link.rel = "stylesheet";
    link.setAttribute("href", href);
    link.media = OFF;
    link.setAttribute("data-precedence", "default");
    document.head.append(link);
  }
  const loading = link;
  return new Promise((resolve) => {
    const done = () => {
      window.clearTimeout(timer);
      resolve();
    };
    const timer = window.setTimeout(done, WAIT_AT_MOST);
    loading.addEventListener("load", done, { once: true });
    loading.addEventListener("error", done, { once: true });
  });
}
