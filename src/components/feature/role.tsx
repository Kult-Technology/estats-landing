import type { CSSProperties, ReactNode } from "react";

import { FAQ } from "./faq";
import { Banner, Bento, Faq, Head, Hero, Page, Sec, SideNav, Tabs } from "./kit";
import { zl } from "./data";
import { Opt, Pop, Swap, Tip, View } from "./live";
import { useFlags, useInStory, type Step } from "./story";
import {
  App,
  Box,
  Chip,
  Face,
  Faces,
  Fit,
  Ic,
  Person,
  Pill,
  Prog,
  Sw,
  Thumb,
  Tr,
  type IcName,
  type Who,
} from "./ui";

// /funkcjonalnosci/role-i-uprawnienia, built on clickup.com/features/views - as /funkcjonalnosci/koszty-i-budzet is: the
// hero, a picture with tabs, five cards with a picture at the foot, articles with a pinned list of them,
// the questions and the dark card. ClickUp's reviews and blog posts are left out; Estats has neither.
// Checked in the app (features/access, pages/RoleAccess, 2026-11-30): six built-in roles (Administrator,
// Flipper, Koordynator, Sprzedawca, Użytkownik z ograniczeniami, Gość) and up to five of a workspace's own,
// each begun from Flipper, Koordynator, Sprzedawca or Gość; the matrix has a switch per permission, a
// "Zarządza" box where managing applies and two levels for Kalendarz and Prowizja; Administrator has no
// column; Zysk needs Ceny. A flip, an investment or a company is shared on or off with a person or a team;
// Dysk has three levels. Investors hold no role and get one setting for the whole workspace. Only an
// administrator opens these pages. No per-flip roles, field-level rights, SSO, time-limited access or
// history of changes - none claimed.

type Cell = { on: boolean; manage?: boolean; level?: string } | null;
type Perm = { name: string; cells: Cell[] };
type Group = { name: string; perms: Perm[] };

const on = (manage?: boolean): Cell => ({ on: true, manage });
const off = (manage?: boolean): Cell => ({
  on: false,
  manage: manage === undefined ? undefined : false,
});

// The Flipy page of the matrix: Flipper, Koordynator, a workspace's own Księgowa and Gość
const ROLES = ["Flipper", "Koordynator", "Księgowa", "Gość"];

const FLIP_GROUPS: Group[] = [
  {
    name: "Flip i inwestycja",
    perms: [
      { name: "Flipy i inwestycje", cells: [on(true), on(true), on(false), off(false)] },
      { name: "Etapy", cells: [on(true), on(true), off(false), on(false)] },
      { name: "Zadania", cells: [on(true), on(true), on(false), on(false)] },
      { name: "Dokumenty", cells: [on(true), on(true), on(true), off(false)] },
      { name: "Aktualności", cells: [on(true), on(true), off(false), off(false)] },
    ],
  },
  {
    name: "Pieniądze",
    perms: [
      { name: "Ceny", cells: [on(true), off(false), on(false), off(false)] },
      { name: "Zysk", cells: [on(), off(), on(), off()] },
      { name: "Koszty", cells: [on(true), on(true), on(true), off(false)] },
      { name: "Faktury", cells: [on(true), on(false), on(true), off(false)] },
      { name: "Finansowanie", cells: [on(true), off(false), on(false), off(false)] },
    ],
  },
];

const MORE_GROUPS: Group[] = [
  {
    name: "Sprzedaż",
    perms: [
      { name: "Klienci", cells: [on(true), on(false), off(false)] },
      { name: "Rezerwacje", cells: [on(true), on(false), off(false)] },
      { name: "Rozliczenie", cells: [on(true), off(false), on(false)] },
    ],
  },
  {
    name: "Ekipy i szablony",
    perms: [
      { name: "Ekipy", cells: [on(true), on(true), off(false)] },
      { name: "Szablony", cells: [on(true), on(false), off(false)] },
    ],
  },
];

