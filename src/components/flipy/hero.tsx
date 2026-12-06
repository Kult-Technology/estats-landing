import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { useAutoAdvance } from "../../hooks/use-auto-advance";
import { flag, inView } from "../../lib/ui";
import { HoverRing } from "../hover-ring";
import { AppWindow, GCheck, GHome, KsefMark, type TabId } from "./shared";
import { CostsView, FinancingView, InvoicesView, StagesView, SummaryView } from "./views";

const VIEWS: { id: TabId; label: string }[] = [
  { id: "summary", label: "Podsumowanie" },
  { id: "stages", label: "Etapy" },
  { id: "costs", label: "Koszty" },
  { id: "invoices", label: "Faktury" },
  { id: "financing", label: "Finansowanie" },
];
const VIEW_LENGTH = 6000;

function View({ id }: { id: TabId }) {
  if (id === "stages") return <StagesView />;
  if (id === "costs") return <CostsView />;
  if (id === "invoices") return <InvoicesView />;
  if (id === "financing") return <FinancingView />;
  return <SummaryView />;
}

// ClickUp's Artifacts hero: the headline, one button, a row of views that walks by itself while it is on
// screen (one picked by hand holds for 14 s) and the app under it, with a glowing bar over its foot. Here
// the bar is an invoice KSeF just brought in, with the flip and cost Estats proposes for it.
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const segRef = useRef<HTMLDivElement>(null);
  const [view, pick] = useAutoAdvance({
    count: VIEWS.length,
    duration: VIEW_LENGTH,
    active: () => inView(ref.current, 0.95),
    resumeAfter: 14000,
    onProgress: (p) => segRef.current?.style.setProperty("--p", p.toFixed(3)),
  });

  // On a phone the row of views is wider than the screen: the one playing slides to its middle
  useEffect(() => {
    const seg = segRef.current;
    const on = seg?.children[view] as HTMLElement | undefined;
    if (!seg || !on || seg.scrollWidth <= seg.clientWidth) return;
    seg.scrollTo({
      left: on.offsetLeft - (seg.clientWidth - on.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [view]);

  return (
    <section className="fy-hero" ref={ref}>
      <div className="fy-w">
        <h1 className="fy-h1">
          <span className="hfade">
            Flipy nieruchomości.<span>Cały flip w&nbsp;jednej aplikacji.</span>
          </span>
        </h1>
        <p className="fy-lede">
          Zarządzanie flipami nieruchomości od&nbsp;zakupu po&nbsp;sprzedaż.
        </p>
        <Link className="fy-btn" data-k="white" to="/waitlista">
          <HoverRing />
          Zacznij. ZA DARMO
        </Link>
      </div>
      <div className="fy-seg" ref={segRef} role="tablist" aria-label="Widoki flipa">
        {VIEWS.map((v, i) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={view === i}
            data-on={flag(view === i)}
            onClick={() => pick(i)}
          >
            <i className="fy-ring" aria-hidden="true" />
            {v.label}
          </button>
        ))}
      </div>
      <div className="fy-stage" data-rv="1">
        <AppWindow
          tab={VIEWS[view].id}
          hint={
            <>
              Odbiór łazienki <b>za 2 h</b>
            </>
          }
          face="anna"
          width={1080}
          height={612}
        >
          <div className="fy-views">
            {VIEWS.map((v, i) => (
              <div key={v.id} className="fy-view" data-on={flag(view === i)}>
                <View id={v.id} />
              </div>
            ))}
          </div>
        </AppWindow>
        <div className="fy-prompt">
          <div className="fy-prompt-in">
            <p>
              <KsefMark />
              Nowa faktura od Leroy&nbsp;Merlin&nbsp;Polska na 860,00&nbsp;zł.
            </p>
            <div className="fy-prompt-row">
              <span className="fy-chip">
                <GHome width="13" />
                Mokotów 12/3 / Łazienka · oświetlenie
              </span>
              <span className="fy-prompt-ok">
                <GCheck width="14" />
                Zostanie 740 zł z budżetu łazienki
              </span>
              <span className="fy-send">Zatwierdź</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const MARKS = [
  { src: "excel", name: "Excel" },
  { src: "whatsapp", name: "WhatsApp" },
  { src: "gmail", name: "Gmail" },
  { src: "google-drive", name: "Dysk Google" },
  { src: "trello", name: "Trello" },
  { src: "google-calendar", name: "Kalendarz Google" },
];

// Where ClickUp lists its customers: the apps a flip is run in today, the same ones the home page names
export function Strip() {
  return (
    <section className="fy-strip" data-rv="1">
      <p>Koniec z przeskakiwaniem między aplikacjami</p>
      <ul className="fy-marks">
        {MARKS.map((m) => (
          <li key={m.src}>
            <img
              src={`/img/logos/${m.src}.svg`}
              alt=""
              width="22"
              height="22"
              loading="lazy"
              decoding="async"
            />
            {m.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
