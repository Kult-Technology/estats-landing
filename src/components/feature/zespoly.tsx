import type { CSSProperties, ReactNode } from "react";

import { FAQ } from "./faq";
import { Banner, Faq, Head, Hero, Page, Row, Rows, Sec } from "./kit";
import { Busy, Grow, Modal, Opt, Pop, Swap, Typed, View } from "./live";
import { useFlags, useInStory, useTyped, type Step } from "./story";
import { PEOPLE } from "./data";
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
  Sw,
  Thumb,
  Tr,
  type IcName,
  type Who,
} from "./ui";

// /funkcjonalnosci/zespoly, built on clickup.com/features/mind-maps: the hero, a centred head, four rows of words
// beside a picture lying on a wash of colour, and the dark card with the button. ClickUp's Mind Maps page
// asks no questions; the FAQ before the dark card is there because every feature page of Estats has one.
// Checked in the app (features/users, features/team, 2026-11-30): a team has a name, an icon and colour,
// an optional description and members, and no lead; a person may be in several teams; teams are made by
// whoever holds "Zarządzanie zespołami" (the Administrator by default). A team is put on a flip as staff
// only - access still comes from roles - and tasks and shares go to a team, each member notified. Nobody
// can @mention a team, and there are no nested teams, team chat or workload - none claimed.

type Team = {
  name: string;
  // none: the team wears the first letter of its name, as a new team does until an icon is picked
  icon?: IcName;
  color: string;
  people: Who[];
  about: string;
  shared: string[];
};

const TEAMS: Team[] = [
  {
    name: "Zespół remontowy",
    icon: "hammer",
    color: "#0070f3",
    people: ["karolina", "piotr", "jan"],
    about: "Remonty i odbiory",
    shared: ["Mokotów 12/3", "Żoliborz 2/5"],
  },
  {
    name: "Zespół sprzedaży",
    icon: "key",
    color: "#6d28d9",
    people: ["marta", "pawel"],
    about: "Prezentacje i umowy",
    shared: ["Mokotów 12/3"],
  },
  {
    name: "Wykończenia",
    icon: "paint-roller",
    color: "#0e7490",
    people: ["piotr", "anna"],
    about: "Odbiory i poprawki",
    shared: ["Żoliborz 2/5"],
  },
  {
    name: "Administracja",
    icon: "briefcase",
    color: "#d97706",
    people: ["anna", "jan"],
    about: "Faktury, umowy i płatności",
    shared: ["Folder Umowy"],
  },
];

// A team's mark as the app draws one without a picture (TeamTile): round, its icon on one of the six
// colours a team may pick (features/media/icons.ts)
export function TeamMark({ t, s = 20 }: { t: Team; s?: number }) {
  return (
    <i
      className="ft-tm"
      style={
        { "--c": t.color, width: s, height: s, fontSize: Math.round(s * 0.45) } as CSSProperties
      }
    >
      {t.icon ? <Ic n={t.icon} s={Math.round(s * 0.56)} /> : <b>{t.name[0]}</b>}
    </i>
  );
}

const osoby = (n: number) => (n === 1 ? "1 osoba" : `${n} osoby`);

// The hero's story, the app's own steps (features/users, checked 2026-12-06). Anna clicks the Osoby of
// Wykończenia: the people picker opens with „Ja" first and a box for each, and her tick puts Karolina in
// the team at once; she closes it and the row takes a short tint. She opens „Nowy zespół" from „Dodaj
// zespół", types the name - the team wears its first letter until an icon is picked - switches on its
// members and creates it; it comes in last with a short tint. She looks at the workspace's people and back
// at the teams, where the story starts again. (The pointer keeps to the window's left 470px, which every
// screen that shows the window beside the words shows.)
const STORY: Step[] = [
  { ms: 1300, at: "people-Wykończenia", set: ["pick"] },
  { ms: 1100, at: "pick-karolina", set: ["joined"] },
  // Esc closes the picker
  { ms: 900, unset: ["pick"], set: ["tint-w"] },
  { ms: 1300, at: "add-team", set: ["new"], unset: ["tint-w"] },
  // she types the name as the pointer goes on to the members, off the dialog's buttons
  { ms: 1500, at: "m-jan", hover: true, type: ["name", "Instalacje"] },
  { ms: 700, at: "m-jan", set: ["m-jan"] },
  { ms: 900, at: "m-piotr", set: ["m-piotr"] },
  { ms: 900, at: "create", set: ["saving"] },
  {
    ms: 1300,
    unset: ["new", "saving", "m-jan", "m-piotr"],
    clear: ["name"],
    set: ["added", "tint"],
  },
  { ms: 1500, at: "shelf-people", set: ["people"], unset: ["tint"] },
  { ms: 1400, at: "shelf-teams", unset: ["people", "joined", "added"] },
];

