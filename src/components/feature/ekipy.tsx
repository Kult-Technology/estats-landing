import type { CSSProperties } from "react";

import { HELP_URL } from "../../lib/site";
import { FAQ } from "./faq";
import {
  Banner,
  Cases,
  Dark,
  Faq,
  Flow,
  Head,
  Hero,
  HowTo,
  Page,
  Row,
  Rows,
  Sec,
  Table,
} from "./kit";
import { zl } from "./data";
import { Busy, Grow, Modal, Opt, Pop, Swap, Typed, View } from "./live";
import { useFlags, useInStory, useTyped, type Step } from "./story";
import { App, Chip, Face, Fit, Ic, Pill, Thumb, Tr, Views } from "./ui";

// /funkcjonalnosci/ekipy, built on clickup.com/features/notepad: the hero, four labelled rows and one more, the
// column of linked cards, the how-to card, the comparison table, the use cases, the black card leading
// elsewhere (to the help centre's article, where ClickUp's leads to its free notepad), the questions and
// the closing card. ClickUp's blog posts are left out. Its AI row is what Estats works out by itself.
// Checked in the app (features/contractors, backend domains/crews, 2026-11-30): an entry is a firm with no
// account - name, trades, phone, e-mail, NIP, a contact person and a note; views Lista and Terminarz; the
// list groups by Branża only, a firm with several trades under each; the Terminarz shows 91 days from two
// weeks back, firms by trade, overlapping bookings in lanes of their own and no warning; a firm goes on a
// stage for all of it or two dates; availability reads "Wolna", "Wolna do …", "Wolna od …" or "nie
// wiadomo"; "Zapłacono" adds up the costs recorded with the firm and only money readers see it. Tasks never
// go to a firm, nothing is sent to one, GUS lookup is "Wkrótce", no ratings, marketplace or contracts -
// none claimed.

type Firm = {
  name: string;
  ini: string;
  trades: string[];
  flips: number;
  phone: string;
  nip?: string;
  paid: number;
};

const FIRMS: Firm[] = [
  {
    name: "Glazur-Bud",
    ini: "GB",
    trades: ["Glazura"],
    flips: 3,
    phone: "500 100 201",
    nip: "123 456 32 18",
    paid: 14200,
  },
  {
    name: "Elektro-Instal",
    ini: "EI",
    trades: ["Elektryka"],
    flips: 2,
    phone: "500 100 202",
    paid: 15900,
  },
  {
    name: "Hydro-Instal",
    ini: "HI",
    trades: ["Hydraulika"],
    flips: 4,
    phone: "500 100 203",
    paid: 21300,
  },
  {
    name: "Parkiet Serwis",
    ini: "PS",
    trades: ["Podłogi"],
    flips: 2,
    phone: "500 100 204",
    paid: 4500,
  },
  {
    name: "Malarze Kolor",
    ini: "MK",
    trades: ["Malowanie"],
    flips: 1,
    phone: "500 100 205",
    paid: 6800,
  },
  {
    name: "Stolarnia Drewnex",
    ini: "SD",
    trades: ["Stolarka", "Kuchnie"],
    flips: 2,
    phone: "500 100 206",
    paid: 18400,
  },
];

const TRADES = ["Glazura", "Elektryka", "Hydraulika", "Podłogi", "Malowanie"];

function Firm({ f, s = 20 }: { f: Firm; s?: number }) {
  return (
    <span className="ft-c">
      <i className="ft-ini" style={{ width: s, height: s }}>
        {f.ini}
      </i>
      <b>{f.name}</b>
    </span>
  );
}

