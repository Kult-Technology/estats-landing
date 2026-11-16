import { Link } from "@tanstack/react-router";

import { IconChevronDown, IconProductFlips } from "../icons";
import { RING_ASCII } from "./ascii";

const FAQ: [string, string][] = [
  [
    "Czym jest Estats Flipy?",
    "To produkt Estats do prowadzenia flipów: od zakupu nieruchomości, przez remont i koszty, po sprzedaż i rozliczenie z inwestorami.",
  ],
  [
    "Ile to kosztuje?",
    "Darmowy plan jest na zawsze i nie wymaga karty. Plan płatny wybierzesz, gdy będziesz potrzebował więcej.",
  ],
  [
    "Czy mogę zaprosić inwestora?",
    "Tak. Inwestor dostaje własny widok i widzi wyłącznie flipy, w które zainwestował - oraz tylko własne kwoty.",
  ],
  [
    "Kto widzi zysk i cenę zakupu?",
    "Tylko role, którym na to pozwolisz. Koordynator domyślnie prowadzi remont i koszty bez wglądu w zysk i finansowanie.",
  ],
  [
    "Jak działają faktury z KSeF?",
    "Po połączeniu z KSeF faktury zakupowe trafiają do Estats, a aplikacja podpowiada, do którego flipa i kategorii budżetu je przypisać. Automatyczne przypisywanie jest w wersji beta.",
  ],
  [
    "Czy aplikacja działa na telefonie?",
    "Tak, w przeglądarce telefonu. Aplikacja na iOS i Androida jest w drodze.",
  ],
  [
    "Kiedy mogę zacząć?",
    "Rejestracja rusza wkrótce. Dołącz do listy oczekujących - zaproszenie przyjdzie e-mailem.",
  ],
];

// ClickUp's fair-billing card, here the free plan, and its centred questions
export function Pricing() {
  return (
    <section className="fyp">
      <div className="w">
        <div className="fypc" data-rv="1">
          <div className="fypct">
            <p className="eb">Uczciwe zasady</p>
            <h2>
              Zacznij za darmo.
              <br /> Płać, gdy urośniesz.
            </h2>
            <p>
              Plan darmowy nie ma limitu czasu i nie wymaga karty. Plan płatny wybierzesz, gdy
              będziesz potrzebował więcej.
            </p>
            <Link className="btn btn-md" to="/waitlista">
              Dołącz do listy
            </Link>
          </div>
          <div className="fypcv" aria-hidden="true">
            <div className="fypcard">
              <pre>{RING_ASCII}</pre>
              <p className="fypcl">
                <IconProductFlips width="18" height="18" />
                Estats Flipy
              </p>
              <div className="fypcp">
                <span>Plan darmowy</span>
                <b>0 zł</b>
                <span className="g">Na zawsze · bez karty</span>
              </div>
            </div>
          </div>
        </div>

        <div className="fyfq">
          <div className="fyfqh" data-rv="1">
            <p className="eb">Pytania</p>
            <h2>
              Najczęstsze <span>pytania</span>
            </h2>
          </div>
          <div className="fyfql" data-rv="2">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>
                  {q}
                  <IconChevronDown width="18" height="18" aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
