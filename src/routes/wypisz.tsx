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

function UnsubscribePage() {
  const result = Route.useLoaderData();

  const heading = result.ok ? "Wypisano z listy" : "Nie udało się wypisać";

  return (
    <div className="es">
      <main className="w status-page">
        <img src="/img/brand/logo.svg" alt="Estats" width="83" height="26" />
        <p className="eb">{result.ok ? "Lista oczekujących" : "Link nieaktywny"}</p>
        <h1 className="h2">{heading}</h1>
        <p className="sub">
          {result.ok ? (
            "Nie będziemy już wysyłać Ci wiadomości o Estats. Jeśli to pomyłka, możesz w każdej chwili zapisać się ponownie."
          ) : (
            <>
              Ten link jest nieprawidłowy lub wygasł. Jeśli chcesz się wypisać, napisz do nas na{" "}
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
            </>
          )}
        </p>
        <div className="status-actions">
          <Link className="btn btn-md" to="/">
            {result.ok ? "Wróć na stronę Estats" : "Przejdź na stronę Estats"}
          </Link>
        </div>
        <p className="eb eb-g" style={{ marginTop: "24px", fontSize: "12px" }}>
          Estats to produkt {COMPANY.name}
        </p>
      </main>
    </div>
  );
}