const AGENCY_GROUPS: Group[] = [
  {
    name: "Nieruchomość i inwestycja",
    perms: [
      { name: "Nieruchomości i inwestycje", cells: [on(true), on(true)] },
      { name: "Klienci", cells: [on(true), on(true)] },
      {
        name: "Kalendarz",
        cells: [
          { on: true, level: "Wszystkie wydarzenia" },
          { on: true, level: "Przypisane wydarzenia" },
        ],
      },
    ],
  },
  {
    name: "Sprzedaż",
    perms: [
      { name: "Rezerwacje", cells: [on(true), on(true)] },
      {
        name: "Prowizja",
        cells: [
          { on: true, level: "Całej agencji" },
          { on: true, level: "Swoje transakcje" },
        ],
      },
    ],
  },
];

const SPACE_GROUPS: Group[] = [
  {
    name: "Zapraszanie",
    perms: [
      { name: "Zapraszanie użytkowników", cells: [on(), off(), off()] },
      { name: "Zapraszanie użytkowników z ograniczeniami", cells: [on(), on(), off()] },
      { name: "Zapraszanie gości", cells: [on(), on(), off()] },
    ],
  },
  {
    name: "Udostępnianie",
    perms: [
      { name: "Udostępnianie", cells: [on(), on(), on()] },
      { name: "Udostępnianie publiczne", cells: [on(), off(), off()] },
    ],
  },
  {
    name: "Zarządzanie",
    perms: [
      { name: "Zarządzanie użytkownikami", cells: [off(), off(), off()] },
      { name: "Zarządzanie zespołami", cells: [off(), off(), off()] },
      { name: "Tworzenie firm", cells: [on(), off(), off()] },
    ],
  },
];

// What a hero's story does to a cell: the switch saving or held off, a tooltip on it, a level's menu
type Live = { busy?: boolean; held?: boolean; tip?: ReactNode; menu?: ReactNode };

function CellView({ c, pt, live }: { c: Cell; pt?: string; live?: Live }) {
  if (!c) return <span className="ft-faint">-</span>;
  return (
    <span
      className="ft-c"
      style={{
        gap: 8,
        ...(live?.tip || live?.menu ? { overflow: "visible", position: "relative" } : {}),
      }}
    >
      <span style={{ position: "relative", display: "inline-flex" }}>
        <Sw on={c.on} pt={pt} busy={live?.busy} held={live?.held} />
        {live?.tip ? (
          <Tip open end>
            {live.tip}
          </Tip>
        ) : null}
      </span>
      {c.level ? (
        <span className="ft-lvl" data-pt={`lvl-${pt}`} style={{ position: "relative" }}>
          <Swap v={c.level} />
          <Ic n="chevron-down" s={12} />
          {live?.menu}
        </span>
      ) : null}
      {c.manage !== undefined ? (
        <span className="ft-c" style={{ gap: 5 }}>
          <Box sq on={c.manage} />
          <span className="ft-mut" style={{ fontSize: 11.5 }}>
            Zarządza
          </span>
        </span>
      ) : null}
    </span>
  );
}

function Matrix({
  roles,
  groups,
  w = 118,
  first = "minmax(0,1fr)",
  live,
}: {
  roles: string[];
  groups: Group[];
  w?: number;
  // what a hero's story does to a permission's cell for a role
  live?: (perm: string, role: string) => Live | undefined;
  // The width of the permissions column: fixed where the roles run off the window's edge
  first?: string;
}) {
  const cols = `${first} ${roles.map(() => `${w}px`).join(" ")}`;
  return (
    <>
      <Tr cols={cols} k="h">
        <span>Uprawnienie</span>
        {roles.map((role) => (
          <span key={role} style={{ color: "#0a0a0a", fontWeight: 600 }}>
            {role}
          </span>
        ))}
      </Tr>
      {groups.map((g) => (
        <div key={g.name}>
          <p className="ft-menu-h" style={{ padding: "12px 18px 4px" }}>
            {g.name}
          </p>
          {g.perms.map((p) => (
            <Tr key={p.name} cols={cols}>
              <span style={{ whiteSpace: "normal", lineHeight: "16px", padding: "4px 0" }}>
                {p.name}
              </span>
              {p.cells.map((c, i) => (
                <CellView
                  key={roles[i]}
                  c={c}
                  pt={`${p.name}-${roles[i]}`}
                  live={live?.(p.name, roles[i])}
                />
              ))}
            </Tr>
          ))}
        </div>
      ))}
    </>
  );
}

