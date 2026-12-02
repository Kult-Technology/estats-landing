import {
  Banner,
  Closing,
  Compare,
  Faq,
  Grid,
  Head,
  Hero,
  Page,
  Platform,
  Row,
  Rows,
  Sec,
  Security,
} from "./kit";
import { FAQ } from "./faq";
import {
  App,
  Box,
  Chip,
  Face,
  Fit,
  Ic,
  Person,
  Pill,
  Tr,
  Views,
  type IcName,
  type Tone,
  type Who,
} from "./ui";

// /funkcjonalnosci/zadania, built on clickup.com/features/tasks: hero, before/after, three rows, the dark card, two
// rows (ClickUp's are about its AI; Estats has none, so these are what the app does by itself: notices and
// the reader's own list), the grid of nine, the rest of Estats, security, questions, the closing card.
// Checked in the app (features/tasks, 2026-11-28): four statuses and four priorities, people and teams as
// assignees (never someone without an account), subtasks, checklists, comments with threads and mentions,
// attachments, a link to a stage, four views. Not there, so not claimed: recurring tasks, reminders
// ("Przypomnij mi" is marked Wkrótce), dependencies, time tracking, custom fields, import or export.

type Task = {
  t: string;
  who: Who;
  due: string;
  late?: boolean;
  pri?: "Pilny" | "Wysoki" | "Normalny" | "Niski";
  st: "Do zrobienia" | "W toku" | "Czeka" | "Zrobione";
  sub?: number;
  msg?: number;
};

const PRI: Record<NonNullable<Task["pri"]>, Tone> = {
  Pilny: "destructive",
  Wysoki: "warning",
  Normalny: "brand",
  Niski: "neutral",
};
const ST: Record<Task["st"], Tone> = {
  "Do zrobienia": "neutral",
  "W toku": "brand",
  Czeka: "warning",
  Zrobione: "success",
};
const ST_ICON: Record<Task["st"], IcName> = {
  "Do zrobienia": "status-dashed",
  "W toku": "status-open",
  Czeka: "status-open",
  Zrobione: "status-closed",
};

const GROUPS: { stage: string; tasks: Task[] }[] = [
  {
    stage: "Łazienka",
    tasks: [
      {
        t: "Odbiór hydroizolacji",
        who: "piotr",
        due: "21 paź",
        late: true,
        pri: "Pilny",
        st: "Czeka",
        msg: 3,
      },
      {
        t: "Zamówić płytki na podłogę",
        who: "karolina",
        due: "24 paź",
        pri: "Wysoki",
        st: "W toku",
        sub: 2,
      },
      { t: "Wybrać armaturę", who: "anna", due: "25 paź", pri: "Normalny", st: "Do zrobienia" },
    ],
  },
  {
    stage: "Podłogi",
    tasks: [
      {
        t: "Zamówić panele dębowe",
        who: "anna",
        due: "24 paź",
        pri: "Normalny",
        st: "W toku",
        msg: 1,
      },
      { t: "Dociąć listwy", who: "piotr", due: "28 paź", pri: "Niski", st: "Do zrobienia" },
    ],
  },
  {
    stage: "Malowanie",
    tasks: [{ t: "Wybrać kolory ścian", who: "karolina", due: "30 paź", st: "Do zrobienia" }],
  },
];

const COLS = "minmax(0,1fr) 124px 78px 92px 106px";

function Pri({ p }: { p?: Task["pri"] }) {
  return p ? (
    <Pill t={PRI[p]} ic="flag">
      {p}
    </Pill>
  ) : (
    <span />
  );
}

function TaskRow({ task }: { task: Task }) {
  return (
    <Tr cols={COLS}>
      <span className="ft-c">
        <Box sq />
        <span>{task.t}</span>
        {task.sub ? (
          <span className="ft-c ft-faint" style={{ gap: 3 }}>
            <Ic n="subtask" s={13} />
            {task.sub}
          </span>
        ) : null}
        {task.msg ? (
          <span className="ft-c ft-faint" style={{ gap: 3 }}>
            <Ic n="message-thread" s={13} />
            {task.msg}
          </span>
        ) : null}
      </span>
      <Person who={task.who} />
      <span className={task.late ? "ft-red ft-num" : "ft-mut ft-num"}>{task.due}</span>
      <span>
        <Pri p={task.pri} />
      </span>
      <span>
        <Pill t={ST[task.st]}>{task.st}</Pill>
      </span>
    </Tr>
  );
}

