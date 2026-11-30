import { createFileRoute, Link } from "@tanstack/react-router";

import { unsubscribeFromWaitlist } from "../lib/api/waitlist.functions";
import { COMPANY } from "../lib/company";
import { ROBOTS_NOINDEX } from "../lib/seo";

export const Route = createFileRoute("/wypisz")({
  head: () => ({
    meta: [{ title: "Estats | Wypisanie z listy" }, { name: "robots", content: ROBOTS_NOINDEX }],
  }),
  validateSearch: (search: Record<string, unknown>) => ({
    e: typeof search.e === "string" ? search.e : "",
    t: typeof search.t === "string" ? search.t : "",
  }),
  loaderDeps: ({ search }) => ({ e: search.e, t: search.t }),
  loader: async ({ deps }) => unsubscribeFromWaitlist({ data: { email: deps.e, token: deps.t } }),
  component: UnsubscribePage,
});

// The page the unsubscribe link of the waitlist e-mail opens, drawn as that e-mail is: the logo and the
// list's name over a white 600px card, the company's line under it (ClickUp's e-mail chrome, which the
// site's e-mails and the app's share).
function UnsubscribePage() {
  const result = Route.useLoaderData();

  return (
    <div className="es uns">
      <main className="unsw">
        <header className="unsh">
          <Link to="/" aria-label="Estats">
            <img src="/img/brand/logo.svg" alt="Estats" width="112" height="35" />
          </Link>
          <span>Lista oczekujących</span>
        </header>
        <section className="unsc">
          <span className={result.ok ? "unsi ok" : "unsi"} aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {result.ok ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M12 7v6M12 17h.01" />}
            </svg>
          </span>
          <h1>{result.ok ? "Wypisano z listy" : "Nie udało się wypisać"}</h1>
          <p>
            {result.ok ? (
              "Nie wyślemy Ci już wiadomości o Estats. To pomyłka? Zapisz się ponownie w każdej chwili."
            ) : (
              <>
                Ten link jest nieprawidłowy lub wygasł. Napisz do nas na{" "}
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>, a wypiszemy Cię ręcznie.
              </>
            )}
          </p>
          <div className="unsb">
            <Link className="btn btn-md" to="/">
              {result.ok ? "Wróć na stronę Estats" : "Przejdź na stronę Estats"}
            </Link>
            {result.ok ? (
              <Link className="btn btn-md btn-g" to="/waitlista">
                Zapisz się ponownie
              </Link>
            ) : null}
          </div>
        </section>
        <footer className="unsf">
          &copy; {new Date().getFullYear()} {COMPANY.name} / ul.&nbsp;Kraszewskiego 30/23,{" "}
          {COMPANY.postcode}&nbsp;{COMPANY.city} /{" "}
          <Link to="/prywatnosc">Polityka&nbsp;prywatności</Link>
        </footer>
      </main>
    </div>
  );
}