// The hero's story, the app's own steps (features/contractors, checked 2026-12-06). Anna adds the plumbers
// the team worked with from the list's „Dodaj ekipę": the create dialog opens on „Ekipa", she types the
// firm's name, picks its trade from „Branża", types its phone and adds it, and the firm takes its place by
// name while the count of crews follows. She looks at the Terminarz and back at the list, where the story
// starts again. (The pointer keeps to the window's left 470px, which every screen that shows the window
// beside the words shows.)
const STORY: Step[] = [
  { ms: 1300, at: "add-firm", set: ["new"] },
  { ms: 1300, type: ["name", "Instal-Pro"] },
  { ms: 1100, at: "trade", set: ["trades"] },
  { ms: 1000, at: "trade-Hydraulika", unset: ["trades"], set: ["plumbing"] },
  // the chip is clicked past where the number will end
  { ms: 1000, at: "phone", x: 118, set: ["phone"] },
  { ms: 1000, type: ["phone", "500 100 207"] },
  { ms: 900, at: "add", set: ["saving"] },
  {
    ms: 1300,
    unset: ["new", "saving", "plumbing", "phone"],
    clear: ["name", "phone"],
    set: ["added"],
  },
  { ms: 1600, at: "view-Terminarz", set: ["timeline"] },
  { ms: 1400, at: "view-Lista", unset: ["timeline", "added"] },
];

// The create dialog on its „Ekipa" tab (features/contractors ContractorFields)
function NewFirm() {
  const flags = useFlags();
  const name = useTyped("name");
  const phone = useTyped("phone");
  return (
    <Modal open={flags("new")} w={440} left={40}>
      <p className="ft-atabs" style={{ padding: "0 0 10px" }}>
        <span>Zadanie</span>
        <span>Koszt</span>
        <span data-on="1">Ekipa</span>
      </p>
      <p style={{ fontSize: 16, lineHeight: "22px", fontWeight: 600, marginTop: 6 }}>
        <Typed text={name} />
        {name ? null : <span className="ft-faint">Nazwa ekipy, np. Bud-Rem Instalacje</span>}
      </p>
      <p className="ft-faint" style={{ marginTop: 2 }}>
        Notatka - nieobowiązkowa
      </p>
      <div className="ft-c" style={{ flexWrap: "wrap", gap: 6, marginTop: 14 }}>
        <span style={{ position: "relative" }}>
          <Chip ic="wrench" pt="trade">
            <Swap v={flags("plumbing") ? "Hydraulika" : "Branża"} room={["Branża", "Hydraulika"]} />
          </Chip>
          <Pop open={flags("trades")} w={180} up>
            {TRADES.slice(0, 5).map((t) => (
              <Opt key={t} pt={`trade-${t}`}>
                <Ic n="wrench" s={14} className="ft-mut" />
                {t}
              </Opt>
            ))}
          </Pop>
        </span>
        <Chip ic="phone" pt="phone">
          {/* room for the placeholder, the widest the field gets, so the chips after it stay put */}
          <span className="ft-lroom">
            <span aria-hidden="true">+48 600 000 000</span>
            {phone ? (
              <span style={{ color: "#0a0a0a" }}>
                <Typed text={phone} />
              </span>
            ) : flags("phone") ? (
              <span className="ft-faint">+48 600 000 000</span>
            ) : (
              <span>Telefon</span>
            )}
          </span>
        </Chip>
        <Chip ic="user">Osoba kontaktowa</Chip>
      </div>
      <p className="ft-faint" style={{ marginTop: 12, fontSize: 12 }}>
        Branżę spoza listy wpiszesz w polu Branża.
      </p>
      <p className="ft-c" style={{ justifyContent: "flex-end", marginTop: 14 }}>
        <span className="ft-btn-a" data-pt="add" style={name ? undefined : { opacity: 0.4 }}>
          <Busy on={flags("saving")}>
            Dodaj ekipę
            <Ic n="chevron-down" s={13} />
          </Busy>
        </span>
      </p>
    </Modal>
  );
}

const ADDED: Firm = {
  name: "Instal-Pro",
  ini: "IP",
  trades: ["Hydraulika"],
  flips: 1,
  phone: "500 100 207",
  paid: 0,
};

function CrewViews({ on }: { on: "Lista" | "Terminarz" }) {
  return (
    <Views
      items={[
        ["view-list", "Lista"],
        ["view-timeline", "Terminarz"],
      ]}
      on={on}
    />
  );
}

