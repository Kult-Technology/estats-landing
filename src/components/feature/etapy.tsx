import type { ReactNode } from "react";

import { FAQ } from "./faq";
import { Faq, Hero, Page, Row, Rows } from "./kit";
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
        {pct(s)}%
      </span>
    </span>
  );
}

function StageRow({ s }: { s: Stage }) {
  return (
    <Tr cols={COLS}>
      <span className="ft-c">
        <Ic n="caret" s={12} className="ft-faint" />
        <Mark s={s} />
        <b>{s.name}</b>
        <Pill ic="check-square">
          {s.done}/{s.all}
        </Pill>
      </span>
      <Dates s={s} />
      <Bar s={s} />
      <Faces list={s.crew} />
      <span className="ft-mut">{s.posts}</span>
    </Tr>
  );
}

function Sub({ on, children }: { on?: boolean; children: ReactNode }) {
  return (
    <Tr cols="1fr" k="s">
      <span className="ft-c">
        <Box on={on} />
        <span className={on ? "ft-strike" : undefined}>{children}</span>
      </span>
    </Tr>
  );
}

// The Etapy section of the flip in its Lista view, the stage in progress open on its podetapy
function StagesWindow() {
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
      {STAGES.slice(0, 3).map((s) => (
        <StageRow key={s.n} s={s} />
      ))}
      <Sub on>Hydroizolacja</Sub>
      <Sub on>Płytki na ścianach</Sub>
      <Sub>Płytki na podłodze</Sub>
      <Sub>Biały montaż</Sub>
      {STAGES.slice(3).map((s) => (
        <StageRow key={s.n} s={s} />
      ))}
      <Tr cols="1fr" last>
        <span className="ft-c ft-faint">
          <Ic n="plus" s={14} />
          Dodaj etap
        </span>
      </Tr>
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
