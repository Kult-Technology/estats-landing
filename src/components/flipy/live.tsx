import { useRef, useState } from "react";

import { useAutoAdvance } from "../../hooks/use-auto-advance";
import { flag, inView } from "../../lib/ui";
import { AppWindow, GBank, GFlag, GLayout, GWallet, type TabId } from "./shared";
import { CostsView, FinancingView, StagesView, SummaryView, type Event } from "./views";

const EVENTS: {
  id: Event;
  label: string;
  tab: TabId;
  list: string;
  Icon: typeof GWallet;
  toast: [string, string];
}[] = [
  {
    id: "ksef",
    label: "Faktura z KSeF",
    tab: "costs",
    list: "Koszty",
    Icon: GWallet,
    toast: ["Budżet łazienki", "Zostało 1 600 zł z 20 000 zł"],
  },
  {
    id: "stage",
    label: "Koniec etapu",
    tab: "stages",
    list: "Etapy",
    Icon: GFlag,
    toast: ["Łazienka gotowa", "Remont w 70%"],
  },
  {
    id: "payment",
    label: "Wpłata inwestora",
    tab: "financing",
    list: "Finansowanie",
    Icon: GBank,
    toast: ["Wpłata od Marty W.", "Flip sfinansowany w całości"],
  },
];
const EVENT_LENGTH = 8000;

function List({ event }: { event: Event }) {
  if (event === "stage") return <StagesView event="stage" />;
  if (event === "payment") return <FinancingView event="payment" />;
  return <CostsView event="ksef" />;
}

// ClickUp's "Personalized software your team wants to use. Always up to date.": what someone does in the
// app (left tabs) and the summary that follows it (the switch on the right). Each change shows its list
// first, then the summary it moved; the switch can be flipped by hand.
export function Live() {
  const ref = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"list" | "sum">("list");
  const manual = useRef(-1);
  const [event, pick] = useAutoAdvance({
    count: EVENTS.length,
    duration: EVENT_LENGTH,
    active: () => inView(ref.current, 0.9),
    resumeAfter: 16000,
    onProgress: (p) => {
      tabsRef.current?.style.setProperty("--p", p.toFixed(3));
      if (p === 1) return;
      if (p < 0.02) manual.current = -1;
      if (manual.current === -1) setPhase(p < 0.5 ? "list" : "sum");
    },
  });
  const ev = EVENTS[event];

  const choose = (i: number) => {
    manual.current = -1;
    setPhase("list");
    pick(i);
  };
  const flip = (to: "list" | "sum") => {
    manual.current = event;
    setPhase(to);
  };

  return (
    <section className="fy-sec fy-live">
      <div className="fy-w" ref={ref}>
        <h2 className="fy-h2" data-rv="1">
          <span className="hfade">Koszty trafiają do budżetu. Zysk liczy się sam.</span>
        </h2>
        <div className="fy-live-bar" data-rv="1">
          <div className="fy-utabs" ref={tabsRef} role="tablist" aria-label="Co się zmienia">
            {EVENTS.map((e, i) => (
              <button
                key={e.id}
                type="button"
                role="tab"
                aria-selected={event === i}
                data-on={flag(event === i)}
                onClick={() => choose(i)}
              >
                {e.label}
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="fy-toggle">
            <button
              type="button"
              data-on={flag(phase === "list")}
              aria-pressed={phase === "list"}
              onClick={() => flip("list")}
            >
              <ev.Icon width="15" />
              {ev.list}
            </button>
            <button
              type="button"
              data-on={flag(phase === "sum")}
              aria-pressed={phase === "sum"}
              onClick={() => flip("sum")}
            >
              <GLayout width="15" />
              Podsumowanie
              <i className="fy-livedot" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="fy-live-win" data-rv="1">
          <AppWindow
            tab={phase === "list" ? ev.tab : "summary"}
            hint={
              <>
                Montaż kabiny <b>jutro</b>
              </>
            }
            face="karolina"
            width={1130}
            height={590}
          >
            <div className="fy-views">
              <div className="fy-view" data-on={flag(phase === "list")}>
                <List event={ev.id} />
              </div>
              <div className="fy-view" data-on={flag(phase === "sum")}>
                <SummaryView event={ev.id} />
              </div>
            </div>
            <div className="fy-toast" key={ev.id}>
              <ev.Icon width="16" />
              <div>
                <b>{ev.toast[0]}</b>
                <span>{ev.toast[1]}</span>
              </div>
            </div>
          </AppWindow>
        </div>
      </div>
    </section>
  );
}