// The rail of Ekipy: every firm, then the trades used most
function Rail({ on = "Wszystkie ekipy" }: { on?: string }) {
  const flags = useFlags();
  return (
    <div className="ft-side">
      <p className="ft-side-t">Branże ekip</p>
      <p className="ft-mi" data-on={on === "Wszystkie ekipy" ? "1" : undefined}>
        <Ic n="hammer" s={15} />
        Wszystkie ekipy
        <span className="ft-faint">
          <Swap v={flags("added") ? 7 : 6} />
        </span>
      </p>
      {TRADES.map((t) => (
        <p key={t} className="ft-mi" data-on={on === t ? "1" : undefined}>
          <Ic n="wrench" s={15} />
          {t}
        </p>
      ))}
      <p className="ft-mi ft-faint">
        <Ic n="chevron-down" s={15} />
        Więcej
      </p>
      <p className="ft-mi ft-faint">
        <Ic n="plus" s={15} />
        Nowa branża
      </p>
    </div>
  );
}

function CrewRow({ f, cols, on }: { f: Firm; cols: string; on?: boolean }) {
  return (
    <Tr cols={cols} on={on}>
      <span data-pt={`firm-${f.name}`}>
        <Firm f={f} />
      </span>
      <span className="ft-c">
        <Pill>{f.trades[0]}</Pill>
        {f.trades.length > 1 ? <span className="ft-faint">+1</span> : null}
      </span>
      <span className="ft-num">{f.flips}</span>
      <span className="ft-num ft-mut">{f.phone}</span>
      <span className="ft-num ft-mut">{f.nip ?? "-"}</span>
      <span className="ft-num ft-c ft-r">{zl(f.paid)}</span>
    </Tr>
  );
}

// Ekipy › Lista: the firms with their trades, flips, phone, NIP and what they were paid
function CrewsWindow({ top = true }: { top?: boolean }) {
  // The firm's column keeps its width; the window's right edge cuts the columns past it
  const cols = "168px 104px 44px 100px 112px 96px";
  const story = useInStory();
  const flags = useFlags();
  const timeline = flags("timeline");
  return (
    <App top={top}>
      <div className="ft-body">
        <Rail />
        <div className="ft-main">
          <div className="ft-bar" style={{ paddingTop: 14, paddingBottom: 12 }}>
            <b className="ft-ph">Ekipy</b>
            <CrewViews on={timeline ? "Terminarz" : "Lista"} />
            <span className="ft-bar-r">
              {timeline ? (
                <Chip ic="filter">Wolna w terminie</Chip>
              ) : (
                <>
                  <Chip ic="filter" />
                  <Chip ic="search" />
                  <Chip ic="plus" k="p">
                    Dodaj ekipę
                  </Chip>
                </>
              )}
            </span>
          </div>
          {timeline ? (
            <View k="timeline">
              <Timeline width={1000} name={150} />
            </View>
          ) : (
            <View k="list">
              <Tr cols={cols} k="h">
                <span>Ekipa</span>
                <span>Branża</span>
                <span>Flipy</span>
                <span>Kontakt</span>
                <span>NIP</span>
                <span className="ft-c ft-r">Wydano razem</span>
              </Tr>
              {FIRMS.map((f, i) => (
                <div key={f.name}>
                  <CrewRow f={f} cols={cols} on={i === 0} />
                  {f.name === "Hydro-Instal" ? (
                    <Grow on={flags("added")}>
                      <CrewRow f={ADDED} cols={cols} />
                    </Grow>
                  ) : null}
                </div>
              ))}
              {story ? (
                <Tr cols="1fr">
                  <span className="ft-c ft-faint" data-pt="add-firm">
                    <Ic n="plus" s={14} />
                    Dodaj ekipę
                  </span>
                </Tr>
              ) : null}
            </View>
          )}
        </div>
      </div>
      {story ? <NewFirm /> : null}
    </App>
  );
}

// ---------- the Terminarz: 91 days from two weeks back, firms by trade, a bar for each booking ----------

// Days from 16 November, the first day the Terminarz shows on 30 November
const day = (d: number, m: "lis" | "gru" | "sty" | "lut") =>
  ({ lis: d - 16, gru: 14 + d, sty: 45 + d, lut: 76 + d })[m];
const TODAY = day(30, "lis");
const SPAN = 91;

type Bar = { from: number; to: number; text: string };
type Lane = { firm: Firm; trade: string; bars: Bar[][] };

