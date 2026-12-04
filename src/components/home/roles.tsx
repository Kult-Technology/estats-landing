import { Link } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type ReactNode,
} from "react";

import { nb } from "../../lib/text";
import { flag, prefersReducedMotion } from "../../lib/ui";
import { IconEye, IconUsers } from "../icons";

const TABS = [
  { label: "Flipperzy" },
  { label: "Inwestorzy" },
  { label: "Biura nieruchomości" },
  { label: "Deweloperzy", soon: true },
];

const glyph = (...paths: string[]) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {paths.map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
);

type Panel = {
  title: string;
  grey: string;
  text: string;
  // The tools the audience leaves behind, drawn with their logos as ClickUp's "Replaces" row
  replaces: { name: string; logo: string }[];
  rows: { icon: ReactNode; text: string }[];
  img: string;
};

// What each audience gains, said as the result and not as the feature. Facts checked in the app: the profit
// forecast follows every cost, Oś czasu plans sales and free capital, a KSeF invoice is taken with one
// "Przyjmij", an investor sees flips from every workspace that funds them, Agencja counts commissions
const PANELS: Panel[] = [
  {
    title: "Każdy flip",
    grey: "z większym zyskiem",
    text: "Widzisz, gdzie remont zjada marżę, zanim będzie za późno. Prognoza zysku zmienia się z każdym kosztem.",
    replaces: [
      { name: "Excel", logo: "excel" },
      { name: "WhatsApp", logo: "whatsapp" },
      { name: "Dysk Google", logo: "google-drive" },
    ],
    rows: [
      {
        icon: glyph(
          "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
          "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
          "M13.41 10.59l2.59 -2.59",
          "M7 12a5 5 0 0 1 5 -5",
        ),
        text: "Znasz zysk, zanim sprzedasz",
      },
      {
        icon: glyph(
          "M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2",
          "M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2",
          "M14 11h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5",
          "M12 17v1m0 -8v1",
        ),
        text: "Przekroczony budżet widzisz od razu",
      },
      {
        icon: glyph(
          "M10 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
          "M10 20h-6",
          "M14 20h6",
          "M12 15l-2 -2h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-3l-2 2",
        ),
        text: "Wiesz, kiedy odzyskasz kapitał",
      },
      {
        icon: glyph(
          "M14 3v4a1 1 0 0 0 1 1h4",
          "M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z",
          "M9 7l1 0",
          "M9 13l6 0",
          "M13 17l2 0",
        ),
        text: "Faktury z KSeF przypisujesz jednym kliknięciem",
      },
    ],
    img: "flipy",
  },
  {
    title: "Wiesz, ile zarabiają",
    grey: "Twoje pieniądze",
    text: "Wszystkie flipy, które finansujesz, masz w jednym miejscu. Zysk, wypłaty i postęp remontu sprawdzasz bez dzwonienia do flippera.",
    replaces: [
      { name: "Excel", logo: "excel" },
      { name: "Gmail", logo: "gmail" },
      { name: "WhatsApp", logo: "whatsapp" },
    ],
    rows: [
      { icon: glyph("M4 19l16 0", "M4 15l4 -6l4 2l4 -5l4 4"), text: "Zysk z każdej inwestycji" },
      {
        icon: glyph(
          "M11.795 21h-6.795a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4",
          "M14 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
          "M15 3v4",
          "M7 3v4",
          "M3 11h16",
          "M18 16.496v1.504l1 1",
        ),
        text: "Terminy wypłat w kalendarzu",
      },
      {
        icon: glyph(
          "M15 8h.01",
          "M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z",
          "M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5",
          "M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3",
        ),
        text: "Postęp remontu na zdjęciach",
      },
      {
        icon: <IconEye width="20" height="20" strokeWidth="1.6" aria-hidden="true" />,
        text: "Flipy od wielu flipperów w jednym miejscu",
      },
    ],
    img: "inwestor",
  },
  {
    title: "Więcej transakcji",
    grey: "z tym samym zespołem",
    text: "Żaden klient i żaden termin aktu nie umyka. Prowizje liczą się same, a Ty widzisz, kto sprzedaje najwięcej.",
    replaces: [
      { name: "Excel", logo: "excel" },
      { name: "Kalendarz Google", logo: "google-calendar" },
      { name: "WhatsApp", logo: "whatsapp" },
    ],
    rows: [
      {
        icon: <IconUsers width="20" height="20" aria-hidden="true" />,
        text: "Każdy klient ze statusem",
      },
      {
        icon: glyph(
          "M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z",
          "M16 3v4",
          "M8 3v4",
          "M4 11h16",
          "M8 15h2v2h-2z",
        ),
        text: "Prezentacje w jednym kalendarzu",
      },
      {
        icon: glyph(
          "M3 17c3.333 -3.333 5 -6 5 -8c0 -3 -1 -3 -2 -3s-2.032 1.085 -2 3c.034 2.048 1.658 4.877 2.5 6c1.5 2 2.5 2.5 3.5 1l2 -3c.333 2.667 1.333 4 3 4c.53 0 2.639 -2 3 -2c.517 0 1.517 .667 3 2",
        ),
        text: "Zadatki i akty bez przegapionych terminów",
      },
      {
        icon: glyph(
          "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
          "M12 7a5 5 0 1 0 5 5",
          "M13 3.055a9 9 0 1 0 7.941 7.945",
          "M15 6v3h3l3 -3h-3v-3l-3 3",
          "M15 9l-3 3",
        ),
        text: "Ranking, który motywuje sprzedawców",
      },
    ],
    img: "agencja",
  },
];

