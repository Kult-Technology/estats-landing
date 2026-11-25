import { useRef } from "react";

import { useLive } from "../../hooks/use-live";
import { SectionHead, Signals } from "./shared";

// What the trace says in each of its three states: the agent runs the sale, the agent leaves, and the
// same sale kept in Agencja
const STATES = [
  {
    id: "ok",
    owner: "Marta",
    note: "Klient w jej telefonie",
    steps: ["Prezentacja", "Rezerwacja", "Prowizja"],
    readout: "Jedna sprzedaż · 5 etapów · Zapisane: w telefonie Marty",
  },
  {
    id: "bad",
    owner: "Marta odeszła",
    note: "Klienci odeszli z nią",
    steps: ["?", "?", "?"],
    readout: "Pośrednik odszedł · 3 z 5 etapów nieznane · Brak historii",
  },
  {
    id: "safe",
    owner: "Agencja",
    note: "Nowy opiekun: Piotr",
    steps: ["Prezentacja", "Rezerwacja", "Prowizja"],
    readout: "W Agencji · 5 z 5 etapów · Klienci zostają w biurze",
  },
] as const;

const STEPS = [
  { x: 358, w: 112 },
  { x: 504, w: 106 },
  { x: 644, w: 104 },
];

const SOURCES = [
  { label: "Telefon", x: 58, y: 34, w: 104, wire: "M110 64C130 108 190 92 214 138" },
  { label: "Excel", x: 232, y: 20, w: 92, wire: "M278 50C276 92 252 96 246 138" },
  { label: "Czat", x: 388, y: 40, w: 76, wire: "M418 70C396 112 300 98 276 138" },
];

// The same trace upright, for a phone: the steps in one column, the sources at its side
const TALL_STEPS = [132, 186, 240];
const TALL_SOURCES = [
  { label: "Telefon", y: 4, wire: "M226 19C208 22 206 62 190 70" },
  { label: "Excel", y: 62, wire: "M226 77H190" },
  { label: "Czat", y: 120, wire: "M226 135C208 132 206 92 190 86" },
];

// One sale traced through an agency, as ClickUp traces a process: it runs while the agent is there, falls
// apart when the agent leaves, and stands whole once it is kept in Agencja
function Trace() {
  const ref = useRef<HTMLDivElement>(null);
  const state = STATES[useLive(ref, { period: 3800, count: 3, first: 3000 })];

  return (
    <div
      ref={ref}
      className="ag-trace"
      data-s={state.id}
      role="img"
      aria-label="Sprzedaż prowadzona w telefonie pośrednika znika razem z\u00a0nim. Ta sama sprzedaż w Agencji zostaje w biurze i przejmuje ją nowy opiekun."
    >
      <div className="ag-tracew">
        <svg className="wide" viewBox="0 0 760 214" aria-hidden="true">
          {SOURCES.map((s) => (
            <path key={s.label} className="tap" d={s.wire} />
          ))}
          <path className="wire first" d="M114 165H150" />
          <path className="wire" d="M322 165H358" />
          <path className="wire" d="M470 165H504" />
          <path className="wire" d="M610 165H644" />
          {SOURCES.map((s) => (
            <g key={s.label} className="src">
              <rect x={s.x} y={s.y} width={s.w} height="30" />
              <text x={s.x + s.w / 2} y={s.y + 19}>
                {s.label}
              </text>
            </g>
          ))}
          <g className="ag-st one">
            <rect x="8" y="150" width="106" height="30" />
            <text x="61" y="169">
              Pozyskanie
            </text>
          </g>
          <g className="own">
            <rect x="150" y="140" width="172" height="50" />
            <text x="236" y="161">
              {state.owner}
            </text>
            <text className="sub" x="236" y="179">
              {state.note}
            </text>
          </g>
          {STEPS.map((s, i) => (
            <g key={s.x} className="ag-st">
              <rect x={s.x} y="150" width={s.w} height="30" />
              <text x={s.x + s.w / 2} y="169">
                {state.steps[i]}
              </text>
            </g>
          ))}
          <circle className="pulse" cx="61" cy="165" r="3.5" />
        </svg>
        <svg className="tall" viewBox="0 0 310 270" aria-hidden="true">
          {TALL_SOURCES.map((s) => (
            <path key={s.label} className="tap" d={s.wire} />
          ))}
          <path className="wire first" d="M96 30V52" />
          <path className="wire" d="M96 104V132" />
          <path className="wire" d="M96 162V186" />
          <path className="wire" d="M96 216V240" />
          {TALL_SOURCES.map((s) => (
            <g key={s.label} className="src">
              <rect x="226" y={s.y} width="82" height="30" />
              <text x="267" y={s.y + 19}>
                {s.label}
              </text>
            </g>
          ))}
          <g className="ag-st one">
            <rect x="2" y="0.5" width="188" height="30" />
            <text x="96" y="20">
              Pozyskanie
            </text>
          </g>
          <g className="own">
            <rect x="2" y="52" width="188" height="52" />
            <text x="96" y="74">
              {state.owner}
            </text>
            <text className="sub" x="96" y="92">
              {state.note}
            </text>
          </g>
          {TALL_STEPS.map((y, i) => (
            <g key={y} className="ag-st">
              <rect x="2" y={y} width="188" height="30" />
              <text x="96" y={y + 19}>
                {state.steps[i]}
              </text>
            </g>
          ))}
          <circle className="pulse" cx="96" cy="15" r="3.5" />
        </svg>
        <p className="ag-read">{state.readout}</p>
      </div>
    </div>
  );
}

export function Problem() {
  return (
    <section className="ag-sec">
      <div className="ag-lines">
        <SectionHead
          label="Problem"
          title={
            <>
              Nie poprowadzisz
              <br /> niewidocznej sprzedaży
            </>
          }
        />
        <div className="ag-bleed">
          <div className="ag-split" data-rv="1">
            <div className="ag-left">
              <h3>Klienci odchodzą razem z&nbsp;pośrednikiem</h3>
              <p className="ag-tx">
                Oferty są w&nbsp;Excelu. Klienci są w&nbsp;telefonach. Razem z&nbsp;pośrednikiem
                biuro traci jego klientów i&nbsp;ustalenia.
              </p>
              <Signals
                items={[
                  { text: "Klienci: w telefonach pośredników", tone: "bad" },
                  { text: "Prowizje: liczone ręcznie po akcie", tone: "bad" },
                  { text: "Z Agencją: wszystko zostaje w biurze" },
                ]}
              />
            </div>
            <div className="ag-right">
              <p className="ag-eb">[ Jedna sprzedaż ]</p>
              <Trace />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
