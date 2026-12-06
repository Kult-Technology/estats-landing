import { FAQ } from "./faq";
import { Banner, Bento, Faq, Head, Hero, Page, Sec, SideNav, Tabs } from "./kit";
import { zl } from "./data";
import { Busy, Grow, Modal, Opt, Pop, Spin, Swap, Typed, View } from "./live";
import { useFlags, useInStory, useTyped, type Step } from "./story";
import {
  App,
  Box,
  Chip,
  FileMark,
  Fit,
  Ic,
  Ksef,
  Pill,
  Prog,
  Tr,
  Views,
  type IcName,
  type Tone,
} from "./ui";

// /funkcjonalnosci/koszty-i-budzet, built on clickup.com/features/views: the hero, a picture with tabs, five cards
// with a picture at the foot, four articles with a pinned list of them, the dark card. ClickUp's page also
// has reviews and blog posts; Estats has neither to show, so they are left out. The figures are the /flipy
// example: Mokotów 12/3 with an 83 000 zł renovation budget and 48 300 zł spent, the floors 1 100 zł over.
// Checked in the app (features/costs, 2026-11-28): views Lista and Tabela; grouping by Kategoria, Ekipa,
// Płatność, Miesiąc; a category over its plan is amber; the invoice comes from KSeF, a file or Google Drive
// and is stored, never read; the purchase price is paid in tranches; category sets load from a template.
// Not there, so not claimed: VAT, charts, export, OCR, a budget per stage.

type Pay = "Zapłacone" | "Do zapłaty" | "Po terminie";
type Cost = {
  name: string;
  cat: string;
  crew?: string;
  inv: "ksef" | "file" | "none";
  date: string;
  month: string;
  pay: Pay;
  amount: number;
};

const COSTS: Cost[] = [
  {
    name: "Płytki łazienka",
    cat: "Łazienka",
    crew: "Glazur-Bud",
    inv: "ksef",
    date: "12 paź",
    month: "Październik",
    pay: "Zapłacone",
    amount: 9800,
  },
  {
    name: "Armatura",
    cat: "Łazienka",
    inv: "file",
    date: "14 paź",
    month: "Październik",
    pay: "Do zapłaty",
    amount: 4200,
  },
  {
    name: "Robocizna łazienka",
    cat: "Łazienka",
    crew: "Glazur-Bud",
    inv: "none",
    date: "15 paź",
    month: "Październik",
    pay: "Do zapłaty",
    amount: 4400,
  },
  {
    name: "Panele dębowe",
    cat: "Podłogi",
    inv: "ksef",
    date: "20 paź",
    month: "Październik",
    pay: "Po terminie",
    amount: 8600,
  },
  {
    name: "Układanie podłóg",
    cat: "Podłogi",
    crew: "Parkiet Serwis",
    inv: "file",
    date: "22 paź",
    month: "Październik",
    pay: "Zapłacone",
    amount: 4500,
  },
  {
    name: "Kable i osprzęt",
    cat: "Instalacje",
    crew: "Elektro-Instal",
    inv: "ksef",
    date: "18 wrz",
    month: "Wrzesień",
    pay: "Zapłacone",
    amount: 6900,
  },
  {
    name: "Robocizna elektryka",
    cat: "Instalacje",
    crew: "Elektro-Instal",
    inv: "file",
    date: "30 wrz",
    month: "Wrzesień",
    pay: "Zapłacone",
    amount: 9000,
  },
  {
    name: "Projekt kuchni",
    cat: "Kuchnia",
    inv: "file",
    date: "08 paź",
    month: "Październik",
    pay: "Zapłacone",
    amount: 900,
  },
];