const ADDED: Team = {
  name: "Instalacje",
  color: "#16a34a",
  people: ["piotr", "jan"],
  about: "Elektryka i hydraulika",
  shared: ["Żoliborz 2/5"],
};

function TeamRow({
  t,
  on,
  fresh,
  tint,
  picker,
}: {
  t: Team;
  on?: boolean;
  fresh?: Who;
  tint?: boolean;
  picker?: ReactNode;
}) {
  const cols = "minmax(0,1.25fr) 84px minmax(0,1.3fr) minmax(0,1.05fr)";
  return (
    <div className={tint ? "ft-ltint" : undefined}>
      <Tr cols={cols} on={on}>
        <span className="ft-c">
          <TeamMark t={t} />
          <b>{t.name}</b>
        </span>
        <span
          className="ft-c"
          data-pt={`people-${t.name}`}
          style={picker ? { overflow: "visible", position: "relative" } : undefined}
        >
          <Faces list={t.people} fresh={fresh} />
          <span className="ft-faint">
            <Swap v={t.people.length} />
          </span>
          {picker}
        </span>
        <span className="ft-mut">{t.about}</span>
        <span className="ft-c">
          <Pill t="brand">{t.shared[0]}</Pill>
          {t.shared.length > 1 ? <span className="ft-faint">+{t.shared.length - 1}</span> : null}
        </span>
      </Tr>
    </div>
  );
}

// The Osoby cell's picker: a search, „Ja" first, a box to tick for each person
function Picker({ team }: { team: Who[] }) {
  const people: Who[] = ["anna", "karolina", "piotr", "jan"];
  return (
    <Pop open w={220} right={0} up>
      <span className="ft-in" data-e="1" style={{ minHeight: 28, margin: "2px 2px 4px" }}>
        <Ic n="search" s={13} />
        Szukaj osoby
      </span>
      {people.map((who) => (
        <Opt key={who} pt={`pick-${who}`}>
          <Box sq on={team.includes(who)} fresh />
          <Face who={who} />
          {who === "anna" ? "Ja" : PEOPLE[who]}
        </Opt>
      ))}
    </Pop>
  );
}

