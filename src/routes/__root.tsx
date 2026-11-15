import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Analytics } from "@vercel/analytics/react";

import appCss from "../styles.css?url";
import { animateDetails } from "../lib/details-motion";
import { loadImagesAhead } from "../lib/images-ahead";
import { prefersReducedMotion } from "../lib/ui";
import {
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  ROBOTS_INDEX,
  ROBOTS_NOINDEX,
  SITE_NAME,
} from "../lib/seo";

const DEFAULT_TITLE = "Estats | Cały biznes nieruchomości w jednym miejscu";
const DEFAULT_DESCRIPTION =
  "Estats łączy flipy, finanse, zespół i inwestorów - od zakupu i remontu po sprzedaż i rozliczenie.";
const NOT_FOUND_TITLE = "Estats | Nie znaleziono strony";

// The 404 and error screens render inside the root shell, so they use only the global stylesheet
function NotFoundComponent() {
  return (
    <div className="es">
      <main className="w status-page">
        <p className="eb">Błąd 404</p>
        <h1 className="h2">Nie znaleziono strony</h1>
        <p className="sub">Ta strona nie istnieje albo została przeniesiona.</p>
        <div className="status-actions">
          <Link className="btn btn-md" to="/">
            Wróć na stronę główną
          </Link>
        </div>
      </main>
    </div>
  );
}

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
  // (the router marks the match that shows it _notFound).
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
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: OG_IMAGE_WIDTH },
      { property: "og:image:height", content: OG_IMAGE_HEIGHT },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48x48.png" },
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
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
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

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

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

  // Pictures load and decode before they scroll into view (see images-ahead.ts)
  useEffect(() => loadImagesAhead(), []);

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
