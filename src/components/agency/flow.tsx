import { useRef } from "react";

import { useLive } from "../../hooks/use-live";
import { flag } from "../../lib/ui";
import { IconCheck, IconProductAgency } from "../icons";
import { Corners, GlyphCalendar, GlyphDoc, GlyphPercent } from "./shared";

// What people write down, running into Agencja from the left. The dot's colour is the kind's.
const PILLS = [
  [
    { kind: "klient", text: "Anna W.", dot: "#7acaff" },
    { kind: "prezentacja", text: "sob. 11:00", dot: "#42cc77" },
    { kind: "umowa", text: "do 30 lis", dot: "#ffd166" },
    { kind: "cena", text: "640\u00a0000\u00a0zł", dot: "#fb9e79" },
    { kind: "telefon", text: "właściciel", dot: "#b38cff" },
  ],
  [
    { kind: "zadatek", text: "wpłacony", dot: "#42cc77" },
    { kind: "metraż", text: "62 m²", dot: "#b38cff" },
    { kind: "pozyskała", text: "Marta", dot: "#fb9e79" },
    { kind: "finansowanie", text: "kredyt", dot: "#7acaff" },
  ],
  [
    { kind: "rezerwacja", text: "Mokotów 12/3", dot: "#ff8af7" },
    { kind: "akt", text: "22 gru", dot: "#ffd166" },
    { kind: "prowizja", text: "2%", dot: "#42cc77" },
    { kind: "dokument", text: "umowa.pdf", dot: "#7acaff" },
    { kind: "opiekun", text: "Piotr", dot: "#fb9e79" },
  ],
];

// The four steps the property's card and the decision beside it go through together
const STEPS = [
  {
    title: "Pozyskanie",
    text: "Umowa na wyłączność i\u00a0cena 640\u00a0000\u00a0zł.",
    ready: "Oferta gotowa",
    sent: "nowa oferta",
    ask: "Dodać Mokotów 12/3 do ofert biura?",
    no: "Później",
    yes: "Dodaj",
  },
  {
    title: "Prezentacja",
    text: "Klientka Anna ogląda mieszkanie w\u00a0sobotę o\u00a011:00.",
    ready: "Umówiona",
    sent: "prezentacja sob. 11:00",
    ask: "Potwierdzić Annie sobotę o 11:00?",
    no: "Zmień termin",
    yes: "Potwierdź",
  },
  {
    title: "Rezerwacja",
    text: "Anna rezerwuje. Zadatek do 5 grudnia.",
    ready: "Zarezerwowane",
    sent: "zadatek do 5 gru",
    ask: "Czy zadatek za Mokotów 12/3 wpłynął?",
    no: "Jeszcze nie",
    yes: "Wpłynął",
  },
  {
    title: "Akt",
    text: "Akt 22 grudnia. Prowizja 12\u00a0800\u00a0zł policzona.",
    ready: "Sprzedane",
    sent: "prowizja 12\u00a0800\u00a0zł",
    ask: "Oznaczyć Mokotów 12/3 jako sprzedane?",
    no: "Później",
    yes: "Sprzedane",
  },
];

// Each step is written down, then waits for the agent, then is done
const PHASES = ["work", "ask", "done"] as const;
const STATUS = { work: "W toku", ask: "Czeka na Ciebie", done: "Zrobione" };

