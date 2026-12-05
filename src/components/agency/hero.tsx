import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { IconArrowSmall, IconCheck, IconProductAgency } from "../icons";
import { HoverRing } from "../hover-ring";
import { StateMark } from "./shared";

const GAINS = [
  "Właściciel widzi każdą sprzedaż bez dzwonienia",
  "Pośrednik zna swoje zadania na dziś",
  "Prowizja i jej podział są policzone przed aktem",
];

// What Agencja tells an agent in the morning, in the order it arrives
const MESSAGES = [
  { plain: "Dziś masz dwie prezentacje i jeden akt." },
  {
    what: "Mokotów 12/3 jest",
    state: "zarezerwowane",
    mark: "ok" as const,
    more: "Akt 22 grudnia. Twoja prowizja: 7 680 zł.",
  },
  {
    what: "Żoliborz 2/5 czeka na",
    state: "zadatek",
    mark: "wait" as const,
    more: "Termin wpłaty mija 30 listopada.",
  },
];

// The messages come in one after another, each after a moment of typing, as they do on ClickUp's page. The
// stylesheet times them (--i is a message's place in line), and they keep their places from the start, so
// nothing below them moves.
function Thread() {
  return (
    <div
      className="ag-thread"
      role="img"
      aria-label="Dzień pośrednika w\u00a0Agencji. Dwie prezentacje i\u00a0jeden akt. Mokotów 12/3 zarezerwowane z\u00a0policzoną prowizją. Żoliborz 2/5 czeka na zadatek."
    >
      <div className="ag-th">
        <span className="ag-tha">
          <i>
            <IconProductAgency width="20" height="20" strokeWidth="1.8" aria-hidden="true" />
          </i>
        </span>
        <span className="ag-thn">Agencja</span>
        <small>Dziś 8:05</small>
      </div>
      {MESSAGES.map((message, i) => (
        <div key={i} className="ag-msgw" style={{ "--i": i } as CSSProperties}>
          <p className="ag-msg">
            {message.plain ? (
              <b className="pl">{message.plain}</b>
            ) : (
              <>
                <b>
                  {message.what} <em>{message.state}</em>
                  {message.mark ? <StateMark state={message.mark} /> : null}
                </b>
                <span>{message.more}</span>
              </>
            )}
          </p>
          <span className="ag-typing">
            <i />
            <i />
            <i />
          </span>
        </div>
      ))}
    </div>
  );
}

// ClickUp's Process Miner hero: the photo behind a wash, the name in plain words, one button and the thread
// of messages. What Agencja is, whom it is for and what it gives stand here, before anything is scrolled.
export function Hero() {
  return (
    <section className="ag-hero">
      <div className="ag-photo" aria-hidden="true">
        <img src="/img/agencja/hero.webp" alt="" fetchPriority="high" />
        {/* The agent's animation is 4.6 MB: the still frame under it is what the page opens on, so
            it is fetched first and this after it */}
        <img
          className="mv"
          src="/img/agencja/hero-agent.webp"
          alt=""
          fetchPriority="low"
          decoding="async"
        />
        <span className="ag-call">Pośrednik</span>
        <svg className="ag-callp" viewBox="0 0 216 62" fill="none">
          <path pathLength={1} d="M.5 .5H132L214 60" stroke="#fff" strokeOpacity=".75" />
        </svg>
      </div>
      <div className="ag-w ag-herot">
        <p className="ag-slash">/Agencja</p>
        <h1>
          Całe biuro nieruchomości <span>w&nbsp;jednym miejscu</span>
        </h1>
        <p className="ag-lede">
          Oferty i&nbsp;klienci oraz rezerwacje i&nbsp;prowizje całego zespołu. Dla{" "}
          <b>właścicieli biur</b> i&nbsp;<b>pośredników</b>.
        </p>
        <ul className="ag-gl">
          {GAINS.map((gain) => (
            <li key={gain}>
              <IconCheck width="16" height="16" aria-hidden="true" />
              {gain}
            </li>
          ))}
        </ul>
        <div className="ag-act">
          <Link className="ag-btn" to="/waitlista">
            <HoverRing />
            Zacznij. ZA DARMO
            <IconArrowSmall width="14" height="14" aria-hidden="true" />
          </Link>
        </div>
        <Thread />
      </div>
    </section>
  );
}