const PAGES: [string, IcName][] = [
  ["Role", "shield"],
  ["Flipy", "rail-flips"],
  ["Agencja", "door"],
  ["Przestrzeń", "everything"],
  ["Inwestorzy", "investor"],
];

// Ustawienia › Role i uprawnienia: the settings rail, one of its five pages open
function Settings({
  page,
  top = true,
  rail = true,
  children,
}: {
  page: string;
  top?: boolean;
  rail?: boolean;
  children: ReactNode;
}) {
  return (
    <App top={top}>
      <div className="ft-body">
        {rail ? (
          <div className="ft-side">
            <p className="ft-side-t">Ustawienia</p>
            <p className="ft-menu-h">Przestrzeń</p>
            <p className="ft-mi">
              <Ic n="gear" s={15} />
              Ogólne
            </p>
            <p className="ft-mi">
              <Ic n="building" s={15} />
              Firmy
            </p>
            <p className="ft-menu-h" style={{ marginTop: 6 }}>
              Role i uprawnienia
            </p>
            {PAGES.map(([name, icon]) => (
              <p
                key={name}
                className="ft-mi"
                data-on={name === page ? "1" : undefined}
                data-pt={`page-${name}`}
              >
                <Ic n={icon} s={15} />
                {name}
              </p>
            ))}
          </div>
        ) : null}
        <div className="ft-main">{children}</div>
      </div>
    </App>
  );
}

function MatrixBar({ title }: { title: string }) {
  return (
    <div className="ft-bar" style={{ paddingTop: 14, paddingBottom: 12 }}>
      <b className="ft-ph">{title}</b>
      <span className="ft-bar-r">
        <span className="ft-in" data-e="1" style={{ minHeight: 28, width: 168 }}>
          <Ic n="search" s={14} />
          Szukaj uprawnienia
        </span>
      </span>
    </div>
  );
}

// The hero's story, the app's own rules (features/access RoleMatrix, checked 2026-12-06): a switch saves
// with a spinner in its track before it turns, there is no save button, and Zysk is held off - half
// strength, with its reason on hover - until the role may see Ceny. Anna points at the Koordynator's Zysk
// and reads why it is held, lets the role see prices and then the profit. She opens the Agencja page and
// gives the Sprzedawca the calendar's assigned events only, and comes back to Flipy, where the story
// starts again. (The Koordynator's column stands at the window's right; the pointer works on its switches,
// which a 1280px screen shows.)
const STORY: Step[] = [
  { ms: 1600, at: "Zysk-Koordynator", hover: true, set: ["tip"] },
  { ms: 1100, at: "Ceny-Koordynator", leave: ["tip"], set: ["busy-ceny"] },
  { ms: 700, unset: ["busy-ceny"], set: ["ceny"] },
  { ms: 1100, at: "Zysk-Koordynator", set: ["busy-zysk"] },
  { ms: 800, unset: ["busy-zysk"], set: ["zysk"] },
  { ms: 1400, at: "page-Agencja", set: ["agency"], unset: ["ceny", "zysk"] },
  { ms: 1200, at: "lvl-Kalendarz-Sprzedawca", set: ["lvl"] },
  { ms: 1100, at: "lvl-assigned", unset: ["lvl"], set: ["assigned"] },
  { ms: 1400, at: "page-Flipy", unset: ["agency", "assigned"] },
];