const LANES: Lane[] = [
  {
    firm: FIRMS[0],
    trade: "Glazura",
    bars: [
      [
        { from: 0, to: day(28, "lis"), text: "Mokotów 12/3 · Łazienka" },
        { from: day(8, "gru"), to: day(19, "gru"), text: "Żoliborz 2/5 · Łazienka" },
      ],
    ],
  },
  {
    firm: FIRMS[1],
    trade: "Elektryka",
    bars: [[{ from: day(24, "lis"), to: day(6, "gru"), text: "Żoliborz 2/5 · Instalacje" }]],
  },
  {
    firm: FIRMS[2],
    trade: "Hydraulika",
    bars: [
      [
        { from: day(1, "gru"), to: day(10, "gru"), text: "Żoliborz 2/5 · Instalacje" },
        { from: day(5, "sty"), to: day(16, "sty"), text: "Wola 7/12 · Łazienka" },
      ],
    ],
  },
  {
    firm: FIRMS[3],
    trade: "Podłogi",
    bars: [
      [{ from: day(1, "gru"), to: day(11, "gru"), text: "Mokotów 12/3 · Podłogi" }],
      [{ from: day(4, "gru"), to: day(13, "gru"), text: "Wola 7/12 · Podłogi" }],
    ],
  },
  {
    firm: FIRMS[4],
    trade: "Malowanie",
    bars: [[{ from: day(12, "gru"), to: day(23, "gru"), text: "Mokotów 12/3 · Malowanie" }]],
  },
];

const MONTHS: [string, number][] = [
  ["Listopad", 15],
  ["Grudzień", 31],
  ["Styczeń", 31],
  ["Luty", 14],
];

