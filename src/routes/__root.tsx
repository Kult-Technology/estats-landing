import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useMatches,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Analytics } from "@vercel/analytics/react";

import appCss from "../styles.css?url";
import notFoundCss from "../styles/pages/not-found.css?url";
import { NotFoundPage } from "../components/not-found";
import { animateDetails } from "../lib/details-motion";
import { switchStylesheet } from "../lib/stylesheet";
import { prefersReducedMotion } from "../lib/ui";
import {
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_TYPE,
  OG_IMAGE_WIDTH,
  ROBOTS_INDEX,
  ROBOTS_NOINDEX,
  SITE_NAME,
} from "../lib/seo";

const DEFAULT_TITLE = "Estats | Cały biznes nieruchomości w jednym miejscu";
const DEFAULT_DESCRIPTION =
  "Estats łączy flipy, finanse, zespół i inwestorów - od zakupu i remontu po sprzedaż i rozliczenie.";
const NOT_FOUND_TITLE = "Estats | Nie znaleziono strony";

// The error screen renders inside the root shell, so it uses only the global stylesheet
function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="es">
      <main className="w status-page">
        <h1 className="h2">Strona nie załadowała się poprawnie</h1>
        <p className="sub">
          Wystąpił błąd po naszej stronie. Spróbuj odświeżyć widok albo wrócić na stronę główną.
        </p>
        <div className="status-actions">
          <button
            type="button"
            className="btn btn-md"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Spróbuj ponownie
          </button>
          <a className="btn btn-md btn-g" href="/">
            Strona główna
          </a>
        </div>
      </main>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // The defaults every page starts from; a page's own head (src/lib/seo.ts) overrides the title, the
  // descriptions and the address by name. An address no route answers is the 404, kept out of search
  // and given its own stylesheet (the router marks the match that shows it _notFound).
  head: ({ match }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#ffffff" },
      { name: "color-scheme", content: "light" },
      { title: match._notFound ? NOT_FOUND_TITLE : DEFAULT_TITLE },
      { name: "description", content: DEFAULT_DESCRIPTION },
      { name: "robots", content: match._notFound ? ROBOTS_NOINDEX : ROBOTS_INDEX },
      { name: "application-name", content: SITE_NAME },
      { name: "apple-mobile-web-app-title", content: SITE_NAME },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: DEFAULT_TITLE },
      { property: "og:description", content: DEFAULT_DESCRIPTION },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: DEFAULT_TITLE },
      { name: "twitter:description", content: DEFAULT_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:type", content: OG_IMAGE_TYPE },
      { property: "og:image:width", content: OG_IMAGE_WIDTH },
      { property: "og:image:height", content: OG_IMAGE_HEIGHT },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    ],
    links: [
      // The icon is a black circle with the white E, edge to edge: round in a browser tab and filling
      // the circle Google crops a result's icon to. The SVG serves browsers that read it, the PNGs the
      // rest (Google wants a multiple of 48px), favicon.ico any client asking for it by name. The
      // touch icon and the manifest's maskable icons are the same E on a full square.
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48x48.png" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon-192x192.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/favicon-512x512.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      // The fonts are self-hosted (public/fonts); the two every page opens with load ahead of the CSS
      {
        rel: "preload",
        href: "/fonts/inter-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/plus-jakarta-sans-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      ...(match._notFound ? [{ rel: "stylesheet", href: notFoundCss }] : []),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Analytics />
        <Scripts />
      </body>
    </html>
  );
}

// The stylesheets the pages on screen ask for, one href a line (a string, so the effect below runs
// only when they change)
const selectStylesheets = (
  matches: { links?: ({ rel?: string; href?: string } | undefined)[] }[],
) =>
  matches
    .flatMap((match) => match.links ?? [])
    .flatMap((link) => (link?.rel === "stylesheet" && link.href ? [link.href] : []))
    .join("\n");

// Every stylesheet a page's head has asked for during this visit
const pageStylesheets = new Set<string>();

// The router hands each page's stylesheet to React as a resource, and React never takes a resource
// out of the document once it has put it in. So after a move to another page the stylesheets of the
// pages seen before still apply, and their rules clash with this page's (sizes, icons, alignment) until
// a reload. A page stylesheet the pages on screen don't ask for is switched off here, and one asked for
// - again, or fetched ahead by its page's loader - is switched on, before the new page is painted
// (lib/stylesheet.ts). Stylesheets no page's head names are left alone. It reads the router's matches
// as the page outlet and the head do, so the switch lands in the same update that draws the new page.
function useCurrentStylesheetsOnly() {
  const wanted = useMatches({ select: selectStylesheets });
  useLayoutEffect(() => {
    const hrefs = new Set(wanted.split("\n"));
    hrefs.forEach((href) => pageStylesheets.add(href));
    document.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]').forEach((link) => {
      const href = link.getAttribute("href") ?? "";
      if (pageStylesheets.has(href)) switchStylesheet(link, hrefs.has(href));
    });
  }, [wanted]);
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useCurrentStylesheetsOnly();

  // Smooth scrolling for links within a page, switched on after the router has put the page where it
  // belongs (see styles.css)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.setAttribute("data-smooth-scroll", "");
  }, []);

  // The question lists of every page slide open and shut (see details-motion.ts)
  useEffect(() => {
    document.addEventListener("click", animateDetails);
    return () => document.removeEventListener("click", animateDetails);
  }, []);

  // A link to the page already open opens it again from the top, as ClickUp's site reloads it. The
  // router has nothing to do for the address it is already on, so the page is mounted afresh here
  // instead: its menus, tabs and animations start over and the window is at the top at once. A link to
  // a part of the page (#...) still just scrolls to it.
  const [visit, setVisit] = useState(0);
  useEffect(() => {
    const path = (p: string) => p.replace(/\/+$/, "") || "/";
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download")) return;
      if (link.target && link.target !== "_self") return;
      const to = new URL(link.href);
      const here = window.location;
      if (to.origin !== here.origin || to.hash || to.search !== here.search) return;
      if (path(to.pathname) !== path(here.pathname)) return;
      e.preventDefault();
      // The click goes no further: the router's own Link would navigate to the address it is already
      // on, and the router then puts the window back where it was scrolled. What the Link's handlers
      // would do besides (close the phone menu) the fresh page does anyway.
      e.stopPropagation();
      // The fresh page tells the router it was drawn, and the router puts back where the old one was
      // scrolled to - so the jump to the top comes once it is in place
      flushSync(() => setVisit((v) => v + 1));
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    // On the window, before the click travels down to the link, so it is seen ahead of React's handlers
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet key={visit} />
    </QueryClientProvider>
  );
}