// How long an audience stays before the next one takes its place, in ms: the length of the bar
// filling under its tab
const ROLE_DURATION = 7000;

// The audiences walk by themselves, as ClickUp's tabbed showcases do: the bar under the open tab
// fills, and when it is full the next audience opens. A tab picked by hand opens with an empty bar
// and the walk goes on from there. The bar stands still while the section is off screen and while
// the pointer or the caret is on the panel being read; under reduced motion it never runs.
export function Roles() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState(0);
  // Every opening starts its bar afresh, the same tab picked again included
  const [run, setRun] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.3,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // On a phone the tabs are one row that scrolls sideways: the open tab is brought to its middle, so the
  // walk never moves on to a tab out of sight. Only the row scrolls, never the page.
  useEffect(() => {
    const list = tabsRef.current;
    const tab = list?.children[role];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const box = list.getBoundingClientRect();
    const r = tab.getBoundingClientRect();
    list.scrollTo({
      left: list.scrollLeft + r.left - box.left - (box.width - r.width) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [role]);

  const open = (next: number) => {
    setRole(next);
    setRun((n) => n + 1);
  };

  const release = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
  };

  return (
    <section
      id="role"
      ref={sectionRef}
      style={{ padding: "110px 0 150px", scrollMarginTop: "60px" }}
    >
      <div className="w">
        <div
          style={{
            maxWidth: "760px",
            margin: "0 auto 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            textAlign: "center",
          }}
        >
          <h2 className="h2" data-rv="1">
            Dla każdego, kto zarabia na nieruchomościach
          </h2>
          <p className="sub" data-rv="2">
            Wybierz swoją rolę i&nbsp;zobacz, co zyskasz.
          </p>
          <div
            ref={tabsRef}
            className="rtabs"
            data-es-tabs="1"
            data-rv="3"
            data-paused={flag(held || !onScreen)}
            style={{ "--rd": `${ROLE_DURATION}ms` } as CSSProperties}
          >
            {TABS.map((tab, i) => (
              <button
                key={tab.label}
                type="button"
                className="rt"
                data-on={flag(role === i)}
                aria-pressed={role === i}
                onClick={() => open(i)}
              >
                {tab.label}
                {tab.soon && <span className="tag">Wkrótce</span>}
                {role === i && (
                  <i
                    key={run}
                    className="rtp"
                    aria-hidden="true"
                    onAnimationEnd={() => open((i + 1) % TABS.length)}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
        <div
          className="rstack"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={release}
        >
          {PANELS.map((panel, i) => (
            <div
              key={panel.img}
              className="rpn"
              data-on={flag(role === i)}
              aria-hidden={role !== i}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "18px",
                }}
              >
                <h3 className="rpt">
                  {nb(panel.title)} <span className="g">{nb(panel.grey)}</span>
                </h3>
                <p className="rpp">{nb(panel.text)}</p>
                <div className="rep">
                  <span className="eb">Zastępuje</span>
                  {panel.replaces.map((app) => (
                    <span key={app.name} className="mp">
                      <img src={`/img/logos/${app.logo}.svg`} alt="" width={14} height={14} />
                      {app.name}
                    </span>
                  ))}
                </div>
                <Link
                  className="btn btn-sm"
                  to="/waitlista"
                  style={{ minHeight: "40px", padding: "0 16px" }}
                >
                  Zacznij
                </Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <img className="robj" src={`/img/products/${panel.img}.webp`} alt="" />
                {panel.rows.map((row) => (
                  <div key={row.text} className="rr">
                    <span className="ico i-b">{row.icon}</span>
                    {row.text}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="rpn" data-on={flag(role === 3)} aria-hidden={role !== 3}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "18px",
              }}
            >
              <span className="tag">Wkrótce</span>
              <h3 className="rpt">
                Estats Deweloper, <span className="g">lokal po lokalu</span>
              </h3>
              <p className="rpp">
                Wkrótce udostępnimy Estats deweloperom i&nbsp;firmom, które wykańczają wiele lokali
                naraz.
              </p>
              <Link
                className="btn btn-sm"
                to="/waitlista"
                style={{ minHeight: "40px", padding: "0 16px" }}
              >
                Zacznij
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <img className="robj" src="/img/products/deweloper.webp" alt="" />
              <div className="soonc">
                <span className="eb">Już niedługo</span>
                <span>
                  Zostaw e-mail na liście oczekujących. Zaproszenie przyjdzie, gdy Estats dla
                  deweloperów będzie gotowy.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
