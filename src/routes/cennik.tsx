import { createFileRoute, Link } from "@tanstack/react-router";

import { IconCheck, IconPlus } from "../components/icons";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { pageHead } from "../lib/seo";
import { CONTACT_URL } from "../lib/site";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/cennik.css?url";

export const Route = createFileRoute("/cennik")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/cennik",
      title: "Estats | Cennik i plany",
      description:
        "Darmowy plan Estats na zawsze - bez karty i z zespołem od pierwszego dnia. Plan płatny wybierzesz, gdy będziesz potrzebować więcej.",
      crumb: "Cennik",
      stylesheet: pageCss,
    }),
  component: PricingPage,
});

// What each plan offers, in the words the rest of the site already uses
const FREE = [
  "Nie wygasa i nie zamienia się w okres próbny",
  "Bez karty - konto założysz adresem e-mail",
  "Zespół od pierwszego dnia: inwestorzy, koordynatorzy i sprzedawcy",
];

const PAID = [
  "Więcej możliwości, gdy prowadzisz więcej flipów",
  "Wybierasz go sam, kiedy będzie Ci potrzebny",
  "Plan darmowy zostaje, jeśli Ci wystarcza",
];

const QUESTIONS = [
  {
    q: "Czy plan darmowy jest naprawdę za darmo?",
    a: "Tak. Plan darmowy zostanie na stałe, a obok niego pojawią się plany płatne. W fazie testów cała aplikacja jest za darmo ze wszystkimi funkcjonalnościami.",
  },
  {
    q: "Czy muszę podać kartę płatniczą?",
    a: "Nie. Konto założysz samym adresem e-mail, bez karty.",
  },
  {
    q: "Czy w planie darmowym mogę zaprosić zespół?",
    a: "Tak, od pierwszego dnia. Zaprosisz inwestorów, koordynatorów i sprzedawców.",
  },
  {
    q: "Kiedy mogę zacząć?",
    a: "Gdy dostaniesz zaproszenie. Trwają zamknięte testy i wpuszczamy kolejne osoby z listy oczekujących.",
  },
];

function PricingPage() {
  return (
    <div className="es cen">
      <SiteNav />
      <main>
        <section className="cenh">
          <div className="w">
            <span className="eb">Cennik</span>
            <h1>
              <span className="hfade">Zacznij za darmo. Rośnij we własnym tempie.</span>
            </h1>
            <p className="censub">
              Plan darmowy nie ma limitu czasu. Plan płatny wybierzesz, gdy będziesz potrzebować
              więcej.
            </p>
          </div>
        </section>

        <div className="cenps">
          <div className="w">
            <div className="cenp">
              <div className="cenc on">
                <span className="cent">Plan darmowy</span>
                <p className="cenpr">
                  0 zł<small>na zawsze</small>
                </p>
                <p className="cend">Na start i na zawsze - bez okresu próbnego.</p>
                <ul className="cenl">
                  {FREE.map((item) => (
                    <li key={item}>
                      <IconCheck width="18" height="18" strokeWidth="2.2" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link className="btn" to="/waitlista">
                  Zacznij
                </Link>
              </div>
              <div className="cenc">
                <span className="cent">
                  Plany płatne<span className="tag">Wkrótce</span>
                </span>
                <p className="cenpr cenpr-s">Dla rosnących firm</p>
                <p className="cend">Więcej możliwości, gdy prowadzisz więcej flipów.</p>
                <ul className="cenl">
                  {PAID.map((item) => (
                    <li key={item}>
                      <IconCheck width="18" height="18" strokeWidth="2.2" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a className="btn btn-g" href={CONTACT_URL}>
                  Zapytaj o plany
                </a>
              </div>
            </div>
            <p className="cennote">
              Wpuszczamy kolejne osoby do zamkniętych testów.
              <br />
              Zaproszenie przyjdzie e-mailem.
            </p>
          </div>
        </div>

        <section className="cenf">
          <div className="w">
            <h2>Najczęstsze pytania</h2>
            <div className="cenqs">
              {QUESTIONS.map((item) => (
                <details key={item.q} className="cenqa">
                  <summary>
                    {item.q}
                    <IconPlus width="22" height="22" aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