function FlipsMatrix({ top = true, rail = true }: { top?: boolean; rail?: boolean }) {
  const story = useInStory();
  const flags = useFlags();
  const agency = flags("agency");
  const groups = FLIP_GROUPS.map((g) => ({
    ...g,
    perms: g.perms.map((p) =>
      (p.name === "Ceny" && flags("ceny")) || (p.name === "Zysk" && flags("zysk"))
        ? { ...p, cells: p.cells.map((c, i) => (i === 1 && c ? { ...c, on: true } : c)) }
        : p,
    ),
  }));
  const flipsLive = (perm: string, role: string): Live | undefined => {
    if (!story || role !== "Koordynator") return undefined;
    if (perm === "Ceny") return { busy: flags("busy-ceny") };
    if (perm === "Zysk")
      return {
        busy: flags("busy-zysk"),
        held: !flags("ceny"),
        tip: flags("tip") ? "Zysk liczy się z cen - najpierw pozwól roli widzieć Ceny." : undefined,
      };
    return undefined;
  };
  const agencyGroups = AGENCY_GROUPS.map((g) => ({
    ...g,
    perms: g.perms.map((p) =>
      p.name === "Kalendarz" && flags("assigned")
        ? {
            ...p,
            cells: p.cells.map((c, i) =>
              i === 0 && c ? { ...c, level: "Przypisane wydarzenia" } : c,
            ),
          }
        : p,
    ),
  }));
  const agencyLive = (perm: string, role: string): Live | undefined =>
    perm === "Kalendarz" && role === "Sprzedawca"
      ? {
          menu: (
            <Pop open={flags("lvl")} w={210} right={0}>
              <Opt on={!flags("assigned")}>Wszystkie wydarzenia</Opt>
              <Opt pt="lvl-assigned">Przypisane wydarzenia</Opt>
            </Pop>
          ),
        }
      : undefined;
  return (
    <Settings page={agency ? "Agencja" : "Flipy"} top={top} rail={rail}>
      {story ? (
        <View k={agency ? "agency" : "flips"}>
          {agency ? (
            <>
              <MatrixBar title="Agencja" />
              <Matrix
                roles={["Sprzedawca", "Koordynator"]}
                groups={agencyGroups}
                w={190}
                live={agencyLive}
              />
            </>
          ) : (
            <>
              <MatrixBar title="Flipy" />
              <Matrix roles={ROLES} groups={groups} first="146px" live={flipsLive} />
            </>
          )}
        </View>
      ) : (
        <>
          <MatrixBar title="Flipy" />
          <Matrix roles={ROLES} groups={groups} first="146px" />
        </>
      )}
    </Settings>
  );
}

// Ustawienia › Role: the roles by kind, each with its line and its people, and the count of a
// workspace's own
type RoleRow = { name: string; line: string; who: Who[]; own?: boolean };

const ROLE_LIST: [string, RoleRow[]][] = [
  [
    "Administratorzy",
    [
      {
        name: "Administrator",
        line: "Może zarządzać firmami, ludźmi i innymi ustawieniami przestrzeni.",
        who: ["jan"],
      },
    ],
  ],
  [
    "Użytkownicy",
    [
      {
        name: "Flipper",
        line: "Ma dostęp do wszystkiego, co otwarte w Twojej przestrzeni, razem z cenami i zyskiem.",
        who: ["anna"],
      },
      {
        name: "Koordynator",
        line: "Ma dostęp do wszystkiego, co otwarte w Twojej przestrzeni, bez cen i zysku.",
        who: ["karolina", "piotr"],
      },
      {
        name: "Sprzedawca",
        line: "Ma dostęp do Agencji w Twojej przestrzeni, bez kosztów i zysku.",
        who: ["marta", "pawel"],
      },
    ],
  ],
  [
    "Goście",
    [
      {
        name: "Gość",
        line: "Ma dostęp tylko do tego, co mu udostępniono.",
        who: ["adam"],
      },
      { name: "Księgowa", line: "", who: ["anna"], own: true },
    ],
  ],
];

function RolesWindow() {
  const cols = "150px minmax(0,1fr) 64px";
  return (
    <Settings page="Role" top={false}>
      <div className="ft-bar" style={{ paddingTop: 14, paddingBottom: 12 }}>
        <b className="ft-ph">Role</b>
        <span className="ft-bar-r">
          <span className="ft-mut" style={{ fontSize: 12.5 }}>
            Własne role: 1 z 5
          </span>
          <Chip ic="plus" k="p">
            Nowa rola
          </Chip>
        </span>
      </div>
      {ROLE_LIST.map(([group, rows]) => (
        <div key={group}>
          <p className="ft-menu-h" style={{ padding: "12px 18px 4px" }}>
            {group}
          </p>
          {rows.map((r) => (
            <Tr key={r.name} cols={cols} on={r.own}>
              <span className="ft-c">
                <Ic n={r.own ? "user-star" : "shield"} s={15} className="ft-mut" />
                <b>{r.name}</b>
              </span>
              <span
                className="ft-mut"
                style={{ whiteSpace: "normal", lineHeight: "17px", padding: "7px 0" }}
              >
                {r.line}
              </span>
              <span className="ft-c ft-r">
                <Faces list={r.who} />
              </span>
            </Tr>
          ))}
        </div>
      ))}
    </Settings>
  );
}