const PLAN: Record<string, number> = {
  Łazienka: 20000,
  Podłogi: 12000,
  Instalacje: 17000,
  Kuchnia: 22000,
  Malowanie: 12000,
};
const BUDGET = 83000;
const PAY: Record<Pay, Tone> = {
  Zapłacone: "success",
  "Do zapłaty": "neutral",
  "Po terminie": "warning",
};
const ini = (name: string) =>
  name
    .split(/[\s-]+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
const sum = (list: Cost[]) => list.reduce((s, c) => s + c.amount, 0);

type By = "cat" | "crew" | "pay" | "month";
const BY: Record<By, { label: string; icon: IcName; order: string[] }> = {
  cat: {
    label: "Kategoria",
    icon: "layers",
    order: ["Łazienka", "Podłogi", "Instalacje", "Kuchnia"],
  },
  crew: {
    label: "Ekipa",
    icon: "wrench",
    order: ["Glazur-Bud", "Elektro-Instal", "Parkiet Serwis", "Bez ekipy"],
  },
  pay: { label: "Płatność", icon: "banknote", order: ["Po terminie", "Do zapłaty", "Zapłacone"] },
  month: { label: "Miesiąc", icon: "calendar", order: ["Październik", "Wrzesień"] },
};
const keyOf = (c: Cost, by: By) => (by === "crew" ? (c.crew ?? "Bez ekipy") : c[by]);

const COLS = "minmax(0,1fr) 132px 58px 58px 92px 84px";

function Crew({ name }: { name?: string }) {
  return name ? (
    <span className="ft-c">
      <i className="ft-ini">{ini(name)}</i>
      {name}
    </span>
  ) : (
    <span />
  );
}

function Invoice({ k }: { k: Cost["inv"] }) {
  if (k === "ksef") return <Ksef />;
  if (k === "file") return <Ic n="file" s={15} className="ft-mut" />;
  return <Pill t="warning">brak</Pill>;
}

function CostRow({
  c,
  pt,
  tint,
  menu,
  saving,
  dash,
}: {
  c: Cost;
  pt?: string;
  tint?: boolean;
  // the invoice menu open on the cell, and the cell saving the pick (a hero's story)
  menu?: boolean;
  saving?: boolean;
  // a cost without its invoice has a dash for its payment, as the app has it (the story's new cost)
  dash?: boolean;
}) {
  return (
    <div className={tint ? "ft-ltint" : undefined}>
      <Tr cols={COLS}>
        <span>{c.name}</span>
        <Crew name={c.crew} />
        <span
          className="ft-c"
          data-pt={pt}
          style={menu ? { overflow: "visible", position: "relative" } : undefined}
        >
          {saving ? (
            <Spin s={13} />
          ) : (
            <Swap v={c.inv}>
              <Invoice k={c.inv} />
            </Swap>
          )}
          {menu ? <InvoiceMenu /> : null}
        </span>
        <span className="ft-mut ft-num">{c.date}</span>
        <span>
          {dash && c.inv === "none" ? (
            <span className="ft-faint">-</span>
          ) : (
            <Pill t={PAY[c.pay]}>{c.pay}</Pill>
          )}
        </span>
        <span className="ft-num ft-c ft-r">{zl(c.amount)}</span>
      </Tr>
    </div>
  );
}

// What „brak" opens (features/costs InvoiceCell): the files nobody has filed yet, KSeF's waiting invoices,
// and a file of one's own
function InvoiceMenu() {
  return (
    <Pop open w={262} right={-4} up>
      <Opt pt="inv-file">
        <FileMark k="pdf" s={16} />
        F_88213_Castorama.pdf
      </Opt>
      <Opt>
        <Ic n="image" s={15} className="ft-mut" />
        paragon_16_10.jpg
      </Opt>
      <span className="ft-lsep" />
      <Opt>
        <Ksef />Z KSeF
        <span className="ft-faint" style={{ marginLeft: "auto" }}>
          3
        </span>
      </Opt>
      <span className="ft-lsep" />
      <Opt>
        <Ic n="plus" s={14} className="ft-mut" />
        Dodaj fakturę z pliku
      </Opt>
    </Pop>
  );
}

// A group's heading: what it gathers, how many costs, and its money (against the plan for a category)
function GroupHead({
  by,
  name,
  list,
  bar = true,
}: {
  by: By;
  name: string;
  list: Cost[];
  bar?: boolean;
}) {
  const spent = sum(list);
  const plan = by === "cat" ? PLAN[name] : undefined;
  const over = plan !== undefined && spent > plan;
  return (
    <Tr cols="minmax(0,1fr) auto" k="g">
      <span className="ft-c">
        <Ic n="caret" s={12} className="ft-faint" />
        {by === "pay" ? (
          <Pill t={PAY[name as Pay]}>{name}</Pill>
        ) : (
          <Pill ic={BY[by].icon}>{name}</Pill>
        )}
        <span className="ft-faint">
          <Swap v={list.length} />
        </span>
      </span>
      <span className="ft-c ft-num">
        {over ? (
          <span className="ft-amber">
            {zl(spent - (plan ?? 0))} ponad{bar ? " budżet" : ""}
          </span>
        ) : null}
        {plan !== undefined ? (
          <>
            {bar ? (
              <span style={{ width: 70, display: "flex" }}>
                <Prog v={(spent / plan) * 100} t={over ? "warning" : undefined} />
              </span>
            ) : null}
            <span>
              <Swap v={spent} pop>
                {zl(spent)}
              </Swap>{" "}
              <span className="ft-faint">/ {zl(plan)}</span>
            </span>
          </>
        ) : (
          <b>{zl(spent)}</b>
        )}
      </span>
    </Tr>
  );
}

// The hero's story, the app's own steps (features/costs, checked 2026-12-06). Anna adds the grout with the
// bathroom's „Dodaj koszt": the „Nowy koszt" dialog opens on the category, she types the name and the amount
// and saves, and the cost comes in with a short tint while the category's count, sum and bar follow. She
// opens its „brak" and picks the invoice file waiting in the flip; the cell saves it. She groups the costs by
// Płatność and back by Kategoria, where the story starts again. (The pointer keeps to the window's left
// 470px, which every screen that shows the window beside the words shows, and above the window's fading
// foot.)
const STORY: Step[] = [
  { ms: 1300, at: "add-Łazienka", set: ["new"] },
  { ms: 1200, type: ["name", "Fuga i silikon"] },
  // the amount grows leftwards from „zł", and the field is clicked just past it
  { ms: 1000, at: "amount", x: 78, set: ["amount"] },
  { ms: 800, type: ["amount", "640,00"] },
  { ms: 900, at: "save", set: ["saving"] },
  {
    ms: 1300,
    unset: ["new", "saving", "amount"],
    clear: ["name", "amount"],
    set: ["added", "tint"],
  },
  { ms: 1200, at: "inv-added", set: ["inv-menu"], unset: ["tint"] },
  { ms: 1000, at: "inv-file", unset: ["inv-menu"], set: ["inv-saving"] },
  { ms: 800, unset: ["inv-saving"], set: ["inv-file"] },
  { ms: 1200, at: "group", set: ["group-menu"] },
  { ms: 1400, at: "group-pay", unset: ["group-menu"], set: ["by-pay"] },
  { ms: 1200, at: "group", set: ["group-menu"] },
  { ms: 1400, at: "group-cat", unset: ["group-menu", "by-pay", "added", "inv-file"] },
];

const ADDED: Cost = {
  name: "Fuga i silikon",
  cat: "Łazienka",
  inv: "none",
  date: "16 paź",
  month: "Październik",
  pay: "Do zapłaty",
  amount: 640,
};

function Ledger({ by, only }: { by: By; only?: number }) {
  const story = useInStory();
  const flags = useFlags();
  const added = flags("added");
  const fresh: Cost = { ...ADDED, inv: flags("inv-file") ? "file" : "none" };
  const groups = BY[by].order.slice(0, only).map((name) => ({
    name,
    list: [...COSTS, ...(added ? [fresh] : [])].filter((c) => keyOf(c, by) === name),
  }));
  return (
    <>
      <Tr cols={COLS} k="h">
        <span>Koszt</span>
        <span>Ekipa</span>
        <span>Faktura</span>
        <span>Data</span>
        <span>Płatność</span>
        <span className="ft-c ft-r">Kwota</span>
      </Tr>
      {groups.map((g) => (
        <div key={g.name}>
          <GroupHead by={by} name={g.name} list={g.list} />
          {g.list
            .filter((c) => !(by === "cat" && c.name === ADDED.name))
            .map((c) => (
              <CostRow key={c.name} c={c} />
            ))}
          {story && by === "cat" && g.name === ADDED.cat ? (
            <Grow on={added}>
              <CostRow
                c={fresh}
                pt="inv-added"
                tint={flags("tint")}
                menu={flags("inv-menu")}
                saving={flags("inv-saving")}
                dash
              />
            </Grow>
          ) : null}
          {story && by === "cat" ? (
            <Tr cols="1fr">
              <span className="ft-c ft-faint" data-pt={`add-${g.name}`}>
                <Ic n="plus" s={14} />
                Dodaj koszt
              </span>
            </Tr>
          ) : null}
        </div>
      ))}
    </>
  );
}

// The „Nowy koszt" dialog (features/costs CostEntryModal), opened on the bathroom's category
function NewCost() {
  const flags = useFlags();
  const name = useTyped("name");
  const amount = useTyped("amount");
  return (
    <Modal open={flags("new")} w={470} left={30} top={56}>
      <div className="ft-c" style={{ alignItems: "flex-start", gap: 16 }}>
        <span style={{ display: "grid", gap: 3, flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: 16, lineHeight: "22px", fontWeight: 600 }}>
            <Typed text={name} />
            {name ? null : <span className="ft-faint">Na co, np. Płytki łazienka</span>}
          </span>
          <span className="ft-faint">Notatka do kosztu</span>
        </span>
        <span
          className="ft-num"
          data-pt="amount"
          style={{ fontSize: 22, lineHeight: "28px", fontWeight: 600, whiteSpace: "nowrap" }}
        >
          <Typed text={amount} />
          {amount ? null : <span className="ft-faint">0,00</span>}
          <span className="ft-faint"> zł</span>
        </span>
      </div>
      <div className="ft-c" style={{ flexWrap: "wrap", gap: 6, marginTop: 16 }}>
        <Chip>Koszt</Chip>
        <Chip ic="layers">Łazienka</Chip>
        <Chip ic="calendar">16 paź</Chip>
        <Chip ic="wrench">Ekipa</Chip>
        <Chip ic="file">Faktura</Chip>
      </div>
      <p className="ft-c" style={{ justifyContent: "space-between", marginTop: 18 }}>
        <span className="ft-faint" style={{ fontSize: 12 }}>
          {amount ? "" : "Wpisz kwotę, aby zapisać koszt."}
        </span>
        <span className="ft-c" style={{ gap: 8 }}>
          <span className="ft-btn-a" data-k="s">
            Anuluj
          </span>
          <span className="ft-btn-a" data-pt="save" style={amount ? undefined : { opacity: 0.4 }}>
            <Busy on={flags("saving")}>Zapisz koszt</Busy>
          </span>
        </span>
      </p>
    </Modal>
  );
}

// The grouping chip and its menu, the four lenses the app groups costs by
function GroupChip({ by }: { by: By }) {
  const flags = useFlags();
  return (
    <span style={{ position: "relative" }}>
      <Chip ic={BY[by].icon} pt="group">
        <Swap v={by}>{BY[by].label}</Swap>
      </Chip>
      <Pop open={flags("group-menu")} w={200} right={0}>
        <span className="ft-lmh">Grupuj według</span>
        {(Object.keys(BY) as By[]).map((k) => (
          <Opt key={k} pt={`group-${k}`} on={k === by}>
            <Ic n={BY[k].icon} s={15} className="ft-mut" />
            {BY[k].label}
            {k === by ? <Ic n="check" s={14} className="ft-lchk" /> : null}
          </Opt>
        ))}
      </Pop>
    </span>
  );
}

function CostsBar({ by, view = "Lista" }: { by?: By; view?: string }) {
  const story = useInStory();
  const flags = useFlags();
  return (
    <div className="ft-bar">
      <Views
        items={[
          ["view-list", "Lista"],
          ["view-table", "Tabela"],
        ]}
        on={view}
        count={
          <span>
            <Swap v={flags("added") ? 9 : 8} room={[8, 9]} /> kosztów
          </span>
        }
      />
      <span className="ft-bar-r">
        {by && story ? (
          <GroupChip by={by} />
        ) : by ? (
          <Chip ic={BY[by].icon}>{BY[by].label}</Chip>
        ) : (
          <Chip ic="columns">Kolumny</Chip>
        )}
        <Chip>Zakup</Chip>
        <Chip ic="layers">Budżet · {zl(BUDGET)}</Chip>
        <Chip ic="plus" k="p">
          Dodaj koszt
        </Chip>
      </span>
    </div>
  );
}

// The Koszty section of the flip, grouped by one of its four lenses
function CostsWindow({ by = "cat", top = true, only }: { by?: By; top?: boolean; only?: number }) {
  const story = useInStory();
  const flags = useFlags();
  const lens: By = story && flags("by-pay") ? "pay" : by;
  return (
    <App tab="costs" top={top}>
      <CostsBar by={lens} />
      {story ? (
        <View k={lens}>
          <Ledger by={lens} only={only} />
        </View>
      ) : (
        <Ledger by={by} only={only} />
      )}
      {story ? <NewCost /> : null}
    </App>
  );
}

// The Tabela view: every column side by side, no groups
function TablePicture() {
  const cols = "minmax(0,1fr) 78px 92px 78px";
  return (
    <App flat top={false}>
      <div className="ft-bar">
        <Views
          items={[
            ["view-list", "Lista"],
            ["view-table", "Tabela"],
          ]}
          on="Tabela"
        />
        <span className="ft-bar-r">
          <Chip ic="columns">Kolumny · 4</Chip>
        </span>
      </div>
      <Tr cols={cols} k="h">
        <span>Koszt</span>
        <span>Kategoria</span>
        <span>Płatność</span>
        <span className="ft-c ft-r">
          Kwota
          <Ic n="chevron-down" s={12} />
        </span>
      </Tr>
      {[...COSTS]
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 6)
        .map((c) => (
          <Tr key={c.name} cols={cols}>
            <span>{c.name}</span>
            <span className="ft-mut">{c.cat}</span>
            <span>
              <Pill t={PAY[c.pay]}>{c.pay}</Pill>
            </span>
            <span className="ft-num ft-c ft-r">{zl(c.amount)}</span>
          </Tr>
        ))}
    </App>
  );
}

