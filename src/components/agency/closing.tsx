import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { flag } from "../../lib/ui";
import { IconArrowSmall, IconChevronDown } from "../icons";
import { SectionHead } from "./shared";

// The last call, over ClickUp's grained glow
export function Closing() {
  return (
    <section className="ag-end">
      <i className="ag-glow" aria-hidden="true" />
      <div className="ag-w">
        <img loading="lazy" decoding="async" src="/img/agencja/closing.webp" alt="" />
        <h2>
          Od pozyskania
          <br /> do prowizji.
        </h2>
        <p className="ag-lede">
          Wpuszczamy kolejne osoby do zamkniętych testów.
          <br />
          Zaproszenie przyjdzie e-mailem.
        </p>
        <Link className="ag-btn" to="/waitlista">
          Dołącz do waitlisty
          <IconArrowSmall width="14" height="14" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

const QUESTIONS = [
  {
    q: "Czym jest Agencja?",
    a: "Agencja łączy całą pracę biura nieruchomości w\u00a0jednej aplikacji. Oferty i\u00a0klienci są obok rezerwacji i\u00a0prowizji. Każdy pośrednik widzi swoje zadania na dziś.",
  },
  {
    q: "Dla kogo jest Agencja?",
    a: "Dla biur nieruchomości i pośredników. Właściciel biura widzi całą sprzedaż. Pośrednik widzi swoje nieruchomości i\u00a0klientów oraz prowizje.",
  },
  {
    q: "Czy Agencja wymaga prowadzenia flipów?",
    a: "Nie. Agencja działa samodzielnie. Przy flipach oba produkty pracują na tych samych mieszkaniach.",
  },
  {
    q: "Jak liczona jest prowizja?",
    a: "Od właściciela i\u00a0od kupującego jako procent ceny albo kwota. Biuro ustawia swój udział. Reszta trafia do pośredników.",
  },
  {
    q: "Czy pośrednik widzi prowizje innych?",
    a: "Domyślnie widzi prowizje ze swoich transakcji. Wgląd w\u00a0prowizje całego biura nadajesz wybranym osobom.",
  },
  {
    q: "Gdzie są dane biura i klientów?",
    a: "Aplikacja i baza danych działają na serwerach w\u00a0Polsce. Pliki przechowujemy w\u00a0Unii Europejskiej. Działamy zgodnie z RODO.",
  },
  {
    q: "Jak zacząć korzystać z Agencji?",
    a: "Agencja jest dostępna w Estats. Dołącz do listy. Zaproszenie przyjdzie e-mailem.",
  },
  {
    q: "Co jest w planach?",
    a: "Umowy z\u00a0szablonu i\u00a0klienci dopasowani do oferty. Także mapa nieruchomości i\u00a0Kalendarz Google oraz aplikacja mobilna.",
  },
];

// The questions open one at a time; pressing the open one closes it
export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="ag-sec">
      <div className="ag-lines ag-lines-faq">
        <SectionHead title="Pytania i odpowiedzi" />
        <div className="ag-faq" data-rv="1">
          {QUESTIONS.map((item, i) => (
            <div key={item.q} className="ag-qa" data-on={flag(open === i)}>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`ag-a-${i}`}
                onClick={() => setOpen((was) => (was === i ? -1 : i))}
              >
                <span>{item.q}</span>
                <IconChevronDown width="18" height="18" strokeWidth="2" aria-hidden="true" />
              </button>
              <div className="ag-an" id={`ag-a-${i}`}>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
