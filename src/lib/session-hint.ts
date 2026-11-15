import { APP_URL } from "./site";

// Sending a signed-in visitor from the home page to the app, the way ClickUp does it: a script in
// the head of its home page (clickup.com, read 2026-11-15).
//
// The app writes `es_signed_in` on estats.pl whenever it confirms a session on app.estats.pl
// (the estats repo, frontend/src/shared/api/sessionHint.ts). It is a hint, never an
// authorization: it carries no token and no identity, so trusting it grants nothing - the worst a
// stale or forged value can do is put someone on a login screen. The cookie name is the whole
// contract between the two repos and is written down in both.
//
// - Only the home page sends a visitor on, and only one arriving from outside the site - typing the
//   address, a bookmark, a search result. Every other page stays readable while signed in, and so
//   does the home page opened from any of them: by a link within the site, which loads no page (the
//   router appends this script again then, and it does nothing once the page has loaded), or by a
//   full load whose referrer is the site itself (a new tab, a reload, a click before the page has
//   loaded its script).
// - The app is opened with ?fromLanding=true, which it answers with a toast saying why, with a
//   link back here. The page is hidden as it goes, so the site never shows before the app.
// - That link, and every other link from the app to the home page, carries ?noRedirect=true, kept
//   in sessionStorage: the tab it opened stays on the site, reloaded or its address typed again,
//   and every other tab is sent on as before. Never a cookie - one holds for every tab, and a
//   browser restores it with its tabs, so the home page would stop sending anybody on.
// - Anything the browser refuses (sessionStorage in a locked-down window) keeps the visitor here,
//   and a crawler sends no cookie and is never redirected, which keeps the home page indexable.
export const SIGNED_IN_REDIRECT = `(() => {
  try {
    if (new URLSearchParams(location.search).get("noRedirect") === "true") {
      sessionStorage.setItem("noRedirect", "true");
    }
    if (document.readyState !== "loading" || sessionStorage.getItem("noRedirect")) return;
    if (!document.cookie.split(";").some((entry) => entry.trim() === "es_signed_in=1")) return;
    if (document.referrer.startsWith(location.origin + "/")) return;
    document.documentElement.style.display = "none";
    location.replace("${APP_URL}/?fromLanding=true");
  } catch {}
})();`;
