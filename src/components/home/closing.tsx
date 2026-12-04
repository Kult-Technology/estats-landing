import { Link } from "@tanstack/react-router";
import { useRef } from "react";

import {
  IconChevronDown,
  IconCoinsGrowth,
  IconDeviceMobile,
  IconSearch,
  IconWorld,
} from "../icons";
import { Glyph } from "./hero-glyphs";
import { Rail, TopBar } from "./hero-scene";
import { IosStatusBar } from "./ios";
import { useStageScale } from "./use-scroll-scenes";

type Stage = "Zakup" | "Remont" | "Sprzedaż";

// The stage colours of the hero's list
const STAGE: Record<Stage, string> = { Zakup: "#3b82f6", Remont: "#14b8a6", Sprzedaż: "#0a3fb0" };

type Row = {
  name: string;
  area: string;
  face: string;
  stage: Stage;
  progress: number;
  spent: string;
  budget: string;
  over?: boolean;
  end: string;
};

// Kult Tech's flips a little later than the hero's story: Ursynów sold, two flats bought and planned. The
// statuses wear the app's colours (Aktywne, Planowane, Sprzedane)
const GROUPS: { status: string; color: string; flips: Row[] }[] = [
  {
    status: "Aktywne",
    color: "#b45309",
    flips: [
      {
        name: "Mokotów 12/3",
        area: "48,5 m²",
        face: "piotr",
        stage: "Remont",
        progress: 70,
        spent: "100 500",
        budget: "140 000",
        end: "06.11.2026",
      },
      {
        name: "Żoliborz 2/5",
        area: "54 m²",
        face: "jan",
        stage: "Remont",
        progress: 20,
        spent: "58 700",
        budget: "142 000",
        end: "14.12.2026",
      },
      {
        name: "Śródmieście 27/6",
        area: "41 m²",
        face: "pawel",
        stage: "Remont",
        progress: 30,
        spent: "31 200",
        budget: "126 000",
        end: "18.01.2027",
      },
    ],
  },
  {
    status: "Planowane",
    color: "#71717a",
    flips: [
      {
        name: "Wola 3/21",
        area: "66 m²",
        face: "adam",
        stage: "Zakup",
        progress: 90,
        spent: "0",
        budget: "117 000",
        end: "15.03.2027",
      },
      {
        name: "Mokotów 45/8",
        area: "37 m²",
        face: "adam",
        stage: "Zakup",
        progress: 10,
        spent: "0",
        budget: "105 000",
        end: "20.02.2027",
      },
    ],
  },
  {
    status: "Sprzedane",
    color: "#16a34a",
    flips: [
      {
        name: "Ursynów 8/12",
        area: "62 m²",
        face: "marta",
        stage: "Sprzedaż",
        progress: 100,
        spent: "96 650",
        budget: "91 500",
        over: true,
        end: "02.10.2026",
      },
    ],
  },
];