// „Nowy zespół" (features/users TeamModal): icon and name, a note, the members, „Utwórz zespół"
function NewTeam() {
  const flags = useFlags();
  const name = useTyped("name");
  const members: [Who, string][] = [
    ["jan", "Gość"],
    ["piotr", "Flipper"],
    ["karolina", "Koordynator"],
  ];
  return (
    <Modal open={flags("new")} w={420} left={50} top={14}>
      <b style={{ fontSize: 15 }}>Nowy zespół</b>
      <p className="ft-mut" style={{ marginTop: 12, fontSize: 12 }}>
        Ikona i nazwa
      </p>
      <p className="ft-c" style={{ gap: 8, marginTop: 4 }}>
        <TeamMark t={name ? ADDED : { ...ADDED, name: "Z", color: "#a1a1aa" }} s={30} />
        <span className="ft-in ft-ledit" style={{ flex: 1, minHeight: 32 }}>
          <span>
            <Typed text={name} />
            {name ? null : <span className="ft-faint">Nazwa zespołu</span>}
          </span>
        </span>
      </p>
      <p className="ft-mut" style={{ marginTop: 12, fontSize: 12 }}>
        Opis (opcjonalny)
      </p>
      <p className="ft-in" data-e="1" style={{ marginTop: 4, minHeight: 32 }}>
        Do czego jest ten zespół
      </p>
      <p className="ft-mut" style={{ marginTop: 12, fontSize: 12 }}>
        Członkowie
      </p>
      {members.map(([who, role]) => (
        <p key={who} className="ft-c" style={{ gap: 8, minHeight: 32 }}>
          <Face who={who} />
          <span style={{ flex: 1 }}>{PEOPLE[who]}</span>
          <span className="ft-mut" style={{ fontSize: 12 }}>
            {role}
          </span>
          <Sw on={flags(`m-${who}`)} pt={`m-${who}`} />
        </p>
      ))}
      <p className="ft-c" style={{ justifyContent: "flex-end", gap: 8, marginTop: 12 }}>
        <span className="ft-btn-a" data-k="s">
          Anuluj
        </span>
        <span className="ft-btn-a" data-pt="create" style={name ? undefined : { opacity: 0.4 }}>
          <Busy on={flags("saving")}>Utwórz zespół</Busy>
        </span>
      </p>
    </Modal>
  );
}

// The workspace's people (Użytkownicy › Współpracownicy), for the look Anna takes in the story
function People() {
  const cols = "minmax(0,1fr) minmax(0,.8fr) minmax(0,1.7fr)";
  const rows: [Who, string, string][] = [
    ["anna", "Administrator", "Wykończenia, Administracja"],
    ["karolina", "Koordynator", "Zespół remontowy"],
    ["piotr", "Flipper", "Zespół remontowy, Wykończenia"],
    ["pawel", "Sprzedawca", "Zespół sprzedaży"],
    ["jan", "Gość", "Zespół remontowy, Administracja"],
  ];
  return (
    <>
      <Tr cols={cols} k="h">
        <span>Osoba</span>
        <span>Rola</span>
        <span>Zespoły</span>
      </Tr>
      {rows.map(([who, role, teams]) => (
        <Tr key={who} cols={cols}>
          <span className="ft-c">
            <Face who={who} />
            <b>{PEOPLE[who]}</b>
          </span>
          <span>
            <Pill>{role}</Pill>
          </span>
          <span className="ft-mut">{teams}</span>
        </Tr>
      ))}
    </>
  );
}

