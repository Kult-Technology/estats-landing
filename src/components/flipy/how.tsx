import { useRef, type ReactNode } from "react";

import { useAutoAdvance } from "../../hooks/use-auto-advance";
import { useEvenSteps } from "../../hooks/use-even-steps";
import { flag, inView } from "../../lib/ui";
import { BUDGET, STAGES, type PersonId } from "./data";
import {
  BudgetRow,
  Face,
  GKey,
  GFile,
  GHammer,
  GCoins,
  GReceipt,
  GTag,
  GUsers,
  KsefMark,
  StageRow,
} from "./shared";

function Mini({
  title,
  aside,
  children,
  className = "",
}: {
  title: string;
  aside?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`fy-mini ${className}`}>
      <p className="fy-mini-bar">
        <i />
        <i />
        <i />
        <b>{title}</b>
        {aside ? <span>{aside}</span> : null}
      </p>
      <div className="fy-mini-in">{children}</div>
    </div>
  );
}

const Buy = () => (
  <>
    <Mini title="Nowy flip" aside="Mokotów 12/3">
      {[
        ["Rodzaj", "Mieszkanie"],
        ["Metraż", "48,5 m²"],
        ["Piętro", "3"],
        ["Cena zakupu", "470 000 zł"],
        ["Budżet remontu", "83 000 zł"],
      ].map(([k, v]) => (
        <p key={k} className="fy-kv">
          <span>{k}</span>
          <b>{v}</b>
        </p>
      ))}
    </Mini>
    <Mini title="Dokumenty" className="fy-mini-2">
      {["Akt notarialny.pdf", "Umowa przedwstępna.pdf"].map((f) => (
        <p key={f} className="fy-kv">
          <span>
            <GFile width="14" />
            {f}
          </span>
          <em>PDF</em>
        </p>
      ))}
    </Mini>
  </>
);

const Build = () => (
  <>
    <Mini title="Mokotów 12/3 · Etapy" aside="64%">
      {STAGES.map((s, i) => (
        <StageRow key={s.name} stage={s} n={i + 1} />
      ))}
    </Mini>
    <Mini title="Budżet remontu" aside="58%" className="fy-mini-2">
      {BUDGET.slice(0, 3).map((c) => (
        <BudgetRow key={c.name} c={c} />
      ))}
    </Mini>
  </>
);

const Bills = () => (
  <Mini title="Faktury z KSeF" aside="Do przypisania 2">
    {[
      ["Leroy Merlin Polska", "860,00 zł", "Łazienka · oświetlenie"],
      ["Bricoman", "1 180,00 zł", "Podłogi · listwy"],
    ].map(([firm, sum, to]) => (
      <div key={firm} className="fy-bill">
        <p>
          <b>{firm}</b>
          <span>{sum}</span>
        </p>
        <span className="fy-chip">Mokotów 12/3 / {to}</span>
        <p className="fy-bill-act">
          <b>Zatwierdź</b>
          <i>Zmień</i>
        </p>
      </div>
    ))}
    <p className="fy-bill-k">
      <KsefMark className="fy-ksef-s" />
      Pobrano dziś 14:30
    </p>
  </Mini>
);

const PEOPLE: [PersonId | null, string, string][] = [
  [null, "Ty", "cały flip"],
  ["piotr", "Piotr Z.", "Koordynator · etapy i zadania"],
  ["pawel", "Paweł K.", "Sprzedawca · klienci i prezentacje"],
  ["marta", "Marta W.", "Inwestor · swoje wpłaty"],
];

const Team = () => (
  <Mini title="Mokotów 12/3 · Zespół" aside="4 osoby">
    {PEOPLE.map(([who, name, role]) => (
      <p key={name} className="fy-person">
        {who ? (
          <Face who={who} size={30} />
        ) : (
          <i className="fy-me">
            <GUsers width="15" />
          </i>
        )}
        <span>
          <b>{name}</b>
          <em>{role}</em>
        </span>
      </p>
    ))}
  </Mini>
);

const Sell = () => (
  <Mini title="Sprzedaż · scenariusze" aside="Mokotów 12/3">
    <p className="fy-tr fy-th" data-g="sc">
      <span>Scenariusz</span>
      <span>Cena</span>
      <span>Zysk</span>
      <span>ROI</span>
    </p>
    {[
      ["Pesymistyczny", "601 000", "+48 000", "8,7%"],
      ["Realistyczny", "631 000", "+78 000", "14,1%"],
      ["Optymistyczny", "661 000", "+108 000", "19,5%"],
    ].map(([name, price, profit, roi], i) => (
      <p key={name} className="fy-tr" data-g="sc" data-hl={i === 1 ? "1" : undefined}>
        <span>{name}</span>
        <span>{price}</span>
        <span className="fy-g">{profit}</span>
        <span>{roi}</span>
      </p>
    ))}
  </Mini>
);

