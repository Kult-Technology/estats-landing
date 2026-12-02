import type { CSSProperties, ReactNode } from "react";

import { FAQ } from "./faq";
import { Banner, Faq, Head, Hero, Page, Row, Rows, Sec } from "./kit";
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
  icon: IcName;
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
    <i className="ft-tm" style={{ "--c": t.color, width: s, height: s } as CSSProperties}>
      <Ic n={t.icon} s={Math.round(s * 0.56)} />
    </i>
  );
}

const osoby = (n: number) => (n === 1 ? "1 osoba" : `${n} osoby`);

// Użytkownicy › Zespoły: the rail of the people page and the list of teams
function TeamsWindow({ top = true }: { top?: boolean }) {
  const cols = "minmax(0,1.25fr) 84px minmax(0,1.3fr) minmax(0,1.05fr)";
  return (
    <App top={top}>
      <div className="ft-body">
        <div className="ft-side">
          <p className="ft-side-t">Użytkownicy</p>
          <p className="ft-mi">
            <Ic n="users" s={15} />
            Współpracownicy
            <span className="ft-faint">7</span>
          </p>
          <p className="ft-mi" data-on="1">
            <Ic n="rail-teams" s={15} />
            Zespoły
            <span className="ft-faint">4</span>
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
          <div className="ft-bar" style={{ paddingTop: 14, paddingBottom: 12 }}>
            <b className="ft-ph">Zespoły</b>
            <span className="ft-bar-r">
              <Chip ic="search" />
              <Chip ic="filter">Członek</Chip>
              <Chip ic="plus" k="p">
                Nowy zespół
              </Chip>
            </span>
          </div>
          <Tr cols={cols} k="h">
            <span>Zespół</span>
            <span>Osoby</span>
            <span>Opis</span>
            <span>Dostęp</span>
          </Tr>
          {TEAMS.map((t, i) => (
            <Tr key={t.name} cols={cols} on={i === 0}>
              <span className="ft-c">
                <TeamMark t={t} />
                <b>{t.name}</b>
              </span>
              <span className="ft-c">
                <Faces list={t.people} />
                <span className="ft-faint">{t.people.length}</span>
              </span>
              <span className="ft-mut">{t.about}</span>
              <span className="ft-c">
                <Pill t="brand">{t.shared[0]}</Pill>
                {t.shared.length > 1 ? (
                  <span className="ft-faint">+{t.shared.length - 1}</span>
                ) : null}
              </span>
            </Tr>
          ))}
          <p className="ft-mi ft-faint" style={{ margin: "6px 10px" }}>
            <Ic n="plus" s={14} />
            Dodaj zespół
          </p>
        </div>
      </div>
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