function Timeline({ width, name = 170, only }: { width: number; name?: number; only?: number }) {
  const area = width - name - 36;
  const x = (d: number) => (d / SPAN) * area;
  const lanes = only ? LANES.slice(0, only) : LANES;
  let at = 0;
  return (
    <div style={{ position: "relative" }}>
      <div className="ft-tl-h" style={{ paddingLeft: name + 18 }}>
        {MONTHS.map(([m, days]) => {
          const left = x(at);
          at += days;
          return (
            <span key={m} style={{ left: name + 18 + left, width: x(days) }}>
              {m}
            </span>
          );
        })}
      </div>
      <i className="ft-tl-now" style={{ left: name + 18 + x(TODAY) }} />
      {lanes.map((lane) => (
        <div key={lane.firm.name}>
          <p className="ft-tl-g">{lane.trade}</p>
          {lane.bars.map((row, r) => (
            <div key={r} className="ft-tl-r" style={{ gridTemplateColumns: `${name}px 1fr` }}>
              <span>{r === 0 ? <Firm f={lane.firm} /> : null}</span>
              <span className="ft-tl-a">
                {row.map((bar) => {
                  const w = x(bar.to - bar.from + 1);
                  // A bar too short for the flat and its stage names the flat alone
                  const text =
                    w >= bar.text.length * 6.4 + 20 ? bar.text : bar.text.split(" · ")[0];
                  return (
                    <i
                      key={bar.text}
                      className="ft-tl-b"
                      data-past={bar.to < TODAY ? "1" : undefined}
                      style={{ left: x(bar.from), width: w } as CSSProperties}
                    >
                      {text}
                    </i>
                  );
                })}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function TerminarzWindow({ top = true, only }: { top?: boolean; only?: number }) {
  return (
    <App top={top}>
      <div className="ft-body">
        <Rail />
        <div className="ft-main">
          <div className="ft-bar" style={{ paddingTop: 14, paddingBottom: 12 }}>
            <b className="ft-ph">Ekipy</b>
            <CrewViews on="Terminarz" />
            <span className="ft-bar-r">
              <Chip ic="filter">Wolna w terminie</Chip>
            </span>
          </div>
          <Timeline width={1000} name={150} only={only} />
        </div>
      </div>
    </App>
  );
}

// ---------- the rows ----------

// "Dodaj ekipę": the name, then the fields the form shows first
function NewFirmPicture() {
  return (
    <div className="ft-card ft-abs" style={{ left: 50, top: 40, width: 440 }}>
      <div className="ft-pad" style={{ display: "grid", gap: 12 }}>
        <p className="ft-c ft-mut" style={{ fontSize: 12.5 }}>
          <Ic n="hammer" s={15} />
          Ekipa
        </p>
        <span className="ft-ttl">Hydro-Instal</span>
        <div className="ft-fld" style={{ gridTemplateColumns: "150px 1fr" }}>
          <span>
            <Ic n="wrench" s={14} />
            Branża
          </span>
          <span className="ft-c">
            <Pill>Hydraulika</Pill>
          </span>
        </div>
        <div className="ft-fld" style={{ gridTemplateColumns: "150px 1fr" }}>
          <span>
            <Ic n="phone" s={14} />
            Telefon
          </span>
          <span className="ft-num">500 100 203</span>
        </div>
        <div className="ft-fld" style={{ gridTemplateColumns: "150px 1fr" }}>
          <span>
            <Ic n="user" s={14} />
            Osoba kontaktowa
          </span>
          <span>Marek Z.</span>
        </div>
        <span className="ft-in" data-e="1">
          Notatka - nieobowiązkowa
        </span>
      </div>
      <div className="ft-foot">
        <span />
        <span className="ft-btn-a">Dodaj ekipę</span>
      </div>
    </div>
  );
}

// The list grouped by trade: a firm with two trades under each of them, and a new trade typed in
function TradesPicture() {
  const groups: [string, Firm[]][] = [
    ["Kuchnie", [FIRMS[5]]],
    ["Stolarka", [FIRMS[5]]],
    ["Glazura", [FIRMS[0]]],
  ];
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 36, top: 36, width: 410, overflow: "hidden" }}>
        <div className="ft-bar">
          <Chip ic="layers">Branża</Chip>
        </div>
        {groups.map(([trade, firms]) => (
          <div key={trade}>
            <Tr cols="minmax(0,1fr) auto" k="g">
              <span className="ft-c">
                <Ic n="caret" s={12} className="ft-faint" />
                <Pill ic="wrench">{trade}</Pill>
                <span className="ft-faint">{firms.length}</span>
              </span>
              <span />
            </Tr>
            {firms.map((f) => (
              <Tr key={f.name + trade} cols="minmax(0,1fr) auto" on={f.trades.length > 1}>
                <Firm f={f} />
                <span className="ft-mut ft-num">{f.phone}</span>
              </Tr>
            ))}
          </div>
        ))}
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 250, top: 262, width: 250 }}>
        <p className="ft-in" style={{ marginBottom: 4 }}>
          Dekarstwo
        </p>
        <p className="ft-mi">
          <Pill>Hydraulika</Pill>
        </p>
        <p className="ft-mi" data-on="1">
          <Ic n="plus" s={14} />
          Utwórz „Dekarstwo”
        </p>
      </div>
    </>
  );
}

function TerminarzPicture() {
  return (
    <div className="ft-app ft-abs" style={{ left: 30, top: 40, width: 1100 }}>
      <Timeline width={1100} name={150} only={4} />
    </div>
  );
}

// A stage's Zespół: the firms on it, one for the whole stage and one for two dates
function StagePicture() {
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 40, top: 40, width: 300 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 8 }}>
          <p className="ft-c ft-mut" style={{ fontSize: 12.5 }}>
            <Thumb n={3} s={18} />
            Mokotów 12/3
          </p>
          <p className="ft-c">
            <Ic n="flag" s={16} />
            <span className="ft-ttl">Łazienka</span>
          </p>
          <p className="ft-c ft-mut">
            <Ic n="calendar" s={14} />8 gru - 19 gru
          </p>
        </div>
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 190, top: 150, width: 300 }}>
        <p className="ft-menu-h">Na etapie</p>
        <p className="ft-mi">
          <Face who="karolina" />
          Karolina M.
          <Pill>Cały etap</Pill>
        </p>
        <p className="ft-mi" data-on="1">
          <i className="ft-ini">GB</i>
          Glazur-Bud
          <Pill>Cały etap</Pill>
        </p>
        <p className="ft-mi">
          <i className="ft-ini">HI</i>
          Hydro-Instal
          <Pill>8.12 - 10.12</Pill>
        </p>
        <p className="ft-menu-h">Ekipy</p>
        <p className="ft-mi">
          <i className="ft-ini">MK</i>
          Malarze Kolor
        </p>
        <p className="ft-mi ft-faint" style={{ borderTop: "1px solid var(--bd2)", marginTop: 4 }}>
          <Ic n="gear" s={14} />
          Zarządzaj ekipami
        </p>
      </div>
    </>
  );
}

