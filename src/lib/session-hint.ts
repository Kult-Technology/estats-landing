import { APP_URL } from "./site";

// Sending a signed-in visitor from the home page to the app, the way ClickUp does it.
//
// The app writes `es_signed_in` on estats.pl whenever it confirms a session on app.estats.pl
// (the estats repo, frontend/src/shared/api/sessionHint.ts). It is a hint, never an
// authorization: it carries no token and no identity, so trusting it grants nothing - the worst a
// stale or forged value can do is put someone on a login screen. The cookie name is the whole
// contract between the two repos and is written down in both.
//
// - Only the home page sends a visitor on, and only one arriving from outside the site - typing the
//   address, a bookmark, a search result. Every other page - pricing, security, the comparisons, the
//   legal pages, /wypisz reached from an e-mail - stays readable while signed in, and so does the
//   home page opened from any of them: by a link within the site, which never asks the server, or by
//   a full load whose Referer is the site itself (a new tab, a reload, a click before the page has
//   loaded its script).
// - The app is opened with ?fromLanding=true, which it answers with a toast saying why, with a
//   link back here.
// - That link, and every other link from the app to the home page, carries ?noRedirect=true. It
//   leaves a cookie for the rest of the browser's session, so the home page stays put after it
//   (ClickUp keeps the same flag in sessionStorage; a cookie is what the server can read).
// - A crawler sends no cookie and is never redirected, which keeps the home page indexable.
const COOKIE_NAME = "es_signed_in";
const NO_REDIRECT_PARAM = "noRedirect";
const NO_REDIRECT_COOKIE = "es_no_redirect";
const APP_TARGET = `${APP_URL}/?fromLanding=true`;

const isPageRequest = (request: Request) =>
  request.method === "GET" && (request.headers.get("accept") ?? "").includes("text/html");

const hasCookie = (request: Request, name: string) =>
  (request.headers.get("cookie") ?? "").split(";").some((entry) => entry.trim() === `${name}=1`);

const asksToStay = (url: URL) => url.searchParams.get(NO_REDIRECT_PARAM) === "true";

const siteHost = (host: string) => host.replace(/^www\./, "");

// The home page opened from one of the site's own pages: the visitor is reading the site
const comesFromSite = (request: Request, url: URL) => {
  const referer = request.headers.get("referer");
  if (!referer) return false;
  try {
    return siteHost(new URL(referer).host) === siteHost(url.host);
  } catch {
    return false;
  }
};

export function signedInRedirect(request: Request): Response | undefined {
  if (!isPageRequest(request)) return undefined;

  const url = new URL(request.url);

  if (url.pathname !== "/") return undefined;
  if (asksToStay(url) || hasCookie(request, NO_REDIRECT_COOKIE)) return undefined;
  if (comesFromSite(request, url)) return undefined;
  if (!hasCookie(request, COOKIE_NAME)) return undefined;

  return new Response(null, {
    status: 302,
    headers: {
      location: APP_TARGET,
      // The answer depends on a cookie, so it must never be handed to the next visitor.
      // Load-bearing the day anything puts an s-maxage on this route.
      "cache-control": "no-store",
      vary: "cookie",
    },
  });
}

// The Set-Cookie that keeps the home page from redirecting for the rest of the session, for a page
// opened with ?noRedirect=true (on whichever page the link lands)
export function noRedirectCookie(request: Request): string | undefined {
  if (!isPageRequest(request)) return undefined;

  const url = new URL(request.url);

  if (!asksToStay(url) || hasCookie(request, NO_REDIRECT_COOKIE)) return undefined;

  const secure = url.protocol === "https:" ? "; Secure" : "";

  return `${NO_REDIRECT_COOKIE}=1; Path=/; SameSite=Lax${secure}`;
}