function AgencyMatrix() {
  return (
    <Settings page="Agencja" top={false}>
      <MatrixBar title="Agencja" />
      <Matrix roles={["Sprzedawca", "Koordynator"]} groups={AGENCY_GROUPS} w={190} />
    </Settings>
  );
}

function SpaceMatrix() {
  return (
    <Settings page="Przestrzeń" top={false}>
      <MatrixBar title="Przestrzeń" />
      <Matrix roles={["Flipper", "Koordynator", "Gość"]} groups={SPACE_GROUPS} w={84} />
    </Settings>
  );
}

function MoreMatrix() {
  return (
    <Settings page="Flipy" top={false}>
      <MatrixBar title="Flipy" />
      <Matrix roles={["Flipper", "Koordynator", "Księgowa"]} groups={MORE_GROUPS} />
    </Settings>
  );
}

// Ustawienia › Inwestorzy: one column, what every investor of the workspace sees
function InvestorsMatrix() {
  const cols = "minmax(0,1fr) 150px";
  const rows: [string, boolean, boolean?][] = [
    ["Podsumowanie", true],
    ["Etapy", true],
    ["Koszty", true],
    ["Finansowanie", true],
    ["Aktualności", true],
    ["Zadania", false],
    ["Faktury", false],
    ["Dokumenty", false],
    ["Ceny", true, true],
    ["Ekipy", false, true],
  ];
  return (
    <Settings page="Inwestorzy" top={false}>
      <div className="ft-bar" style={{ paddingTop: 14, paddingBottom: 12 }}>
        <b className="ft-ph">Inwestorzy</b>
        <span className="ft-bar-r">
          <Chip ic="reset">Przywróć ustawienia Estats</Chip>
        </span>
      </div>
      <Tr cols={cols} k="h">
        <span>Uprawnienie</span>
        <span style={{ color: "#0a0a0a", fontWeight: 600 }}>Inwestor</span>
      </Tr>
      {rows.map(([name, isOn, held], i) => (
        <Tr key={name} cols={cols} last={i === rows.length - 1}>
          <span>{name}</span>
          <span className="ft-c" style={{ opacity: held ? 0.45 : 1 }}>
            <Sw on={isOn} />
            {held ? <Ic n="lock" s={13} className="ft-faint" /> : null}
          </span>
        </Tr>
      ))}
    </Settings>
  );
}

// The same flip as each role sees it: a card of what the role is shown
type View = { row: [IcName, string][]; facts: [string, ReactNode][] };

function SeenBy({ who, role, view }: { who: Who; role: string; view: View }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="ft-app" style={{ width: 423 }}>
        <p className="ft-crumb" style={{ paddingBottom: 6 }}>
          <Thumb n={3} />
          <b>Mokotów 12/3</b>
          <span style={{ marginLeft: "auto" }} className="ft-c">
            <Face who={who} />
            <Pill>{role}</Pill>
          </span>
        </p>
        <p className="ft-atabs">
          {view.row.map(([icon, label], i) => (
            <span key={label} data-on={i === 0 ? "1" : undefined}>
              <Ic n={icon} s={14} />
              {label}
            </span>
          ))}
        </p>
        <div style={{ padding: "6px 0" }}>
          {view.facts.map(([k, v], i) => (
            <Tr key={k} cols="minmax(0,1fr) auto" last={i === view.facts.length - 1}>
              <span className="ft-mut">{k}</span>
              <span className="ft-c ft-num">{v}</span>
            </Tr>
          ))}
        </div>
      </div>
    </div>
  );
}

