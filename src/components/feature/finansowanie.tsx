import type { ReactNode } from "react";

import { FAQ } from "./faq";
import {
  Bento,
  Closing,
  Compare,
  Faq,
  Head,
  Hero,
  Page,
  Row,
  Rows,
  Sec,
  Security,
  Steps,
  Wide,
} from "./kit";
import { zl } from "./data";
import { Busy, Grow, Modal, Swap, Typed } from "./live";
import { useFlags, useInStory, useTyped, type Step } from "./story";
import {
  App,
  Box,
  Chip,
  Face,
  Ic,
  Pill,
  Prog,
  Tr,
  Views,
  type IcName,
  type Tone,
  type Who,
} from "./ui";

// /funkcjonalnosci/finansowanie, built on clickup.com/features/sync-up: hero, before/after, three rows (here the
// three kinds of source), two rows (what Estats counts), a wide picture (what the investor sees), two
// cards over six small points, three steps, security, the closing card. The example is Żoliborz 2/5:
// bought for 420 000 zł with a 90 000 zł budget, paid for with 160 000 zł of own money, 200 000 zł from
// Adam N. for 35% of the profit and a 150 000 zł loan at 10%. From 1 Oct to the planned sale on 24 Feb is
// 146 days, so the loan costs 150 000 x 10% x 146/365 = 6 000 zł; at 596 000 zł the profit is 80 000 zł.
// Checked in the app (features/financing, 2026-11-28): three kinds only (a bank is a loan's party);
// simple interest counted per day; shares add up to 100% and the flipper keeps the rest; instalments are
// "Wpłaty"; agreements are files pinned to a source; an investor sees only their own money. Not there, so
// not claimed: bank integration, transfers, contract generation, tax, reminders about a funder's instalment.

type Source = {
  who?: Who;
  icon?: IcName;
  name: string;
  kind: "Środki własne" | "Udział w zysku" | "Pożyczka";
  clause: string;
  amount: number;
  paid: number;
  share?: string;
  shareNote?: string;
  rate?: string;
  due?: string;
  status: [string, Tone];
};

const KIND_ICON: Record<Source["kind"], IcName> = {
  "Środki własne": "card",
  "Udział w zysku": "trending-up",
  Pożyczka: "bank",
};

const SOURCES: Source[] = [
  {
    icon: "card",
    name: "Środki własne",
    kind: "Środki własne",
    clause: "Twoje pieniądze",
    amount: 160000,
    paid: 160000,
    share: "65%",
    shareNote: "reszta zysku",
    status: ["Wpłacone", "success"],
  },
  {
    who: "adam",
    name: "Adam N.",
    kind: "Udział w zysku",
    clause: "z gwarancją",
    amount: 200000,
    paid: 150000,
    share: "35%",
    due: "30 cze 2027",
    status: ["Częściowo wpłacone", "warning"],
  },
  {
    icon: "building",
    name: "Kapitał Plus",
    kind: "Pożyczka",
    clause: "odsetki",
    amount: 150000,
    paid: 150000,
    rate: "10%",
    due: "24 lut 2027",
    status: ["Wpłacone", "success"],
  },
];

const COLS = "minmax(0,1fr) 80px 124px 82px 70px 84px 130px";

// 150000 -> "150 000", for an amount whose unit stands once after a pair of them
const plain = (n: number) => zl(n).replace(/\u00a0zł$/, "");

function Party({ s, size = 24 }: { s: Source; size?: number }) {
  return s.who ? (
    <Face who={s.who} s={size} />
  ) : (
    <i className="ft-ini" style={{ width: size, height: size, borderRadius: 7 }}>
      <Ic n={s.icon ?? "building"} s={14} />
    </i>
  );
}

