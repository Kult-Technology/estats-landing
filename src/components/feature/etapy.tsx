import type { ReactNode } from "react";

import { FAQ } from "./faq";
import { Faq, Hero, Page, Row, Rows } from "./kit";
import { Grow, Scroll, Spin, Swap, Typed } from "./live";
import { useFlags, useInStory, useTyped, type Step } from "./story";
import { StageTemplatePicture } from "./pictures";
import { App, Box, Chip, Face, Faces, Ic, Pill, Prog, Tr, Views, type Who } from "./ui";

// /funkcjonalnosci/etapy, built on clickup.com/features/inbox: the hero, then three rows of words beside a picture.
// ClickUp's Inbox page asks no questions; the FAQ under the rows is the one its Tasks page ends on, so
// every feature page of Estats has one.
// The example is the renovation of Mokotów 12/3 on the day its bathroom is three days late. Checked in the
// app (features/stages, 2026-11-28): a stage's progress is the share of its podetapy ticked, never typed;
// a late stage wears "+N dni"; a template only adds stages after the last one; a person put on a stage is
// notified; Remont posts can be pinned to a stage. No Gantt, no dependencies, no reminders - none claimed.

type Stage = {
  n: number;
  name: string;
  from: string;
  to: string;
  done: number;
  all: number;
  crew: Who[];
  posts: string;
  late?: number;
  now?: boolean;
};

const STAGES: Stage[] = [
  {
    n: 1,
    name: "Rozbiórka",
    from: "01.09",
    to: "08.09",
    done: 4,
    all: 4,
    crew: ["piotr"],
    posts: "3 posty · 12 zdjęć",
  },
  {
    n: 2,
    name: "Instalacje",
    from: "09.09",
    to: "03.10",
    done: 6,
    all: 6,
    crew: ["piotr", "jan"],
    posts: "5 postów · 18 zdjęć",
  },
  {
    n: 3,
    name: "Łazienka",
    from: "06.10",
    to: "20.10",
    done: 7,
    all: 10,
    crew: ["karolina", "piotr"],
    posts: "4 posty · 5 zdjęć",
    late: 3,
    now: true,
  },
  {
    n: 4,
    name: "Podłogi",
    from: "21.10",
    to: "28.10",
    done: 2,
    all: 4,
    crew: ["piotr"],
    posts: "1 post · 2 zdjęcia",
  },
  {
    n: 5,
    name: "Malowanie",
    from: "29.10",
    to: "06.11",
    done: 0,
    all: 6,
    crew: ["karolina"],
    posts: "",
  },
];

const COLS = "minmax(0,1fr) 186px 130px 56px 128px";

const pct = (s: Stage) => Math.round((s.done / s.all) * 100);

function Mark({ s }: { s: Stage }) {
  const done = s.done === s.all;
  return (
    <i className="ft-nmark" data-s={done ? "done" : s.now ? "now" : undefined}>
      {done ? <Ic n="check" s={12} /> : s.n}
    </i>
  );
}

function Dates({ s }: { s: Stage }) {
  return (
    <span className="ft-c ft-num">
      <span className="ft-mut">{s.from}</span>
      <Ic n="chevron-right" s={12} className="ft-faint" />
      <span className={s.late ? "ft-red" : "ft-mut"}>{s.to}</span>
      {s.late ? (
        <Pill t="warning" ic="alert">
          +{s.late} dni
        </Pill>
      ) : null}
    </span>
  );
}

function Bar({ s }: { s: Stage }) {
  return (
    <span className="ft-c">
      <Prog v={pct(s)} t={pct(s) === 100 ? "success" : undefined} />
      <span className="ft-num ft-mut" style={{ flex: "none", width: 40, textAlign: "right" }}>
        <Swap v={pct(s)} pop>
          {pct(s)}%
        </Swap>
      </span>
    </span>
  );
}

