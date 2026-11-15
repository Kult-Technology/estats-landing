import { Link } from "@tanstack/react-router";

import {
  IconCalendarDue,
  IconChartLine,
  IconCheckbox,
  IconChevronDown,
  IconCircleCheck,
  IconCoins,
  IconCoinsGrowth,
  IconDeviceMobile,
  IconDoor,
  IconFolder,
  IconHome,
  IconPlus,
  IconProductFlips,
  IconSearch,
  IconUsers,
  IconWorld,
} from "../icons";
import { IosStatusBar, IosTabBar } from "./ios";

export function Closing() {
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
          <h2 className="ctah" data-rv="1" style={{ maxWidth: "1000px" }}>
            Zacznij skalować flipy już dziś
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
            Rejestracja rusza wkrótce. Dołącz do listy oczekujących - zaproszenie przyjdzie
            e-mailem.
          </p>
          <div data-rv="3">
            <Link className="btn btn-w" to="/waitlista">
              Dołącz do listy
            </Link>
          </div>
          <span className="cnote" style={{ textAlign: "center", flexDirection: "row", gap: "6px" }}>
            <span>Darmowy plan na zawsze.</span>
            <span>Bez karty.</span>
          </span>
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
            <div className="cwi">
              <div className="cwt">
                <span className="dws lt">
                  <i>F</i>Flip Invest
                  <IconChevronDown width="12" height="12" strokeWidth="2.2" aria-hidden="true" />
                </span>
                <span className="cws">
                  <IconSearch width="14" height="14" strokeWidth="1.8" aria-hidden="true" />
                  Szukaj<kbd>⌘K</kbd>
                </span>
                <span className="cwa">
                  <IconCircleCheck width="16" height="16" strokeWidth="1.7" aria-hidden="true" />
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" />
                    <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
                  </svg>
                  <span className="avi a-kk">KK</span>
                </span>
              </div>
              <div className="cwrail">
                <span className="slogo">
                  <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                </span>
                <span className="on">
                  <i>
                    <IconProductFlips width="18" height="18" aria-hidden="true" />
                  </i>
                  Flipy
                </span>
                <span>
                  <i>
                    <IconDoor width="18" height="18" aria-hidden="true" />
                  </i>
                  Agencja
                </span>
                <span>
                  <i>
                    <IconCoinsGrowth width="18" height="18" aria-hidden="true" />
                  </i>
                  Inwestor
                </span>
                <span>
                  <i>
                    <IconCheckbox width="18" height="18" strokeWidth="1.8" aria-hidden="true" />
                  </i>
                  Zadania
                </span>
                <span>
                  <i>
                    <IconFolder width="18" height="18" strokeWidth="1.8" aria-hidden="true" />
                  </i>
                  Dysk
                </span>
              </div>
              <div className="cwside">
                <span className="cwsh">
                  <b>Flipy</b>
                  <IconPlus width="14" height="14" strokeWidth="2" aria-hidden="true" />
                </span>
                <span className="cwl">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
                    <path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
                    <path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
                    <path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
                  </svg>
                  Przegląd
                </span>
                <span className="cwl on">
                  <IconHome width="15" height="15" strokeWidth="1.7" aria-hidden="true" />
                  Flipy<em>6</em>
                </span>
                <span className="cwl">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8 9l5 5v7h-5v-4m0 4h-5v-7l5 -5m1 1v-6a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v17h-8" />
                    <path d="M13 7l0 .01" />
                    <path d="M17 7l0 .01" />
                    <path d="M17 11l0 .01" />
                    <path d="M17 15l0 .01" />
                  </svg>
                  Inwestycje<em>2</em>
                </span>
                <span className="cwl">
                  <i className="ksg" />
                  Faktury<em className="hot">3</em>
                </span>
                <span className="cwl">
                  <IconCalendarDue width="15" height="15" strokeWidth="1.7" aria-hidden="true" />
                  Kalendarz
                </span>
                <span className="cwl">
                  <IconUsers width="15" height="15" strokeWidth="1.7" aria-hidden="true" />
                  Klienci
                </span>
                <span className="cwc">
                  <IconChevronDown width="11" height="11" strokeWidth="2.4" aria-hidden="true" />
                  Firmy
                </span>
                <span className="cwl">
                  <i className="cwf">F</i>Flip Invest
                </span>
                <span className="cwl">
                  <i className="cwf f2">N</i>Nowa Praga
                </span>
              </div>
              <div className="cwmain">
                <div className="cwh">
                  <span className="ptile t-f">
                    <IconProductFlips width="14" height="14" aria-hidden="true" />
                  </span>
                  <b>Flipy</b>
                  <span className="cwtb">
                    <span className="cwb">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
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
                    <span className="cwb">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227" />
                      </svg>
                      Filtr
                    </span>
                    <span className="cwb pri">
                      <IconPlus width="13" height="13" strokeWidth="2.4" aria-hidden="true" />
                      Flip
                    </span>
                  </span>
                </div>
                <div className="cwvs">
                  <span className="cwv on">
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
                  </span>
                  <span className="cwv">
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
                  </span>
                  <span className="cwv">
                    <IconChartLine width="14" height="14" aria-hidden="true" />
                    Oś czasu
                  </span>
                  <span className="cwv add">
                    <IconPlus width="13" height="13" strokeWidth="2" aria-hidden="true" />
                    Widok
                  </span>
                </div>
                <div className="cwth">
                  <span>Flip</span>
                  <span>Etapy</span>
                  <span>Koniec remontu</span>
                  <span>Zespół</span>
                </div>
                <div className="cwg">
                  <IconChevronDown width="12" height="12" strokeWidth="2.2" aria-hidden="true" />
                  <span className="spl s-a">Aktywne</span>
                  <small>4</small>
                </div>
                <div className="cwr">
                  <span className="cwn">
                    <i className="de">
                      <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    </i>
                    <b>Mokotów 12/3</b>
                    <small>48,5 m²</small>
                  </span>
                  <span className="cwe">
                    <b>70%</b>
                    <span className="mvbar">
                      <i style={{ width: "70%" }} />
                    </span>
                  </span>
                  <span className="cwd">06.11.2026</span>
                  <span className="cwz">
                    <i className="avi a-pz">PZ</i>
                    <i className="avi a-km">KM</i>
                  </span>
                </div>
                <div className="cwr">
                  <span className="cwn">
                    <i className="de">
                      <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    </i>
                    <b>Ursynów 8/12</b>
                    <small>62 m²</small>
                  </span>
                  <span className="cwe">
                    <b>80%</b>
                    <span className="mvbar">
                      <i style={{ width: "80%" }} />
                    </span>
                  </span>
                  <span className="cwd">30.11.2026</span>
                  <span className="cwz">
                    <i className="avi a-mk">MK</i>
                  </span>
                </div>
                <div className="cwr">
                  <span className="cwn">
                    <i className="de">
                      <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    </i>
                    <b>Żoliborz 2/5</b>
                    <small>54 m²</small>
                  </span>
                  <span className="cwe">
                    <b>20%</b>
                    <span className="mvbar">
                      <i style={{ width: "20%" }} />
                    </span>
                  </span>
                  <span className="cwd">14.12.2026</span>
                  <span className="cwz">
                    <i className="avi a-pz">PZ</i>
                  </span>
                </div>
                <div className="cwr">
                  <span className="cwn">
                    <i className="de">
                      <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    </i>
                    <b>Ochota 14/2</b>
                    <small>41,2 m²</small>
                  </span>
                  <span className="cwe">
                    <b>85%</b>
                    <span className="mvbar">
                      <i style={{ width: "85%" }} />
                    </span>
                  </span>
                  <span className="cwd late">10.10.2026</span>
                  <span className="cwz">
                    <i className="avi a-kk">KK</i>
                    <i className="avi a-pz">PZ</i>
                  </span>
                </div>
                <div className="cwadd">
                  <IconPlus width="13" height="13" strokeWidth="2" aria-hidden="true" />
                  Dodaj flipa
                </div>
                <div className="cwg">
                  <IconChevronDown width="12" height="12" strokeWidth="2.2" aria-hidden="true" />
                  <span className="spl s-p">Planowane</span>
                  <small>2</small>
                </div>
                <div className="cwr">
                  <span className="cwn">
                    <i className="de">
                      <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    </i>
                    <b>Mokotów 45/8</b>
                    <small>37 m²</small>
                  </span>
                  <span className="cwe">
                    <b>0%</b>
                    <span className="mvbar">
                      <i style={{ width: "0%" }} />
                    </span>
                  </span>
                  <span className="cwd">20.02.2027</span>
                  <span className="cwz">
                    <i className="avi a-kk">KK</i>
                  </span>
                </div>
                <div className="cwr">
                  <span className="cwn">
                    <i className="de">
                      <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    </i>
                    <b>Wola 3/21</b>
                    <small>66 m²</small>
                  </span>
                  <span className="cwe">
                    <b>0%</b>
                    <span className="mvbar">
                      <i style={{ width: "0%" }} />
                    </span>
                  </span>
                  <span className="cwd">15.03.2027</span>
                  <span className="cwz">
                    <i className="avi a-kk">KK</i>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="dev dev3" data-par="0.30">
            <div className="devs dk lqs">
              <div className="lqc">
                <div className="mqd">
                  <span className="mqdt">Przegląd</span>
                  <div className="mqhero">
                    <span className="mqhl">Kapitał we flipach</span>
                    <span className="mqhv">
                      1,24<em>mln zł</em>
                    </span>
                    <span className="mqhs">z 1,84 mln zł</span>
                    <svg
                      className="mqsp"
                      viewBox="0 0 240 64"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="mqg2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#fff" stopOpacity=".34" />
                          <stop offset="1" stopColor="#fff" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 50 C30 46 44 30 70 34 S112 52 138 36 S186 8 208 16 S232 12 240 6 V64 H0 Z"
                        fill="url(#mqg2)"
                      />
                      <path
                        d="M0 50 C30 46 44 30 70 34 S112 52 138 36 S186 8 208 16 S232 12 240 6"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                  <div className="mq2">
                    <span className="mqm">
                      <i>Prognoza zysku</i>
                      <b className="up">
                        +268<em>tys. zł</em>
                      </b>
                    </span>
                    <span className="mqm">
                      <i>Aktywne</i>
                      <b>3</b>
                    </span>
                  </div>
                  <span className="mqsh">
                    Moja praca<i>6</i>
                  </span>
                  <div className="dtk">
                    <span className="dti g">
                      <IconCoins width="14" height="14" aria-hidden="true" />
                    </span>
                    <span>
                      <b>Wpłata kapitału</b>Mokotów 12/3
                    </span>
                    <span className="dtr">dziś</span>
                  </div>
                  <div className="dtk">
                    <span className="dti o">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                        <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2" />
                        <path d="M9 7l1 0" />
                        <path d="M9 13l6 0" />
                        <path d="M13 17l2 0" />
                      </svg>
                    </span>
                    <span>
                      <b>Faktura do zapłaty</b>Żoliborz 2/5
                    </span>
                    <span className="dtr">dziś</span>
                  </div>
                  <div className="dtk">
                    <span className="dti b" />
                    <span>
                      <b>Zamówić płytki</b>Mokotów 12/3
                    </span>
                    <span className="dtr">
                      <em>11.10</em>
                    </span>
                  </div>
                  <div className="dtk">
                    <span className="dti b" />
                    <span>
                      <b>Odbiór elektryki</b>Żoliborz 2/5
                    </span>
                    <span className="dtr">15.10</span>
                  </div>
                </div>
              </div>
              <IosStatusBar size="sm" />
              <div className="lqn">
                <span className="lq lqw dws">
                  <i>F</i>Flip Invest
                  <IconChevronDown width="12" height="12" strokeWidth="2.2" aria-hidden="true" />
                </span>
                <span className="lqr">
                  <span className="lq lqb">
                    <IconSearch width="15" height="15" aria-hidden="true" />
                  </span>
                  <span className="avi a-kk">KK</span>
                </span>
              </div>
              <span className="lqf" />
              <IosTabBar />
              <span className="lq lqa">
                <IconPlus width="20" height="20" strokeWidth="2.4" aria-hidden="true" />
              </span>
              <i className="lqi" />
            </div>
            <img loading="lazy" decoding="async" src="/img/about/journey-app.webp" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
