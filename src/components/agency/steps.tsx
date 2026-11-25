import { Link } from "@tanstack/react-router";
import { useRef } from "react";

import { useLive } from "../../hooks/use-live";
import { IconArrowSmall } from "../icons";
import { SectionHead } from "./shared";

const STEPS = [
  {
    title: "Pozyskanie",
    text: "Dodajesz nieruchomość z\u00a0umową i\u00a0ceną.",
  },
  {
    title: "Prezentacje",
    text: "Umawiasz klientów. Spotkania trafiają do kalendarza i na karty klientów.",
  },
  {
    title: "Rezerwacja",
    text: "Zapisujesz zadatek i\u00a0termin aktu. Spóźnione pozycje widać od razu.",
  },
  {
    title: "Akt i prowizja",
    text: "Oznaczasz sprzedaż. Prowizja jest już podzielona między biuro i pośredników.",
  },
];

// How it goes, on ClickUp's rail: the line runs through the steps and lights each as it passes
export function Steps() {
  const railRef = useRef<HTMLDivElement>(null);
  useLive(railRef);

  return (
    <section className="ag-sec">
      <div className="ag-lines">
        <SectionHead
          split
          title={
            <>
              Agencja prowadzi sprzedaż
              <br /> od pozyskania do aktu
            </>
          }
          note={
            <>
              Cztery kroki w&nbsp;jednym miejscu. Każdy w&nbsp;biurze zna etap sprzedaży
              i&nbsp;następny krok.
            </>
          }
        />
        <div className="ag-bleed">
          <div className="ag-rail" ref={railRef} data-rv="1">
            <span className="ag-line" aria-hidden="true">
              <i />
            </span>
            <ol>
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <i className="ag-node" aria-hidden="true" />
                  <span className="ag-step">Krok {i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="ag-cta">
          <Link className="ag-btn" to="/waitlista">
            Dołącz do listy
            <IconArrowSmall width="14" height="14" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