// A firm's card: its facts, when it is free and what it was paid, and its flips
function FirmCardPicture() {
  const f = FIRMS[0];
  const flips: [number, string, string, string, number][] = [
    [3, "Mokotów 12/3", "W remoncie", "wrz - sty", 9800],
    [2, "Żoliborz 2/5", "W remoncie", "lis - lut", 4400],
  ];
  return (
    <div className="ft-card ft-abs" style={{ left: 30, top: 34, width: 480 }}>
      <div className="ft-pad" style={{ display: "grid", gap: 10 }}>
        <p className="ft-c">
          <i className="ft-ini" style={{ width: 28, height: 28, fontSize: 11 }}>
            {f.ini}
          </i>
          <span className="ft-ttl">{f.name}</span>
        </p>
        <div className="ft-kv">
          <span>Branże</span>
          <span>Glazura</span>
          <span>Telefon</span>
          <span className="ft-num">{f.phone}</span>
          <span>Dostępność</span>
          <span>
            <Pill t="success">Wolna do 7 gru</Pill>
          </span>
          <span>Zapłacono</span>
          <span className="ft-num">
            <b>{zl(f.paid)}</b> <span className="ft-faint">z 2 flipów</span>
          </span>
        </div>
      </div>
      <p className="ft-sh" style={{ borderTop: "1px solid var(--bd2)", paddingTop: 12 }}>
        Flipy
      </p>
      {flips.map(([n, name, status, when, paid], i) => (
        <Tr key={name} cols="minmax(0,1fr) 92px 74px 84px" last={i === flips.length - 1}>
          <span className="ft-c">
            <Thumb n={n as 2 | 3} />
            {name}
          </span>
          <span>
            <Pill t="warning">{status}</Pill>
          </span>
          <span className="ft-mut">{when}</span>
          <span className="ft-num ft-c ft-r">{zl(paid)}</span>
        </Tr>
      ))}
    </div>
  );
}

// ---------- the how-to steps ----------

function StepAdd() {
  return (
    <div className="ft-app" style={{ position: "absolute", inset: 0, borderRadius: 16 }}>
      <div className="ft-bar">
        <b className="ft-ph" style={{ fontSize: 17 }}>
          Ekipy
        </b>
        <span className="ft-bar-r">
          <Chip ic="search" />
          <Chip ic="plus" k="p">
            Dodaj ekipę
          </Chip>
        </span>
      </div>
      <div style={{ padding: "26px 40px", display: "grid", justifyItems: "center", gap: 6 }}>
        <Ic n="hammer" s={24} className="ft-faint" />
        <b>Brak ekip</b>
        <span className="ft-mut" style={{ whiteSpace: "normal", textAlign: "center" }}>
          Dodaj pierwszą ekipę, aby zbudować bazę sprawdzonych firm.
        </span>
      </div>
    </div>
  );
}

function StepTrades() {
  return (
    <div className="ft-app" style={{ position: "absolute", inset: 0, borderRadius: 16 }}>
      <p className="ft-sh" style={{ paddingTop: 16 }}>
        Stolarnia Drewnex
      </p>
      <div className="ft-pad" style={{ display: "grid", gap: 10, paddingTop: 4 }}>
        <div className="ft-fld" style={{ gridTemplateColumns: "150px 1fr" }}>
          <span>
            <Ic n="wrench" s={14} />
            Branża
          </span>
          <span className="ft-c">
            <Pill>Stolarka</Pill>
            <Pill>Kuchnie</Pill>
          </span>
        </div>
        <div className="ft-card ft-menu" style={{ width: 240, marginLeft: 140 }}>
          <p className="ft-mi" data-on="1">
            <Pill>Kuchnie</Pill>
            <Ic n="check" s={14} />
          </p>
          <p className="ft-mi">
            <Pill>Stolarka</Pill>
            <Ic n="check" s={14} />
          </p>
          <p className="ft-mi">
            <Pill>Malowanie</Pill>
          </p>
        </div>
      </div>
    </div>
  );
}

