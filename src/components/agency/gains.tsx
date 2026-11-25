import { Link } from "@tanstack/react-router";
import { useRef } from "react";

import { useLive } from "../../hooks/use-live";
import { IconArrowSmall } from "../icons";
import {
  GlyphBars,
  GlyphClock,
  GlyphDoc,
  GlyphLock,
  GlyphPeople,
  GlyphPercent,
  IconChip,
  SectionHead,
} from "./shared";

const GAINS = [
  {
    Icon: GlyphPeople,
    cls: "people",
    kick: "Klienci",
    title: "Klienci zostają w biurze",
    text: "Każdy klient ma kartę i\u00a0opiekuna. Po odejściu pośrednika przejmuje go ktoś inny.",
  },
  {
    Icon: GlyphClock,
    cls: "clock",
    kick: "Terminy",
    title: "Nic nie mija po cichu",
    text: "Zadatki i rezerwacje po terminie widzisz od razu na samej górze listy.",
  },
  {
    Icon: GlyphPercent,
    cls: "pct",
    kick: "Prowizje",
    title: "Koniec z liczeniem po akcie",
    text: "Podział między biuro i pośredników jest policzony od pierwszej rezerwacji.",
  },
  {
    Icon: GlyphBars,
    cls: "bars",
    kick: "Wyniki",
    title: "Wyniki każdego pośrednika",
    text: "Cele i\u00a0ranking liczą się same z\u00a0rezerwacji i\u00a0aktów.",
  },
  {
    Icon: GlyphDoc,
    cls: "doc",
    kick: "Dokumenty",
    title: "Umowy przy nieruchomości",
    text: "Pliki i\u00a0zdjęcia są przy ofercie zamiast w\u00a0skrzynkach i\u00a0telefonach.",
  },
  {
    Icon: GlyphLock,
    cls: "lock",
    kick: "Dostęp",
    title: "Każdy widzi swoje",
    text: "Pośrednik widzi prowizje ze swoich transakcji. Wgląd w\u00a0całe biuro nadajesz wybranym osobom.",
  },
];

// What the office gains, on ClickUp's six-cell grid; the icons move as theirs do
export function Gains() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);

  return (
    <section className="ag-sec">
      <div className="ag-lines">
        <SectionHead
          label="Korzyści"
          title="Co zyskuje biuro"
          note="Sześć rzeczy bez ręcznego pilnowania."
        />
        <div className="ag-bleed">
          <div className="ag-cards6" data-rv="1" ref={ref}>
            {GAINS.map(({ Icon, cls, kick, title, text }) => (
              <div key={kick} className={`ag-card mv-${cls}`}>
                <IconChip>
                  <Icon />
                </IconChip>
                <p className="ag-kick">{kick}</p>
                <h3>{title}</h3>
                <p className="ag-tx">{text}</p>
              </div>
            ))}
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
