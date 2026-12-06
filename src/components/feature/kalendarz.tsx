import type { CSSProperties, ReactNode } from "react";

import { FAQ } from "./faq";
import { Banner, Bento, Compare, Faq, Head, Hero, Nine, Page, Picker, Sec } from "./kit";
import { Busy, Opt, Pop, Swap, View } from "./live";
import { useFlags, useInStory, type Step } from "./story";
import { zl } from "./data";
import {
  App,
  Box,
  Chip,
  Face,
  Faces,
  Fit,
  Ic,
  Pill,
  Sw,
  Thumb,
  Tr,
  Views,
  type IcName,
  type Who,
} from "./ui";

// /funkcjonalnosci/kalendarz, built on clickup.com/features/calendar: the hero, the old way beside the new, six
// cards cut three fifths and two fifths, pills over one wide picture, a grid of nine, the questions and
// the dark card. ClickUp's "join any call" cards are left out: Estats has no call or calendar links yet.
// Checked in the app (features/agency EventCalendar, features/portfolio, 2026-11-30): one calendar in
// Flipy, Agencja, a flip's and an investment's tab and Inwestor; views Tydzień, Miesiąc, Lista and the
// button "Dziś"; event types Prezentacja, Spotkanie, Umowa rezerwacyjna, Umowa przedwstępna, Akt
// notarialny, each its colour; tasks with a due date as whole-day chips; Inwestor sees its own payments;
// repeats by day, workday, week or month; a clash warning; "Wszyscy" or "Prywatne"; notices on being added,
// moved or removed. No dragging, no stages or tranches on it, no reminder before an event, Google and
// Outlook sync "Wkrótce" - none claimed.

type Kind =
  "Prezentacja" | "Spotkanie" | "Umowa rezerwacyjna" | "Umowa przedwstępna" | "Akt notarialny";

const COLOR: Record<Kind, string> = {
  Prezentacja: "#2563eb",
  Spotkanie: "#0d9488",
  "Umowa rezerwacyjna": "#7c3aed",
  "Umowa przedwstępna": "#d97706",
  "Akt notarialny": "#16a34a",
};

type Ev = { d: number; from: number; to: number; kind: Kind; place: string; who: Who[] };

// The week from Monday 30 November
const EVENTS: Ev[] = [
  { d: 0, from: 10, to: 11, kind: "Prezentacja", place: "Mokotów 12/3", who: ["marta"] },
  { d: 1, from: 13, to: 14, kind: "Spotkanie", place: "Ochota 4/8", who: ["pawel"] },
  {
    d: 2,
    from: 11,
    to: 13,
    kind: "Umowa rezerwacyjna",
    place: "Mokotów 12/3",
    who: ["marta", "jan"],
  },
  { d: 3, from: 9.5, to: 11, kind: "Akt notarialny", place: "Ochota 4/8", who: ["pawel", "jan"] },
  { d: 3, from: 14, to: 15, kind: "Prezentacja", place: "Wola 7/12", who: ["marta"] },
  { d: 4, from: 12, to: 14, kind: "Umowa przedwstępna", place: "Mokotów 12/3", who: ["jan"] },
];

// The hero's story, the app's own steps (features/agency EventCalendar and EventCard, checked 2026-12-06).
// Anna presses an empty hour on Monday: a half-hour draft appears in the grid at once and the event's card
// floats beside it. She makes it a presentation, which the app saves only with a flat, so she picks the flat
// from „Dodaj flipy", and moves its end from 12:30 to 13:00 from the hour's quarters, the draft growing with
// it. „Zapisz" turns and the draft becomes the event. She steps to the next week and back, where the story
// starts again. (The card and the pointer keep to the window's left 470px, which every screen that shows
// the window beside the words shows, and above the window's fading foot.)
const STORY: Step[] = [
  { ms: 1300, at: "slot", set: ["draft", "card"] },
  { ms: 1000, at: "type-Prezentacja", set: ["kind"] },
  { ms: 1100, at: "add-flips", set: ["flips"] },
  { ms: 1000, at: "flip-Żoliborz 2/5", unset: ["flips"], set: ["flat"] },
  { ms: 1100, at: "end", set: ["ends"] },
  { ms: 1000, at: "end-13", unset: ["ends"], set: ["hour"] },
  { ms: 900, at: "save", set: ["saving"] },
  { ms: 1300, unset: ["card", "saving"], set: ["saved"] },
  {
    ms: 1500,
    at: "next",
    set: ["next"],
    unset: ["draft", "kind", "flat", "hour", "saved"],
  },
  { ms: 1400, at: "prev", unset: ["next"] },
];

// The event the story books: Monday at noon, a presentation of Żoliborz 2/5
const BOOKED: Ev = {
  d: 0,
  from: 12,
  to: 13,
  kind: "Prezentacja",
  place: "Żoliborz 2/5",
  who: ["anna"],
};

// The week after, for the look Anna takes
const NEXT: Ev[] = [
  { d: 0, from: 10, to: 11, kind: "Akt notarialny", place: "Ursynów 8/12", who: ["pawel", "jan"] },
  { d: 2, from: 13, to: 14, kind: "Prezentacja", place: "Mokotów 12/3", who: ["marta"] },
  { d: 3, from: 11, to: 13, kind: "Umowa przedwstępna", place: "Żoliborz 2/5", who: ["jan"] },
  { d: 4, from: 9.5, to: 10.5, kind: "Spotkanie", place: "Wola 7/12", who: ["pawel"] },
];