function SourceRow({ s, pt, tint }: { s: Source; pt?: string; tint?: boolean }) {
  return (
    <div className={tint ? "ft-ltint" : undefined}>
      <Tr cols={COLS}>
        <span className="ft-c" style={{ padding: "9px 0" }} data-pt={pt}>
          <Party s={s} />
          <span style={{ display: "grid", gap: 3, minWidth: 0 }}>
            <b>{s.name}</b>
            <span className="ft-mut" style={{ fontSize: 12 }}>
              {s.clause}
            </span>
          </span>
        </span>
        <span className="ft-num">{zl(s.amount)}</span>
        <span style={{ display: "grid", gap: 5 }}>
          <span style={{ display: "flex" }}>
            <Prog v={(s.paid / s.amount) * 100} />
          </span>
          <span className="ft-num ft-mut" style={{ fontSize: 12 }}>
            <Swap v={s.paid} pop>
              {plain(s.paid)}
            </Swap>{" "}
            z {zl(s.amount)}
          </span>
        </span>
        <span style={{ display: "grid", gap: 2 }}>
          <span className="ft-num">{s.share ?? ""}</span>
          {s.shareNote ? (
            <span className="ft-mut" style={{ fontSize: 12 }}>
              {s.shareNote}
            </span>
          ) : null}
        </span>
        <span style={{ display: "grid", gap: 2 }}>
          <span className="ft-num">{s.rate ?? ""}</span>
          {s.rate ? (
            <span className="ft-mut" style={{ fontSize: 12 }}>
              w skali roku
            </span>
          ) : null}
        </span>
        <span className="ft-mut ft-num">{s.due ?? ""}</span>
        <span>
          <Pill t={s.status[1]} ic={s.status[1] === "success" ? "check" : undefined}>
            <Swap v={s.status[0]} />
          </Pill>
        </span>
      </Tr>
    </div>
  );
}

// The hero's story, the app's own steps (features/financing SourceView and InstalmentDialog, checked
// 2026-12-06). Anna opens Adam N.'s source and adds his last instalment with „Dodaj wpłatę": she types the
// amount, marks it „Wpłacone" and adds it, and the source's payments, sum and status follow. She closes the
// view on a list that has caught up, opens the flip's own money to look at it and closes it again, where
// the story starts over. (The views open in the window's left 470px, which every screen that shows the window
// beside the words shows, and the payment's dialog stands over the payments, so the source's sum and status
// stay in view.)
const STORY: Step[] = [
  { ms: 1400, at: "src-adam", set: ["view-adam"] },
  { ms: 1300, at: "add-pay", set: ["pay"] },
  { ms: 1100, type: ["amount", "50 000,00"] },
  { ms: 1100, at: "paid-chip", set: ["paid-chip"] },
  { ms: 900, at: "pay-add", set: ["saving"] },
  { ms: 1300, unset: ["pay", "saving", "paid-chip"], clear: ["amount"], set: ["paid"] },
  { ms: 1300, at: "close-adam", unset: ["view-adam"], set: ["tint"] },
  // pressed right of the name, so the view opens with the pointer on its empty middle
  { ms: 1500, at: "src-own", x: 120, set: ["view-own"], unset: ["tint", "paid"] },
  { ms: 1400, at: "close-own", unset: ["view-own"] },
];

const PAYMENTS: [string, number, string][] = [
  ["Wpłata 1", 100000, "01.10.2026"],
  ["Wpłata 2", 50000, "15.10.2026"],
];