// ClickUp's picture of Process Miner at work - the radar, the card it fills in and the decision asked of a
// person - drawn for a sale. On a phone its parts stand one under another.
export function Flow() {
  const ref = useRef<HTMLDivElement>(null);
  const beat = useLive(ref, { period: 1500, count: STEPS.length * PHASES.length, first: 1800 });
  const index = Math.floor(beat / PHASES.length);
  const phase = PHASES[beat % PHASES.length];
  const step = STEPS[index];

  return (
    <section className="ag-flow">
      <div className="ag-w ag-flowt" data-rv="1">
        <p className="ag-eb">W praktyce</p>
        <h2>
          Zapisujesz raz.
          <br /> Reszta jest już na miejscu.
        </h2>
        <p className="ag-lede">
          Pośrednik dodaje klienta albo prezentację. Agencja układa je przy właściwej nieruchomości
          i&nbsp;pokazuje następny krok.
        </p>
      </div>
      <div
        className="ag-stage"
        ref={ref}
        data-ph={phase}
        role="img"
        aria-label="Klienci i\u00a0prezentacje oraz wpłaty i\u00a0dokumenty trafiają do Agencji. Przy nieruchomości Mokotów 12/3 widać kolejne etapy od pozyskania do aktu. Pośrednik potwierdza każdy z\u00a0nich."
      >
        <div className="ag-hub">
          {PILLS.map((lane, i) => (
            <div key={i} className={`ag-lane l${i + 1}`}>
              <div>
                {[...lane, ...lane].map((pill, j) => (
                  <span key={j} className="ag-pl">
                    <i style={{ background: pill.dot, boxShadow: `0 0 10px ${pill.dot}d9` }} />
                    {pill.kind}: <b>{pill.text}</b>
                  </span>
                ))}
              </div>
            </div>
          ))}
          <span className="ag-radar">
            <i className="rg" />
            <i className="sw" />
            <i className="pg" />
          </span>
          <svg className="ag-wires" viewBox="0 0 400 392" fill="none">
            <path d="M200 110V137" />
            <path d="M259 196H322" />
            <path d="M141 196H30" />
            <path className="o" d="M200 255L149 319M200 255V335M200 255L251 319" />
          </svg>
          <span className="ag-core">
            <small>Biuro</small>
            <i>
              <IconProductAgency width="20" height="20" strokeWidth="1.8" aria-hidden="true" />
            </i>
            <b>Agencja</b>
          </span>
          <em className="ag-ax t">Nieruchomości</em>
          <em className="ag-ax l">Klienci</em>
          <em className="ag-ax r">Prowizje</em>
          <em className="ag-ax b">Kalendarz</em>
          <span className="ag-bits">
            <i>✓</i>
            <i className="x">✗</i>
          </span>
          <i className="ag-dot t" />
          <i className="ag-dot l" />
          <i className="ag-dot r" />
          <i className="ag-dot b" />
          <span className="ag-out o1">
            <GlyphCalendar width="18" height="18" />
          </span>
          <span className="ag-out o2">
            <GlyphDoc width="18" height="18" />
          </span>
          <span className="ag-out o3">
            <GlyphPercent width="18" height="18" />
          </span>
        </div>
        <span className="ag-tick">
          <i key={index}>▸ [ {step.sent} ]</i>
        </span>
        <div className="ag-panel ag-prop">
          <Corners />
          <p className="ag-tl">
            <span>Mokotów 12/3</span>
            <b>{index + 1} z 4</b>
          </p>
          <div className="pic">
            <img loading="lazy" decoding="async" src="/img/photos/apartment-5.jpg" alt="" />
            <i className="scan" key={index} />
            <span className="rd">
              <i>
                <IconCheck width="14" height="14" strokeWidth="2.6" aria-hidden="true" />
              </i>
              {step.ready}
            </span>
          </div>
          <p className="tt">{step.title}</p>
          <p className="ds">{step.text}</p>
          <p className="sq">
            {STEPS.map((s, i) => (
              <i key={s.title} data-on={flag(i <= index)} />
            ))}
          </p>
        </div>
        <span className="ag-tick two">
          <i key={index}>▸ {step.sent}</i>
        </span>
        <div className="ag-panel ag-ask">
          <Corners />
          <p className="ag-tl">
            <span>Do zrobienia</span>
            <b>{STATUS[phase]}</b>
          </p>
          <p className="tt">{step.title}</p>
          <p className="ds">{step.ask}</p>
          <p className="bt">
            <span>{step.no}</span>
            <span className="y">{step.yes}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
