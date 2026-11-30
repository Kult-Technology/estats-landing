import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// A mail the site sends, finished: rendered here rather than by Resend, because React 19 puts a
// <link rel="preload"> in the head for every picture it draws and no mail client wants them. They are taken
// out, and the page gets its doctype.
export function renderEmail(mail: ReactElement): string {
  const markup = renderToStaticMarkup(mail);
  return `<!DOCTYPE html>${markup.replace(/<link rel="preload" as="image"[^>]*>/g, "")}`;
}