export function Closing() {
  const stageRef = useRef<HTMLDivElement>(null);
  useStageScale(stageRef);
  return (
    <section id="waitlista" style={{ padding: "0 20px", scrollMarginTop: "80px" }}>
      <div className="cta">
        <svg className="grain" aria-hidden="true">
          <filter id="esgrain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#esgrain)" />
        </svg>
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "26px",
          }}
        >
          <h2 className="ctah" data-rv="1" style={{ maxWidth: "1200px" }}>
            Cały biznes nieruchomości w&nbsp;jednym miejscu
          </h2>
          <p
            data-rv="2"
            style={{
              margin: "0",
              maxWidth: "560px",
              fontSize: "18px",
              lineHeight: "24px",
              letterSpacing: "-0.36px",
              fontWeight: "500",
              color: "#ffffff",
            }}
          >
            Wpuszczamy kolejne osoby do zamkniętych testów.
            <br />
            Zaproszenie przyjdzie e-mailem.
          </p>
          <div data-rv="3">
            <Link className="btn btn-w" to="/waitlista">
              Dołącz do waitlisty
            </Link>
          </div>
          <div
            data-rv="3"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "10px 28px",
            }}
          >
            <span className="cplat">
              <IconWorld width="15" height="15" aria-hidden="true" />
              Przeglądarka
            </span>
            <span className="cplat">
              <IconDeviceMobile width="15" height="15" strokeWidth="1.75" aria-hidden="true" />
              Telefon
            </span>
            <span className="cplat">
              <IconDeviceMobile width="15" height="15" strokeWidth="1.75" aria-hidden="true" />
              Aplikacja mobilna
              <span className="tag tag-d" style={{ color: "#ffffff" }}>
                Wkrótce
              </span>
            </span>
          </div>
        </div>
        <div className="cdev" aria-hidden="true">
          <div className="cwin" data-par="0.18">
            {/* The same window as the hero's, drawn at 1080 px and scaled: the app's top bar and rail, and
                Flipy's list as the app lays it out */}
            <div className="cwi" ref={stageRef}>
              <div className="scn">
                <TopBar />
                <Rail />
                <div className="smain clm">
                  <div className="shead">
                    <i>
                      <Glyph n="rail-flips" s={13} />
                    </i>
                    Flipy
                    <Glyph n="chevron-down" s={12} />
                    <span className="tbr">
                      <span className="tbx">
                        <Glyph n="layers" s={13} />
                        Grupuj: Status
                      </span>
                      <span className="tbx">
                        <Glyph n="filter" s={13} />
                        Filtr
                      </span>
                      <span className="tbn">
                        <Glyph n="plus" s={12} />
                        Flip
                      </span>
                    </span>
                  </div>
                  <div className="stabs">
                    <span className="vt" data-on="1">
                      <Glyph n="view-list" s={14} />
                      Lista
                    </span>
                    <span className="vt">
                      <Glyph n="view-board" s={14} />
                      Tablica
                    </span>
                    <span className="vt">
                      <Glyph n="view-timeline" s={14} />
                      Oś czasu
                    </span>
                    <span className="vadd">
                      <Glyph n="plus" s={13} />
                      Widok
                    </span>
                  </div>
                  <div className="hx-lgrid clg clh">
                    <span>Flip</span>
                    <span />
                    <span>Etap</span>
                    <span>Postęp</span>
                    <span>Budżet remontu</span>
                    <span>Koniec remontu</span>
                  </div>
                  {GROUPS.map((group) => (
                    <div key={group.status}>
                      <div className="clgh">
                        <Glyph n="chevron-down" s={12} />
                        <span className="hx-pill" style={{ background: group.color }}>
                          {group.status}
                        </span>
                        {group.flips.length}
                      </div>
                      {group.flips.map((flip) => (
                        <div key={flip.name} className="hx-lgrid clg clr">
                          <span className="hx-name">
                            <i className="hx-mark" />
                            <span>
                              {flip.name}
                              <small>{flip.area}</small>
                            </span>
                          </span>
                          <img
                            className="hx-face"
                            src={`/img/avatars/${flip.face}.jpg`}
                            alt=""
                            width={22}
                            height={22}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="hx-stage">
                            <i style={{ background: STAGE[flip.stage] }} />
                            {flip.stage}
                          </span>
                          <span className="hx-prog">
                            <span className="hx-num">{flip.progress}%</span>
                            <span className="hx-bar">
                              <i style={{ width: `${flip.progress}%`, background: "#202020" }} />
                            </span>
                          </span>
                          <span className={flip.over ? "hx-num hx-over" : "hx-num"}>
                            {flip.spent} / {flip.budget} zł
                          </span>
                          <span className="hx-num">{flip.end}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* The investor's side on a phone: Przegląd as the app draws it (portfolio/Overview) - the profit
              made, the money at work and the next dates, in the light theme */}
          <div className="dev dev3" data-par="0.30">
            <div className="devs lqs ivs">
              <div className="lqc ivw">
                <span className="ivt">Przegląd</span>
                <div className="ivc">
                  <span className="ivh">Twój portfel</span>
                  <span className="ivl">Zysk zrealizowany</span>
                  <span className="ivv">
                    +186<em>tys. zł</em>
                    <i>ROI 21%</i>
                  </span>
                  <span className="ivs">z&nbsp;2 sprzedanych flipów</span>
                  <svg className="ivch" viewBox="0 0 200 54" preserveAspectRatio="none">
                    <path className="ivg" d="M0 13.5H200M0 27H200M0 40.5H200" />
                    <path
                      className="iva"
                      d="M0 50 L40 50 L60 41 L110 41 L130 22 L170 22 L200 8 V54 H0 Z"
                    />
                    <path className="ivln" d="M0 50 L40 50 L60 41 L110 41 L130 22 L170 22 L200 8" />
                  </svg>
                </div>
                <div className="iv2">
                  <span className="ivm">
                    <i>Zainwestowane teraz</i>
                    <b>
                      1,24<em>mln zł</em>
                    </b>
                    <small>w&nbsp;3 flipach</small>
                  </span>
                  <span className="ivm">
                    <i>Możliwy zysk</i>
                    <b className="up">
                      +268<em>tys. zł</em>
                    </b>
                    <small>ROI 22%</small>
                  </span>
                </div>
                <div className="ivc">
                  <span className="ivh">Najbliższe</span>
                  <span className="ivd">
                    <time>28 paź</time>
                    <i />
                    <span>
                      <b>Twoja wpłata · rata 2 z&nbsp;3</b>Żoliborz 2/5
                    </span>
                    <em>−50 tys. zł</em>
                  </span>
                  <span className="ivd">
                    <time>15 sty</time>
                    <i className="out" />
                    <span>
                      <b>Wypłata po akcie</b>Mokotów 12/3
                    </span>
                    <em className="up">+214 tys. zł</em>
                  </span>
                </div>
              </div>
              <IosStatusBar size="sm" />
              <div className="lqn">
                <span className="lq lqw ivp">
                  <span className="ivpf">
                    <IconCoinsGrowth width="13" height="13" aria-hidden="true" />
                  </span>
                  Inwestor
                  <IconChevronDown width="13" height="13" strokeWidth="2.2" aria-hidden="true" />
                </span>
                <span className="lqr">
                  <span className="lq lqb">
                    <IconSearch width="15" height="15" aria-hidden="true" />
                  </span>
                  <img
                    className="hx-face ivf"
                    src="/img/avatars/anna.jpg"
                    alt=""
                    width={30}
                    height={30}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </div>
              <i className="lqi" />
            </div>
            <img loading="lazy" decoding="async" src="/img/about/journey-app.webp" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
