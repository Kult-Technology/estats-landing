import { Link } from "@tanstack/react-router";
import type { ReactNode, RefObject } from "react";

import { nb } from "../../lib/text";
import { AppGlyph } from "../app-glyphs";
import { IconProductAgency, IconProductFlips, IconProductInvestor } from "../icons";
import { HoverRing } from "../hover-ring";
import { HeroScene } from "./hero-scene";

// On a phone the window gives way to ClickUp's grid of what is inside (measured on clickup.com 2026-12-02,
// 390px: three columns of 130px tiles parted by 1px lines, a 33px coloured mark over the name, "New" on the
// newest, "and more..." last). The marks are the app's own: its product icons and the menu's glyphs.
type Tile = {
  name: string;
  to: string;
  mark: ReactNode;
  tint?: string;
  fresh?: boolean;
  bare?: boolean;
};

const TILES: Tile[] = [
  { name: "Flipy", to: "/flipy", mark: <IconProductFlips />, tint: "#1090e0" },
  { name: "Inwestor", to: "/inwestor", mark: <IconProductInvestor />, tint: "#202020" },
  { name: "Agencja", to: "/agencja", mark: <IconProductAgency />, tint: "#e16b16", fresh: true },
  { name: "Etapy", to: "/funkcjonalnosci/etapy", mark: <AppGlyph n="flag" />, tint: "#16a34a" },
  {
    name: "Zadania",
    to: "/funkcjonalnosci/zadania",
    mark: <AppGlyph n="check-square" />,
    tint: "#0070f3",
  },
  {
    name: "Koszty",
    to: "/funkcjonalnosci/koszty-i-budzet",
    mark: <AppGlyph n="wallet" />,
    tint: "#d97706",
  },
  {
    name: "Faktury",
    to: "/funkcjonalnosci/faktury",
    mark: <img src="/img/logos/ksef.svg" alt="" width={26} height={10} />,
  },
  {
    name: "Finansowanie",
    to: "/funkcjonalnosci/finansowanie",
    mark: <AppGlyph n="bank" />,
    tint: "#0e7490",
  },
  {
    name: "Sprzedaż",
    to: "/funkcjonalnosci/sprzedaz",
    mark: <AppGlyph n="tag" />,
    tint: "#be185d",
  },
  { name: "Dysk", to: "/funkcjonalnosci/dysk", mark: <AppGlyph n="rail-docs" />, tint: "#0052c7" },
  {
    name: "Aktualności",
    to: "/funkcjonalnosci/aktualnosci",
    mark: <AppGlyph n="message" />,
    tint: "#6d28d9",
    fresh: true,
  },
  {
    name: "i więcej…",
    to: "/funkcjonalnosci",
    mark: <AppGlyph n="all-features" s={33} />,
    bare: true,
  },
];

// The hero: the headline, the calls to action and the product window, where a flip team's day plays out
// (hero-scene.tsx); on a phone the window's place is taken by the grid of tiles
export function Hero({ stageRef }: { stageRef: RefObject<HTMLDivElement | null> }) {
  return (
    <section id="top" className="hro">
      <div
        className="w"
        style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}
      >
        {/* ClickUp's hero: the headline on one line, the description on two (the break is ClickUp's too) */}
        <h1 className="h1 h1-one">Prowadź więcej flipów w&nbsp;jednej aplikacji</h1>
        <p className="hsub hsub-two">
          {nb("Estats to aplikacja do flipów, inwestycji i sprzedaży nieruchomości.")}
          <br className="hbr" />{" "}
          {nb("Znasz zysk z każdej transakcji i zamykasz ich więcej w tym samym czasie.")}
        </p>
        <div className="hcta">
          <span className="hbt">
            <Link className="btn" to="/waitlista">
              <HoverRing />
              Zacznij. Za DARMO!
            </Link>
            <span className="hnote">Zaproszenie przyjdzie e-mailem.</span>
          </span>
          <a className="btn btn-g" href="#produkt">
            Zobacz, jak działa
          </a>
        </div>
      </div>
      <div className="w" id="produkt" style={{ scrollMarginTop: "80px" }}>
        <div className="stagewrap">
          <div className="hglow" aria-hidden="true" />
          <div className="stage" ref={stageRef} data-es-win="1">
            <HeroScene stageRef={stageRef} />
          </div>
        </div>
        <nav className="hgrid" aria-label="Produkty i funkcjonalności">
          {TILES.map((t) => (
            <Link key={t.name} className="hgt" to={t.to}>
              {t.fresh ? <span className="hgb">Nowość</span> : null}
              <span
                className={"hgi" + (t.bare ? " hgi-b" : t.tint ? "" : " hgi-w")}
                style={t.tint ? { background: t.tint } : undefined}
                aria-hidden="true"
              >
                {t.mark}
              </span>
              <span className="hgn">{t.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