function StageRow({ s, tint, open }: { s: Stage; tint?: boolean; open?: boolean }) {
  return (
    <div className={tint ? "ft-ltint" : undefined}>
      <Tr cols={COLS}>
        <span className="ft-c">
          <span
            data-pt={`caret-${s.n}`}
            style={{
              display: "inline-flex",
              transform: open ? "rotate(90deg)" : undefined,
              transition: "transform .2s",
            }}
          >
            <Ic n="caret" s={12} className="ft-faint" />
          </span>
          <Mark s={s} />
          <b>{s.name}</b>
          <Pill ic="check-square">
            <span>
              <Swap v={s.done} />/<Swap v={s.all} />
            </span>
          </Pill>
        </span>
        <Dates s={s} />
        <Bar s={s} />
        <Faces list={s.crew} />
        <span className="ft-mut">{s.posts}</span>
      </Tr>
    </div>
  );
}

function Sub({
  on,
  fresh,
  pt,
  children,
}: {
  on?: boolean;
  fresh?: boolean;
  pt?: string;
  children: ReactNode;
}) {
  return (
    <Tr cols="1fr" k="s">
      <span className="ft-c">
        <Box on={on} fresh={fresh} pt={pt} />
        <span className={on ? "ft-strike" : undefined}>{children}</span>
      </span>
    </Tr>
  );
}

// The row at the foot of a stage's podetapy (features/stages Points): „Dodaj podetap", and once it has the
// focus a line for a note and the Enter key, which turns into a spinner while the podetap saves
function AddSub({ focus, saving }: { focus: boolean; saving: boolean }) {
  const text = useTyped("sub");
  return (
    <Tr cols="1fr" k="s">
      <span style={{ display: "grid", gap: 2, padding: focus ? "6px 0" : 0 }}>
        <span className="ft-c" data-pt="add-sub">
          <Ic n="plus" s={14} className="ft-faint" />
          {/* one piece, so the caret does not push the placeholder by the row's gap */}
          <span>
            <Typed text={text} />
            {text ? null : <span className="ft-faint">Dodaj podetap</span>}
          </span>
          {focus ? (
            <span className="ft-lkey" data-pt="enter" style={{ marginLeft: "auto" }}>
              {saving ? <Spin s={10} /> : "Enter"}
            </span>
          ) : null}
        </span>
        {focus ? (
          <span className="ft-faint" style={{ paddingLeft: 22, fontSize: 12 }}>
            Opis - nieobowiązkowy
          </span>
        ) : null}
      </span>
    </Tr>
  );
}

// The hero's story, the app's own steps (features/stages, checked 2026-12-06). The list goes down to the
// bathroom's podetapy. Anna ticks its floor tiles and its fittings, and the stage's share and bar follow at
// once. She types a new podetap into „Dodaj podetap" and presses Enter: it saves, comes in under the others
// and the stage takes a short tint, and she ticks it. The list goes down to Podłogi, she opens it and ticks
// the oak panels, and folds it as the list goes back to the top, where the story starts again. (The header's
// count is the server's and changes only on the next read, so it stands still here. The pointer keeps to the
// window's left 470px, which every screen that shows the window beside the words shows, and above the
// window's fading foot.)
const STORY: Step[] = [
  { ms: 900, scroll: 68 },
  { ms: 1300, at: "box-floor", set: ["floor"] },
  { ms: 1200, at: "box-fix", set: ["fix"] },
  // the field is clicked past where the podetap's name will end
  { ms: 1200, at: "add-sub", x: 150, set: ["focus"] },
  { ms: 1300, type: ["sub", "Silikon i fugi"] },
  { ms: 700, set: ["saving"] },
  { ms: 1100, unset: ["saving"], clear: ["sub"], set: ["silikon", "tint"] },
  { ms: 1200, at: "box-silikon", set: ["silikon-done"], unset: ["focus", "tint"] },
  // the list goes down in two moves, Podłogi opening between them, so it never ends above the window's foot
  { ms: 800, scroll: 120 },
  { ms: 1200, at: "caret-4", set: ["podl"] },
  { ms: 800, scroll: 230 },
  { ms: 1300, at: "box-panele", set: ["panele"] },
  {
    ms: 1500,
    at: "caret-4",
    scroll: 0,
    unset: ["podl", "floor", "fix", "silikon", "silikon-done", "panele"],
  },
];

