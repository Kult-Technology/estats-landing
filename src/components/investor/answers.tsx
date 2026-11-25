import { useRef, type CSSProperties } from "react";

import { useLive } from "../../hooks/use-live";
import { IconBuildingBank, IconHome, IconPercentage } from "../icons";
import { Firm, SectionHead } from "./shared";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

const TILES = [
  { label: "Zainwestowane teraz", value: "600 000 zł", note: "w 3 flipach" },
  { label: "Możliwy zysk", value: "+112 800 zł", note: "po sprzedaży wszystkich", up: true },
];

const LINE =
  "M0 150L46 150C82 150 86 122 124 120L196 117C236 117 240 92 278 88L338 85C378 85 382 44 420 34L460 26";

// Przegląd in a dark window lit from behind, as ClickUp shows its desktop: the line of profit draws itself,
// a light runs along it, and the next payout lies over the window's corner
function Desk() {
  return (
    <div className="iw-desk">
      <i className="gl" />
      <div className="win">
        <p className="bar">
          <span>
            <i />
            <i />
            <i />
          </span>
          <Firm id="me" />
          Fundusz rodzinny
        </p>
        <div className="iw-bd">
          <div className="mn">
            <p className="iw-capt">
              Zysk zrealizowany
              <span>
                <i>3M</i>
                <i>6M</i>
                <i data-on="1">1R</i>
              </span>
            </p>
            <p className="fg">
              <b>+96 400 zł</b>
              <i>ROI 21%</i>
            </p>
            <svg viewBox="0 0 460 170" fill="none">
              <defs>
                <linearGradient
                  id="iw-desk-l"
                  x1="0"
                  y1="0"
                  x2="460"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#1465ff" />
                  <stop offset=".45" stopColor="#3f8fff" />
                  <stop offset=".78" stopColor="#7fbcff" />
                  <stop offset="1" stopColor="#d6ecff" />
                </linearGradient>
                <linearGradient
                  id="iw-desk-a"
                  x1="0"
                  y1="26"
                  x2="0"
                  y2="170"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#2f7bff" stopOpacity=".42" />
                  <stop offset="1" stopColor="#2f7bff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="ax" d="M0 34H460M0 82H460M0 130H460" />
              <path className="ar" d={`${LINE}V170H0Z`} fill="url(#iw-desk-a)" />
              <path className="ln" pathLength={1} d={LINE} stroke="url(#iw-desk-l)" />
              <circle className="dt" r="5" />
            </svg>
            <p className="mo">
              {["sty", "mar", "maj", "lip", "wrz", "lis"].map((month) => (
                <span key={month}>{month}</span>
              ))}
            </p>
          </div>
          <div className="sd">
            {TILES.map((tile, i) => (
              <p key={tile.label} style={at(i)}>
                <small>{tile.label}</small>
                <b className={tile.up ? "up" : undefined}>{tile.value}</b>
                <span>{tile.note}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="iw-rim nx">
        <p>
          <Firm id="f" />
          <span>
            <small>Wypłata po akcie</small>
            <b>+351 200 zł</b>
          </span>
          <em>22 gru</em>
        </p>
      </div>
    </div>
  );
}

const KINDS = [
  { label: "Udział w zysku", Icon: IconPercentage },
  { label: "Pożyczka", Icon: IconBuildingBank },
  { label: "Cała inwestycja", Icon: IconHome },
];

const WIRES = [
  "M40 40C86 40 96 130 176 130",
  "M40 150H176",
  "M40 260C86 260 96 170 176 170",
  "M474 40C434 40 424 130 343 130",
  "M474 150H343",
  "M474 260C434 260 424 170 343 170",
];

// The ways to fund a flip on the left, the companies on the right, one account between them: ClickUp's wired
// mark in its lit brackets
function Wires() {
  return (
    <div className="iw-wires">
      <i className="gl" />
      <svg viewBox="0 0 519 300" fill="none" preserveAspectRatio="none">
        {WIRES.map((d, i) => (
          <path key={d} d={d} style={at(i)} />
        ))}
        {WIRES.map((d, i) => (
          <path key={`m${d}`} className="mv" pathLength={1} d={d} style={at(i)} />
        ))}
      </svg>
      {KINDS.map(({ label, Icon }, i) => (
        <p key={label} className="kd" style={at(i)}>
          <Icon width="16" height="16" />
          {label}
        </p>
      ))}
      <div className="core">
        <i className="br" />
        <img src="/img/products/inwestor.webp" alt="" loading="lazy" decoding="async" />
      </div>
      <p className="pl">Jedno konto</p>
      <span className="fm" style={at(0)}>
        <Firm id="f" />
      </span>
      <span className="fm" style={at(1)}>
        <Firm id="k" />
      </span>
      <span className="fm" style={at(2)}>
        <Firm id="d" />
      </span>
    </div>
  );
}

const DAYS = [
  { day: "12", what: "Rata", tone: "due" },
  { day: "18", what: "Odbiór", tone: "ev" },
  { day: "22", what: "Wypłata", tone: "up" },
];

// The payout on its day: a light runs along December to the 22nd, and the card it reaches lights up
function Payday() {
  return (
    <div className="iw-day0">
      <i className="gl" />
      <i className="bk two" />
      <i className="bk" />
      <div className="iw-rim cd">
        <div>
          <p className="hd">
            <Firm id="f" />
            <b>Ursynów 8/12</b>
            <em>22 grudnia</em>
          </p>
          <small>Wypłata po akcie</small>
          <strong>351 200 zł</strong>
          <p className="sp">
            <span>
              Kapitał <b>300 000 zł</b>
            </span>
            <span>
              Twój zysk <b className="up">+51 200 zł</b>
            </span>
          </p>
        </div>
      </div>
      <div className="iw-tl">
        <i className="go" />
        {DAYS.map((row, i) => (
          <p key={row.day} className={row.tone} style={at(i)}>
            <i />
            <b>{row.day}</b>
            {row.what}
          </p>
        ))}
      </div>
    </div>
  );
}

// The three questions a visitor comes with, in ClickUp's grid of one wide card over two
export function Answers() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);

  return (
    <section className="iw-sec">
      <div className="iw-fr iw-flush">
        <SectionHead
          label="W skrócie"
          title={<>Co to jest i&nbsp;dla&nbsp;kogo</>}
          note="Trzy krótkie odpowiedzi przed dołączeniem do listy."
          join
        />
        <div className="iw-three" ref={ref} data-rv="1">
          <div className="iw-c wide">
            <div className="iw-cp">
              <h3>Co to jest</h3>
              <p>
                Aplikacja dla inwestora we&nbsp;flipach. Twój wkład i&nbsp;zysk są na jednym koncie
                obok zdjęć z&nbsp;remontu.
              </p>
              <p>Ty i&nbsp;flipper widzicie te same liczby.</p>
            </div>
            <div className="iw-media" aria-hidden="true">
              <Desk />
            </div>
          </div>
          <div className="iw-c">
            <div className="iw-cp">
              <h3>Dla kogo</h3>
              <p>
                Dla osób i&nbsp;firm finansujących flipy udziałem w&nbsp;zysku albo pożyczką. Także
                u&nbsp;kilku flipperów naraz.
              </p>
            </div>
            <div className="iw-stagew" aria-hidden="true">
              <Wires />
            </div>
          </div>
          <div className="iw-c">
            <div className="iw-cp">
              <h3>Co z&nbsp;tego masz</h3>
              <p>
                Znasz swój zysk i&nbsp;datę wypłaty. Nie dzwonisz do flippera i&nbsp;nie czekasz na
                raport.
              </p>
            </div>
            <div className="iw-stagew" aria-hidden="true">
              <Payday />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
