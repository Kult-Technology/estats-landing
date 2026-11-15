import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";

import { flag, prefersReducedMotion } from "../../lib/ui";
import { IconEye, IconPercentage, IconUsers } from "../icons";

const TABS = [
  { label: "Flipperzy" },
  { label: "Inwestorzy" },
  { label: "Biura nieruchomości", soon: true },
  { label: "Deweloperzy", soon: true },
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
            Skrojony na miarę Twojej pracy
          </h2>
          <p className="sub" data-rv="2">
            Flipy, inwestycje, pośrednictwo czy deweloperka - wybierz, czym się zajmujesz.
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
          <div className="rpn" data-on={flag(role === 0)} aria-hidden={role !== 0}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "18px",
              }}
            >
              <h3 className="rpt">
                Prowadź więcej flipów, <span className="g">bez chaosu</span>
              </h3>
              <p className="rpp">
                Kapitał, budżety i terminy wszystkich flipów w jednym przeglądzie.
              </p>
              <div className="rep">
                <span className="eb">Zastępuje</span>
                <span className="mp">Arkusze</span>
                <span className="mp">Komunikatory</span>
                <span className="mp">Segregatory</span>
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
              <img className="robj" src="/img/products/flipy.webp" alt="" />
              <div className="rr">
                <span className="ico i-b">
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
                    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                    <path d="M13.41 10.59l2.59 -2.59" />
                    <path d="M7 12a5 5 0 0 1 5 -5" />
                  </svg>
                </span>
                Przegląd pokazuje kapitał, zysk i prognozę
              </div>
              <div className="rr">
                <span className="ico i-v">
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
                    <path d="M10 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                    <path d="M10 20h-6" />
                    <path d="M14 20h6" />
                    <path d="M12 15l-2 -2h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-3l-2 2" />
                  </svg>
                </span>
                Oś czasu planuje sprzedaże i wolny kapitał
              </div>
              <div className="rr">
                <span className="ico i-g">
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
                    <path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" />
                    <path d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2" />
                    <path d="M14 11h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5" />
                    <path d="M12 17v1m0 -8v1" />
                  </svg>
                </span>
                Budżet pilnuje kosztów każdego remontu
              </div>
              <div className="rr">
                <span className="ico i-k">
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
                    <path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3" />
                    <path d="M11 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                    <path d="M12 12l0 2.5" />
                  </svg>
                </span>
                Role decydują, kto co widzi
              </div>
            </div>
          </div>
          <div className="rpn" data-on={flag(role === 1)} aria-hidden={role !== 1}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "18px",
              }}
            >
              <h3 className="rpt">
                Każda złotówka, <span className="g">czarno na białym</span>
              </h3>
              <p className="rpp">
                Estats Inwestor pokazuje Twoje inwestycje, zysk i kapitał we wszystkich
                przestrzeniach, w których finansujesz flipy.
              </p>
              <div className="rep">
                <span className="eb">Zastępuje</span>
                <span className="mp">Arkusze</span>
                <span className="mp">Raporty w mailach</span>
                <span className="mp">Telefony z pytaniami</span>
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
              <img className="robj" src="/img/products/inwestor.webp" alt="" />
              <div className="rr">
                <span className="ico i-k">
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
                    <path d="M4 19l16 0" />
                    <path d="M4 15l4 -6l4 2l4 -5l4 4" />
                  </svg>
                </span>
                Przegląd: zysk zrealizowany i kapitał, który pracuje
              </div>
              <div className="rr">
                <span className="ico i-b">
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
                    <path d="M11.795 21h-6.795a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4" />
                    <path d="M14 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
                    <path d="M15 3v4" />
                    <path d="M7 3v4" />
                    <path d="M3 11h16" />
                    <path d="M18 16.496v1.504l1 1" />
                  </svg>
                </span>
                Kalendarz: wpłaty i wypłaty z terminami
              </div>
              <div className="rr">
                <span className="ico i-v">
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
                    <path d="M9 3h3l2 2h5a2 2 0 0 1 2 2v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" />
                    <path d="M17 16v2a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2h2" />
                  </svg>
                </span>
                Własny Dysk i Zadania
              </div>
              <div className="rr">
                <span className="ico i-g">
                  <IconEye width="20" height="20" strokeWidth="1.6" aria-hidden="true" />
                </span>
                Tylko Twoje liczby. Nigdy cudze
              </div>
            </div>
          </div>
          <div className="rpn" data-on={flag(role === 2)} aria-hidden={role !== 2}>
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
                Sprzedawaj szybciej, <span className="g">całym zespołem</span>
              </h3>
              <p className="rpp">
                Klienci, prezentacje, rezerwacje i prowizje w jednym miejscu - dla biura
                nieruchomości i każdego sprzedawcy.
              </p>
              <div className="rep">
                <span className="eb">Zastępuje</span>
                <span className="mp">CRM w arkuszu</span>
                <span className="mp">Kalendarze</span>
                <span className="mp">Tabele prowizji</span>
              </div>
              <Link
                className="btn btn-sm"
                to="/waitlista"
                style={{ minHeight: "40px", padding: "0 16px" }}
              >
                Dołącz do listy oczekujących
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <img className="robj" src="/img/products/agencja.webp" alt="" />
              <div className="rr">
                <span className="ico i-o">
                  <IconUsers width="20" height="20" aria-hidden="true" />
                </span>
                Klienci ze statusem i kalendarzem prezentacji
              </div>
              <div className="rr">
                <span className="ico i-v">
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
                    <path d="M3 17c3.333 -3.333 5 -6 5 -8c0 -3 -1 -3 -2 -3s-2.032 1.085 -2 3c.034 2.048 1.658 4.877 2.5 6c1.5 2 2.5 2.5 3.5 1l2 -3c.333 2.667 1.333 4 3 4c.53 0 2.639 -2 3 -2c.517 0 1.517 .667 3 2" />
                  </svg>
                </span>
                Rezerwacje, zadatki i terminy aktów
              </div>
              <div className="rr">
                <span className="ico i-g">
                  <IconPercentage width="20" height="20" aria-hidden="true" />
                </span>
                Prowizje policzone dla każdego sprzedawcy
              </div>
              <div className="rr">
                <span className="ico i-b">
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
                    <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                    <path d="M12 7a5 5 0 1 0 5 5" />
                    <path d="M13 3.055a9 9 0 1 0 7.941 7.945" />
                    <path d="M15 6v3h3l3 -3h-3v-3l-3 3" />
                    <path d="M15 9l-3 3" />
                  </svg>
                </span>
                Cele, wyniki i ranking sprzedawców
              </div>
            </div>
          </div>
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
                Przestrzeń dla deweloperów i firm, które wykańczają wiele lokali naraz, będzie
                dostępna już niedługo.
              </p>
              <Link
                className="btn btn-sm"
                to="/waitlista"
                style={{ minHeight: "40px", padding: "0 16px" }}
              >
                Dołącz do listy oczekujących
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
