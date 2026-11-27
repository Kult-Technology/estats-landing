import { BUDGET, STAGES, type PersonId } from "./data";
import { BudgetRow, Face, GBank, GCheck, GFile, GWallet, KsefMark, StageRow, Who } from "./shared";

// The views of one flip as the app draws them in its dark theme, for the page's windows. Each is laid out
// for the window's fixed size; the window clips what would run past it.

// What just happened in the live section ("Koszty trafiają do budżetu"): each view marks the row or the
// figure it changed
export type Event = "ksef" | "stage" | "payment";

// Podsumowanie: the profit forecast first, as ClickUp's artifact leads with its headline figure
export function SummaryView({ event }: { event?: Event }) {
  const bathroomDone = event === "stage";
  return (
    <div className="fy-sum">
      <div className="fy-sum-top">
        <div>
          <span className="fy-livepill">
            <i className="fy-livedot" />
            Na bieżąco
          </span>
          <p className="fy-sum-h">
            Prognoza zysku <b className="fy-g">+78&nbsp;000&nbsp;zł</b>.
          </p>
          <p className="fy-meta">48,5 m² · zakup 470 000 zł · koniec remontu 06.11.2026</p>
        </div>
        <div className="fy-kpis">
          {event === "payment" ? (
            <div data-hot="1">
              <small>Sfinansowano</small>
              <b>553 000 zł</b>
              <em>całość zakupu i remontu</em>
            </div>
          ) : (
            <div>
              <small>Cena sprzedaży</small>
              <b>631 000 zł</b>
              <em>scenariusz realistyczny</em>
            </div>
          )}
          <div data-hot={event === "ksef" ? "1" : undefined}>
            <small>Wydano</small>
            <b>48 300 zł</b>
            <em>{event === "ksef" ? "+2 340 zł z KSeF" : "z 83 000 zł"}</em>
          </div>
          <div>
            <small>ROI</small>
            <b>14,1%</b>
            <em className="fy-g">+78 000 zł</em>
          </div>
        </div>
      </div>
      <div className="fy-sum-grid">
        <div className="fy-box" data-hot={bathroomDone ? "1" : undefined}>
          <p className="fy-box-h">
            <b>Etapy</b>
            <span>{bathroomDone ? "70%" : "64%"}</span>
          </p>
          {STAGES.map((s, i) => (
            <StageRow
              key={s.name}
              stage={s}
              n={i + 1}
              value={bathroomDone && s.name === "Łazienka" ? 100 : undefined}
            />
          ))}
        </div>
        <div className="fy-box" data-hot={event === "ksef" ? "1" : undefined}>
          <p className="fy-box-h">
            <b>Budżet remontu</b>
            <span>48 300 / 83 000 zł</span>
          </p>
          {BUDGET.map((c) => (
            <BudgetRow key={c.name} c={c} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Etapy: each stage with its crew, its end date and how far it has got
export function StagesView({ event }: { event?: Event }) {
  return (
    <div className="fy-list">
      <p className="fy-lh" style={{ gridTemplateColumns: "1.4fr 1.2fr .7fr 1.3fr" }}>
        <span>Etap</span>
        <span>Kto</span>
        <span>Koniec</span>
        <span>Postęp</span>
      </p>
      {STAGES.map((s, i) => {
        const done = event === "stage" && s.name === "Łazienka" ? 100 : s.done;
        return (
          <p
            key={s.name}
            className="fy-lr"
            style={{ gridTemplateColumns: "1.4fr 1.2fr .7fr 1.3fr" }}
            data-new={event === "stage" && s.name === "Łazienka" ? "1" : undefined}
          >
            <span>
              <i className="fy-n" data-st={done >= 100 ? "done" : done > 0 ? "now" : "next"}>
                {done >= 100 ? <GCheck width="11" strokeWidth="3" /> : i + 1}
              </i>
              {s.name}
              {event === "stage" && s.name === "Łazienka" ? (
                <i className="fy-pill" data-c="blue">
                  gotowe
                </i>
              ) : null}
            </span>
            <Who who={s.crew} />
            <span className="fy-dim">{s.end}.2026</span>
            <span className="fy-prog">
              <i className="fy-bar">
                <s style={{ width: `${done}%` }} />
              </i>
              <small>{done}%</small>
            </span>
          </p>
        );
      })}
      <p className="fy-ladd">+ Dodaj etap</p>
    </div>
  );
}

type Cost = { name: string; firm: string; doc: string; ksef?: boolean; who: PersonId; sum: string };
const BATHROOM: Cost[] = [
  {
    name: "Płytki",
    firm: "Castorama Polska",
    doc: "e-faktura",
    ksef: true,
    who: "anna",
    sum: "2 340,00",
  },
  {
    name: "Armatura",
    firm: "Leroy Merlin Polska",
    doc: "FV 118/10",
    who: "karolina",
    sum: "6 120,00",
  },
  { name: "Wanna i kabina", firm: "OBI", doc: "FV 2231", who: "karolina", sum: "9 527,50" },
  { name: "Fugi i kleje", firm: "OBI", doc: "e-faktura", ksef: true, who: "anna", sum: "412,50" },
];
const FLOORS: Cost[] = [
  {
    name: "Panele dębowe",
    firm: "Leroy Merlin Polska",
    doc: "FV 1042",
    who: "karolina",
    sum: "8 600,00",
  },
  {
    name: "Montaż podłóg",
    firm: "Parkiet Bud",
    doc: "e-faktura",
    ksef: true,
    who: "piotr",
    sum: "4 500,00",
  },
];

function CostRow({ c, fresh }: { c: Cost; fresh?: boolean }) {
  return (
    <p className="fy-cr" data-new={fresh ? "1" : undefined}>
      <span>
        {c.name}
        {fresh ? (
          <i className="fy-pill" data-c="blue">
            nowa z KSeF
          </i>
        ) : null}
      </span>
      <span>{c.firm}</span>
      <span className="fy-dim">
        {c.ksef ? <KsefMark className="fy-ksef-s" /> : <GFile width="13" />}
        {c.doc}
      </span>
      <Who who={c.who} />
      <span>{c.sum} zł</span>
    </p>
  );
}

// Koszty: costs grouped by budget category, each with its invoice and who added it
export function CostsView({ event }: { event?: Event }) {
  return (
    <div className="fy-costs">
      <p className="fy-ch">
        <span>Koszt</span>
        <span>Kontrahent</span>
        <span>Faktura</span>
        <span>Dodał</span>
        <span>Kwota</span>
      </p>
      <p className="fy-cg">
        <b>Łazienka</b>
        <em>18 400 / 20 000 zł</em>
        <i className="fy-bar">
          <s style={{ width: "92%" }} />
        </i>
      </p>
      {BATHROOM.map((c, i) => (
        <CostRow key={c.name} c={c} fresh={event === "ksef" && i === 0} />
      ))}
      <p className="fy-cg" data-over="1">
        <b>Podłogi</b>
        <em>13 100 / 12 000 zł · 1 100 zł ponad plan</em>
        <i className="fy-bar">
          <s style={{ width: "100%" }} />
        </i>
      </p>
      {FLOORS.map((c) => (
        <CostRow key={c.name} c={c} />
      ))}
    </div>
  );
}

// Faktury: purchase invoices fetched from KSeF, each with the flip and cost Estats proposes for it
export function InvoicesView() {
  const waiting = [
    { firm: "Leroy Merlin Polska", sum: "860,00", to: "Łazienka · oświetlenie" },
    { firm: "Bricoman", sum: "1 180,00", to: "Podłogi · listwy" },
  ];
  const filed = [
    { firm: "Castorama Polska", sum: "2 340,00", to: "Łazienka · płytki" },
    { firm: "OBI", sum: "412,50", to: "Łazienka · fugi i kleje" },
    { firm: "Parkiet Bud", sum: "4 500,00", to: "Podłogi · montaż" },
  ];
  return (
    <div className="fy-inv-list">
      <p className="fy-inv-top">
        <KsefMark className="fy-ksef-s" />
        Faktury zakupowe z KSeF
        <span className="fy-pill" data-c="grey">
          Pobrano 14:30
        </span>
      </p>
      <p className="fy-cg">
        <b>Do przypisania</b>
        <em>2</em>
      </p>
      {waiting.map((f) => (
        <div key={f.firm} className="fy-ir" data-wait="1">
          <span className="fy-ir-firm">{f.firm}</span>
          <span className="fy-chip">Mokotów 12/3 / {f.to}</span>
          <span className="fy-ir-act">
            <b>Zatwierdź</b>
            <i>Zmień</i>
          </span>
          <span className="fy-ir-sum">{f.sum} zł</span>
        </div>
      ))}
      <p className="fy-cg">
        <b>Przypisane</b>
        <em>3</em>
      </p>
      {filed.map((f) => (
        <div key={f.firm} className="fy-ir">
          <span className="fy-ir-firm">{f.firm}</span>
          <span className="fy-dim">Mokotów 12/3 / {f.to}</span>
          <span />
          <span className="fy-ir-sum">{f.sum} zł</span>
        </div>
      ))}
    </div>
  );
}

// Finansowanie: where the 553 000 zł of purchase and renovation comes from
export function FinancingView({ event }: { event?: Event }) {
  return (
    <div className="fy-list">
      <p className="fy-lh" style={{ gridTemplateColumns: "1.6fr 1.2fr 1fr" }}>
        <span>Źródło</span>
        <span>Rodzaj</span>
        <span>Kwota</span>
      </p>
      <p className="fy-lr" style={{ gridTemplateColumns: "1.6fr 1.2fr 1fr" }}>
        <span>
          <GWallet width="15" />
          Środki własne
        </span>
        <span className="fy-dim">Twoje pieniądze</span>
        <span className="fy-r">253 000 zł</span>
      </p>
      <p
        className="fy-lr"
        style={{ gridTemplateColumns: "1.6fr 1.2fr 1fr" }}
        data-new={event === "payment" ? "1" : undefined}
      >
        <span>
          <Face who="marta" />
          Marta W.
          {event === "payment" ? (
            <i className="fy-pill" data-c="blue">
              wpłata dziś
            </i>
          ) : null}
        </span>
        <span>
          <i className="fy-tag">Udział w zysku 40%</i>
        </span>
        <span className="fy-r">200 000 zł</span>
      </p>
      <p className="fy-lr" style={{ gridTemplateColumns: "1.6fr 1.2fr 1fr" }}>
        <span>
          <GBank width="15" />
          Jan L.
        </span>
        <span>
          <i className="fy-tag">Pożyczka</i>
        </span>
        <span className="fy-r">100 000 zł</span>
      </p>
      <div className="fy-fin-sum">
        <span>
          Zakup i remont <b>553 000 zł</b>
        </span>
        <span>
          Sfinansowano <b>553 000 zł</b>
        </span>
        <i className="fy-bar">
          <s style={{ width: "100%" }} />
        </i>
      </div>
    </div>
  );
}