const KINDS = ["Wydarzenie", "Prezentacja", "Spotkanie", "Podpisanie", "Zadanie"];

// The event's card (EventCalendar's floating card): the kind, the title, the day and hours, the rows to fill
function EventCard() {
  const flags = useFlags();
  if (!flags("card")) return null;
  const kind = flags("kind") ? "Prezentacja" : "Wydarzenie";
  const end = flags("hour") ? 13 : 12.5;
  return (
    <div className="ft-lcard" style={{ left: 160, top: 96, width: 304 }}>
      <p className="ft-c" style={{ gap: 2, flexWrap: "wrap" }}>
        {KINDS.map((k) => (
          <span
            key={k}
            className="ft-ltab"
            data-on={k === kind ? "1" : undefined}
            data-pt={`type-${k}`}
          >
            {k}
          </span>
        ))}
      </p>
      <p
        className="ft-faint"
        style={{ marginTop: 10, fontSize: 16, lineHeight: "22px", fontWeight: 600 }}
      >
        <Swap v={kind} />
      </p>
      <p className="ft-c ft-mut" style={{ gap: 8, marginTop: 8 }}>
        <Ic n="calendar" s={14} />
        poniedziałek, 30 listopada
      </p>
      <p className="ft-c ft-mut" style={{ gap: 8, marginTop: 6, position: "relative" }}>
        <Ic n="clock" s={14} />
        {hh(12)} →{" "}
        <span className="ft-ltime" data-pt="end">
          <Swap v={hh(end)} />
        </span>
        <span className="ft-faint">
          <Swap v={flags("hour") ? "1 godz." : "30 min"} room={["30 min", "1 godz."]} />
        </span>
        <Pop open={flags("ends")} w={120} top="calc(100% + 4px)" left={64}>
          {[12.75, 13, 13.25, 13.5].map((h) => (
            <Opt key={h} pt={`end-${h}`} on={h === end}>
              {`${Math.floor(h)}:${String((h % 1) * 60).padStart(2, "0")}`}
            </Opt>
          ))}
        </Pop>
      </p>
      {[
        ["users", "Dodaj osoby"],
        ["user", "Dodaj klienta"],
      ].map(([icon, label]) => (
        <p key={label} className="ft-c ft-faint" style={{ gap: 8, marginTop: 6 }}>
          <Ic n={icon as "users"} s={14} />
          {label}
        </p>
      ))}
      <p className="ft-c" style={{ gap: 8, marginTop: 6, position: "relative" }}>
        <Ic n="rail-flips" s={14} className={flags("flat") ? "ft-mut" : "ft-faint"} />
        {flags("flat") ? (
          <Swap v="flat">
            <Pill t="brand">Żoliborz 2/5</Pill>
          </Swap>
        ) : (
          <span className="ft-faint" data-pt="add-flips">
            Dodaj flipy
          </span>
        )}
        <Pop open={flags("flips")} w={190} left={22} up>
          <span className="ft-lmh">Flipy</span>
          {["Mokotów 12/3", "Żoliborz 2/5", "Wola 7/12", "Ochota 4/8"].map((flip) => (
            <Opt key={flip} pt={`flip-${flip}`}>
              <Ic n="rail-flips" s={14} className="ft-mut" />
              {flip}
            </Opt>
          ))}
        </Pop>
      </p>
      <p className="ft-c ft-faint" style={{ gap: 8, marginTop: 6 }}>
        <Ic n="map-pin" s={14} />
        Dodaj miejsce
      </p>
      <p className="ft-c" style={{ justifyContent: "space-between", marginTop: 12 }}>
        <span className="ft-btn-a" data-k="s" style={{ height: 28 }}>
          <Ic n="users" s={13} />
          Wszyscy
        </span>
        <span
          className="ft-btn-a"
          data-pt="save"
          style={{ height: 28, ...(flags("flat") ? {} : { opacity: 0.4 }) }}
        >
          <Busy on={flags("saving")} s={12}>
            Zapisz
            <span style={{ opacity: 0.6, fontWeight: 500 }}>⌘↵</span>
          </Busy>
        </span>
      </p>
    </div>
  );
}

const TASKS: [number, string][] = [
  [1, "Odbiór elektryki"],
  [3, "Pomiar okien"],
];

const WEEK: [string, number][] = [
  ["Pon", 30],
  ["Wt", 1],
  ["Śr", 2],
  ["Czw", 3],
  ["Pt", 4],
  ["Sob", 5],
  ["Nd", 6],
];

const HOURS = [9, 10, 11, 12, 13, 14, 15];
// An hour's height: an hour-long event's name, hour and place each get a whole line, nothing cut
const ROW = 56;