// Użytkownicy › Zespoły: the rail of the people page and the list of teams
function TeamsWindow({ top = true }: { top?: boolean }) {
  const cols = "minmax(0,1.25fr) 84px minmax(0,1.3fr) minmax(0,1.05fr)";
  const story = useInStory();
  const flags = useFlags();
  const joined = flags("joined");
  const added = flags("added");
  const people = flags("people");
  const teams = TEAMS.map((t) =>
    t.name === "Wykończenia" && joined ? { ...t, people: [...t.people, "karolina" as const] } : t,
  );
  return (
    <App top={top}>
      <div className="ft-body">
        <div className="ft-side">
          <p className="ft-side-t">Użytkownicy</p>
          <p className="ft-mi" data-on={people ? "1" : undefined} data-pt="shelf-people">
            <Ic n="users" s={15} />
            Współpracownicy
            <span className="ft-faint">7</span>
          </p>
          <p className="ft-mi" data-on={people ? undefined : "1"} data-pt="shelf-teams">
            <Ic n="rail-teams" s={15} />
            Zespoły
            <span className="ft-faint">
              <Swap v={added ? 5 : 4} room={[4, 5]} />
            </span>
          </p>
          <p className="ft-mi">
            <Ic n="investor" s={15} />
            Inwestorzy
            <span className="ft-faint">2</span>
          </p>
          <p className="ft-mi">
            <Ic n="invitation" s={15} />
            Zaproszenia
            <span className="ft-faint">1</span>
          </p>
          <p className="ft-menu-h" style={{ marginTop: 10 }}>
            Moje zespoły
          </p>
          {[TEAMS[0], TEAMS[2]].map((t) => (
            <p key={t.name} className="ft-mi">
              <TeamMark t={t} s={18} />
              {t.name}
            </p>
          ))}
        </div>
        <div className="ft-main">
          <View k={people ? "people" : "teams"}>
            <div className="ft-bar" style={{ paddingTop: 14, paddingBottom: 12 }}>
              <b className="ft-ph" data-pt="teams-title">
                {people ? "Współpracownicy" : "Zespoły"}
              </b>
              <span className="ft-bar-r">
                <Chip ic="search" />
                <Chip ic="filter">{people ? "Rola" : "Członek"}</Chip>
                <Chip ic="plus" k="p">
                  {people ? "Zaproś" : "Nowy zespół"}
                </Chip>
              </span>
            </div>
            {people ? (
              <People />
            ) : (
              <>
                <Tr cols={cols} k="h">
                  <span>Zespół</span>
                  <span>Osoby</span>
                  <span>Opis</span>
                  <span>Dostęp</span>
                </Tr>
                {teams.map((t, i) => (
                  <TeamRow
                    key={t.name}
                    t={t}
                    on={i === 0}
                    fresh={t.name === "Wykończenia" && joined ? "karolina" : undefined}
                    tint={t.name === "Wykończenia" && flags("tint-w")}
                    picker={
                      t.name === "Wykończenia" && flags("pick") ? (
                        <Picker team={t.people} />
                      ) : undefined
                    }
                  />
                ))}
                <Grow on={added}>
                  <TeamRow t={ADDED} tint={flags("tint")} />
                </Grow>
                <p className="ft-mi ft-faint" style={{ margin: "6px 10px" }}>
                  <Ic n="plus" s={14} />
                  <span data-pt="add-team">Dodaj zespół</span>
                </p>
              </>
            )}
          </View>
        </div>
      </div>
      {story ? <NewTeam /> : null}
    </App>
  );
}

// A wash of blues under a row's picture, as ClickUp lays its pictures on colour
function Wash({ k = "a", children }: { k?: "a" | "b" | "c" | "d"; children: ReactNode }) {
  return (
    <div className="ft-wash" data-k={k}>
      {children}
    </div>
  );
}

// "Nowy zespół": the icon and name, what the team is for, and the people in it
function NewTeamPicture() {
  const team = TEAMS[0];
  const people: [Who, boolean][] = [
    ["karolina", true],
    ["piotr", true],
    ["jan", true],
  ];
  return (
    <Wash k="a">
      <div className="ft-card ft-abs" style={{ left: 70, top: 26, width: 400 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 12 }}>
          <p className="ft-c" style={{ justifyContent: "space-between" }}>
            <span className="ft-ttl">Nowy zespół</span>
            <Ic n="x" s={16} className="ft-faint" />
          </p>
          <div style={{ display: "grid", gap: 6 }}>
            <span className="ft-mut" style={{ fontSize: 12 }}>
              Ikona i nazwa
            </span>
            <span className="ft-c">
              <TeamMark t={team} s={34} />
              <span className="ft-in" style={{ flex: 1 }}>
                {team.name}
              </span>
            </span>
          </div>
          <div style={{ display: "grid", gap: 6 }}>
            <span className="ft-mut" style={{ fontSize: 12 }}>
              Opis (opcjonalny)
            </span>
            <span className="ft-in">{team.about}</span>
          </div>
          <div style={{ display: "grid", gap: 6 }}>
            <span className="ft-mut" style={{ fontSize: 12 }}>
              Członkowie
            </span>
            {people.map(([who, on]) => (
              <p key={who} className="ft-c" style={{ padding: "3px 2px" }}>
                <Box on={on} sq />
                <Person who={who} />
              </p>
            ))}
          </div>
        </div>
        <div className="ft-foot">
          <span />
          <span className="ft-btn-a" data-k="s">
            Anuluj
          </span>
          <span className="ft-btn-a">Utwórz zespół</span>
        </div>
      </div>
    </Wash>
  );
}