// The Zadania section of the flip in its Lista view, grouped by stage
function TasksWindow() {
  return (
    <App tab="tasks">
      <div className="ft-bar">
        <Views
          items={[
            ["view-list", "Lista"],
            ["view-board", "Tablica"],
            ["calendar", "Kalendarz"],
            ["view-table", "Tabela"],
          ]}
          on="Lista"
          count="6 zadań"
        />
        <span className="ft-bar-r">
          <Chip ic="layers">Etapy</Chip>
          <Chip ic="users">Osoby</Chip>
          <Chip ic="plus" k="p">
            Nowe zadanie
          </Chip>
        </span>
      </div>
      <Tr cols={COLS} k="h">
        <span>Zadanie</span>
        <span>Osoba</span>
        <span>Termin</span>
        <span>Priorytet</span>
        <span>Status</span>
      </Tr>
      {GROUPS.map((group) => (
        <div key={group.stage}>
          <Tr cols="1fr" k="g">
            <span className="ft-c">
              <Ic n="caret" s={12} className="ft-faint" />
              <Pill ic="flag">{group.stage}</Pill>
              <span className="ft-faint">{group.tasks.length}</span>
            </span>
          </Tr>
          {group.tasks.map((task) => (
            <TaskRow key={task.t} task={task} />
          ))}
        </div>
      ))}
    </App>
  );
}