function StepStage() {
  return (
    <div className="ft-app" style={{ position: "absolute", inset: 0, borderRadius: 16 }}>
      <div className="ft-menu">
        <p className="ft-menu-h">Na etapie</p>
        <p className="ft-mi">
          <i className="ft-ini">GB</i>
          Glazur-Bud
          <Pill>Cały etap</Pill>
        </p>
        <p className="ft-mi" data-on="1">
          <i className="ft-ini">HI</i>
          Hydro-Instal
          <Pill>8.12 - 10.12</Pill>
        </p>
        <p className="ft-menu-h">Ekipy</p>
        <p className="ft-mi">
          <i className="ft-ini">EI</i>
          Elektro-Instal
        </p>
        <p className="ft-mi">
          <i className="ft-ini">MK</i>
          Malarze Kolor
        </p>
      </div>
    </div>
  );
}

function StepTimeline() {
  return (
    <div className="ft-app" style={{ position: "absolute", inset: 0, borderRadius: 16 }}>
      <div className="ft-bar">
        <CrewViews on="Terminarz" />
      </div>
      <Timeline width={980} name={130} only={3} />
    </div>
  );
}

export function CrewsPage() {
  return (
    <Page>
      <Hero
        height={500}
        title="Sprawdzone ekipy i ich terminy pod ręką."
        sub="Zapisujesz firmy, z którymi pracujesz. Każdą dodajesz do etapu remontu na cały etap albo na wybrane dni."
        more="Terminarz pokazuje, która ekipa jest wolna. Firma nie potrzebuje konta w Estats."
        story={STORY}
      >
        <CrewsWindow />
      </Hero>

      <Rows>
        <Row
          label="Baza firm"
          title="Wszystkie ekipy w jednej bazie"
          text="Przy firmie zapisujesz branże, telefon i NIP. Możesz dodać e-mail, osobę kontaktową i notatkę. Telefon i NIP dopiszesz prosto w wierszu listy."
        >
          <NewFirmPicture />
        </Row>
        <Row
          flip
          label="Branże"
          title="Branże porządkują listę"
          text="Ekipy grupujesz po branżach. Firma z kilkoma branżami pojawia się w każdej z nich. Nową branżę dopisujesz prosto w formularzu."
        >
          <TradesPicture />
        </Row>
        <Row
          label="Terminarz"
          title="Widzisz, która ekipa jest wolna"
          text="Terminarz pokazuje rezerwacje każdej firmy we wszystkich flipach. Nakładające się prace jednej ekipy widzisz na osobnych liniach."
        >
          <TerminarzPicture />
        </Row>
        <Row
          flip
          label="Etapy"
          title="Ekipa na etapie remontu"
          text="Firmę dodajesz do etapu na cały etap albo na dwie wybrane daty. Rezerwacja od razu trafia do Terminarza."
        >
          <StagePicture />
        </Row>
        <Row
          title="Dostępność liczy się sama"
          text="Przy każdej firmie widzisz, do kiedy albo od kiedy jest wolna. Estats liczy to z jej rezerwacji. Na karcie firmy widzisz też, ile jej dotąd zapłacono."
        >
          <FirmCardPicture />
        </Row>
      </Rows>

      <Sec>
        <Flow
          label="Połączone z flipem"
          title="Więcej niż lista kontaktów"
          lead="Numer w telefonie nie powie, gdzie ekipa dziś pracuje ani ile już jej zapłacono."
          text="Ekipy są w tej samej aplikacji co etapy, koszty i zespół flipa. Rezerwacja z etapu trafia do Terminarza. Koszt z ekipą trafia na kartę firmy."
          note="Firma nie potrzebuje konta w Estats."
          items={[
            {
              icon: "hammer",
              title: "Ekipy",
              text: "Baza firm, branże i kontakt",
              tint: "#0070f3",
            },
            {
              icon: "flag",
              title: "Etapy",
              text: "Ekipa na cały etap albo wybrane dni",
              tint: "#16a34a",
            },
            {
              icon: "view-timeline",
              title: "Terminarz",
              text: "Rezerwacje we wszystkich flipach",
              tint: "#7c3aed",
            },
            { icon: "wallet", title: "Koszty", text: "Koszty z ekipą i ich suma", tint: "#d97706" },
            {
              icon: "users",
              title: "Zespół flipa",
              text: "Ekipy flipa obok prowadzących",
              tint: "#0d9488",
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head left label="Jak to działa" title="Jak zacząć z Ekipami" />
        <HowTo
          steps={[
            {
              title: "Dodaj ekipę",
              text: "W Ekipach wybierz Dodaj ekipę. Wpisz nazwę, branżę i telefon. Resztę uzupełnisz później.",
              media: <StepAdd />,
            },
            {
              title: "Ustaw branże",
              text: "Branżę wybierasz z listy albo dopisujesz nową. Firma może mieć ich kilka.",
              media: <StepTrades />,
            },
            {
              title: "Dodaj ekipę do etapu",
              text: "W etapie otwórz Zespół i wybierz firmę z sekcji Ekipy. Ustaw cały etap albo dwie daty.",
              media: <StepStage />,
            },
            {
              title: "Sprawdź Terminarz",
              text: "Przełącz Ekipy na widok Terminarz. Zobaczysz, kto jest zajęty w najbliższych tygodniach.",
              media: <StepTimeline />,
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head
          label="Porównanie"
          title="Ekipy w Estats a Excel, WhatsApp i kontakty w telefonie"
          sub="Tam też zapiszesz numer do ekipy. Różnica zaczyna się przy terminach i kosztach."
        />
        <Table
          tools={[
            { name: "Estats", mark: true },
            { name: "Excel" },
            { name: "WhatsApp" },
            { name: "Kontakty" },
          ]}
          rows={[
            {
              title: "Telefon i osoba kontaktowa",
              text: "Numer i nazwisko pod ręką, gdy trzeba zadzwonić.",
              has: [true, true, true, true],
            },
            {
              title: "Ekipa przypięta do etapu",
              text: "Firma pracuje na całym etapie albo w wybrane dni.",
              has: [true, false, false, false],
            },
            {
              title: "Terminarz wszystkich ekip",
              text: "Rezerwacje każdej firmy we wszystkich flipach na jednej osi czasu.",
              has: [true, false, false, false],
            },
            {
              title: "Suma kosztów firmy",
              text: "Koszty z ekipą sumują się na jej karcie bez formuł.",
              has: [true, false, false, false],
            },
            {
              title: "Historia współpracy",
              text: "Flipy, przy których firma pracowała, zbierają się na jej karcie.",
              has: [true, false, false, false],
            },
            {
              title: "Bez konta dla firmy",
              text: "Ekipa nie instaluje żadnej aplikacji i nie zakłada konta.",
              has: [true, true, false, true],
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head
          label="Dla kogo"
          title="Dla kogo są Ekipy?"
          sub="Dla każdego, kto zleca prace na remoncie i chce mieć firmy pod ręką."
        />
        <Cases
          items={[
            {
              title: "Flipper",
              text: "Masz pod ręką firmy sprawdzone na kilku remontach. Przy nowym flipie widzisz, kto jest wolny i ile mu dotąd zapłacono.",
            },
            {
              title: "Koordynator remontu",
              text: "Rezerwujesz ekipy na etapy i pilnujesz terminów. Terminarz pokazuje, gdzie prace jednej firmy na siebie nachodzą.",
            },
            {
              title: "Firma z kilkoma flipami",
              text: "Jedna baza firm dla wszystkich flipów i inwestycji. Nikt nie szuka numeru w cudzym telefonie.",
            },
            {
              title: "Księgowość",
              text: "Koszty z ekipą zbierają się na karcie firmy. Kwoty widzi tylko rola z dostępem do pieniędzy.",
            },
          ]}
        />
      </Sec>

      <Sec>
        <Dark
          title="Zobacz poradnik o Ekipach"
          text="Centrum pomocy Estats pokazuje krok po kroku, jak dodać firmy, ustawić branże i czytać Terminarz."
          href={`${HELP_URL}/remont/ekipy/`}
          button="Otwórz poradnik"
        />
      </Sec>

      <Faq label="FAQ" title="Pytania o ekipy w Estats" items={FAQ.ekipy} />

      <Sec>
        <Banner
          cta
          title="Wszystkie ekipy w jednym miejscu."
          text="Baza firm, Terminarz i koszty bez szukania numerów w telefonie."
        >
          <Fit w={813} h={440}>
            <TerminarzWindow top={false} />
          </Fit>
        </Banner>
      </Sec>
    </Page>
  );
}