// A source opened from its row (SourceView): its kind, its terms, its payments and „Dodaj wpłatę"
function SourceView({ s, k }: { s: Source; k: "adam" | "own" }) {
  const flags = useFlags();
  const paid = k === "adam" && flags("paid");
  const rows: [string, ReactNode][] = [
    ["Kwota", zl(s.amount)],
    [
      "Wpłacone",
      <Swap key="p" v={s.paid} pop>
        {zl(s.paid)}
      </Swap>,
    ],
    [s.rate ? "Oprocentowanie" : "Udział w zysku", s.rate ?? s.share ?? ""],
    ["Termin zwrotu", s.due ?? ""],
  ];
  // a term the source has not (own money is never paid back) is left out
  return (
    // Own money's view stands over Adam N.'s row, which goes back to how the story found it under the view
    <Modal open={flags(`view-${k}`)} w={448} left={22} top={k === "own" ? 104 : 34}>
      <p className="ft-c" style={{ justifyContent: "space-between" }}>
        <span className="ft-c ft-mut" style={{ gap: 6 }}>
          Żoliborz 2/5 <span className="ft-faint">/</span>{" "}
          <b style={{ color: "#0a0a0a" }}>{s.name}</b>
        </span>
        <span data-pt={`close-${k}`} style={{ display: "inline-flex" }}>
          <Ic n="x" s={16} className="ft-mut" />
        </span>
      </p>
      <p style={{ marginTop: 12 }}>
        <Pill t="brand" ic={KIND_ICON[s.kind]}>
          {s.kind}
        </Pill>
      </p>
      <p className="ft-c" style={{ marginTop: 8, gap: 10 }}>
        <Party s={s} size={28} />
        <b style={{ fontSize: 18, lineHeight: "24px" }}>{s.name}</b>
        <span style={{ marginLeft: "auto" }}>
          <Pill t={s.status[1]} ic={s.status[1] === "success" ? "check" : undefined}>
            <Swap v={s.status[0]} />
          </Pill>
        </span>
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px 18px",
          marginTop: 14,
          paddingBottom: 12,
          borderBottom: "1px solid var(--bd2)",
        }}
      >
        {rows
          .filter(([, value]) => value !== "")
          .map(([key, value]) => (
            <p key={key} style={{ display: "grid", gap: 1 }}>
              <span className="ft-mut" style={{ fontSize: 12 }}>
                {key}
              </span>
              <span className="ft-num">{value}</span>
            </p>
          ))}
      </div>
      {k === "adam" ? (
        <>
          <span className="ft-lmh" style={{ padding: "12px 0 4px" }}>
            Wpłaty
          </span>
          {PAYMENTS.map(([name, amount, date]) => (
            <Instalment key={name} name={name} amount={amount} date={date} />
          ))}
          <Grow on={paid}>
            <div className="ft-ltint">
              <Instalment name="Wpłata 3" amount={50000} date="22.10.2026" />
            </div>
          </Grow>
          <p className="ft-c ft-faint" style={{ gap: 6, padding: "8px 0 0" }} data-pt="add-pay">
            <Ic n="plus" s={14} />
            Dodaj wpłatę
          </p>
        </>
      ) : (
        <>
          <span className="ft-lmh" style={{ padding: "12px 0 4px" }}>
            Wpłaty
          </span>
          <Instalment name="Wpłata 1" amount={s.paid} date="02.09.2026" />
        </>
      )}
    </Modal>
  );
}

function Instalment({ name, amount, date }: { name: string; amount: number; date: string }) {
  return (
    <p className="ft-c" style={{ gap: 12, minHeight: 34, borderBottom: "1px solid var(--bd2)" }}>
      <span style={{ flex: 1 }}>{name}</span>
      <span className="ft-num">{zl(amount)}</span>
      <span className="ft-num ft-mut" style={{ width: 84 }}>
        {date}
      </span>
      <Box on />
    </p>
  );
}