const Settle = () => (
  <Mini title="Podział zysku" aside="+78 000 zł">
    <p className="fy-split">
      <s style={{ width: "60%" }} />
      <s style={{ width: "40%" }} />
    </p>
    <p className="fy-kv">
      <span>
        <i className="fy-sq" data-c="1" />
        Ty · 60%
      </span>
      <b className="fy-g">+46 800 zł</b>
    </p>
    <p className="fy-kv">
      <span>
        <Face who="marta" />
        Marta W. · 40%
      </span>
      <b className="fy-g">+31 200 zł</b>
    </p>
  </Mini>
);

const STEPS = [
  {
    Icon: GKey,
    title: "Zakup",
    sub: "Flip od pierwszego dnia",
    text: "Dodajesz mieszkanie z ceną zakupu i budżetem remontu. Akt i umowy trafiają do jego dokumentów.",
    visual: <Buy />,
    cap: "Mokotów 12/3 kupione za 470 000 zł.",
  },
  {
    Icon: GHammer,
    title: "Remont",
    sub: "Budżet i etapy w jednym miejscu",
    text: "Każdy koszt trafia do swojej kategorii. Widzisz resztę budżetu i postęp każdego etapu.",
    visual: <Build />,
    cap: "Remont w 64%. Budżet wydany w 58%.",
  },
  {
    Icon: GReceipt,
    title: "Faktury z KSeF",
    sub: "Faktura sama trafia do kosztu",
    text: "Estats pobiera faktury zakupowe z KSeF. Proponuje flipa i pasujący koszt. Ty zatwierdzasz.",
    visual: <Bills />,
    cap: "Dwie faktury czekają na zatwierdzenie.",
  },
  {
    Icon: GUsers,
    title: "Zespół",
    sub: "Koordynator, sprzedawca i inwestor",
    text: "Zapraszasz koordynatora remontu i sprzedawcę. Inwestor dostaje podgląd swoich pieniędzy.",
    visual: <Team />,
    cap: "Cztery osoby przy jednym flipie.",
  },
  {
    Icon: GTag,
    title: "Sprzedaż",
    sub: "Trzy ceny przed ogłoszeniem",
    text: "Liczysz zysk i ROI dla trzech cen sprzedaży. Znasz wynik jeszcze przed ogłoszeniem.",
    visual: <Sell />,
    cap: "Przy cenie 631 000 zł zysk wynosi 78 000 zł.",
  },
  {
    Icon: GCoins,
    title: "Podział zysku",
    sub: "Rozliczenie z inwestorem",
    text: "Zysk dzieli się według udziałów. Inwestor widzi swoją część bez dzwonienia do Ciebie.",
    visual: <Settle />,
    cap: "Marta W. dostaje 31 200 zł. Ty 46 800 zł.",
  },
];
const STEP_LENGTH = 7000;

// ClickUp's "How it works": the steps on the left take turns while the section is on screen (one picked
// by hand holds for 14 s), the picture on the right changes with them. The open step's text is padded to
// the longest one, so the list keeps one height as it walks.
export function How() {
  const ref = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [step, pick] = useAutoAdvance({
    count: STEPS.length,
    duration: STEP_LENGTH,
    active: () => inView(ref.current, 0.85),
    resumeAfter: 14000,
    onProgress: (p) => listRef.current?.style.setProperty("--p", p.toFixed(3)),
  });
  useEvenSteps(listRef, ".fy-acc-i", ".fy-acc-x > span");

  return (
    <section className="fy-how" ref={ref}>
      <div className="fy-how-in">
        <div className="fy-how-l">
          <div className="fy-head" data-rv="1">
            <p className="fy-label">Jak to działa</p>
            <h2 className="fy-h2 fy-h2-how">
              <span className="hfade">
                Od zakupu do podziału zysku. Każdy flip w&nbsp;jednym miejscu.
              </span>
            </h2>
          </div>
          <div className="fy-acc" ref={listRef} data-rv="1">
            {STEPS.map(({ Icon, title, sub, text }, i) => (
              <button
                key={title}
                type="button"
                className="fy-acc-i"
                data-on={flag(step === i)}
                aria-expanded={step === i}
                onClick={() => pick(i)}
              >
                <span className="fy-acc-h">
                  <Icon width="18" />
                  {title}
                </span>
                <span className="fy-acc-x">
                  <span>
                    <b>{sub}</b>
                    <span>{text}</span>
                    <i className="fy-acc-bar" aria-hidden="true" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="fy-how-r" data-rv="1">
          <div className="fy-how-card" aria-hidden="true">
            {STEPS.map((s, i) => (
              <div key={s.title} className="fy-how-v" data-on={flag(step === i)}>
                <div className="fy-how-pics">{s.visual}</div>
                <p className="fy-cap">{s.cap}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