const FLIPPER: View = {
  row: [
    ["layout", "Podsumowanie"],
    ["flag", "Etapy"],
    ["wallet", "Koszty"],
    ["bank", "Finansowanie"],
  ],
  facts: [
    ["Cena zakupu", zl(470000)],
    [
      "Koszty remontu",
      <>
        {zl(48300)} <span className="ft-faint">/ {zl(83000)}</span>
      </>,
    ],
    ["Prognoza zysku", <b className="ft-green">{zl(75000)}</b>],
    [
      "Etapy",
      <>
        <span style={{ width: 64, display: "flex" }}>
          <Prog v={60} />
        </span>
        3 z 5
      </>,
    ],
  ],
};

const COORDINATOR: View = {
  row: [
    ["layout", "Podsumowanie"],
    ["flag", "Etapy"],
    ["check-square", "Zadania"],
    ["wallet", "Koszty"],
  ],
  facts: [
    [
      "Etapy",
      <>
        <span style={{ width: 64, display: "flex" }}>
          <Prog v={60} />
        </span>
        3 z 5
      </>,
    ],
    ["Zadania otwarte", "4"],
    [
      "Koszty remontu",
      <>
        {zl(48300)} <span className="ft-faint">/ {zl(83000)}</span>
      </>,
    ],
    ["Ekipy na etapach", <Pill>Glazur-Bud</Pill>],
  ],
};

const GUEST: View = {
  row: [["check-square", "Zadania"]],
  facts: [
    ["Pomiar okien", <Pill>12 lis</Pill>],
    ["Odbiór instalacji elektrycznej", <Pill>14 lis</Pill>],
    ["Zdjęcia łazienki do projektu", <Pill t="success">Zrobione</Pill>],
  ],
};

const INVESTOR: View = {
  row: [
    ["layout", "Podsumowanie"],
    ["flag", "Etapy"],
    ["message", "Aktualności"],
  ],
  facts: [
    ["Twój udział w zysku", "40%"],
    ["Twój zysk z flipa", <b className="ft-green">{zl(30000)}</b>],
    [
      "Etapy",
      <>
        <span style={{ width: 64, display: "flex" }}>
          <Prog v={60} />
        </span>
        3 z 5
      </>,
    ],
    ["Aktualności", "12 postów"],
  ],
};