// Podłogi's podetapy, open in the story
const FLOORS: [string, boolean][] = [
  ["Demontaż starych paneli", true],
  ["Wylewka samopoziomująca", true],
  ["Panele dębowe", false],
  ["Listwy przypodłogowe", false],
];

// The Etapy section of the flip in its Lista view, the stage in progress open on its podetapy
function StagesWindow() {
  const story = useInStory();
  const flags = useFlags();
  const bath = Number(flags("floor")) + Number(flags("fix")) + Number(flags("silikon-done"));
  const stages = STAGES.map((s) =>
    s.n === 3
      ? { ...s, done: s.done + bath, all: s.all + Number(flags("silikon")) }
      : s.n === 4
        ? { ...s, done: s.done + Number(flags("panele")) }
        : s,
  );
  const rows = (
    <>
      {stages.slice(0, 2).map((s) => (
        <StageRow key={s.n} s={s} />
      ))}
      <StageRow s={stages[2]} tint={flags("tint")} />
      <Sub on>Hydroizolacja</Sub>
      <Sub on>Płytki na ścianach</Sub>
      <Sub on={flags("floor")} fresh pt="box-floor">
        Płytki na podłodze
      </Sub>
      <Sub on={flags("fix")} fresh pt="box-fix">
        Biały montaż
      </Sub>
      {story ? (
        <>
          <Grow on={flags("silikon")}>
            <Sub on={flags("silikon-done")} fresh pt="box-silikon">
              Silikon i fugi
            </Sub>
          </Grow>
          <AddSub focus={flags("focus")} saving={flags("saving")} />
        </>
      ) : null}
      <StageRow s={stages[3]} open={flags("podl")} />
      {story ? (
        <Grow on={flags("podl")}>
          {FLOORS.map(([name, on], i) => (
            <Sub
              key={name}
              on={on || (i === 2 && flags("panele"))}
              fresh={i === 2}
              pt={i === 2 ? "box-panele" : undefined}
            >
              {name}
            </Sub>
          ))}
        </Grow>
      ) : null}
      {stages.slice(4).map((s) => (
        <StageRow key={s.n} s={s} />
      ))}
      <Tr cols="1fr" last>
        <span className="ft-c ft-faint">
          <Ic n="plus" s={14} />
          Dodaj etap
        </span>
      </Tr>
    </>
  );
  return (
    <App tab="stages">
      <div className="ft-bar">
        <Views
          items={[
            ["view-list", "Lista"],
            ["view-table", "Tabela"],
          ]}
          on="Lista"
          count="5 etapów · 19 z 30 podetapów"
        />
        <span className="ft-bar-r">
          <Chip ic="template">Wczytaj z szablonu</Chip>
          <Chip ic="plus" k="p">
            Dodaj etap
          </Chip>
        </span>
      </div>
      <Tr cols={COLS} k="h">
        <span>Etap</span>
        <span>Termin</span>
        <span>Postęp</span>
        <span>Zespół</span>
        <span>Aktualności</span>
      </Tr>
      {story ? <Scroll>{rows}</Scroll> : rows}
    </App>
  );
}

// One stage: its podetapy, the progress they add up to and the days it is late
function ProgressPicture() {
  const s = STAGES[2];
  const points: [string, boolean][] = [
    ["Skucie starych płytek", true],
    ["Hydroizolacja", true],
    ["Płytki na ścianach", true],
    ["Płytki na podłodze", false],
    ["Biały montaż", false],
  ];
  return (
    <div className="ft-card ft-abs" style={{ left: 46, top: 44, width: 448 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 14 }}>
          <p className="ft-c">
            <Mark s={s} />
            <span className="ft-ttl">{s.name}</span>
            <Pill ic="check-square">
              {s.done}/{s.all}
            </Pill>
            <span style={{ marginLeft: "auto" }}>
              <Faces list={s.crew} s={22} />
            </span>
          </p>
          <Dates s={s} />
          <Bar s={s} />
        </div>
        <p className="ft-sh" style={{ borderTop: "1px solid var(--bd2)" }}>
          Podetapy
        </p>
        {points.map(([name, on], i) => (
          <Tr key={name} cols="1fr" last={i === points.length - 1}>
            <span className="ft-c">
              <Box on={on} />
              <span className={on ? "ft-strike" : undefined}>{name}</span>
            </span>
          </Tr>
        ))}
      </div>
    </div>
  );
}

