import { Link } from "@tanstack/react-router";
import { useEffect, useRef, type PointerEvent, type Ref } from "react";

import { flag, prefersReducedMotion } from "../../lib/ui";
import {
  IconChartLine,
  IconCheck,
  IconCheckbox,
  IconChevronDown,
  IconCircleCheck,
  IconCoinsGrowth,
  IconCursor,
  IconDoor,
  IconFolder,
  IconPlus,
  IconProductFlips,
  IconSearch,
} from "../icons";

export type HeroView = "list" | "flip" | "board" | "timeline";

type HeroProps = {
  view: HeroView;
  onShowView: (view: HeroView) => void;
  stageRef: Ref<HTMLDivElement>;
};

// The hero: the headline, the calls to action and the product window, which walks through the flip
// list, one flip, the board and the timeline (the view is held by the page, which also drives it)
export function Hero({ view, onShowView, stageRef }: HeroProps) {
  const restTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(restTimer.current), []);

  // The window leans towards the pointer
  const heroMove = (e: PointerEvent<HTMLElement>) => {
    // A mouse only: a finger would tilt the window and leave it tilted
    if (prefersReducedMotion() || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--hx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    el.style.setProperty("--hy", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    // A pointer left resting lets the window settle flat again, so its text is drawn square to the pixels
    clearTimeout(restTimer.current);
    restTimer.current = setTimeout(() => {
      el.style.setProperty("--hx", "0");
      el.style.setProperty("--hy", "0");
    }, 1400);
  };
  const heroLeave = (e: PointerEvent<HTMLElement>) => {
    clearTimeout(restTimer.current);
    e.currentTarget.style.setProperty("--hx", "0");
    e.currentTarget.style.setProperty("--hy", "0");
  };

  return (
    <section
      id="top"
      onPointerMove={heroMove}
      onPointerLeave={heroLeave}
      style={{ padding: "64px 0 0" }}
    >
      <div
        className="w"
        style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}
      >
        <h1 className="h1">
          <span className="wd">Cały</span> <span className="wd">biznes</span>{" "}
          <span className="wd">nieruchomości</span>{" "}
          <span className="wd">
            w&nbsp;
            <br />
          </span>
          <span className="wd">jednym</span> <span className="wd">miejscu</span>
        </h1>
        <p className="hsub">
          Estats łączy nieruchomości, finanse, zespół i inwestorów - od zakupu i remontu po sprzedaż
          i rozliczenie.
        </p>
        <div className="hcta" style={{ marginTop: "40px" }}>
          <span className="hbt">
            <Link className="btn" to="/waitlista">
              Zacznij. Za DARMO!
            </Link>
            <span className="hnote">Darmowy plan na zawsze. Bez karty.</span>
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
            <div className="scn">
              <div className="sbar" aria-hidden="true">
                <span className="swsp">
                  <i>F</i>Flip Invest
                  <IconChevronDown width="12" height="12" strokeWidth="2" aria-hidden="true" />
                </span>
                <span className="ssrch">
                  <IconSearch width="14" height="14" strokeWidth="1.75" aria-hidden="true" />
                  Szukaj<kbd>⌘K</kbd>
                </span>
                <span className="srt">
                  <IconCircleCheck width="17" height="17" strokeWidth="1.6" aria-hidden="true" />
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" />
                    <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
                  </svg>
                  <span className="av k" style={{ margin: "0" }}>
                    K
                  </span>
                </span>
              </div>
              <div className="srail" aria-hidden="true">
                <span className="slogo">
                  <img src="/img/brand/mark.svg" alt="" />
                </span>
                <span className="sri on">
                  <span className="sic">
                    <IconProductFlips width="20" height="20" aria-hidden="true" />
                  </span>
                  Flipy
                </span>
                <span className="sri">
                  <span className="sic">
                    <IconDoor width="20" height="20" aria-hidden="true" />
                  </span>
                  Agencja
                </span>
                <span className="sri">
                  <span className="sic">
                    <IconCoinsGrowth width="20" height="20" aria-hidden="true" />
                  </span>
                  Inwestor
                </span>
                <span className="sri">
                  <span className="sic">
                    <IconCheckbox width="20" height="20" strokeWidth="1.8" aria-hidden="true" />
                  </span>
                  Zadania
                  <i className="sdot" />
                </span>
                <span className="sri">
                  <span className="sic">
                    <IconFolder width="20" height="20" strokeWidth="1.8" aria-hidden="true" />
                  </span>
                  Dysk
                </span>
                <span className="sri" style={{ marginTop: "auto" }}>
                  <span className="sic">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                      <path d="M16 19h6" />
                      <path d="M19 16v6" />
                      <path d="M6 21v-2a4 4 0 0 1 4 -4h4" />
                    </svg>
                  </span>
                  Zaproś
                </span>
                <span className="sri">
                  <span className="sic">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
                      <path d="M12 16v.01" />
                      <path d="M12 13a2 2 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" />
                    </svg>
                  </span>
                  Pomoc
                </span>
              </div>
              <div className="smain">
                {view !== "flip" && (
                  <>
                    {" "}
                    <div>
                      <div className="shead">
                        <i>
                          <IconProductFlips width="13" height="13" aria-hidden="true" />
                        </i>
                        Flipy
                        <IconChevronDown
                          width="12"
                          height="12"
                          strokeWidth="2"
                          aria-hidden="true"
                        />
                        <span className="tbr" aria-hidden="true">
                          <span className="tbx">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                              <path d="M4 6l8 0" />
                              <path d="M16 6l4 0" />
                              <path d="M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                              <path d="M4 12l2 0" />
                              <path d="M10 12l10 0" />
                              <path d="M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                              <path d="M4 18l11 0" />
                              <path d="M19 18l1 0" />
                            </svg>
                            Grupuj: Status
                          </span>
                          <span className="tbx">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227" />
                            </svg>
                            Filtr
                          </span>
                          <span className="tbn">
                            <IconPlus width="12" height="12" strokeWidth="2.2" aria-hidden="true" />
                            Flip
                          </span>
                        </span>
                      </div>
                      <div className="stabs">
                        <button
                          type="button"
                          className="vt"
                          data-on={flag(view === "list")}
                          aria-pressed={view === "list"}
                          onClick={() => onShowView("list")}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -2" />
                            <path d="M4 16a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -2" />
                          </svg>
                          Lista
                        </button>
                        <button
                          type="button"
                          className="vt"
                          data-on={flag(view === "board")}
                          aria-pressed={view === "board"}
                          onClick={() => onShowView("board")}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M4 4l6 0" />
                            <path d="M14 4l6 0" />
                            <path d="M4 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -8" />
                            <path d="M14 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -2" />
                          </svg>
                          Tablica
                        </button>
                        <button
                          type="button"
                          className="vt"
                          data-on={flag(view === "timeline")}
                          aria-pressed={view === "timeline"}
                          onClick={() => onShowView("timeline")}
                        >
                          <IconChartLine width="14" height="14" aria-hidden="true" />
                          Oś czasu
                        </button>
                        <span className="vadd" aria-hidden="true">
                          <IconPlus width="13" height="13" strokeWidth="2" aria-hidden="true" />
                          Widok
                        </span>
                      </div>
                    </div>{" "}
                  </>
                )}{" "}
                {view === "flip" && (
                  <>
                    {" "}
                    <div className="fin">
                      <div className="shead">
                        <i>
                          <IconProductFlips width="13" height="13" aria-hidden="true" />
                        </i>
                        <button type="button" className="bcb" onClick={() => onShowView("list")}>
                          Flipy
                        </button>
                        <span style={{ color: "#9aa0a8" }}>/</span>Mokotów 12/3
                        <span className="st st-a" style={{ marginLeft: "4px" }}>
                          Aktywne
                        </span>
                        <span className="tbr" aria-hidden="true">
                          <span style={{ display: "flex" }}>
                            <span className="av k">K</span>
                            <span className="av p">P</span>
                            <span className="av a">A</span>
                          </span>
                        </span>
                      </div>
                      <div className="stabs" aria-hidden="true">
                        <span className="ftab on">Podsumowanie</span>
                        <span className="ftab">Etapy</span>
                        <span className="ftab">Zadania</span>
                        <span className="ftab">Koszty</span>
                        <span className="ftab">Faktury</span>
                        <span className="ftab">Finansowanie</span>
                        <span className="ftab">Dokumenty</span>
                      </div>
                    </div>{" "}
                  </>
                )}{" "}
                {view === "list" && (
                  <>
                    {" "}
                    <div className="sv">
                      <div className="lgrid lhd">
                        <span>Flip</span>
                        <span />
                        <span>Etap</span>
                        <span>Postęp</span>
                        <span>Budżet remontu</span>
                      </div>
                      <div className="lgr">
                        <IconChevronDown
                          width="13"
                          height="13"
                          strokeWidth="2"
                          aria-hidden="true"
                        />
                        <span className="st st-a">Aktywne</span>
                        <span>3</span>
                      </div>
                      <div className="lrow lgrid hl1">
                        <span className="lnm">
                          <i className="ring" />
                          <button type="button" className="lnb" onClick={() => onShowView("flip")}>
                            Mokotów 12/3
                          </button>
                          <small className="lm2">48,5 m²</small>
                        </span>
                        <span className="av p av2">PZ</span>
                        <span className="sg">
                          <i className="d-r" />
                          Remont
                        </span>
                        <span className="lpr">
                          <span className="pb">
                            <i className="d-r" style={{ width: "55%" }} />
                            <i className="bump bp1 d-r" />
                          </span>
                          <span className="num swap sw1">
                            <span className="o">55%</span>
                            <span className="n">70%</span>
                          </span>
                        </span>
                        <span className="num lb">100 500 / 140 000 zł</span>
                      </div>
                      <div className="lrow lgrid hl2">
                        <span className="lnm">
                          <i className="ring" />
                          Ursynów 8/12<span className="chip chp">Rezerwacja</span>
                        </span>
                        <span className="av m av2">MK</span>
                        <span className="sg">
                          <i className="d-s" />
                          Sprzedaż
                        </span>
                        <span className="lpr">
                          <span className="pb">
                            <i className="d-s" style={{ width: "40%" }} />
                            <i className="bump bp2 d-s" />
                          </span>
                          <span className="num swap sw2">
                            <span className="o">40%</span>
                            <span className="n">80%</span>
                          </span>
                        </span>
                        <span className="num lb over">96 650 / 91 500 zł</span>
                      </div>
                      <div className="lrow lgrid a3">
                        <span className="lnm">
                          <i className="ring" />
                          Żoliborz 2/5<small className="lm2">54 m²</small>
                        </span>
                        <span className="av p av2">PZ</span>
                        <span className="sg">
                          <i className="d-r" />
                          Remont
                        </span>
                        <span className="lpr">
                          <span className="pb">
                            <i className="d-r" style={{ width: "20%" }} />
                          </span>
                          <span className="num">20%</span>
                        </span>
                        <span className="num lb">58 700 / 142 000 zł</span>
                      </div>
                      <div className="lgr">
                        <IconChevronDown
                          width="13"
                          height="13"
                          strokeWidth="2"
                          aria-hidden="true"
                        />
                        <span className="st st-p">Planowane</span>
                        <span className="swap sw3">
                          <span className="o">1</span>
                          <span className="n">2</span>
                        </span>
                      </div>
                      <div className="lrow lgrid newrow">
                        <span className="lnm">
                          <i className="ring r-p" />
                          Mokotów 45/8<small className="lm2">37 m²</small>
                        </span>
                        <span className="av k av2">KK</span>
                        <span className="sg">
                          <i className="d-z" />
                          Zakup
                        </span>
                        <span className="lpr">
                          <span className="pb">
                            <i className="d-z" style={{ width: "0%" }} />
                          </span>
                          <span className="num">0%</span>
                        </span>
                        <span className="num lb">0 / 105 000 zł</span>
                      </div>
                      <div className="lrow lgrid a4">
                        <span className="lnm">
                          <i className="ring r-p" />
                          Wola 3/21<small className="lm2">66 m²</small>
                        </span>
                        <span className="av k av2">KK</span>
                        <span className="sg">
                          <i className="d-z" />
                          Zakup
                        </span>
                        <span className="lpr">
                          <span className="pb">
                            <i className="d-z" style={{ width: "0%" }} />
                          </span>
                          <span className="num">0%</span>
                        </span>
                        <span className="num lb">0 / 117 000 zł</span>
                      </div>
                      <div className="lgr">
                        <IconChevronDown
                          width="13"
                          height="13"
                          strokeWidth="2"
                          aria-hidden="true"
                        />
                        <span className="st st-h">Wstrzymane</span>
                        <span>1</span>
                      </div>
                      <div className="lrow lgrid a5">
                        <span className="lnm">
                          <i className="ring r-h" />
                          Śródmieście 27/6
                        </span>
                        <span className="av a av2">AN</span>
                        <span className="sg">
                          <i className="d-r" />
                          Remont
                        </span>
                        <span className="lpr">
                          <span className="pb">
                            <i className="d-r" style={{ width: "25%" }} />
                          </span>
                          <span className="num">25%</span>
                        </span>
                        <span className="num lb">31 200 / 126 000 zł</span>
                      </div>
                    </div>{" "}
                  </>
                )}{" "}
                {view === "flip" && (
                  <>
                    {" "}
                    <div className="sv fin fp">
                      <div className="fstats">
                        <div className="fsc a1">
                          <span className="fsl">Postęp remontu</span>
                          <span className="fsr">
                            <svg className="rg" viewBox="0 0 36 36" aria-hidden="true">
                              <circle className="rgt" cx="18" cy="18" r="15.9" />
                              <path
                                className="rgv"
                                d="M33.9 18A15.9 15.9 0 1 1 2.1 18A15.9 15.9 0 1 1 33.9 18"
                                pathLength="100"
                              />
                            </svg>
                            <span className="fsv num swap swf">
                              <span className="o">70%</span>
                              <span className="n">80%</span>
                            </span>
                          </span>
                        </div>
                        <div className="fsc a2">
                          <span className="fsl">Budżet remontu</span>
                          <span className="fsv num swap swc">
                            <span className="o">100 500 zł</span>
                            <span className="n">104 700 zł</span>
                          </span>
                          <span className="pb" style={{ flex: "none" }}>
                            <i className="d-r" style={{ width: "72%" }} />
                            <i className="bump bp3 d-r" />
                          </span>
                        </div>
                        <div className="fsc a3">
                          <span className="fsl">Finansowanie</span>
                          <span className="fsv">Anna, 40% zysku</span>
                          <span className="fsl num">Wkład 300 000 zł</span>
                        </div>
                      </div>
                      <div className="fsec">
                        <span>Etapy</span>
                        <span>1 z 3 ukończone</span>
                      </div>
                      <div className="frow">
                        <span className="lnm">
                          <i className="cdone">
                            <IconCheck width="10" height="10" strokeWidth="3" aria-hidden="true" />
                          </i>
                          Zakup nieruchomości
                        </span>
                        <span className="lpr">
                          <span className="pb">
                            <i className="d-z" style={{ width: "100%" }} />
                          </span>
                          <span className="num">100%</span>
                        </span>
                        <span className="av k" style={{ margin: "0" }}>
                          K
                        </span>
                      </div>
                      <div className="frow">
                        <span className="lnm">
                          <i className="ring" />
                          Remont
                        </span>
                        <span className="lpr">
                          <span className="pb">
                            <i className="d-r" style={{ width: "70%" }} />
                            <i className="bump bp4 d-r" />
                          </span>
                          <span className="num swap swf">
                            <span className="o">70%</span>
                            <span className="n">80%</span>
                          </span>
                        </span>
                        <span className="av p" style={{ margin: "0" }}>
                          P
                        </span>
                      </div>
                      <div className="fchk">
                        <span className="ck2 d">
                          <i>
                            <IconCheck width="9" height="9" strokeWidth="3.4" aria-hidden="true" />
                          </i>
                          Wyburzenia
                        </span>
                        <span className="ck2 d">
                          <i>
                            <IconCheck width="9" height="9" strokeWidth="3.4" aria-hidden="true" />
                          </i>
                          Elektryka
                        </span>
                        <span className="ck2 d">
                          <i>
                            <IconCheck width="9" height="9" strokeWidth="3.4" aria-hidden="true" />
                          </i>
                          Hydraulika
                        </span>
                        <span className="ck2 tk">
                          <i>
                            <IconCheck width="9" height="9" strokeWidth="3.4" aria-hidden="true" />
                          </i>
                          Gładzie
                        </span>
                        <span className="ck2">
                          <i />
                          Podłogi
                        </span>
                      </div>
                      <div className="frow">
                        <span className="lnm">
                          <i className="ring r-p" />
                          Sprzedaż
                        </span>
                        <span className="lpr">
                          <span className="pb">
                            <i className="d-s" style={{ width: "0%" }} />
                          </span>
                          <span className="num">0%</span>
                        </span>
                        <span className="av m" style={{ margin: "0" }}>
                          M
                        </span>
                      </div>
                      <div className="fsec">
                        <span>Koszty</span>
                        <span>Ostatnie</span>
                      </div>
                      <div className="crow2">
                        <span>Płytki, łazienka</span>
                        <span className="num">6 300 zł</span>
                        <span className="st st-s">Zapłacone</span>
                      </div>
                      <div className="crow2 newc">
                        <span>Gładzie, robocizna</span>
                        <span className="num">4 200 zł</span>
                        <span className="st st-a">
                          Faktura z <i className="ksg" />
                        </span>
                      </div>
                    </div>{" "}
                  </>
                )}{" "}
                {view === "board" && (
                  <>
                    {" "}
                    <div className="sv bd">
                      <div className="bcol">
                        <div className="bch">
                          <span className="st st-p">Planowane</span>
                          <span className="swap swb">
                            <span className="o">2</span>
                            <span className="n">1</span>
                          </span>
                        </div>
                        <div className="bcard bsrc">
                          <b>Wola 3/21</b>
                          <span className="lpr">
                            <span className="sg">
                              <i className="d-z" />
                              Zakup
                            </span>
                            <span className="pb">
                              <i className="d-z" style={{ width: "0%" }} />
                            </span>
                            <span className="num">0%</span>
                          </span>
                        </div>
                        <div className="bcard a2">
                          <b>Mokotów 45/8</b>
                          <span className="lpr">
                            <span className="sg">
                              <i className="d-z" />
                              Zakup
                            </span>
                            <span className="pb">
                              <i className="d-z" style={{ width: "0%" }} />
                            </span>
                            <span className="num">0%</span>
                          </span>
                        </div>
                      </div>
                      <div className="bcol">
                        <div className="bch">
                          <span className="st st-a">Aktywne</span>
                          <span className="swap swb">
                            <span className="o">3</span>
                            <span className="n">4</span>
                          </span>
                        </div>
                        <div className="bcard a1">
                          <b>Mokotów 12/3</b>
                          <span className="lpr">
                            <span className="sg">
                              <i className="d-r" />
                              Remont
                            </span>
                            <span className="pb">
                              <i className="d-r" style={{ width: "80%" }} />
                            </span>
                            <span className="num">80%</span>
                          </span>
                        </div>
                        <div className="bcard a2">
                          <b>Ursynów 8/12</b>
                          <span className="lpr">
                            <span className="sg">
                              <i className="d-s" />
                              Sprzedaż
                            </span>
                            <span className="pb">
                              <i className="d-s" style={{ width: "80%" }} />
                            </span>
                            <span className="num">80%</span>
                          </span>
                        </div>
                        <div className="bcard a3">
                          <b>Żoliborz 2/5</b>
                          <span className="lpr">
                            <span className="sg">
                              <i className="d-r" />
                              Remont
                            </span>
                            <span className="pb">
                              <i className="d-r" style={{ width: "20%" }} />
                            </span>
                            <span className="num">20%</span>
                          </span>
                        </div>
                        <div className="bcard bdst">
                          <b>Wola 3/21</b>
                          <span className="lpr">
                            <span className="sg">
                              <i className="d-z" />
                              Zakup
                            </span>
                            <span className="pb">
                              <i className="d-z" style={{ width: "0%" }} />
                            </span>
                            <span className="num">0%</span>
                          </span>
                        </div>
                      </div>
                      <div className="bcol">
                        <div className="bch">
                          <span className="st st-h">Wstrzymane</span>
                          <span>1</span>
                        </div>
                        <div className="bcard a3">
                          <b>Śródmieście 27/6</b>
                          <span className="lpr">
                            <span className="sg">
                              <i className="d-r" />
                              Remont
                            </span>
                            <span className="pb">
                              <i className="d-r" style={{ width: "25%" }} />
                            </span>
                            <span className="num">25%</span>
                          </span>
                        </div>
                      </div>
                    </div>{" "}
                  </>
                )}{" "}
                {view === "timeline" && (
                  <>
                    {" "}
                    <div className="sv tl">
                      <div className="tlh">
                        <span>Nazwa</span>
                        <div className="tlm">
                          <span>Wrzesień</span>
                          <span>Październik</span>
                          <span>Listopad</span>
                          <span>Grudzień</span>
                          <span>Styczeń</span>
                        </div>
                      </div>
                      <div className="tlr a1">
                        <span className="lnm">
                          <i className="ring" />
                          Mokotów 12/3<small className="lm2">48,5 m²</small>
                        </span>
                        <div className="tlt">
                          <i className="seg d-z" style={{ left: "0%", width: "1.5%" }} />
                          <i className="seg d-r" style={{ left: "2%", width: "71%" }} />
                          <i className="seg drag d-s" style={{ left: "73.5%", width: "19.5%" }} />
                          <i className="today" />
                        </div>
                      </div>
                      <div className="tlr a2">
                        <span className="lnm">
                          <i className="ring" />
                          Ursynów 8/12<small className="lm2">62 m²</small>
                        </span>
                        <div className="tlt">
                          <i className="seg d-r" style={{ left: "0%", width: "37.5%" }} />
                          <i className="seg d-s" style={{ left: "38%", width: "24%" }} />
                          <i className="today" />
                        </div>
                      </div>
                      <div className="tlr a3">
                        <span className="lnm">
                          <i className="ring" />
                          Żoliborz 2/5<small className="lm2">54 m²</small>
                        </span>
                        <div className="tlt">
                          <i className="seg d-z" style={{ left: "22%", width: "5.5%" }} />
                          <i className="seg d-r" style={{ left: "28%", width: "43.5%" }} />
                          <i className="seg d-s" style={{ left: "72%", width: "20%" }} />
                          <i className="today" />
                        </div>
                      </div>
                      <div className="tlr a4">
                        <span className="lnm">
                          <i className="ring" />
                          Wola 3/21<small className="lm2">66 m²</small>
                        </span>
                        <div className="tlt">
                          <i className="seg d-z" style={{ left: "50%", width: "5.5%" }} />
                          <i className="seg d-r" style={{ left: "56%", width: "40%" }} />
                          <i className="today" />
                        </div>
                      </div>
                      <div className="tlr a5">
                        <span className="lnm">
                          <i className="ring r-p" />
                          Mokotów 45/8<small className="lm2">37 m²</small>
                        </span>
                        <div className="tlt">
                          <i className="seg d-z" style={{ left: "58%", width: "5.5%" }} />
                          <i className="seg d-r" style={{ left: "64%", width: "34%" }} />
                          <i className="today" />
                        </div>
                      </div>
                      <div className="tlg">
                        <span className="sg">
                          <i className="d-z" />
                          Zakup
                        </span>
                        <span className="sg">
                          <i className="d-r" />
                          Remont
                        </span>
                        <span className="sg">
                          <i className="d-s" />
                          Sprzedaż
                        </span>
                        <span className="sg">
                          <i
                            style={{
                              background: "#ef4444",
                              width: "2px",
                              height: "12px",
                              borderRadius: "1px",
                            }}
                          />
                          Dziś
                        </span>
                      </div>
                    </div>{" "}
                  </>
                )}
              </div>
              <aside className="sside" aria-label="Aktualności">
                <div className="sshd">
                  <span>
                    <i>
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M8 9h8" />
                        <path d="M8 13h6" />
                        <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12" />
                      </svg>
                    </i>
                    Aktualności
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                    <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                    <path d="M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  </svg>
                </div>
                {view === "list" && (
                  <>
                    <div className="sfeed">
                      <div className="msg m1">
                        <span className="av k">M</span>
                        <div>
                          <b>Mateusz</b>
                          <small>09:12</small>
                          <p>
                            Klucze do <em>Mokotów 12/3</em> odebrane, ekipa wchodzi w poniedziałek.
                          </p>
                        </div>
                      </div>
                      <div className="ty ty1">
                        <span>
                          <i />
                          <i />
                          <i />
                        </span>
                        Piotr pisze...
                      </div>
                      <div className="msg m2">
                        <span className="av p">P</span>
                        <div>
                          <b>Piotr</b>
                          <small>16:40</small>
                          <p>Wyburzenia skończone, gruz wywieziony. Etap Remont na 70%.</p>
                          <div className="hph">
                            <span className="dth">
                              <svg
                                viewBox="0 0 60 60"
                                preserveAspectRatio="xMidYMid slice"
                                aria-hidden="true"
                              >
                                <rect width="60" height="60" fill="#efe9de" />
                                <rect y="45" width="60" height="15" fill="#b8a68b" />
                                <rect y="44" width="60" height="1.5" fill="#a08f76" />
                                <path
                                  d="M14 6v24h12M34 6v32M46 6v14h-8"
                                  stroke="#8d877c"
                                  strokeWidth="1.2"
                                  fill="none"
                                />
                                <circle cx="26" cy="30" r="2.2" fill="#8d877c" />
                                <circle cx="34" cy="38" r="2.2" fill="#8d877c" />
                                <circle cx="38" cy="20" r="2.2" fill="#8d877c" />
                              </svg>
                            </span>
                            <span className="dth">
                              <svg
                                viewBox="0 0 60 60"
                                preserveAspectRatio="xMidYMid slice"
                                aria-hidden="true"
                              >
                                <rect width="60" height="60" fill="#efe9de" />
                                <rect y="45" width="60" height="15" fill="#b8a68b" />
                                <rect y="44" width="60" height="1.5" fill="#a08f76" />
                                <path
                                  d="M12 6v20M48 6v20"
                                  stroke="#8d877c"
                                  strokeWidth="1.2"
                                  fill="none"
                                />
                                <rect
                                  x="22"
                                  y="14"
                                  width="18"
                                  height="22"
                                  rx="2"
                                  fill="#f8f5ef"
                                  stroke="#8d877c"
                                  strokeWidth="1.1"
                                />
                                <path d="M31 14v22" stroke="#8d877c" strokeWidth="1.1" />
                                <circle cx="12" cy="27" r="2.2" fill="#8d877c" />
                                <circle cx="48" cy="27" r="2.2" fill="#8d877c" />
                              </svg>
                            </span>
                            <span className="dmore">
                              <span className="dth">
                                <svg
                                  viewBox="0 0 60 60"
                                  preserveAspectRatio="xMidYMid slice"
                                  aria-hidden="true"
                                >
                                  <rect width="60" height="60" fill="#efe9de" />
                                  <rect y="45" width="60" height="15" fill="#b8a68b" />
                                  <rect y="44" width="60" height="1.5" fill="#a08f76" />
                                  <path
                                    d="M18 6v26h14"
                                    stroke="#4f8fd6"
                                    strokeWidth="1.6"
                                    fill="none"
                                  />
                                  <path
                                    d="M24 6v20h16v12"
                                    stroke="#d6705a"
                                    strokeWidth="1.6"
                                    fill="none"
                                  />
                                  <rect
                                    x="36"
                                    y="36"
                                    width="9"
                                    height="7"
                                    rx="1.5"
                                    fill="#8d877c"
                                  />
                                </svg>
                              </span>
                              <b>+2</b>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="ty ty2">
                        <span>
                          <i />
                          <i />
                          <i />
                        </span>
                        Marta pisze...
                      </div>
                      <div className="msg m3">
                        <span className="av m">M</span>
                        <div>
                          <b>Marta</b>
                          <small>17:05</small>
                          <p>
                            Jest rezerwacja na <em>Ursynów 8/12</em>. Zadatek wpłacony.
                          </p>
                        </div>
                      </div>
                      <div className="ty ty3">
                        <span>
                          <i />
                          <i />
                          <i />
                        </span>
                        Mateusz pisze...
                      </div>
                      <div className="msg m4">
                        <span className="av k">M</span>
                        <div>
                          <b>Mateusz</b>
                          <small>17:20</small>
                          <p>
                            Dodaję kolejny flip: <em>Mokotów 45/8</em>. Budżet remontu 105 000 zł.
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                {view === "flip" && (
                  <>
                    <div className="sfeed">
                      <div className="msg">
                        <span className="av p">P</span>
                        <div>
                          <b>Piotr</b>
                          <small>16:40</small>
                          <p>Wyburzenia skończone, gruz wywieziony. Etap Remont na 70%.</p>
                        </div>
                      </div>
                      <div className="msg">
                        <span className="av m">M</span>
                        <div>
                          <b>Marta</b>
                          <small>17:05</small>
                          <p>
                            Jest rezerwacja na <em>Ursynów 8/12</em>. Zadatek wpłacony.
                          </p>
                        </div>
                      </div>
                      <div className="msg">
                        <span className="av k">M</span>
                        <div>
                          <b>Mateusz</b>
                          <small>17:20</small>
                          <p>
                            Dodaję kolejny flip: <em>Mokotów 45/8</em>. Budżet remontu 105 000 zł.
                          </p>
                        </div>
                      </div>
                      <div className="msg m5 m5f">
                        <span className="av p">P</span>
                        <div>
                          <b>Piotr</b>
                          <small>17:26</small>
                          <p>
                            Gładzie na <em>Mokotów 12/3</em> skończone. Faktura od ekipy jest już w
                            kosztach.
                          </p>
                          <div className="hph">
                            <span className="dth">
                              <svg
                                viewBox="0 0 60 60"
                                preserveAspectRatio="xMidYMid slice"
                                aria-hidden="true"
                              >
                                <rect width="60" height="60" fill="#efe9de" />
                                <rect y="45" width="60" height="15" fill="#b8a68b" />
                                <rect y="44" width="60" height="1.5" fill="#a08f76" />
                                <path
                                  d="M14 6v24h12M34 6v32M46 6v14h-8"
                                  stroke="#8d877c"
                                  strokeWidth="1.2"
                                  fill="none"
                                />
                                <circle cx="26" cy="30" r="2.2" fill="#8d877c" />
                                <circle cx="34" cy="38" r="2.2" fill="#8d877c" />
                                <circle cx="38" cy="20" r="2.2" fill="#8d877c" />
                              </svg>
                            </span>
                            <span className="dth">
                              <svg
                                viewBox="0 0 60 60"
                                preserveAspectRatio="xMidYMid slice"
                                aria-hidden="true"
                              >
                                <rect width="60" height="60" fill="#efe9de" />
                                <rect y="45" width="60" height="15" fill="#b8a68b" />
                                <rect y="44" width="60" height="1.5" fill="#a08f76" />
                                <path
                                  d="M12 6v20M48 6v20"
                                  stroke="#8d877c"
                                  strokeWidth="1.2"
                                  fill="none"
                                />
                                <rect
                                  x="22"
                                  y="14"
                                  width="18"
                                  height="22"
                                  rx="2"
                                  fill="#f8f5ef"
                                  stroke="#8d877c"
                                  strokeWidth="1.1"
                                />
                                <path d="M31 14v22" stroke="#8d877c" strokeWidth="1.1" />
                                <circle cx="12" cy="27" r="2.2" fill="#8d877c" />
                                <circle cx="48" cy="27" r="2.2" fill="#8d877c" />
                              </svg>
                            </span>
                            <span className="dmore">
                              <span className="dth">
                                <svg
                                  viewBox="0 0 60 60"
                                  preserveAspectRatio="xMidYMid slice"
                                  aria-hidden="true"
                                >
                                  <rect width="60" height="60" fill="#efe9de" />
                                  <rect y="45" width="60" height="15" fill="#b8a68b" />
                                  <rect y="44" width="60" height="1.5" fill="#a08f76" />
                                  <path
                                    d="M18 6v26h14"
                                    stroke="#4f8fd6"
                                    strokeWidth="1.6"
                                    fill="none"
                                  />
                                  <path
                                    d="M24 6v20h16v12"
                                    stroke="#d6705a"
                                    strokeWidth="1.6"
                                    fill="none"
                                  />
                                  <rect
                                    x="36"
                                    y="36"
                                    width="9"
                                    height="7"
                                    rx="1.5"
                                    fill="#8d877c"
                                  />
                                </svg>
                              </span>
                              <b>+2</b>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                {view === "board" && (
                  <>
                    <div className="sfeed">
                      <div className="msg">
                        <span className="av m">M</span>
                        <div>
                          <b>Marta</b>
                          <small>17:05</small>
                          <p>
                            Jest rezerwacja na <em>Ursynów 8/12</em>. Zadatek wpłacony.
                          </p>
                        </div>
                      </div>
                      <div className="msg">
                        <span className="av k">M</span>
                        <div>
                          <b>Mateusz</b>
                          <small>17:20</small>
                          <p>
                            Dodaję kolejny flip: <em>Mokotów 45/8</em>. Budżet remontu 105 000 zł.
                          </p>
                        </div>
                      </div>
                      <div className="msg">
                        <span className="av p">P</span>
                        <div>
                          <b>Piotr</b>
                          <small>17:26</small>
                          <p>
                            Gładzie na <em>Mokotów 12/3</em> skończone. Faktura od ekipy jest już w
                            kosztach.
                          </p>
                        </div>
                      </div>
                      <div className="msg m5">
                        <span className="av k">M</span>
                        <div>
                          <b>Mateusz</b>
                          <small>17:31</small>
                          <p>
                            Akt podpisany. <em>Wola 3/21</em> przechodzi do Aktywnych.
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                {view === "timeline" && (
                  <>
                    <div className="sfeed">
                      <div className="msg">
                        <span className="av k">M</span>
                        <div>
                          <b>Mateusz</b>
                          <small>17:20</small>
                          <p>
                            Dodaję kolejny flip: <em>Mokotów 45/8</em>. Budżet remontu 105 000 zł.
                          </p>
                        </div>
                      </div>
                      <div className="msg">
                        <span className="av p">P</span>
                        <div>
                          <b>Piotr</b>
                          <small>17:26</small>
                          <p>
                            Gładzie na <em>Mokotów 12/3</em> skończone. Faktura od ekipy jest już w
                            kosztach.
                          </p>
                        </div>
                      </div>
                      <div className="msg">
                        <span className="av k">M</span>
                        <div>
                          <b>Mateusz</b>
                          <small>17:31</small>
                          <p>
                            Akt podpisany. <em>Wola 3/21</em> przechodzi do Aktywnych.
                          </p>
                        </div>
                      </div>
                      <div className="msg m5">
                        <span className="av m">M</span>
                        <div>
                          <b>Marta</b>
                          <small>17:44</small>
                          <p>
                            Przesuwam sprzedaż <em>Mokotów 12/3</em> na połowę stycznia.
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                <div className="scomp" aria-hidden="true">
                  Napisz aktualność...
                  <div>
                    <span>
                      <IconPlus width="15" height="15" strokeWidth="1.75" aria-hidden="true" />
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
                        <path d="M16 12v1.5a2.5 2.5 0 0 0 5 0v-1.5a9 9 0 1 0 -5.5 8.28" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                        <path d="M9 10l.01 0" />
                        <path d="M15 10l.01 0" />
                        <path d="M9.5 15a3.5 3.5 0 0 0 5 0" />
                      </svg>
                    </span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10 14l11 -11" />
                      <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />
                    </svg>
                  </div>
                </div>
              </aside>{" "}
              {view === "list" && (
                <>
                  {" "}
                  <div aria-hidden="true">
                    <div className="toast">
                      <IconCircleCheck width="15" height="15" aria-hidden="true" />
                      Dodano flip Mokotów 45/8
                    </div>
                    <div className="cur cl">
                      <i />
                      <IconCursor width="18" height="18" />
                      <span>Mateusz</span>
                    </div>
                  </div>{" "}
                </>
              )}{" "}
              {view === "flip" && (
                <>
                  {" "}
                  <div aria-hidden="true">
                    <div className="cur cf">
                      <i />
                      <i className="c2" />
                      <IconCursor width="18" height="18" />
                      <span>Piotr</span>
                    </div>
                  </div>{" "}
                </>
              )}{" "}
              {view === "board" && (
                <>
                  {" "}
                  <div aria-hidden="true">
                    <div className="bcard clone">
                      <b>Wola 3/21</b>
                      <span className="lpr">
                        <span className="sg">
                          <i className="d-z" />
                          Zakup
                        </span>
                        <span className="pb">
                          <i className="d-z" style={{ width: "0%" }} />
                        </span>
                        <span className="num">0%</span>
                      </span>
                    </div>
                    <div className="cur cb">
                      <i />
                      <IconCursor width="18" height="18" />
                      <span>Mateusz</span>
                    </div>
                  </div>{" "}
                </>
              )}{" "}
              {view === "timeline" && (
                <>
                  {" "}
                  <div aria-hidden="true">
                    <div className="tip">Sprzedaż do 14 sty</div>
                    <div className="cur ct">
                      <i />
                      <IconCursor width="18" height="18" />
                      <span>Marta</span>
                    </div>
                  </div>{" "}
                </>
              )}{" "}
              <div className="cur cx1" aria-hidden="true">
                <IconCursor width="18" height="18" />
                <span>Karolina</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
