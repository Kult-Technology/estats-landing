import type { CSSProperties } from "react";

import { IconProductInvestor } from "../icons";
import { Firm } from "./shared";

type Pill = { k: string; v: string; c: string };

// What the flipper does in Estats, in three lines that run into the middle
const IN: Pill[][] = [
  [
    { k: "koszt", v: "płytki 4 280 zł", c: "#fb9e79" },
    { k: "etap", v: "instalacje gotowe", c: "#42cc77" },
    { k: "zdjęcia", v: "łazienka", c: "#b38cff" },
    { k: "akt", v: "22 grudnia", c: "#ffd166" },
    { k: "odbiór", v: "elektryka", c: "#7acaff" },
    { k: "cena", v: "689 000 zł", c: "#6effd6" },
  ],
  [
    { k: "flip", v: "Mokotów 12/3", c: "#7acaff" },
    { k: "koszt", v: "kuchnia 22 700 zł", c: "#fb9e79" },
    { k: "post", v: "gruz wywieziony", c: "#ff8af7" },
    { k: "transza", v: "120 000 zł", c: "#ffd166" },
    { k: "etap", v: "tynki i gładzie", c: "#42cc77" },
    { k: "klucze", v: "odebrane", c: "#6effd6" },
  ],
  [
    { k: "zdjęcia", v: "salon", c: "#b38cff" },
    { k: "wpłata", v: "rata 3 z 4", c: "#6effd6" },
    { k: "koszt", v: "elektryk 9 100 zł", c: "#fb9e79" },
    { k: "flip", v: "Żoliborz 2/5", c: "#7acaff" },
    { k: "etap", v: "malowanie", c: "#42cc77" },
    { k: "wypłata", v: "rozliczona", c: "#ffd166" },
  ],
];

// What the investor reads of it
const OUT = [
  "[ ZYSK ] +51 200 zł z flipa Ursynów 8/12",
  "[ WYPŁATA ] 351 200 zł 22 grudnia",
  "[ RATA ] 50 000 zł do 12 grudnia",
  "[ REMONT ] Mokotów 12/3 gotowy w 70%",
  "[ PORTFEL ] 600 000 zł w 3 flipach",
];

const PANELS = [
  {
    at: "tl",
    name: "Pieniądze",
    items: ["Wkład i raty", "Zysk i ROI", "Zwrot", "Wypłata po akcie"],
  },
  {
    at: "bl",
    name: "Terminy",
    items: ["Twoje wpłaty", "Twoje wypłaty", "Akty notarialne", "Odbiory"],
  },
  { at: "br", name: "Remont", items: ["Etapy i postęp", "Koszty", "Zdjęcia", "Zespół"] },
  {
    at: "tr",
    name: "Twoje miejsce",
    items: ["Własny Dysk", "Własne zadania", "Powiadomienia", "Nazwa i ikona"],
  },
];

const LINKS = [
  "M232 152C360 152 400 241 540 241",
  "M232 332C360 332 400 241 540 241",
  "M848 332C720 332 680 241 540 241",
  "M848 152C720 152 680 241 540 241",
];

const at = (i: number) => ({ "--i": i }) as CSSProperties;

// ClickUp's radar: on the left what flippers do comes in, in the middle it is the investor's own money, on
// the right it reads as their figures. The four panels, lit one after another, name what is inside. Drawn
// on a 1080 by 482 stage with its middle at 540, 241; a phone shows it smaller, without the panels.
export function Radar() {
  return (
    <div
      className="iw-rd"
      role="img"
      aria-label="Flipper prowadzi flipa w Estats. Inwestor widzi swój zysk i wypłaty oraz postęp remontu u kilku firm naraz."
    >
      <div className="iw-rds" aria-hidden="true">
        <i className="iw-rdf" />
        <span className="iw-rdc">
          <i className="rings" />
          <i className="sweep" />
          <i className="ping" style={at(0)} />
          <i className="ping" style={at(1)} />
          <i className="ping" style={at(2)} />
        </span>
        <svg className="iw-rdl" viewBox="0 0 1080 482" fill="none">
          {LINKS.map((d, i) => (
            <path key={d} className="link" pathLength={1} d={d} style={at(i)} />
          ))}
          <path className="dash in" d="M198 205C264 205 262 241 316 241" />
          <path className="dash in" d="M198 241H316" />
          <path className="dash in" d="M198 277C264 277 262 241 316 241" />
          <path className="dash in" d="M430 241H466" />
          <path className="dash" d="M540 312L474 378" />
          <path className="dash" d="M540 312V378" />
          <path className="dash" d="M540 312L606 378" />
          <path className="faint" d="M540 170V72" />
          <path className="faint in" d="M611 241H712" />
        </svg>
        <div className="iw-in">
          {IN.map((row, r) => (
            <div key={r} className="iw-trk" style={at(r)}>
              {[0, 1, 2].map((copy) => (
                <span key={copy}>
                  {row.map((pill) => (
                    <i key={pill.k + pill.v} style={{ "--c": pill.c } as CSSProperties}>
                      <em>{pill.k}:</em>
                      {pill.v}
                    </i>
                  ))}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="iw-out">
          <div>
            {[0, 1].map((copy) => (
              <span key={copy}>
                {OUT.map((line) => (
                  <i key={line}>
                    <em>▸</em>
                    {line}
                  </i>
                ))}
              </span>
            ))}
          </div>
        </div>
        <span className="iw-core">
          <i className="glow" />
          <i className="rng" />
          <small>Twoje</small>
          <IconProductInvestor width="40" height="40" />
          <b>pieniądze</b>
          <i className="nd nn" />
          <i className="nd ne" />
          <i className="nd ns" />
          <i className="nd nw" />
        </span>
        {[0, 1, 2].map((i) => (
          <i key={i} className="iw-bit up" style={at(i)} />
        ))}
        {[0, 1, 2].map((i) => (
          <i key={i} className="iw-bit out" style={at(i)} />
        ))}
        <span className="iw-lbl t">Te same liczby</span>
        <span className="iw-lbl l">Od flippera</span>
        <span className="iw-lbl r">Dla Ciebie</span>
        <span className="iw-lbl b">Kilka firm naraz</span>
        <span className="iw-rdfs">
          <Firm id="f" />
          <Firm id="k" />
          <Firm id="d" />
        </span>
        {PANELS.map((panel, i) => (
          <div key={panel.at} className={`iw-pn at-${panel.at}`} style={at(i)}>
            <p>
              <i>0{i + 1}</i>
              {panel.name}
            </p>
            <ul>
              {panel.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