// A flip's Zespół: whoever runs it, a whole team among them, the crews on its stages - and the picker
function FlipTeamPicture() {
  const cols = "minmax(0,1fr) 96px";
  return (
    <Wash k="b">
      <div className="ft-card ft-abs" style={{ left: 36, top: 36, width: 400, overflow: "hidden" }}>
        <p className="ft-sh" style={{ paddingTop: 14 }}>
          Prowadzący flipa
          <span style={{ marginLeft: "auto" }}>
            <Chip ic="plus">Dodaj osobę lub zespół</Chip>
          </span>
        </p>
        <Tr cols={cols} k="h">
          <span>Osoba / zespół</span>
          <span>Rola</span>
        </Tr>
        <Tr cols={cols} on>
          <span className="ft-c">
            <TeamMark t={TEAMS[0]} />
            <b>Zespół remontowy</b>
            <Faces list={TEAMS[0].people} s={18} />
          </span>
          <span className="ft-faint">{osoby(3)}</span>
        </Tr>
        <Tr cols={cols}>
          <span className="ft-c">
            <Face who="jan" />
            Jan K.
          </span>
          <span>
            <Pill>Flipper</Pill>
          </span>
        </Tr>
        <p className="ft-sh" style={{ paddingTop: 14 }}>
          Ekipy flipa
        </p>
        <Tr cols="minmax(0,1fr) auto">
          <span className="ft-c">
            <i className="ft-ini">GB</i>
            Glazur-Bud
            <span className="ft-faint">Glazura</span>
          </span>
          <Pill>z etapu</Pill>
        </Tr>
        <Tr cols="minmax(0,1fr) auto" last>
          <span className="ft-c">
            <i className="ft-ini">EI</i>
            Elektro-Instal
            <span className="ft-faint">Elektryka</span>
          </span>
          <Pill>z etapu</Pill>
        </Tr>
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 300, top: 196, width: 214 }}>
        <p className="ft-menu-h">Dodaj do flipa</p>
        <p className="ft-menu-h">Zespoły</p>
        <p className="ft-mi" data-on="1">
          <TeamMark t={TEAMS[1]} />
          Zespół sprzedaży
        </p>
        <p className="ft-mi">
          <TeamMark t={TEAMS[2]} />
          Wykończenia
        </p>
        <p className="ft-menu-h">Osoby</p>
        <p className="ft-mi">
          <Face who="marta" />
          Marta W.
        </p>
      </div>
    </Wash>
  );
}

// A task given to a whole team, and what each of its people finds in Powiadomienia
function TaskPicture() {
  return (
    <Wash k="c">
      <div className="ft-card ft-abs" style={{ left: 40, top: 40, width: 360 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 10 }}>
          <p className="ft-c">
            <Ic n="status-open" s={16} className="ft-faint" />
            <b>Odbiór instalacji elektrycznej</b>
          </p>
          <div className="ft-fld">
            <span>
              <Ic n="user" s={14} />
              Przypisani
            </span>
            <span className="ft-c">
              <span className="ft-dash" data-s="1">
                <TeamMark t={TEAMS[0]} s={18} />
                Zespół remontowy
              </span>
            </span>
          </div>
        </div>
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 176, top: 128, width: 252 }}>
        <p className="ft-mi ft-faint">
          <Ic n="search" s={14} />
          Szukaj osoby lub zespołu
        </p>
        <p className="ft-menu-h">Zespoły</p>
        <p className="ft-mi" data-on="1">
          <TeamMark t={TEAMS[0]} />
          Zespół remontowy
          <Ic n="check" s={14} />
        </p>
        <p className="ft-mi">
          <TeamMark t={TEAMS[2]} />
          Wykończenia
        </p>
        <p className="ft-menu-h">Osoby</p>
        <p className="ft-mi">
          <Face who="karolina" />
          Karolina M.
        </p>
      </div>
      <div className="ft-card ft-toast ft-abs" style={{ left: 64, top: 338, width: 300 }}>
        <Face who="piotr" s={28} />
        <p>
          <b>Odbiór instalacji elektrycznej</b>
          <small>Przypisane do mnie · Zespół remontowy</small>
        </p>
      </div>
    </Wash>
  );
}

