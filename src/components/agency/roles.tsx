import { Link } from "@tanstack/react-router";
import { useRef, type CSSProperties } from "react";

import { useLive } from "../../hooks/use-live";
import { IconArrowSmall, IconCheck } from "../icons";
import { SectionHead, StateMark } from "./shared";

// What an owner sees come in while the agents work
const FEED = [
  { what: "Marta dodała rezerwację", where: "Mokotów 12/3", at: "8:12", ok: true },
  { what: "Piotr umówił prezentację", where: "Ursynów 8/12", at: "8:40", ok: true },
  { what: "Zadatek po terminie", where: "Wilanów 7/1", at: "9:00", ok: false },
  { what: "Karolina dodała klienta", where: "Żoliborz 2/5", at: "9:25", ok: true },
  { what: "Marta oznaczyła sprzedaż", where: "Praga 4/9", at: "10:10", ok: true },
  { what: "Prowizja zarobiona", where: "9 960 zł", at: "10:10", ok: true },
];

function OwnerFeed() {
  const rows = [...FEED, ...FEED];
  return (
    <div className="ag-feed">
      <div>
        {rows.map((row, i) => (
          <p key={i}>
            <StateMark state={row.ok ? "ok" : "wait"} />
            <span>
              {row.what}
              <small>
                {row.at} · {row.where}
              </small>
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}

const DAY = [
  { at: "10:00", what: "Prezentacja", where: "Żoliborz 2/5" },
  { at: "12:30", what: "Telefon do właściciela", where: "Wola 3/21" },
  { at: "14:00", what: "Akt notarialny", where: "Praga 4/9" },
  { at: "16:30", what: "Prezentacja", where: "Ursynów 8/12" },
];

// The agent's day, ticked off as it goes
function AgentDay() {
  return (
    <div className="ag-day">
      <p className="ag-vh">
        Dziś<b>4</b>
      </p>
      {DAY.map((item, i) => (
        <p key={item.at} className="ag-dr" style={{ "--i": i } as CSSProperties}>
          <i>
            <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
          </i>
          <span>
            {item.what}
            <small>{item.where}</small>
          </span>
          <b>{item.at}</b>
        </p>
      ))}
    </div>
  );
}

// A flip on its way into the agency's offer: ClickUp's turning loop, four stops
const STOPS = [
  { label: "Zakup", glyph: "M4 11l8 -7l8 7v9h-5v-6h-6v6h-5z" },
  {
    label: "Remont",
    glyph:
      "M14.7 6.3a4 4 0 0 0 -5.4 5.4l-5.8 5.8v3h3l5.8 -5.8a4 4 0 0 0 5.4 -5.4l-2.5 2.5l-2.4 -.6l-.6 -2.4z",
  },
  { label: "Oferta", glyph: "M20.5 12.5l-8 8l-9 -9v-8h8z M7.5 7.5h.01" },
  { label: "Akt", glyph: "M6 3.5h12v17h-12z M9 8h6 M9 12h6 M9 16h3" },
];

function FlipLoop() {
  return (
    <div className="ag-loop">
      <svg viewBox="0 0 260 260" fill="none">
        <g className="turn">
          {STOPS.map((stop, i) => (
            <g key={stop.label} transform={`rotate(${i * 90} 130 130)`}>
              {/* a quarter of the ring, from just past this stop to just before the next */}
              <path
                className="arc"
                d="M146.7 34.5A97 97 0 0 1 225.5 113.3M218 106l7.6 8l5.4 -9.6"
              />
              <g transform="translate(118 18)">
                <path className="gl" d={stop.glyph} />
              </g>
              <text x="130" y="8" textAnchor="middle">
                {stop.label}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

// Whom Agencja is for, a card each, with what that person sees in it
export function Roles() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);

  return (
    <section className="ag-sec">
      <div className="ag-lines">
        <SectionHead
          label="Role"
          title={
            <span className="hfade">
              Każdy w biurze <u>od razu</u> widzi
              <span>swoją część sprzedaży</span>
            </span>
          }
        />
        <div className="ag-bleed">
          <div className="ag-cards3 ag-roles" data-rv="1" ref={ref}>
            <div className="ag-card">
              <div className="cp">
                <h3>Właściciel biura</h3>
                <p className="ag-tx">
                  Widzisz całą sprzedaż i&nbsp;wyniki bez dzwonienia do pośredników. Ustawiasz cele
                  i&nbsp;podział prowizji oraz dostęp każdej osoby.
                </p>
              </div>
              <div className="vz" aria-hidden="true">
                <OwnerFeed />
              </div>
            </div>
            <div className="ag-card">
              <div className="cp">
                <h3>Pośrednik</h3>
                <p className="ag-tx">
                  Rano widzisz swoje prezentacje i&nbsp;zadania. Masz swoich klientów i&nbsp;swoje
                  prowizje bez prowadzenia Excela.
                </p>
              </div>
              <div className="vz" aria-hidden="true">
                <AgentDay />
              </div>
            </div>
            <div className="ag-card">
              <div className="cp">
                <h3>Flipper</h3>
                <p className="ag-tx">
                  Sprzedajesz swoje mieszkania? Flipy od razu integrują się z&nbsp;Agencją razem
                  z&nbsp;etapami i&nbsp;dokumentami.{" "}
                  <Link className="ag-link" to="/flipy">
                    Poznaj Flipy
                    <IconArrowSmall width="13" height="13" aria-hidden="true" />
                  </Link>
                </p>
              </div>
              <div className="vz dots" aria-hidden="true">
                <FlipLoop />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