function ListPicture() {
  const cols = "minmax(0,1fr) 92px 78px";
  const groups = ["Łazienka", "Podłogi"].map((name) => ({
    name,
    list: COSTS.filter((c) => c.cat === name),
  }));
  return (
    <App flat top={false}>
      <div className="ft-bar">
        <Views
          items={[
            ["view-list", "Lista"],
            ["view-table", "Tabela"],
          ]}
          on="Lista"
        />
        <span className="ft-bar-r">
          <Chip ic="layers">Kategoria</Chip>
        </span>
      </div>
      {groups.map((g) => (
        <div key={g.name}>
          <GroupHead by="cat" name={g.name} list={g.list} bar={false} />
          {g.list.slice(0, 2).map((c) => (
            <Tr key={c.name} cols={cols}>
              <span>{c.name}</span>
              <span>
                <Pill t={PAY[c.pay]}>{c.pay}</Pill>
              </span>
              <span className="ft-num ft-c ft-r">{zl(c.amount)}</span>
            </Tr>
          ))}
        </div>
      ))}
    </App>
  );
}

// The Budżet panel: a plan for each category, what is spent against it and the sum
function BudgetPicture() {
  const cols = "110px minmax(0,1fr) 150px";
  return (
    <App flat top={false}>
      <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
        Budżet
        <span className="ft-mut" style={{ marginLeft: "auto", fontWeight: 500 }}>
          wydano {zl(48300)} z {zl(BUDGET)}
        </span>
      </p>
      {Object.entries(PLAN).map(([name, plan]) => {
        const spent = sum(COSTS.filter((c) => c.cat === name));
        return (
          <Tr key={name} cols={cols}>
            <span className="ft-c">
              <Ic n="grip" s={12} className="ft-faint" />
              {name}
            </span>
            <span className="ft-c">
              <Prog v={(spent / plan) * 100} t={spent > plan ? "warning" : undefined} />
            </span>
            <span className="ft-num ft-c ft-r">
              <span className={spent > plan ? "ft-amber" : undefined}>{zl(spent)}</span>
              <span className="ft-faint">/ {zl(plan)}</span>
            </span>
          </Tr>
        );
      })}
      <Tr cols="1fr auto" last>
        <b>Razem budżet</b>
        <b className="ft-num">{zl(BUDGET)}</b>
      </Tr>
    </App>
  );
}