// A flip shared with a person and a team, on or off
function ShareSmall() {
  return (
    <div className="ft-app" style={{ width: 280, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <p className="ft-sh" style={{ paddingTop: 14 }}>
        Udostępnij flipa
      </p>
      <Tr cols="minmax(0,1fr) auto">
        <Person who="piotr" />
        <Sw on />
      </Tr>
      <Tr cols="minmax(0,1fr) auto">
        <span className="ft-c">
          <i className="ft-tm" style={{ "--c": "#7c3aed", width: 20, height: 20 } as CSSProperties}>
            <Ic n="tag" s={12} />
          </i>
          Zespół sprzedaży
        </span>
        <Sw on />
      </Tr>
      <Tr cols="minmax(0,1fr) auto" last>
        <Person who="adam" />
        <Sw />
      </Tr>
    </div>
  );
}

function PrivateSmall() {
  return (
    <div className="ft-app" style={{ width: 280, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <div className="ft-pad" style={{ display: "grid", gap: 12 }}>
        <p className="ft-c">
          <Ic n="building" s={16} className="ft-mut" />
          <b>Kult Tech Inwestycje</b>
        </p>
        <div className="ft-opt" data-on="1">
          <Ic n="lock" s={16} />
          <span>
            <b>Prywatna</b>
            <small>Tylko Ty i osoby, którym ją udostępnisz</small>
          </span>
          <span style={{ marginLeft: "auto" }}>
            <Sw on />
          </span>
        </div>
      </div>
    </div>
  );
}

function LevelsSmall() {
  const levels: [string, boolean][] = [
    ["Pełna edycja", false],
    ["Edycja", true],
    ["Tylko podgląd", false],
  ];
  return (
    <div className="ft-app" style={{ width: 280, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <p className="ft-sh" style={{ paddingTop: 14 }}>
        <Ic n="folder" s={15} />
        Umowy
        <span className="ft-mut" style={{ marginLeft: "auto", fontWeight: 500 }}>
          Tylko osoby z listy
        </span>
      </p>
      <div className="ft-menu">
        {levels.map(([name, isOn]) => (
          <p key={name} className="ft-mi" data-on={isOn ? "1" : undefined}>
            {name}
            {isOn ? <Ic n="check" s={14} /> : null}
          </p>
        ))}
      </div>
    </div>
  );
}

function InviteWide() {
  return (
    <div className="ft-app" style={{ width: 450, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <div className="ft-pad" style={{ display: "grid", gap: 12 }}>
        <span className="ft-ttl">Zaproś do przestrzeni</span>
        <div className="ft-fld">
          <span>E-mail</span>
          <span className="ft-in" style={{ gap: 6 }}>
            <Pill>ola.nowak@kulttechnology.pl</Pill>
          </span>
        </div>
        <div className="ft-fld">
          <span>Zaproś jako</span>
          <span className="ft-in">
            Koordynator
            <Ic n="chevron-down" s={14} className="ft-faint" />
          </span>
        </div>
      </div>
      <div className="ft-foot">
        <span />
        <span className="ft-btn-a">Wyślij zaproszenie</span>
      </div>
    </div>
  );
}

function ChangeWide() {
  return (
    <div className="ft-app" style={{ width: 450, marginBottom: -1, borderRadius: "12px 12px 0 0" }}>
      <div className="ft-pad" style={{ display: "grid", gap: 10 }}>
        <span className="ft-ttl">Zmienić rolę?</span>
        <p className="ft-c">
          <Face who="piotr" />
          <span>
            <b>Piotr Z.</b> dostanie rolę <b>Koordynator</b>.
          </span>
        </p>
        <p className="ft-mut" style={{ whiteSpace: "normal" }}>
          Ma dostęp do wszystkiego, co otwarte w Twojej przestrzeni, bez cen i zysku.
        </p>
      </div>
      <div className="ft-foot">
        <span />
        <span className="ft-btn-a" data-k="s">
          Anuluj
        </span>
        <span className="ft-btn-a">Zmień rolę</span>
      </div>
    </div>
  );
}

export function RolesPage() {
  return (
    <Page>
      <Hero
        height={560}
        title="Ty decydujesz, kto co widzi."
        sub="Każda osoba w przestrzeni ma jedną rolę. Od roli zależy, co widzi i czym zarządza. Ceny i zysk pokazujesz tylko tym, którzy ich potrzebują."
        story={STORY}
      >
        <FlipsMatrix />
      </Hero>

      <Sec>
        <Tabs
          label="Gotowe role"
          title="Ten sam flip. Inny widok dla każdej roli."
          tabs={[
            {
              name: "Flipper",
              text: "Widzi wszystko, co otwarte w przestrzeni, razem z cenami i zyskiem.",
              media: <SeenBy who="anna" role="Flipper" view={FLIPPER} />,
            },
            {
              name: "Koordynator",
              text: "Prowadzi remont i koszty. Cen zakupu i sprzedaży ani zysku nie widzi.",
              media: <SeenBy who="karolina" role="Koordynator" view={COORDINATOR} />,
            },
            {
              name: "Gość",
              text: "Widzi tylko to, co mu udostępnisz, na przykład swoje zadania przy flipie.",
              media: <SeenBy who="adam" role="Gość" view={GUEST} />,
            },
            {
              name: "Inwestor",
              text: "Widzi flipy, które finansuje, i własne pieniądze. Kwot innych inwestorów nie widzi.",
              media: <SeenBy who="marta" role="Inwestor" view={INVESTOR} />,
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head label="Udostępnianie" title="Flipy, firmy i pliki tylko dla wybranych" />
        <Bento
          cards={[
            {
              title: "Flipy",
              lead: "Flipa udostępniasz osobie albo zespołowi.",
              text: "Dostęp do flipa jest włączony albo wyłączony, bez poziomów do pilnowania.",
              size: [280, 177],
              media: <ShareSmall />,
            },
            {
              title: "Prywatna firma",
              lead: "Firmę zamykasz dla wszystkich poza wybranymi.",
              text: "Prywatną firmę widzisz Ty i osoby, którym ją udostępnisz.",
              size: [280, 135],
              media: <PrivateSmall />,
            },
            {
              title: "Dysk",
              lead: "Foldery i pliki mają trzy poziomy dostępu.",
              text: "Każda osoba z listy dostaje Pełną edycję, Edycję albo Tylko podgląd.",
              size: [280, 158],
              media: <LevelsSmall />,
            },
            {
              title: "Zaproszenia",
              lead: "Nowa osoba dostaje rolę już w zaproszeniu.",
              text: "Wpisujesz e-mail i wybierasz rolę. Zaproszenie wygasa po 7 dniach.",
              wide: true,
              size: [450, 190],
              media: <InviteWide />,
            },
            {
              title: "Zmiana roli",
              lead: "Rolę zmieniasz z menu osoby.",
              text: "Przed zmianą Estats przypomina, do czego nowa rola daje dostęp.",
              wide: true,
              size: [450, 190],
              media: <ChangeWide />,
            },
          ]}
        />
      </Sec>

      <Sec>
        <SideNav
          label="Uprawnienia"
          title="Każda rola ustawiona co do jednego uprawnienia"
          items={[
            {
              name: "Role",
              points: [
                [
                  "Sześć gotowych ról",
                  "Administrator, Flipper, Koordynator, Sprzedawca, Użytkownik z ograniczeniami i Gość.",
                ],
                [
                  "Pięć własnych",
                  "Własną rolę zaczynasz od gotowej i nazywasz po swojemu, na przykład Księgowa albo Kierownik budowy.",
                ],
                [
                  "Opis przy każdej roli",
                  "Przy roli widzisz jednym zdaniem, do czego daje dostęp.",
                ],
              ],
              height: 470,
              media: <RolesWindow />,
            },
            {
              name: "Flipy",
              points: [
                [
                  "Widzi i zarządza",
                  "Każde uprawnienie ma przełącznik. Przy większości jest też pole Zarządza.",
                ],
                [
                  "Ceny i zysk osobno",
                  "Zysk liczy się z cen. Najpierw pozwalasz roli widzieć Ceny.",
                ],
                ["Szukaj uprawnienia", "Wpisujesz nazwę i od razu widzisz jego wiersz."],
              ],
              height: 420,
              media: <MoreMatrix />,
            },
            {
              name: "Agencja",
              points: [
                [
                  "Kalendarz",
                  "Rola widzi Przypisane wydarzenia albo wszystkie wydarzenia agencji.",
                ],
                ["Prowizja", "Rola widzi Swoje transakcje albo prowizje całej agencji."],
              ],
              height: 380,
              media: <AgencyMatrix />,
            },
            {
              name: "Przestrzeń",
              points: [
                [
                  "Zapraszanie",
                  "Zapraszanie użytkowników, użytkowników z ograniczeniami i gości włączasz osobno.",
                ],
                [
                  "Udostępnianie",
                  "Zwykłe udostępnianie i publiczne linki włączasz każdej roli osobno.",
                ],
                ["Zarządzanie", "Rola może zarządzać ludźmi i zespołami oraz zakładać firmy."],
              ],
              height: 520,
              media: <SpaceMatrix />,
            },
            {
              name: "Inwestorzy",
              points: [
                [
                  "Na start",
                  "Podsumowanie, Etapy, Koszty, Zakup, Finansowanie, Aktualności, Zespół, Kalendarz i Rozliczenie.",
                ],
                [
                  "Na Twoją zgodę",
                  "Zadania, Faktury, Dokumenty, Klienci i dodawanie własnych wpłat.",
                ],
                ["Nigdy", "Agencja, Ekipy, Szablony, inni inwestorzy i KSeF."],
              ],
              height: 520,
              media: <InvestorsMatrix />,
            },
          ]}
        />
      </Sec>

      <Faq label="FAQ" title="Pytania o role i uprawnienia w Estats" items={FAQ.role} />

      <Sec>
        <Banner
          cta
          title="Cały zespół w jednej przestrzeni."
          text="Każdy widzi to, czego potrzebuje do pracy."
        >
          <Fit w={813} h={440}>
            <FlipsMatrix top={false} />
          </Fit>
        </Banner>
      </Sec>
    </Page>
  );
}