// „Nowa wpłata" (InstalmentDialog): the amount, its day, whether it is in, and „Dodaj wpłatę"
function NewInstalment() {
  const flags = useFlags();
  const amount = useTyped("amount");
  return (
    <Modal open={flags("pay")} w={330} left={80} top={262}>
      <b style={{ fontSize: 15 }}>Nowa wpłata</b>
      <p
        className="ft-num"
        style={{ marginTop: 12, fontSize: 22, lineHeight: "28px", fontWeight: 600 }}
      >
        <Typed text={amount} />
        {amount ? null : <span className="ft-faint">0,00</span>}
        <span className="ft-faint"> zł</span>
      </p>
      <div className="ft-c" style={{ gap: 6, marginTop: 12 }}>
        <Chip ic="calendar">22 paź</Chip>
        <Chip ic="check-circle" pt="paid-chip">
          <Swap v={flags("paid-chip") ? "Wpłacone" : "Jeszcze nie"} />
        </Chip>
      </div>
      <p className="ft-c" style={{ justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
        <span className="ft-btn-a" data-k="s">
          Anuluj
        </span>
        <span className="ft-btn-a" data-pt="pay-add" style={amount ? undefined : { opacity: 0.4 }}>
          <Busy on={flags("saving")}>Dodaj wpłatę</Busy>
        </span>
      </p>
    </Modal>
  );
}

// The Finansowanie section of the flip: every source of its money, grouped by kind
function FinancingWindow() {
  const story = useInStory();
  const flags = useFlags();
  const sources = SOURCES.map((s) =>
    s.who === "adam" && flags("paid")
      ? { ...s, paid: s.amount, status: ["Wpłacone", "success"] as Source["status"] }
      : s,
  );
  return (
    <App tab="financing" flip="Żoliborz 2/5">
      <div className="ft-bar">
        <Views items={[["view-list", "Lista"]]} on="Lista" count="3 źródła" />
        <span className="ft-bar-r">
          <Chip ic="layers">Rodzaj</Chip>
          <Chip ic="bank">Wpłaty</Chip>
          <Chip ic="plus" k="p">
            Dodaj źródło
          </Chip>
        </span>
      </div>
      <Tr cols={COLS} k="h">
        <span>Źródło</span>
        <span>Kwota</span>
        <span>Wpłacone</span>
        <span>Udział w zysku</span>
        <span>Oprocent.</span>
        <span>Termin zwrotu</span>
        <span>Status</span>
      </Tr>
      {sources.map((s) => (
        <div key={s.name}>
          <Tr cols="1fr" k="g">
            <span className="ft-c">
              <Ic n="caret" s={12} className="ft-faint" />
              <Pill t="brand" ic={KIND_ICON[s.kind]}>
                {s.kind}
              </Pill>
              <span className="ft-faint">1</span>
            </span>
          </Tr>
          <SourceRow
            s={s}
            pt={s.who === "adam" ? "src-adam" : s.kind === "Środki własne" ? "src-own" : undefined}
            tint={s.who === "adam" && flags("tint")}
          />
        </div>
      ))}
      {story ? (
        <>
          <SourceView s={sources[1]} k="adam" />
          <SourceView s={sources[0]} k="own" />
          <NewInstalment />
        </>
      ) : null}
    </App>
  );
}

function Field({ icon, name, children }: { icon: IcName; name: string; children: ReactNode }) {
  return (
    <p className="ft-fld">
      <span>
        <Ic n={icon} s={14} />
        {name}
      </span>
      <span className="ft-c">{children}</span>
    </p>
  );
}

// A source open on its terms
function SourceCard({ s, top, children }: { s: Source; top: number; children?: ReactNode }) {
  return (
    <div className="ft-card ft-abs" style={{ left: 50, top, width: 440 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad">
          <p className="ft-c ft-mut" style={{ fontSize: 12, marginBottom: 8 }}>
            Żoliborz 2/5
            <Ic n="chevron-right" s={12} />
            Finansowanie
          </p>
          <p className="ft-c" style={{ marginBottom: 10 }}>
            <Party s={s} size={28} />
            <span className="ft-ttl">{s.name}</span>
          </p>
          <Field icon={KIND_ICON[s.kind]} name="Rodzaj">
            <Pill t="brand">{s.kind}</Pill>
          </Field>
          <Field icon="coins" name="Kwota">
            <span className="ft-num">{zl(s.amount)}</span>
          </Field>
          {children}
          <Field icon="check-circle" name="Status">
            <Pill t={s.status[1]} ic={s.status[1] === "success" ? "check" : undefined}>
              {s.status[0]}
            </Pill>
          </Field>
        </div>
      </div>
    </div>
  );
}

function OwnPicture() {
  return (
    <SourceCard s={SOURCES[0]} top={76}>
      <Field icon="percent" name="Udział w zysku">
        <span className="ft-num">65%</span>
        <span className="ft-mut">reszta zysku</span>
      </Field>
    </SourceCard>
  );
}

function SharePicture() {
  return (
    <SourceCard s={SOURCES[1]} top={40}>
      <Field icon="percent" name="Udział w zysku">
        <span className="ft-num">35%</span>
      </Field>
      <Field icon="shield" name="Gwarancja">
        <span className="ft-num">{zl(12000)}</span>
      </Field>
      <Field icon="calendar" name="Termin zwrotu">
        <span className="ft-num">30 cze 2027</span>
      </Field>
    </SourceCard>
  );
}

// A loan being added: who lends, on what terms, and the three ways to settle it
function LoanPicture() {
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 30, top: 34, width: 400 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <p className="ft-atabs">
            <span>
              <Ic n="card" s={14} />
              Środki własne
            </span>
            <span>
              <Ic n="trending-up" s={14} />
              Udział w zysku
            </span>
            <span data-on="1">
              <Ic n="bank" s={14} />
              Pożyczka
            </span>
          </p>
          <div className="ft-pad" style={{ display: "grid", gap: 12 }}>
            <p style={{ display: "grid", gap: 2 }}>
              <span className="ft-mut" style={{ fontSize: 12 }}>
                Kto finansuje?
              </span>
              <span className="ft-ttl">Kapitał Plus</span>
            </p>
            <p className="ft-c" style={{ flexWrap: "wrap" }}>
              <Chip ic="coins">{zl(150000)}</Chip>
              <Chip ic="scale" k="q">
                Odsetki
              </Chip>
              <Chip ic="percent">10% w skali roku</Chip>
              <Chip ic="calendar">Start odsetek 1 paź</Chip>
              <Chip ic="calendar">Termin zwrotu 24 lut</Chip>
            </p>
          </div>
        </div>
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 176, top: 206, width: 210 }}>
        <p className="ft-menu-h">Rozliczenie</p>
        <p className="ft-mi" data-on="1">
          <Ic n="percent" s={15} />
          Odsetki
          <Ic n="check" s={14} />
        </p>
        <p className="ft-mi">
          <Ic n="trending-up" s={15} />
          Udział w zysku
        </p>
        <p className="ft-mi">
          <Ic n="undo" s={15} />
          Sam zwrot
        </p>
      </div>
    </>
  );
}

// How the loan's interest adds up, day by day
function InterestPicture() {
  const rows: [string, string][] = [
    ["Kwota pożyczki", zl(150000)],
    ["Oprocentowanie", "10% w skali roku"],
    ["Start odsetek", "1 paź 2026"],
    ["Planowana sprzedaż", "24 lut 2027"],
    ["Liczba dni", "146"],
  ];
  return (
    <div className="ft-card ft-abs" style={{ left: 70, top: 56, width: 400 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
          <Ic n="percent" s={16} />
          Odsetki od pożyczki
        </p>
        {rows.map(([name, value]) => (
          <Tr key={name} cols="1fr auto">
            <span className="ft-mut">{name}</span>
            <span className="ft-num">{value}</span>
          </Tr>
        ))}
        <Tr cols="1fr auto" last on>
          <b>Odsetki w kosztach flipa</b>
          <b className="ft-num">{zl(6000)}</b>
        </Tr>
      </div>
    </div>
  );
}

// A lender paid interest takes none of the profit: the interest is already a cost of the flip, so the app's
// table prints a dash in the profit column and hands back the capital (finance/calc/profit.py party_profit).
const PAYOUTS: { s: Source; who: string; terms: string; profit: number | null }[] = [
  { s: SOURCES[0], who: "Ty", terms: "reszta zysku 65%", profit: 52000 },
  { s: SOURCES[1], who: "Adam N.", terms: "35% zysku", profit: 28000 },
  { s: SOURCES[2], who: "Kapitał Plus", terms: "odsetki 10%", profit: null },
];

// "Kto ile dostanie" in the Sprzedaż section: each party's capital back, its profit and the payout
function SplitPicture() {
  const cols = "minmax(0,1fr) 96px 84px 84px";
  return (
    <div className="ft-card ft-abs" style={{ left: 24, top: 64, width: 492 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
          Kto ile dostanie
          <span className="ft-mut" style={{ marginLeft: "auto", fontWeight: 500 }}>
            Realistyczny · {zl(596000)}
          </span>
        </p>
        <Tr cols={cols} k="h">
          <span>Komu</span>
          <span className="ft-c ft-r">Zwrot kapitału</span>
          <span className="ft-c ft-r">Zysk</span>
          <span className="ft-c ft-r">Do wypłaty</span>
        </Tr>
        {PAYOUTS.map((p, i) => (
          <Tr key={p.who} cols={cols} last={i === 2}>
            <span className="ft-c" style={{ padding: "8px 0" }}>
              <Party s={p.s} />
              <span style={{ display: "grid", gap: 2 }}>
                <b>{p.who}</b>
                <span className="ft-mut" style={{ fontSize: 12 }}>
                  {p.terms}
                </span>
              </span>
            </span>
            <span className="ft-num ft-c ft-r">{zl(p.s.amount)}</span>
            {p.profit === null ? (
              <span className="ft-c ft-r ft-faint">-</span>
            ) : (
              <span className="ft-num ft-c ft-r ft-green">{zl(p.profit)}</span>
            )}
            <b className="ft-num ft-c ft-r">{zl(p.s.amount + (p.profit ?? 0))}</b>
          </Tr>
        ))}
      </div>
    </div>
  );
}

// The same flip twice: every source as the flipper sees it, and the one source its investor sees
function AccessPicture() {
  const cols = "minmax(0,1fr) 100px 150px";
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 48, top: 46, width: 540 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
            <Face who="anna" s={22} />
            Widzisz Ty
            <span className="ft-mut" style={{ marginLeft: "auto", fontWeight: 500 }}>
              3 źródła
            </span>
          </p>
          {SOURCES.map((s, i) => (
            <Tr key={s.name} cols={cols} last={i === 2}>
              <span className="ft-c" style={{ padding: "9px 0" }}>
                <Party s={s} />
                <span style={{ display: "grid", gap: 2 }}>
                  <b>{s.name}</b>
                  <span className="ft-mut" style={{ fontSize: 12 }}>
                    {s.kind}
                  </span>
                </span>
              </span>
              <span className="ft-num ft-c ft-r">{zl(s.amount)}</span>
              <span className="ft-c ft-r">
                <Pill t={s.status[1]}>{s.status[0]}</Pill>
              </span>
            </Tr>
          ))}
        </div>
      </div>
      <span
        className="ft-card ft-abs ft-c"
        style={{
          left: 606,
          top: 176,
          width: 44,
          height: 44,
          borderRadius: 22,
          justifyContent: "center",
          color: "#0070f3",
        }}
      >
        <Ic n="eye" s={20} />
      </span>
      <div className="ft-card ft-abs" style={{ left: 672, top: 74, width: 360 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
            <Face who="adam" s={22} />
            Widzi Adam N.
          </p>
          <div className="ft-pad" style={{ paddingTop: 4, display: "grid", gap: 2 }}>
            <Field icon="trending-up" name="Rodzaj">
              <Pill t="brand">Udział w zysku 35%</Pill>
            </Field>
            <Field icon="coins" name="Wkład">
              <span className="ft-num">{zl(200000)}</span>
            </Field>
            <Field icon="bank" name="Wpłacone">
              <span style={{ display: "flex", width: 54 }}>
                <Prog v={75} />
              </span>
              <span className="ft-num ft-mut">{zl(150000)}</span>
            </Field>
            <Field icon="wallet" name="Twoja wypłata">
              <b className="ft-num">{zl(228000)}</b>
            </Field>
          </div>
        </div>
      </div>
    </>
  );
}

// A source's money in instalments: the amount, the day and whether it has come in
function InstalmentsPicture() {
  const cols = "minmax(0,1fr) 88px 70px 78px";
  const rows: [string, string, string | null][] = [
    ["Wpłata 1", "01 wrz", "01 wrz"],
    ["Wpłata 2", "01 paź", "02 paź"],
    ["Wpłata 3", "01 lis", "01 lis"],
    ["Wpłata 4", "12 gru", null],
  ];
  return (
    <div className="ft-app" style={{ width: 420, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <p className="ft-sh">
        Wpłaty
        <span className="ft-mut" style={{ marginLeft: "auto", fontWeight: 500 }}>
          zostaje {zl(50000)} z {zl(200000)}
        </span>
      </p>
      <Tr cols={cols} k="h">
        <span>Wpłata</span>
        <span className="ft-c ft-r">Kwota</span>
        <span>Termin</span>
        <span>Wpłacono</span>
      </Tr>
      {rows.map(([name, due, paid], i) => (
        <Tr key={name} cols={cols} last={i === 3}>
          <span className="ft-c">
            <Box on={paid !== null} />
            {name}
          </span>
          <span className="ft-num ft-c ft-r">{zl(50000)}</span>
          <span className="ft-mut ft-num">{due}</span>
          <span className="ft-mut ft-num">{paid ?? "-"}</span>
        </Tr>
      ))}
    </div>
  );
}

function AgreementsPicture() {
  return (
    <div className="ft-app" style={{ width: 420, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <p className="ft-sh">Umowy</p>
      <Tr cols="1fr auto">
        <span className="ft-c">
          <Ic n="file" s={15} className="ft-mut" />
          Umowa inwestycyjna - Adam N.pdf
        </span>
        <span className="ft-faint">12 sie</span>
      </Tr>
      <Tr cols="1fr auto">
        <span className="ft-c">
          <Ic n="file" s={15} className="ft-mut" />
          Aneks nr 1.pdf
        </span>
        <span className="ft-faint">30 wrz</span>
      </Tr>
      <Tr cols="1fr" last>
        <span className="ft-c" style={{ padding: "10px 0" }}>
          <span className="ft-btn-a" data-k="s">
            <Ic n="attachment" s={14} />
            Załącz umowę
          </span>
        </span>
      </Tr>
    </div>
  );
}

function StepCard({ children }: { children: ReactNode }) {
  return (
    <div className="ft-card" style={{ width: 264 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 10 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function FinancingPage() {
  return (
    <Page>
      <Hero
        label="Finansowanie flipa"
        height={560}
        title="Kapitał, inwestorzy i podział zysku flipa."
        sub="Zapisujesz własne środki, inwestorów i pożyczki. Estats liczy odsetki oraz udziały w zysku. Każdy inwestor widzi tylko swoje pieniądze."
        story={STORY}
      >
        <FinancingWindow />
      </Hero>

      <Sec>
        <Head title="Rozliczenie z inwestorem bez liczenia na boku" />
        <Compare
          before={{
            title: "Bez Finansowania w Estats",
            items: [
              "Udziały i wpłaty w Excelu",
              "Odsetki liczone ręcznie",
              "Umowy w mailach i na dysku",
              "Terminy wpłat w pamięci",
              "Podział zysku liczony od zera po sprzedaży",
            ],
          }}
          after={{
            title: "Z Finansowaniem w Estats",
            items: [
              "Wszystkie źródła kapitału przy flipie",
              "Odsetki liczone co do dnia",
              "Umowa przypięta do źródła",
              "Wpłaty z terminami i statusem",
              "Wypłaty wyliczone przy sprzedaży",
            ],
          }}
        />
      </Sec>

      <Sec>
        <Head label="Trzy rodzaje źródeł" title="Każde źródło pieniędzy na swoich warunkach" />
      </Sec>
      <Rows>
        <Row
          flip
          title="Środki własne"
          text="Twoje pieniądze we flipie. Dostajesz resztę zysku po rozliczeniu inwestorów i pożyczek."
        >
          <OwnPicture />
        </Row>
        <Row
          title="Udział w zysku"
          text="Inwestor wchodzi za procent zysku. Ustawiasz udział, termin zwrotu i gwarantowaną kwotę minimalną."
        >
          <SharePicture />
        </Row>
        <Row
          flip
          title="Pożyczka"
          text="Pieniądze pożyczone od osoby, firmy albo banku. Rozliczasz ją odsetkami, udziałem w zysku albo samym zwrotem."
        >
          <LoanPicture />
        </Row>
      </Rows>

      <Sec>
        <Head label="Liczy się samo" title="Ty wpisujesz warunki. Estats liczy resztę." />
      </Sec>
      <Rows>
        <Row
          flip
          title="Odsetki co do dnia"
          text="Odsetki proste liczone za każdy dzień od daty wpłaty. Estats dolicza je do kosztów flipa i pokazuje w prognozie zysku."
        >
          <InterestPicture />
        </Row>
        <Row
          title="Podział zysku do 100%"
          text="Udziały inwestorów sumują się do stu procent. Reszta zostaje Tobie. W Sprzedaży widzisz wypłatę każdej osoby."
        >
          <SplitPicture />
        </Row>
      </Rows>

      <Sec>
        <Head
          title="Inwestor widzi tylko swoje pieniądze"
          sub="Dajesz inwestorowi dostęp do flipa. Widzi swój wkład, wpłaty i wypłatę. Pieniędzy innych osób nie zobaczy."
        />
        <Wide>
          <AccessPicture />
        </Wide>
      </Sec>

      <Sec>
        <Head title="I wszystko do rozliczeń z inwestorem" />
        <Bento
          cards={[
            {
              title: "Wpłaty",
              lead: "Kwotę inwestora dzielisz na wpłaty z terminami.",
              wide: true,
              size: [420, 223],
              media: <InstalmentsPicture />,
            },
            {
              title: "Umowy",
              lead: "Umowę załączasz do źródła. Plik trafia do Dokumentów flipa.",
              wide: true,
              size: [420, 165],
              media: <AgreementsPicture />,
            },
          ]}
          smalls={[
            {
              icon: "shield",
              title: "Gwarancja",
              text: "Gwarantowana kwota minimalna dla inwestora.",
            },
            {
              icon: "calendar",
              title: "Termin zwrotu",
              text: "Data oddania kapitału przy każdym źródle.",
            },
            {
              icon: "check-circle",
              title: "Status wpłat",
              text: "Wpłacone, częściowo wpłacone albo niewypłacone.",
            },
            {
              icon: "users",
              title: "Kilku inwestorów",
              text: "Dowolna liczba źródeł w jednym flipie.",
            },
            {
              icon: "briefcase",
              title: "Inwestor w wielu flipach",
              text: "Jedna osoba i jej portfel w Estats Inwestor.",
            },
            {
              icon: "building",
              title: "Finansujący bez konta",
              text: "Bank albo firma nie potrzebuje konta w Estats.",
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head label="Od wpłaty do wypłaty" title="Pełny obieg pieniędzy we flipie" />
        <Steps
          items={[
            {
              title: "Wpłata",
              text: "Inwestor wpłaca kapitał. Oznaczasz wpłatę jako wpłaconą.",
              media: (
                <StepCard>
                  <p className="ft-c">
                    <Face who="adam" s={22} />
                    <b>Wpłata 4</b>
                    <span className="ft-num" style={{ marginLeft: "auto" }}>
                      {zl(50000)}
                    </span>
                  </p>
                  <p className="ft-c">
                    <Pill t="success" ic="check">
                      Wpłacone
                    </Pill>
                    <span className="ft-mut ft-num">12 gru</span>
                  </p>
                </StepCard>
              ),
            },
            {
              title: "Flip",
              text: "Koszty i odsetki rosną. Prognoza zysku liczy się na bieżąco.",
              media: (
                <StepCard>
                  <p className="ft-c ft-mut">
                    <Ic n="trending-up" s={15} />
                    Prognoza zysku
                  </p>
                  <p className="ft-c">
                    <span className="ft-ttl ft-green">{zl(80000)}</span>
                    <Pill t="success">ROI 15,5%</Pill>
                  </p>
                </StepCard>
              ),
            },
            {
              title: "Wypłata",
              text: "Po akcie Estats wylicza wypłaty. Inwestor dostaje powiadomienie o swojej.",
              media: (
                <StepCard>
                  <p className="ft-c">
                    <Face who="adam" s={22} />
                    <b>Adam N.</b>
                    <b className="ft-num" style={{ marginLeft: "auto" }}>
                      {zl(228000)}
                    </b>
                  </p>
                  <p className="ft-c">
                    <Pill t="success" ic="check">
                      Rozliczone
                    </Pill>
                    <span className="ft-mut">Wypłacono 24 lut</span>
                  </p>
                </StepCard>
              ),
            },
          ]}
        />
      </Sec>

      <Security />
      <Faq label="FAQ" title="Pytania o finansowanie w Estats" items={FAQ.finansowanie} />
      <Closing title="Rozlicz inwestorów bez Excela.">
        <FinancingWindow />
      </Closing>
    </Page>
  );
}