// An invoice from KSeF with the flip and the cost Estats proposes for it
function KsefPicture() {
  return (
    <div className="ft-app" style={{ width: 280, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <div className="ft-pad" style={{ display: "grid", gap: 10 }}>
        <p className="ft-c">
          <Ksef />
          <span className="ft-mut">FV 2210/10/26</span>
        </p>
        <p className="ft-c" style={{ justifyContent: "space-between" }}>
          <b>Hurtownia Podłóg</b>
          <b className="ft-num">{zl(8600)}</b>
        </p>
        <p className="ft-c ft-mut" style={{ flexWrap: "wrap" }}>
          Propozycja
          <Pill t="brand">Mokotów 12/3</Pill>
          <Pill ic="layers">Podłogi</Pill>
        </p>
        <span className="ft-btn-a">Utwórz koszt</span>
      </div>
    </div>
  );
}

// The drop zone of the cost sheet, in the app's own words
function DropPicture() {
  return (
    <div className="ft-app" style={{ width: 280, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <div className="ft-pad">
        <div
          style={{
            display: "grid",
            justifyItems: "center",
            gap: 6,
            padding: "22px 14px",
            border: "1.5px dashed rgba(10,10,10,.18)",
            borderRadius: 10,
            textAlign: "center",
            whiteSpace: "normal",
          }}
        >
          <Ic n="upload" s={20} className="ft-mut" />
          <b>Przeciągnij fakturę albo paragon tutaj</b>
          <span className="ft-mut">albo kliknij, aby wybrać plik</span>
        </div>
      </div>
    </div>
  );
}

function DrivePicture() {
  return (
    <div className="ft-app" style={{ width: 280, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <p className="ft-sh">
        <img src="/img/logos/google-drive.svg" alt="" width="16" height="16" loading="lazy" />Z
        Google Drive
      </p>
      {["FV_armatura_10_2026.pdf", "paragon_farby.jpg", "FV_kuchnia_projekt.pdf"].map((name, i) => (
        <Tr key={name} cols="1fr" on={i === 0} last={i === 2}>
          <span className="ft-c">
            <Ic n={name.endsWith("jpg") ? "image" : "file"} s={15} className="ft-mut" />
            {name}
          </span>
        </Tr>
      ))}
    </div>
  );
}

// The purchase price in tranches: when each falls and what pays it
function TranchesPicture() {
  const cols = "minmax(0,1fr) 64px 116px 92px";
  const rows: [string, string, string, boolean, number][] = [
    ["Transza 1", "02 wrz", "Z kapitału", true, 47000],
    ["Transza 2", "30 wrz", "Z kapitału", true, 303000],
    ["Transza 3", "14 sty", "Przy sprzedaży", false, 120000],
  ];
  return (
    <div className="ft-app" style={{ width: 450, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <Tr cols="1fr auto" k="g">
        <span className="ft-c">
          <Ic n="caret" s={12} className="ft-faint" />
          <b>Zakup</b>
          <span className="ft-faint">3</span>
        </span>
        <b className="ft-num">{zl(470000)}</b>
      </Tr>
      <Tr cols={cols} k="h">
        <span>Transza</span>
        <span>Termin</span>
        <span>Skąd</span>
        <span className="ft-c ft-r">Kwota</span>
      </Tr>
      {rows.map(([name, due, from, paid, amount], i) => (
        <Tr key={name} cols={cols} last={i === 2}>
          <span className="ft-c">
            <Box on={paid} />
            {name}
          </span>
          <span className="ft-mut ft-num">{due}</span>
          <span>
            <Pill t={from === "Przy sprzedaży" ? "brand" : "neutral"}>{from}</Pill>
          </span>
          <span className="ft-num ft-c ft-r">{zl(amount)}</span>
        </Tr>
      ))}
    </div>
  );
}

// A set of categories loaded from a template, each waiting for its plan
function TemplatePicture() {
  return (
    <div className="ft-app" style={{ width: 450, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <p className="ft-sh">
        <Ic n="template" s={15} />
        Wczytaj z szablonu
        <span className="ft-mut" style={{ marginLeft: "auto", fontWeight: 500 }}>
          Remont generalny
        </span>
      </p>
      {Object.keys(PLAN)
        .slice(0, 4)
        .map((name, i) => (
          <Tr key={name} cols="1fr auto" last={i === 3}>
            <span className="ft-c">
              <Pill ic="layers">{name}</Pill>
            </span>
            <span className="ft-c ft-faint">
              <Ic n="plus" s={13} />
              ustaw budżet
            </span>
          </Tr>
        ))}
    </div>
  );
}

export function CostsPage() {
  return (
    <Page>
      <Hero
        height={560}
        title="Budżet flipa pod kontrolą."
        sub="Planujesz budżet remontu w kategoriach i zapisujesz koszty z fakturami. Od razu widzisz wydatki, przekroczenia i prognozę zysku."
        story={STORY}
      >
        <CostsWindow />
      </Hero>

      <Sec>
        <Tabs
          label="Widoki kosztów"
          title="Te same koszty na trzy sposoby"
          tabs={[
            {
              name: "Lista",
              text: "Koszty pogrupowane po Twojemu. Przy każdej kategorii widzisz kwotę wydaną i zaplanowaną.",
              media: <ListPicture />,
            },
            {
              name: "Tabela",
              text: "Wszystkie kolumny obok siebie. Sortujesz po dowolnej z nich i ukrywasz zbędne.",
              media: <TablePicture />,
            },
            {
              name: "Budżet",
              text: "Plan dla każdej kategorii z paskiem wykonania. Na dole suma całego budżetu.",
              media: <BudgetPicture />,
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head label="Faktury i pliki" title="Koszt z fakturą w kilka sekund" />
        <Bento
          cards={[
            {
              title: "KSeF",
              lead: "Faktury z KSeF trafiają do Estats same.",
              text: "Estats pobiera faktury z KSeF i proponuje flipa oraz pasujący koszt. Ty tylko zatwierdzasz.",
              size: [280, 177],
              media: <KsefPicture />,
            },
            {
              title: "Plik albo zdjęcie",
              lead: "Przeciągasz PDF albo zdjęcie paragonu.",
              text: "Plik przypinasz do kosztu przy dodawaniu. Trafia też do zakładki Faktury flipa.",
              size: [280, 166],
              media: <DropPicture />,
            },
            {
              title: "Dysk Google",
              lead: "Fakturę wybierasz prosto z Dysku Google.",
              text: "Plik z Dysku przypinasz do kosztu bez pobierania go na komputer.",
              size: [280, 153],
              media: <DrivePicture />,
            },
            {
              title: "Zakup w transzach",
              lead: "Cenę zakupu rozkładasz na transze.",
              text: "Transza ma termin i źródło: z kapitału albo przy sprzedaży. Estats przypomni o niej 14 dni wcześniej.",
              wide: true,
              size: [450, 187],
              media: <TranchesPicture />,
            },
            {
              title: "Szablony budżetu",
              lead: "Kategorie wczytujesz z szablonu.",
              text: "Zestaw kategorii zapisujesz raz i używasz w kolejnych flipach. Kwoty planujesz osobno dla każdego flipa.",
              wide: true,
              size: [450, 191],
              media: <TemplatePicture />,
            },
          ]}
        />
      </Sec>

      <Sec>
        <SideNav
          label="Grupowanie kosztów"
          title="Jedna lista kosztów. Cztery spojrzenia."
          items={[
            {
              name: "Kategoria",
              points: [
                ["Wykonanie budżetu", "Przy każdej kategorii widzisz kwotę wydaną obok planu."],
                [
                  "Przekroczenia",
                  "Kategoria ponad planem dostaje bursztynowy znacznik z kwotą przekroczenia.",
                ],
                ["Koszty poza planem", "Kategorii bez planu ustawisz budżet jednym kliknięciem."],
              ],
              height: 632,
              media: <CostsWindow by="cat" top={false} />,
            },
            {
              name: "Ekipa",
              points: [
                ["Rozliczenie z wykonawcą", "Wszystkie koszty jednej ekipy razem z ich sumą."],
                ["Karta firmy", "Z kosztu przechodzisz prosto do karty firmy w Ekipach."],
              ],
              height: 632,
              media: <CostsWindow by="crew" top={false} />,
            },
            {
              name: "Płatność",
              points: [
                ["Do zapłaty", "Faktury czekające na przelew w jednej grupie."],
                ["Po terminie", "Faktura po terminie płatności zmienia znacznik na bursztynowy."],
                ["Zwroty", "Zwrot ma własne statusy: Do zwrotu i Zwrócone."],
              ],
              height: 591,
              media: <CostsWindow by="pay" top={false} />,
            },
            {
              name: "Miesiąc",
              points: [["Wydatki w czasie", "Sumy kosztów miesiąc po miesiącu."]],
              height: 550,
              media: <CostsWindow by="month" top={false} />,
            },
          ]}
        />
      </Sec>

      <Faq label="FAQ" title="Pytania o koszty i budżet w Estats" items={FAQ.koszty} />

      <Sec>
        <Banner
          cta
          title="Wszystkie koszty flipa w jednym miejscu."
          text="Budżet, faktury i prognoza zysku bez Excela."
        >
          <Fit w={813} h={440}>
            <CostsWindow only={2} />
          </Fit>
        </Banner>
      </Sec>
    </Page>
  );
}