// "Udostępnij flipa" with a team in it: everyone in the team gets the flip at once
function SharePicture() {
  return (
    <Wash k="d">
      <div className="ft-card ft-abs" style={{ left: 66, top: 34, width: 410 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 12, paddingBottom: 8 }}>
          <p className="ft-c">
            <Thumb n={3} s={22} />
            <span className="ft-ttl">Udostępnij flipa</span>
          </p>
          <span className="ft-in" data-e="1">
            Dodaj osobę lub zespół po nazwie lub e-mailu
          </span>
        </div>
        <p className="ft-menu-h" style={{ padding: "6px 18px" }}>
          Ma dostęp
        </p>
        <Tr cols="minmax(0,1fr) auto">
          <span className="ft-c">
            <Ic n="shield" s={16} className="ft-mut" />
            Dostęp według ról
          </span>
          <Sw on />
        </Tr>
        <Tr cols="minmax(0,1fr) auto" on>
          <span className="ft-c">
            <TeamMark t={TEAMS[1]} />
            <b>Zespół sprzedaży</b>
            <Faces list={TEAMS[1].people} s={18} />
          </span>
          <Sw on />
        </Tr>
        <Tr cols="minmax(0,1fr) auto">
          <span className="ft-c">
            <TeamMark t={TEAMS[0]} />
            Zespół remontowy
            <span className="ft-faint">{osoby(3)}</span>
          </span>
          <Sw on />
        </Tr>
        <div className="ft-foot">
          <span className="ft-c ft-mut">
            <Ic n="link" s={15} />
            Link do flipa
          </span>
          <span className="ft-btn-a">Gotowe</span>
        </div>
      </div>
    </Wash>
  );
}

export function TeamsPage() {
  return (
    <Page>
      <Hero
        label="Zespoły w Estats"
        height={460}
        title="Cały zespół we flipie jednym kliknięciem."
        sub="Zespół łączy ludzi, którzy pracują razem. Dodajesz go do flipa, zadania albo dokumentu zamiast wybierać ludzi po kolei."
        story={STORY}
      >
        <TeamsWindow />
      </Hero>

      <Sec>
        <Head label="Dlaczego zespoły?" title="Mniej klikania przy każdym nowym flipie" />
      </Sec>
      <Rows>
        <Row
          height={430}
          title="Skład zespołu w jednym miejscu"
          text="Zespół ma nazwę, ikonę i krótki opis. Ludzi dodajesz z listy współpracowników. Jedna osoba może być w kilku zespołach."
        >
          <NewTeamPicture />
        </Row>
        <Row
          flip
          height={430}
          title="Cały zespół przy flipie"
          text="W zakładce Zespół dodajesz flipowi cały zespół naraz. Obok widzisz ekipy, które pracują na jego etapach."
        >
          <FlipTeamPicture />
        </Row>
        <Row
          height={430}
          title="Zadanie dla całego zespołu"
          text="Zadanie przypisujesz zespołowi tak samo jak jednej osobie. Każdy członek zespołu dostaje powiadomienie."
        >
          <TaskPicture />
        </Row>
        <Row
          flip
          height={430}
          title="Udostępniasz raz. Widzą wszyscy."
          text="Flipa, inwestycję albo folder na Dysku udostępniasz zespołowi. Wszyscy jego członkowie dostają dostęp jednocześnie."
        >
          <SharePicture />
        </Row>
      </Rows>

      <Faq label="FAQ" title="Pytania o zespoły w Estats" items={FAQ.zespoly} />

      <Sec>
        <Banner
          cta
          title="Zobacz, jak pracuje cały zespół."
          text="Zespoły, flipy i zadania w jednej aplikacji."
        >
          <Fit w={813} h={440}>
            <TeamsWindow top={false} />
          </Fit>
        </Banner>
      </Sec>
    </Page>
  );
}