// One task open: its fields and a checklist
function TaskPicture() {
  const points: [string, boolean][] = [
    ["Wymiary łazienki", true],
    ["Wybór wzoru z Karoliną", true],
    ["Zamówienie w hurtowni", false],
  ];
  return (
    <div className="ft-card ft-abs" style={{ left: 38, top: 22, width: 464 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad" style={{ paddingBottom: 8 }}>
          <p className="ft-c ft-mut" style={{ fontSize: 12, marginBottom: 8 }}>
            Mokotów 12/3
            <Ic n="chevron-right" s={12} />
            Zadania
          </p>
          <p className="ft-ttl" style={{ marginBottom: 10 }}>
            Zamówić płytki na podłogę
          </p>
          <p className="ft-fld">
            <span>
              <Ic n="status" s={14} />
              Status
            </span>
            <span>
              <Pill t="brand">W toku</Pill>
            </span>
          </p>
          <p className="ft-fld">
            <span>
              <Ic n="users" s={14} />
              Osoby
            </span>
            <Person who="karolina" />
          </p>
          <p className="ft-fld">
            <span>
              <Ic n="calendar" s={14} />
              Daty
            </span>
            <span className="ft-c ft-num">
              20 paź
              <Ic n="chevron-right" s={12} className="ft-faint" />
              24 paź
            </span>
          </p>
          <p className="ft-fld">
            <span>
              <Ic n="flag" s={14} />
              Priorytet
            </span>
            <span>
              <Pri p="Wysoki" />
            </span>
          </p>
          <p className="ft-fld">
            <span>
              <Ic n="flag" s={14} />
              Etap
            </span>
            <span>
              <Pill ic="flag">Łazienka</Pill>
            </span>
          </p>
        </div>
        <p className="ft-sh" style={{ borderTop: "1px solid var(--bd2)" }}>
          Lista kontrolna
          <span className="ft-faint" style={{ fontWeight: 500 }}>
            2/3
          </span>
        </p>
        {points.map(([name, on]) => (
          <Tr key={name} cols="1fr">
            <span className="ft-c">
              <Box sq on={on} />
              <span className={on ? "ft-strike" : undefined}>{name}</span>
            </span>
          </Tr>
        ))}
        <Tr cols="1fr" last>
          <span className="ft-c ft-mut">
            <Ic n="attachment" s={14} />
            Załączniki
            <span className="ft-faint">2</span>
            <Ic n="message-thread" s={14} className="ft-faint" />
            <span className="ft-faint">Komentarze 3</span>
          </span>
        </Tr>
      </div>
    </div>
  );
}

// The view of a stage, its own tasks listed in it
function StagePicture() {
  const cols = "minmax(0,1fr) 56px 62px 84px";
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 28, top: 30, width: 484 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <div className="ft-pad" style={{ paddingBottom: 6 }}>
            <p className="ft-mut" style={{ fontSize: 12 }}>
              Etap 3 z 5
            </p>
            <p className="ft-ttl">Łazienka</p>
          </div>
          <p className="ft-sh">
            Zadania
            <span className="ft-c ft-mut" style={{ marginLeft: "auto", fontWeight: 500 }}>
              Otwórz w Zadaniach
              <Ic n="external" s={13} />
            </span>
          </p>
          <Tr cols={cols} k="h">
            <span>Nazwa</span>
            <span>Osoba</span>
            <span>Termin</span>
            <span>Priorytet</span>
          </Tr>
          {GROUPS[0].tasks.map((task) => (
            <Tr key={task.t} cols={cols}>
              <span className="ft-c">
                <Box sq />
                <span>{task.t}</span>
              </span>
              <span className="ft-c">
                <Face who={task.who} />
              </span>
              <span className={task.late ? "ft-red ft-num" : "ft-mut ft-num"}>{task.due}</span>
              <span>
                <Pri p={task.pri} />
              </span>
            </Tr>
          ))}
          <Tr cols="1fr" last>
            <span className="ft-c ft-faint">
              <Ic n="plus" s={14} />
              Dodaj zadanie
            </span>
          </Tr>
        </div>
      </div>
      <div
        className="ft-card ft-toast ft-abs"
        style={{ left: 236, top: 300, width: 268, alignItems: "center" }}
      >
        <Ic n="calendar" s={18} className="ft-mut" />
        <p>
          <b>Kalendarz flipa · 24 paź</b>
          <small>Zamówić płytki na podłogę i 1 inne</small>
        </p>
      </div>
    </>
  );
}

// The Tablica view: a lane for each status
function BoardPicture() {
  const lanes: Task["st"][] = ["Do zrobienia", "W toku", "Czeka", "Zrobione"];
  const all = GROUPS.flatMap((g) => g.tasks.map((task) => ({ ...task, stage: g.stage })));
  const done = {
    t: "Zamówić kabinę prysznicową",
    who: "anna" as Who,
    due: "14 paź",
    st: "Zrobione" as const,
    stage: "Łazienka",
  };
  return (
    <div
      className="ft-abs"
      style={{
        left: 20,
        top: 28,
        width: 660,
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        WebkitMaskImage: "linear-gradient(90deg,#000 440px,transparent 520px)",
        maskImage: "linear-gradient(90deg,#000 440px,transparent 520px)",
      }}
    >
      {lanes.map((lane) => (
        <div
          key={lane}
          className="ft-lane ft-app"
          data-flat="1"
          style={{ border: 0, background: "#f6f6f7", overflow: "visible" }}
        >
          <p>
            <Ic n={ST_ICON[lane]} s={14} className="ft-mut" />
            {lane}
          </p>
          {[...all, done]
            .filter((task) => task.st === lane)
            .map((task) => (
              <div key={task.t} className="ft-tc">
                <span>{task.t}</span>
                <span className="ft-c" style={{ flexWrap: "wrap", gap: 6 }}>
                  <Pill ic="flag">{task.stage}</Pill>
                  {"pri" in task && task.pri ? <Pri p={task.pri} /> : null}
                </span>
                <span className="ft-c" style={{ justifyContent: "space-between" }}>
                  <span className={"late" in task && task.late ? "ft-red ft-num" : "ft-mut ft-num"}>
                    {task.due}
                  </span>
                  <Face who={task.who} />
                </span>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

// What sets off a notice: a new assignee, a comment, a mention, a task past its day
function NoticesPicture() {
  const items: { icon: IcName; red?: boolean; title: string; sub: string; when: string }[] = [
    {
      icon: "check-square",
      title: "Nowe zadanie dla Ciebie",
      sub: "Zamówić płytki na podłogę · Mokotów 12/3",
      when: "teraz",
    },
    {
      icon: "message-thread",
      title: "Nowy komentarz",
      sub: "Piotr Z. w zadaniu Odbiór hydroizolacji",
      when: "12 min",
    },
    {
      icon: "mention",
      title: "Wzmianka o Tobie",
      sub: "Karolina M. w zadaniu Wybrać armaturę",
      when: "1 godz.",
    },
    {
      icon: "alert",
      red: true,
      title: "Zadanie po terminie",
      sub: "Odbiór hydroizolacji · termin 21 paź",
      when: "rano",
    },
  ];
  return (
    <div className="ft-card ft-abs" style={{ left: 60, top: 40, width: 420 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
          <Ic n="bell" s={16} />
          Powiadomienia
        </p>
        {items.map((item, i) => (
          <div
            key={item.title}
            className="ft-toast"
            style={{
              borderTop: "1px solid var(--bd2)",
              padding: "14px 18px",
              alignItems: "center",
            }}
            data-last={i}
          >
            <span
              className="ft-ini"
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: item.red ? "rgba(220,38,38,.08)" : undefined,
                color: item.red ? "#c11f1f" : undefined,
              }}
            >
              <Ic n={item.icon} s={16} />
            </span>
            <p style={{ flex: 1, minWidth: 0 }}>
              <b>{item.title}</b>
              <small>{item.sub}</small>
            </p>
            <span className="ft-faint" style={{ fontSize: 11.5 }}>
              {item.when}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// "Moja praca" on the home page: the reader's own tasks from every flip and list
function MinePicture() {
  const groups: { name: string; red?: boolean; rows: [string, string, string][] }[] = [
    {
      name: "Dziś",
      rows: [
        ["Zamówić panele dębowe", "Mokotów 12/3", "24 paź"],
        ["Umówić odbiór kluczy", "Żoliborz 2/5", "24 paź"],
      ],
    },
    { name: "Po terminie", red: true, rows: [["Odbiór hydroizolacji", "Mokotów 12/3", "21 paź"]] },
    {
      name: "Następne",
      rows: [
        ["Wybrać armaturę", "Mokotów 12/3", "25 paź"],
        ["Zebrać wyceny kuchni", "Moja lista", "27 paź"],
      ],
    },
  ];
  const cols = "minmax(0,1fr) 110px 56px";
  return (
    <div className="ft-card ft-abs" style={{ left: 44, top: 20, width: 452 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
          <Ic n="my-tasks" s={16} />
          Moja praca
        </p>
        <p className="ft-atabs" style={{ paddingTop: 0 }}>
          <span data-on="1">Do zrobienia</span>
          <span>Zrobione</span>
          <span>Zlecone</span>
        </p>
        {groups.map((group) => (
          <div key={group.name}>
            <Tr cols="1fr" k="g">
              <span className={group.red ? "ft-c ft-red" : "ft-c"}>
                {group.name}
                <span className="ft-faint">{group.rows.length}</span>
              </span>
            </Tr>
            {group.rows.map(([name, place, due]) => (
              <Tr key={name} cols={cols}>
                <span className="ft-c">
                  <Box sq />
                  <span>{name}</span>
                </span>
                <span className="ft-mut">{place}</span>
                <span className={group.red ? "ft-red ft-num" : "ft-mut ft-num"}>{due}</span>
              </Tr>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TasksPage() {
  return (
    <Page>
      <Hero
        label="Zadania w Estats"
        height={542}
        title="Żadne zadanie już nie zginie."
        sub="Zapisujesz zadanie przy flipie i wskazujesz osobę oraz termin. Każdy widzi swoje zadania w jednym miejscu. Po terminie osoba dostaje powiadomienie."
      >
        <TasksWindow />
      </Hero>

      <Sec>
        <Head title="Zadania w aplikacji zamiast w głowie" />
        <Compare
          before={{
            title: "Bez zadań w Estats",
            items: [
              "Ustalenia giną w WhatsAppie i notatkach",
              "Zamówienie zostają bez osoby i terminu",
              "Wszystko pamiętasz Ty",
              "Zaległości wychodzą dopiero na budowie",
            ],
          }}
          after={{
            title: "Zadania w Estats",
            items: [
              "Każde zadanie ma osobę i termin",
              "Zadanie przypięte do flipa i etapu",
              "Powiadomienie po przypisaniu i po terminie",
              "Lista Twoich zadań na stronie głównej",
            ],
          }}
        />
      </Sec>

      <Sec>
        <Head
          title="Zadania połączone z całym flipem"
          sub="Zadanie w Estats to nie luźna notatka. Ma swoje miejsce we flipie, swój etap i swoich ludzi."
        />
      </Sec>
      <Rows>
        <Row
          height={470}
          label="Wszystko w zadaniu"
          title="Więcej niż lista do odhaczenia"
          text="Opis, podzadania, listy kontrolne, załączniki i komentarze. Wszystko w jednym oknie zadania."
        >
          <TaskPicture />
        </Row>
        <Row
          flip
          label="Połączone z flipem"
          title="Każde zadanie przy swoim etapie"
          text="Zadanie przypinasz do etapu remontu. W widoku etapu masz listę jego zadań. Terminy trafiają też do kalendarza flipa."
        >
          <StagePicture />
        </Row>
        <Row
          height={448}
          label="Cztery widoki"
          title="Lista, tablica, kalendarz albo tabela"
          text="Te same zadania oglądasz tak jak Ci wygodnie. Grupujesz je po etapach, statusie, terminie albo osobach."
        >
          <BoardPicture />
        </Row>
      </Rows>

      <Sec>
        <Banner
          title="Twój zespół już pracuje. Zadbaj o każdy termin."
          text="Zadania, etapy i koszty flipa w jednej aplikacji."
        >
          <Fit w={813} h={440}>
            <TasksWindow />
          </Fit>
        </Banner>
      </Sec>

      <Sec>
        <Head
          label="Powiadomienia i Twoja lista"
          title="Ty robisz swoje. Estats daje znać o reszcie."
        />
      </Sec>
      <Rows>
        <Row
          label="Powiadomienia"
          title="Powiadomienie w odpowiedniej chwili"
          text="Nowe przypisanie, komentarz, wzmianka albo zadanie po terminie. Estats wysyła powiadomienie osobom z zadania."
        >
          <NoticesPicture />
        </Row>
        <Row
          flip
          label="Moje zadania"
          title="Twój dzień na jednej stronie"
          text="Na stronie głównej masz zadania przypisane do Ciebie. Te na dziś i te po terminie. Z każdego flipa i każdej listy."
        >
          <MinePicture />
        </Row>
      </Rows>

      <Sec>
        <Head title="I wszystko do codziennej pracy" />
        <Grid
          items={[
            {
              icon: "subtask",
              title: "Podzadania",
              text: "Większe zadanie dzielisz na mniejsze kroki.",
            },
            {
              icon: "check-square",
              title: "Listy kontrolne",
              text: "Kilka list w zadaniu. Punkt możesz przypisać osobie.",
            },
            {
              icon: "message-thread",
              title: "Komentarze i wzmianki",
              text: "Rozmowa w zadaniu z wątkami i @wzmiankami.",
            },
            {
              icon: "attachment",
              title: "Załączniki",
              text: "Pliki z komputera albo z Dysku Google.",
            },
            { icon: "flag", title: "Priorytety", text: "Pilny, Wysoki, Normalny albo Niski." },
            {
              icon: "users",
              title: "Osoby i zespoły",
              text: "Zadanie dla jednej osoby, kilku albo całego zespołu.",
            },
            {
              icon: "filter",
              title: "Filtry i zapisane widoki",
              text: "Filtrujesz po statusie, etapie, osobie i terminie.",
            },
            {
              icon: "task-list",
              title: "Własne listy",
              text: "Prywatne i wspólne listy zadań poza flipami.",
            },
            {
              icon: "trash",
              title: "Archiwum i Kosz",
              text: "Usunięte zadanie przywrócisz z Kosza.",
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head
          label="Cały Estats"
          title="Zadania to dopiero początek"
          sub="Zadania łączą się z etapami, kosztami i sprzedażą flipa. Zobacz resztę Estats."
        />
        <Platform self="/funkcjonalnosci/zadania" />
      </Sec>

      <Security />
      <Faq title="Pytania o zadania" items={FAQ.zadania} />
      <Closing title="Żadne zadanie już nie zginie.">
        <TasksWindow />
      </Closing>
    </Page>
  );
}