const hh = (h: number) => `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;

function Dot({ kind }: { kind: Kind }) {
  return <i className="ft-dot" style={{ "--c": COLOR[kind] } as CSSProperties} />;
}

function CalendarBar({ view, period }: { view: "Tydzień" | "Miesiąc" | "Lista"; period: string }) {
  return (
    <div className="ft-bar" style={{ paddingTop: 12, paddingBottom: 12 }}>
      <b className="ft-ph">Kalendarz</b>
      <Chip>Dziś</Chip>
      <span data-pt="prev" style={{ display: "inline-flex" }}>
        <Ic n="chevron-left" s={16} className="ft-mut" />
      </span>
      <span data-pt="next" style={{ display: "inline-flex" }}>
        <Ic n="chevron-right" s={16} className="ft-mut" />
      </span>
      <b style={{ fontSize: 14 }}>
        <Swap v={period} />
      </b>
      <span className="ft-bar-r">
        <Views
          items={[
            ["calendar-week", "Tydzień"],
            ["calendar-month", "Miesiąc"],
            ["view-list", "Lista"],
          ]}
          on={view}
        />
        <Chip ic="filter" />
        <Chip ic="plus" k="p">
          Dodaj wydarzenie
        </Chip>
      </span>
    </div>
  );
}

// Tydzień: the whole-day row of tasks, then the hours with the week's events
function Event({ e }: { e: Ev }) {
  return (
    <>
      <b>{e.kind}</b>
      <span>{hh(e.from)}</span>
      <span>{e.place}</span>
      {e.to - e.from > 1 ? <Faces list={e.who} s={16} /> : null}
    </>
  );
}

const place = (e: Ev) =>
  ({
    "--c": COLOR[e.kind],
    top: (e.from - 9) * ROW + 2,
    height: (e.to - e.from) * ROW - 4,
  }) as CSSProperties;

function WeekGrid({ only = 7 }: { only?: number }) {
  const cols = `46px repeat(${only}, minmax(0,1fr))`;
  const story = useInStory();
  const flags = useFlags();
  const next = flags("next");
  const events = next ? NEXT : EVENTS;
  return (
    <div className="ft-wk" style={{ "--cols": cols, "--row": `${ROW}px` } as CSSProperties}>
      <div className="ft-wk-h">
        <span />
        {WEEK.slice(0, only).map(([name, n], i) => (
          <span key={name} data-on={i === 0 && !next ? "1" : undefined}>
            {name} <b>{next ? (n === 30 ? 7 : n + 7) : n}</b>
          </span>
        ))}
      </div>
      <div className="ft-wk-a">
        <span className="ft-faint">cały dzień</span>
        {WEEK.slice(0, only).map(([name], i) => {
          const task = next ? undefined : TASKS.find(([d]) => d === i);
          return (
            <span key={name}>
              {task ? (
                <i className="ft-task">
                  <Ic n="check-square" s={12} />
                  {task[1]}
                </i>
              ) : null}
            </span>
          );
        })}
      </div>
      <View k={next ? "next" : "this"}>
        <div className="ft-wk-b" style={{ height: HOURS.length * ROW }}>
          <div className="ft-wk-t">
            {HOURS.map((h) => (
              <span key={h} style={{ height: ROW }}>
                {h}:00
              </span>
            ))}
          </div>
          {WEEK.slice(0, only).map(([name], i) => (
            <div key={name} className="ft-wk-d">
              {i === 0 && !next ? <i className="ft-now" style={{ top: (11.4 - 9) * ROW }} /> : null}
              {events
                .filter((e) => e.d === i)
                .map((e) => (
                  <div key={e.kind + e.from} className="ft-ev" style={place(e)}>
                    <Event e={e} />
                  </div>
                ))}
              {story && !next && i === BOOKED.d ? <Booked /> : null}
            </div>
          ))}
        </div>
      </View>
    </div>
  );
}

// The story's event in the grid: the empty half hour pressed, then the draft, half an hour of „Wydarzenie"
// at first and an hour of the presentation once its end moves, and then the saved event
function Booked() {
  const flags = useFlags();
  const kind = flags("kind") ? BOOKED.kind : "Wydarzenie";
  const hour = flags("hour");
  return (
    <>
      <i
        data-pt="slot"
        style={{
          position: "absolute",
          left: 3,
          right: 3,
          top: (BOOKED.from - 9) * ROW + 2,
          height: ROW / 2 - 4,
        }}
      />
      {flags("draft") ? (
        <div
          className={"ft-ev ft-lin" + (flags("saved") ? "" : " ft-ldraft")}
          style={
            {
              "--c": kind === "Wydarzenie" ? "#71717a" : COLOR[BOOKED.kind],
              top: (BOOKED.from - 9) * ROW + 2,
              height: (hour ? ROW : ROW / 2) - 4,
              transition: "height .3s cubic-bezier(.22,1,.36,1)",
            } as CSSProperties
          }
        >
          <b>
            <Swap v={kind} />
          </b>
          {hour ? <span>{hh(BOOKED.from)}</span> : null}
          {hour && flags("flat") ? <span>{BOOKED.place}</span> : null}
        </div>
      ) : null}
    </>
  );
}

function WeekWindow({ top = true, tab }: { top?: boolean; tab?: boolean }) {
  const story = useInStory();
  const flags = useFlags();
  return (
    <App top={top} tab={tab ? "calendar" : undefined} row={tab ? "team" : undefined}>
      <CalendarBar view="Tydzień" period={flags("next") ? "7 - 13 gru" : "30 lis - 6 gru"} />
      <WeekGrid />
      {story ? <EventCard /> : null}
    </App>
  );
}

// Miesiąc: chips for events and tasks; Inwestor's month shows the money it pays in and gets back.
// December 2026, its grid from Monday 30 November - today - to Sunday 3 January; 0 is 30 November.
// A chip's words wrap rather than run out of the day: the name, then where under it
type Mark = { kind?: Kind; task?: boolean; money?: "in" | "out"; text: string; sub?: string };

const MONTH: Record<number, Mark[]> = {
  0: [{ kind: "Prezentacja", text: "Prezentacja", sub: "Mokotów 12/3" }],
  1: [
    { kind: "Spotkanie", text: "Spotkanie", sub: "Ochota 4/8" },
    { task: true, text: "Odbiór elektryki" },
  ],
  2: [{ kind: "Umowa rezerwacyjna", text: "Umowa rezerwacyjna", sub: "Mokotów 12/3" }],
  3: [
    { kind: "Akt notarialny", text: "Akt notarialny", sub: "Ochota 4/8" },
    { task: true, text: "Pomiar okien" },
  ],
  4: [{ kind: "Umowa przedwstępna", text: "Umowa przedwstępna", sub: "Mokotów 12/3" }],
  9: [{ kind: "Prezentacja", text: "Prezentacja", sub: "Wola 7/12" }],
  11: [{ task: true, text: "Zamówić płytki" }],
  15: [{ kind: "Spotkanie", text: "Spotkanie z kupującym", sub: "Wola 7/12" }],
  18: [{ kind: "Akt notarialny", text: "Akt notarialny", sub: "Mokotów 12/3" }],
  22: [{ task: true, text: "Odbiór łazienki" }],
};

const INVESTOR_MONTH: Record<number, Mark[]> = {
  4: [{ kind: "Umowa przedwstępna", text: "Umowa przedwstępna", sub: "Mokotów 12/3" }],
  9: [{ money: "out", text: "Twoja wpłata", sub: "rata 3 z 4" }],
  18: [{ kind: "Akt notarialny", text: "Akt notarialny", sub: "Mokotów 12/3" }],
  23: [{ money: "in", text: "Wypłata po akcie", sub: `+${zl(30000)}` }],
};

function MarkChip({ c }: { c: Mark }) {
  return (
    <i className="ft-mev" data-k={c.money ?? (c.task ? "t" : undefined)}>
      {c.kind ? <Dot kind={c.kind} /> : null}
      {c.task || c.money ? <Ic n={c.task ? "check-square" : "wallet"} s={11} /> : null}
      <span>
        {c.text}
        {c.sub ? <small>{c.sub}</small> : null}
      </span>
    </i>
  );
}

function MonthGrid({ days }: { days: Record<number, Mark[]> }) {
  const cells = Array.from({ length: 35 }, (_, i) => (i === 0 ? 30 : i <= 31 ? i : i - 31));
  return (
    <div className="ft-mo">
      {WEEK.map(([name]) => (
        <span key={name} className="ft-mo-h">
          {name}
        </span>
      ))}
      {cells.map((n, i) => (
        <div key={i} className="ft-mo-c" data-out={i === 0 || i > 31 ? "1" : undefined}>
          <span data-on={i === 0 ? "1" : undefined}>{n}</span>
          {(days[i] ?? []).map((c) => (
            <MarkChip key={c.text} c={c} />
          ))}
        </div>
      ))}
    </div>
  );
}

function MonthWindow({ investor }: { investor?: boolean }) {
  return (
    <App top={false}>
      <CalendarBar view="Miesiąc" period="Grudzień 2026" />
      <MonthGrid days={investor ? INVESTOR_MONTH : MONTH} />
    </App>
  );
}

// Lista on a flip's Kalendarz tab
function ListWindow() {
  const cols = "56px minmax(0,1fr) 164px 110px 70px";
  const rows: [string, Kind, string, string, Who[]][] = [
    ["10:00", "Prezentacja", "pon., 30 lis", "Na miejscu", ["marta"]],
    ["11:00", "Umowa rezerwacyjna", "śr., 2 gru", "Biuro", ["marta", "jan"]],
    ["12:00", "Umowa przedwstępna", "pt., 4 gru", "Kancelaria", ["jan"]],
    ["9:30", "Akt notarialny", "pt., 18 gru", "Kancelaria", ["jan"]],
  ];
  return (
    <App tab="calendar" row="team" top={false}>
      <CalendarBar view="Lista" period="Grudzień 2026" />
      <Tr cols={cols} k="h">
        <span>Godzina</span>
        <span>Wydarzenie</span>
        <span>Typ</span>
        <span>Miejsce</span>
        <span>Osoba</span>
      </Tr>
      {rows.map(([time, kind, date, place, who], i) => (
        <Tr key={kind} cols={cols} last={i === rows.length - 1}>
          <span className="ft-num ft-mut">{time}</span>
          <span className="ft-c">
            <b>{kind}</b>
            <span className="ft-faint">{date}</span>
          </span>
          <span className="ft-c">
            <Dot kind={kind} />
            {kind}
          </span>
          <span className="ft-mut">{place}</span>
          <Faces list={who} />
        </Tr>
      ))}
    </App>
  );
}

// ---------- the six cards ----------

const card = (width: number, children: ReactNode) => (
  <div className="ft-app" style={{ width, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
    {children}
  </div>
);

function KindsCard() {
  return card(
    520,
    <>
      <p className="ft-atabs" style={{ paddingTop: 10 }}>
        {["Wydarzenie", "Prezentacja", "Spotkanie", "Podpisanie", "Zadanie"].map((t) => (
          <span key={t} data-on={t === "Podpisanie" ? "1" : undefined}>
            {t}
          </span>
        ))}
      </p>
      <div className="ft-pad" style={{ display: "grid", gap: 8 }}>
        <span className="ft-ttl">Umowa przedwstępna</span>
        <div className="ft-fld">
          <span>
            <Ic n="clock" s={14} />
            Kiedy
          </span>
          <span>12:00 - 13:30, pt., 4 gru</span>
        </div>
        <div className="ft-fld">
          <span>
            <Ic n="property" s={14} />
            Nieruchomość
          </span>
          <span className="ft-c">
            <Thumb n={5} />
            Mokotów 12/3
          </span>
        </div>
        <div className="ft-fld">
          <span>
            <Ic n="users" s={14} />
            Osoby
          </span>
          <span className="ft-c">
            <Face who="jan" />
            Jan K.
          </span>
        </div>
      </div>
    </>,
  );
}

function TasksCard() {
  const days: [number, Kind, string, string][] = [
    [1, "Spotkanie", "Ochota 4/8", "Odbiór elektryki"],
    [3, "Akt notarialny", "Ochota 4/8", "Pomiar okien"],
  ];
  return card(
    320,
    <div className="ft-mo" style={{ gridTemplateColumns: "1fr 1fr" }}>
      {days.map(([n, kind, place, task]) => (
        <div key={n} className="ft-mo-c" style={{ minHeight: 150 }}>
          <span>{n}</span>
          <MarkChip c={{ kind, text: kind, sub: place }} />
          <MarkChip c={{ task: true, text: task }} />
        </div>
      ))}
    </div>,
  );
}

function ClashCard() {
  return card(
    320,
    <div className="ft-pad" style={{ display: "grid", gap: 10 }}>
      <div className="ft-fld" style={{ gridTemplateColumns: "70px 1fr" }}>
        <span>Osoby</span>
        <span className="ft-c">
          <Face who="karolina" />
          Karolina M.
        </span>
      </div>
      <div
        className="ft-opt"
        style={{ alignItems: "center", borderColor: "rgba(180,83,9,.35)", background: "#fffbf5" }}
      >
        <Ic n="alert" s={16} className="ft-amber" />
        <span>
          <b>Karolina M. ma już wydarzenie</b>
          <small>Prezentacja · Wola 7/12, 14:00</small>
        </span>
      </div>
      <span className="ft-c ft-mut">
        <Ic n="external" s={14} />
        Otwórz wydarzenie
      </span>
    </div>,
  );
}

function RepeatCard() {
  const options = [
    "Codziennie",
    "W dni robocze (pon.-pt.)",
    "Co tydzień",
    "Co miesiąc, ostatniego dnia",
    "Własne…",
  ];
  return (
    <div style={{ position: "relative", width: 520, height: 210 }}>
      <div className="ft-card ft-menu ft-abs" style={{ left: 0, top: 0, width: 250 }}>
        <p className="ft-menu-h">Powtarzaj</p>
        {options.map((o) => (
          <p key={o} className="ft-mi" data-on={o === "Co tydzień" ? "1" : undefined}>
            {o}
            {o === "Co tydzień" ? <Ic n="check" s={14} /> : null}
          </p>
        ))}
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 270, top: 40, width: 240 }}>
        <p className="ft-menu-h">Zmienić wydarzenie cykliczne?</p>
        {["To wydarzenie", "To i kolejne", "Wszystkie"].map((o, i) => (
          <p key={o} className="ft-mi" data-on={i === 1 ? "1" : undefined}>
            <Box on={i === 1} />
            {o}
          </p>
        ))}
      </div>
    </div>
  );
}

function VisibilityCard() {
  return card(
    520,
    <div className="ft-pad" style={{ display: "grid", gap: 10 }}>
      <div className="ft-opt">
        <Ic n="users" s={16} />
        <span>
          <b>Wszyscy</b>
          <small>Każdy, kto prowadzi sprzedaż</small>
        </span>
      </div>
      <div className="ft-opt" data-on="1">
        <Ic n="lock" s={16} />
        <span>
          <b>Prywatne</b>
          <small>Autor i ci, którym udostępnisz</small>
        </span>
      </div>
    </div>,
  );
}

function NoticeCard() {
  return (
    <div style={{ position: "relative", width: 320, height: 190 }}>
      <div className="ft-card ft-toast ft-abs" style={{ left: 0, top: 0, width: 320 }}>
        <Face who="jan" s={28} />
        <p>
          <b>Jan K.</b> przesunął wydarzenie z 3 gru na 4 gru
          <small>Umowa przedwstępna · Mokotów 12/3</small>
        </p>
      </div>
      <div className="ft-card ft-toast ft-abs" style={{ left: 0, top: 92, width: 320 }}>
        <Face who="marta" s={28} />
        <p>
          <b>Marta W.</b> dodała Cię do wydarzenia
          <small>Prezentacja · Wola 7/12</small>
        </p>
      </div>
    </div>
  );
}

// ---------- the grid of nine ----------
// Each picture is a piece of the calendar on the blue, 317 by 205, whole inside its frame

const piece = (style: CSSProperties, children: ReactNode, menu?: boolean) => (
  <div
    className={menu ? "ft-card ft-menu ft-abs" : "ft-app ft-abs"}
    style={{ left: 16, width: 285, fontSize: 12, ...style }}
  >
    {children}
  </div>
);

// One line of Lista: the hour, the kind's dot and name, where
function Line({
  time,
  kind,
  place,
  done,
  who,
}: {
  time?: string;
  kind: Kind;
  place?: string;
  done?: boolean;
  who?: Who;
}) {
  return (
    <p className="ft-c ft-nl" data-done={done ? "1" : undefined}>
      {time ? (
        <span className="ft-num ft-mut" style={{ width: 34 }}>
          {time}
        </span>
      ) : null}
      {done !== undefined ? <Box on={done} /> : <Dot kind={kind} />}
      <b>{kind}</b>
      {place ? <span className="ft-faint">{place}</span> : null}
      {who ? (
        <span style={{ marginLeft: "auto" }}>
          <Face who={who} />
        </span>
      ) : null}
    </p>
  );
}

function ViewsNine() {
  return piece(
    { top: 18 },
    <>
      <div className="ft-bar" style={{ padding: "8px 10px" }}>
        <Views
          items={[
            ["calendar-week", "Tydzień"],
            ["calendar-month", "Miesiąc"],
            ["view-list", "Lista"],
          ]}
          on="Lista"
        />
      </div>
      <Line time="10:00" kind="Prezentacja" place="Mokotów 12/3" />
      <Line time="13:00" kind="Spotkanie" place="Ochota 4/8" />
      <Line time="9:30" kind="Akt notarialny" place="Ochota 4/8" />
      <Line time="14:00" kind="Prezentacja" place="Wola 7/12" />
    </>,
  );
}

// A row over several days is a bar across them, in the whole-day band
function SpanNine() {
  const rows = 3;
  return piece(
    { top: 16 },
    <div
      className="ft-wk"
      style={{ "--cols": "repeat(3,minmax(0,1fr))", "--row": "38px" } as CSSProperties}
    >
      <div className="ft-wk-h">
        {WEEK.slice(4).map(([name, n]) => (
          <span key={name}>
            {name} <b>{n}</b>
          </span>
        ))}
      </div>
      <div style={{ padding: "5px 4px", borderBottom: "1px solid var(--bd2)" }}>
        <i className="ft-span" style={{ "--c": "#71717a" } as CSSProperties}>
          Dni otwarte · Wola 7/12 · 4 - 6 gru
        </i>
      </div>
      <div className="ft-wk-b" style={{ height: rows * 38 }}>
        {WEEK.slice(4).map(([name], i) => (
          <div key={name} className="ft-wk-d" style={{ borderLeft: i ? undefined : 0 }}>
            {i === 0 ? (
              <div
                className="ft-ev"
                style={{ "--c": COLOR["Umowa przedwstępna"], top: 40, height: 72 } as CSSProperties}
              >
                <b>Umowa przedwstępna</b>
                <span>12:00</span>
              </div>
            ) : null}
            {i === 2 ? (
              <div
                className="ft-ev"
                style={{ "--c": COLOR.Prezentacja, top: 2, height: 34 } as CSSProperties}
              >
                <b>Prezentacja</b>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>,
  );
}

function FilterNine() {
  const rows: [string, ReactNode][] = [
    [
      "Rodzaj",
      <>
        <Dot kind="Akt notarialny" />
        Akt notarialny
      </>,
    ],
    [
      "Nieruchomość",
      <>
        <Thumb n={5} s={14} />
        Mokotów 12/3
      </>,
    ],
    [
      "Klient",
      <>
        <i className="ft-ini" style={{ width: 16, height: 16, fontSize: 7.5 }}>
          TK
        </i>
        Tomasz K.
      </>,
    ],
  ];
  return piece(
    { top: 26, padding: "12px 10px 14px" },
    <>
      <p className="ft-c" style={{ justifyContent: "space-between", paddingBottom: 4 }}>
        <b style={{ fontSize: 13 }}>Filtry</b>
        <span className="ft-faint">Wyczyść</span>
      </p>
      {rows.map(([field, value]) => (
        <p key={field} className="ft-fr">
          <i className="ft-sel">{field}</i>
          <i className="ft-sel">Jest</i>
          <i className="ft-sel">{value}</i>
        </p>
      ))}
    </>,
  );
}

// Me mode: the reader's own face in the band, lit, its × taking it off
function MeNine() {
  return (
    <>
      {piece(
        { top: 46 },
        <>
          <div className="ft-bar" style={{ padding: "8px 12px" }}>
            <b style={{ fontSize: 15 }}>Kalendarz</b>
            <span className="ft-bar-r">
              <span className="ft-me">
                <Face who="anna" s={22} />
                <i>
                  <Ic n="x" s={8} />
                </i>
              </span>
              <Chip ic="filter" />
            </span>
          </div>
          <Line time="10:00" kind="Prezentacja" place="Mokotów 12/3" who="anna" />
          <Line time="11:00" kind="Umowa rezerwacyjna" who="anna" />
          <Line time="14:00" kind="Prezentacja" place="Wola 7/12" who="anna" />
        </>,
      )}
      <span className="ft-tipd ft-abs" style={{ left: 104, top: 14 }}>
        Tylko moje wydarzenia
      </span>
    </>
  );
}

// „Zrobione" in the band; a row marked done is struck and paler, its check before the name
function DoneNine() {
  return piece(
    { top: 22 },
    <>
      <div className="ft-bar" style={{ padding: "8px 10px" }}>
        <Views items={[["view-list", "Lista"]]} on="Lista" />
        <span className="ft-bar-r">
          <Chip ic="check-circle" k="q">
            Zrobione
          </Chip>
        </span>
      </div>
      <Line kind="Prezentacja" place="Wola 7/12" done />
      <Line kind="Akt notarialny" place="Ochota 4/8" done={false} />
      <Line kind="Umowa przedwstępna" place="Mokotów 12/3" done={false} />
      <Line kind="Spotkanie" place="Ochota 4/8" done={false} />
    </>,
  );
}

// A press on a day's empty space draws the row where it will land and opens its card
function NewNine() {
  return (
    <>
      {piece(
        { top: 14 },
        <div className="ft-mo" style={{ gridTemplateColumns: "repeat(2,minmax(0,1fr))" }}>
          <span className="ft-mo-h">Pt</span>
          <span className="ft-mo-h">Sob</span>
          <div className="ft-mo-c" data-hot="1" style={{ minHeight: 74 }}>
            <span>4</span>
            <i className="ft-mev" data-k="new">
              <Ic n="plus" s={11} />
              <span>Nowe wydarzenie</span>
            </i>
          </div>
          <div className="ft-mo-c" style={{ minHeight: 74 }}>
            <span>5</span>
            <MarkChip c={{ kind: "Prezentacja", text: "Prezentacja", sub: "Wola 7/12" }} />
          </div>
        </div>,
      )}
      {piece(
        { left: 56, top: 98, width: 236 },
        <>
          <p className="ft-atabs" style={{ paddingTop: 4 }}>
            <span data-on="1">Wydarzenie</span>
            <span>Prezentacja</span>
          </p>
          <div style={{ display: "grid", gap: 6, padding: "10px 12px 12px" }}>
            <b style={{ fontSize: 14 }}>Nowe wydarzenie</b>
            <span className="ft-c ft-mut">
              <Ic n="clock" s={14} />
              pt., 4 gru, 12:00 - 13:00
            </span>
          </div>
        </>,
      )}
    </>
  );
}

// A changed band says so: „Zapisz widok" in amber, its menu beside it
function SaveNine() {
  const items: [IcName, string, string?][] = [
    ["check-circle", "Zapisz widok", "⌘ ↵"],
    ["save", "Włącz autozapis"],
    ["revert", "Cofnij zmiany"],
  ];
  return (
    <>
      {piece(
        { top: 18, height: 170 },
        <>
          <div className="ft-bar" style={{ padding: "8px 10px" }}>
            <Chip ic="filter" k="q">
              Rodzaj
            </Chip>
            <span className="ft-bar-r">
              <span className="ft-save">
                <Ic n="check-circle" s={14} />
                Zapisz widok
              </span>
            </span>
          </div>
          <div className="ft-mo" style={{ borderTop: 0 }}>
            {WEEK.map(([name]) => (
              <span key={name} className="ft-mo-h">
                {name}
              </span>
            ))}
            {Array.from({ length: 21 }, (_, i) => (i === 0 ? 30 : i)).map((n) => (
              <div
                key={n}
                className="ft-mo-c"
                style={{ minHeight: 30, flexDirection: "row", alignItems: "center" }}
              >
                <span>{n}</span>
                {n === 3 || n === 18 ? <Dot kind="Akt notarialny" /> : null}
              </div>
            ))}
          </div>
        </>,
      )}
      {piece(
        { left: 104, top: 62, width: 190, fontSize: 12.5 },
        items.map(([icon, label, keys]) => (
          <p key={label} className="ft-mi" data-on={keys ? "1" : undefined}>
            <Ic n={icon} s={14} />
            {label}
            {keys ? <span className="ft-faint">{keys}</span> : null}
          </p>
        )),
        true,
      )}
    </>
  );
}

// Widoczność: a private row and whom it is shared with, teams first
function ShareNine() {
  return piece(
    { left: 30, top: 12, width: 257, fontSize: 12.5 },
    <>
      <p className="ft-mi" data-on="1" style={{ alignItems: "flex-start", padding: "7px 8px" }}>
        <Ic n="lock" s={15} />
        <span style={{ display: "grid" }}>
          <b>Prywatne</b>
          <span className="ft-mut" style={{ fontSize: 11.5 }}>
            Autor i ci, którym udostępnisz
          </span>
        </span>
        <Ic n="check" s={14} />
      </p>
      <p className="ft-menu-h">Udostępnij</p>
      <p className="ft-mi">
        <i className="ft-tm" style={{ "--c": "#6d28d9", width: 20, height: 20 } as CSSProperties}>
          <Ic n="key" s={11} />
        </i>
        Zespół sprzedaży
        <Sw on />
      </p>
      <p className="ft-mi">
        <Face who="marta" />
        Marta W.
        <Pill>Autor</Pill>
      </p>
      <p className="ft-mi">
        <Face who="jan" />
        Jan K.
        <Sw on />
      </p>
    </>,
    true,
  );
}

// Estats Inwestor: the reader's own money on its day, beside the flips' terms
function MoneyNine() {
  const days: [string, Mark, string?][] = [
    ["śr., 9 gru", { money: "out", text: "Twoja wpłata · rata 3 z 4" }, `−${zl(20000)}`],
    ["pt., 18 gru", { kind: "Akt notarialny", text: "Akt notarialny · Mokotów 12/3" }],
    ["śr., 23 gru", { money: "in", text: "Wypłata po akcie" }, `+${zl(30000)}`],
  ];
  return piece(
    { top: 24, padding: "4px 0 12px" },
    days.map(([day, mark, sum]) => (
      <div key={day} style={{ display: "grid", gap: 4, padding: "8px 12px 0" }}>
        <span className="ft-faint" style={{ fontSize: 11 }}>
          {day}
        </span>
        <i className="ft-mev" data-k={mark.money}>
          {mark.kind ? <Dot kind={mark.kind} /> : <Ic n="wallet" s={11} />}
          <span>{mark.text}</span>
          {sum ? <b style={{ marginLeft: "auto", fontWeight: 600 }}>{sum}</b> : null}
        </i>
      </div>
    )),
  );
}

export function CalendarPage() {
  return (
    <Page>
      <Hero
        label="Kalendarz w Estats"
        height={560}
        title="Każdy termin flipa w jednym kalendarzu."
        sub="Prezentacje, spotkania i akty notarialne planujesz obok terminów zadań. Wydarzenie przypinasz do nieruchomości, inwestycji albo klienta."
        story={STORY}
      >
        <WeekWindow />
      </Hero>

      <Sec>
        <Head label="Sposób Estats" title="A gdyby kalendarz znał Twoje flipy?" />
        <Compare
          before={{
            title: "Po staremu",
            items: [
              "„Kiedy był ten akt dla Mokotowa?”",
              "„Kto jedzie w czwartek na prezentację?”",
              "„Termin odbioru był gdzieś w Excelu.”",
            ],
          }}
          after={{
            title: "Z Estats",
            items: [
              "„Akt jest w kalendarzu przy mieszkaniu.”",
              "„Na prezentacji widzę, kto jedzie.”",
              "„Zadania z terminem są obok wydarzeń.”",
            ],
          }}
        />
      </Sec>

      <Sec>
        <Head
          label="Dlaczego kalendarz Estats?"
          title="Prezentacja. Umowa. Akt. Wszystko w kalendarzu."
        />
        <Bento
          k="c"
          cards={[
            {
              title: "Wydarzenia z typem",
              lead: "Prezentacja, spotkanie, dwie umowy i akt notarialny mają w kalendarzu swoje kolory.",
              wide: true,
              size: [520, 210],
              media: <KindsCard />,
            },
            {
              title: "Zadania z terminem",
              lead: "Zadania flipów pojawiają się obok wydarzeń.",
              size: [320, 180],
              media: <TasksCard />,
            },
            {
              title: "Ostrzeżenie o kolizji",
              lead: "Zanim zapiszesz wydarzenie, widzisz, że ktoś ma już inne w tym czasie.",
              size: [320, 170],
              media: <ClashCard />,
            },
            {
              title: "Wydarzenia cykliczne",
              lead: "Spotkanie powtarzasz co tydzień albo w dni robocze. Zmieniasz jedno, to i kolejne albo całą serię.",
              wide: true,
              size: [520, 210],
              media: <RepeatCard />,
            },
            {
              title: "Prywatne albo dla wszystkich",
              lead: "Wydarzenie widzą wszyscy w sprzedaży albo tylko autor i osoby, którym je udostępni.",
              wide: true,
              size: [520, 150],
              media: <VisibilityCard />,
            },
            {
              title: "Powiadomienia o zmianach",
              lead: "Wiesz, gdy ktoś doda Cię do wydarzenia albo przesunie jego termin.",
              size: [320, 170],
              media: <NoticeCard />,
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head
          label="Dla całego zespołu"
          title="Jeden kalendarz. Każdy widzi swoje terminy."
          sub="Kalendarz jest we Flipach, w Agencji, przy każdym flipie i u inwestora."
        />
        <Picker
          tabs={[
            { name: "Flipy", icon: "rail-flips", media: <MonthWindow /> },
            { name: "Agencja", icon: "door", media: <WeekWindow top={false} /> },
            { name: "Przy flipie", icon: "layout", media: <ListWindow /> },
            { name: "Inwestor", icon: "investor", media: <MonthWindow investor /> },
          ]}
        />
      </Sec>

      <Sec>
        <Head label="Wszystko, czego trzeba" title="I wszystko, czego oczekujesz od kalendarza" />
        <Nine
          items={[
            { title: "Tydzień, miesiąc i lista", media: <ViewsNine /> },
            { title: "Wydarzenia na kilka dni", media: <SpanNine /> },
            { title: "Filtr po nieruchomości i kliencie", media: <FilterNine /> },
            { title: "Tylko moje wydarzenia", media: <MeNine /> },
            { title: "Zrobione albo ukryte", media: <DoneNine /> },
            { title: "Nowe wydarzenie prosto z dnia", media: <NewNine /> },
            { title: "Zapisane widoki kalendarza", media: <SaveNine /> },
            { title: "Udostępnianie wydarzenia", media: <ShareNine /> },
            { title: "Wpłaty i wypłaty inwestora", media: <MoneyNine /> },
          ]}
        />
      </Sec>

      <Faq label="FAQ" title="Pytania o kalendarz w Estats" items={FAQ.kalendarz} />

      <Sec>
        <Banner
          cta
          title="Mniej telefonów o to, kiedy jest akt."
          text="Kalendarz zna każdy termin flipa i sprzedaży."
        >
          <Fit w={813} h={440}>
            <WeekWindow top={false} />
          </Fit>
        </Banner>
      </Sec>
    </Page>
  );
}