// Who works a stage, and the notice the person gets
function TeamPicture() {
  return (
    <>
      <div className="ft-card ft-menu ft-abs" style={{ left: 30, top: 26, width: 300 }}>
        <p className="ft-mi ft-faint">
          <Ic n="search" s={14} />
          Szukaj osoby lub ekipy
        </p>
        <p className="ft-menu-h">Na etapie</p>
        <p className="ft-mi">
          <Face who="karolina" />
          Karolina M.
          <Pill>Cały etap</Pill>
        </p>
        <p className="ft-mi">
          <i className="ft-ini">GB</i>
          Glazur-Bud
          <Pill>14.10 - 20.10</Pill>
        </p>
        <p className="ft-menu-h">Osoby</p>
        <p className="ft-mi" data-on="1">
          <Face who="piotr" />
          Piotr Z.
          <Ic n="plus" s={14} className="ft-faint" />
        </p>
        <p className="ft-mi">
          <Face who="anna" />
          Anna N.
        </p>
        <p className="ft-menu-h">Ekipy</p>
        <p className="ft-mi">
          <i className="ft-ini">EI</i>
          Elektro-Instal
        </p>
      </div>
      <div className="ft-card ft-toast ft-abs" style={{ left: 214, top: 262, width: 300 }}>
        <Face who="jan" s={28} />
        <p>
          <b>Jan K.</b> dodał Cię do etapu „Łazienka”
          <small>Mokotów 12/3 · teraz</small>
        </p>
      </div>
      <div
        className="ft-card ft-toast ft-abs"
        style={{ left: 250, top: 344, width: 264, alignItems: "center" }}
      >
        <Ic n="message" s={18} className="ft-mut" />
        <p>
          <b>Łazienka</b>
          <small>4 posty · 5 zdjęć w Aktualnościach</small>
        </p>
      </div>
    </>
  );
}

export function StagesPage() {
  return (
    <Page>
      <Hero
        height={578}
        story={STORY}
        title="Remont flipa etap po etapie."
        sub="Dzielisz remont na etapy z terminami i zespołem. Postęp liczy się sam z odhaczonych podetapów. Opóźnienie widzisz od razu przy etapie."
      >
        <StagesWindow />
      </Hero>
      <Rows>
        <Row
          label="Szablony etapów"
          title="Plan remontu w kilka kliknięć"
          text="Etapy wczytujesz z szablonu albo dodajesz własne. Szablon dopisuje tylko te etapy, których flip jeszcze nie ma."
        >
          <StageTemplatePicture />
        </Row>
        <Row
          flip
          label="Postęp i terminy"
          title="Postęp liczy się sam"
          text="Etap dzielisz na podetapy i odhaczasz zrobione. Procent etapu przelicza się bez wpisywania. Po terminie przy etapie pojawia się liczba dni opóźnienia."
        >
          <ProgressPicture />
        </Row>
        <Row
          label="Zespół i aktualności"
          title="Ludzie i zdjęcia przy każdym etapie"
          text="Do etapu dodajesz osoby z zespołu i ekipy remontowe. Osoba dostaje powiadomienie. Wpisy i zdjęcia z remontu przypinasz do etapu w Aktualnościach."
        >
          <TeamPicture />
        </Row>
      </Rows>
      <Faq label="FAQ" title="Pytania o etapy w Estats" items={FAQ.etapy} />
    </Page>
  );
}
