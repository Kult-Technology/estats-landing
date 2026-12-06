import { Link } from "@tanstack/react-router";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { TICK, useAutoAdvance } from "../../hooks/use-auto-advance";
import { flag, inView, prefersReducedMotion } from "../../lib/ui";
import { PEOPLE, STAGES, type PersonId } from "./data";
import {
  Face,
  GChevron,
  GCheck,
  GEye,
  GFile,
  GFlag,
  GHistory,
  GLayout,
  GUsers,
  Head,
  KsefMark,
  StageRow,
} from "./shared";

// ---------- Porównanie: Super Agents' "But works like superheroes" panel ----------

// A lit card of the app, its head in the app's words and marks
function Card({
  head,
  aside,
  children,
}: {
  head: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="fy-cc">
      <p className="fy-cc-h">
        {head}
        {aside ? <em>{aside}</em> : null}
      </p>
      {children}
    </div>
  );
}

const Invoices = () => (
  <Card
    head={
      <>
        <KsefMark className="fy-ksef-s" />
        Faktury do przypisania
      </>
    }
    aside="Pobrano 14:30"
  >
    {[
      ["Leroy Merlin Polska", "860,00", "Łazienka · oświetlenie"],
      ["Bricoman", "1 180,00", "Podłogi · listwy"],
    ].map(([firm, sum, to]) => (
      <div key={firm} className="fy-cc-inv">
        <p>
          <b>{firm}</b>
          <span>{sum} zł</span>
        </p>
        <p>
          <span className="fy-chip">
            <span>Mokotów 12/3 / {to}</span>
          </span>
          <i className="fy-cc-ok">Zatwierdź</i>
        </p>
      </div>
    ))}
  </Card>
);

const Forecast = () => (
  <Card
    head={
      <>
        <GLayout width="15" />
        Prognoza zysku
      </>
    }
    aside="Mokotów 12/3"
  >
    {[
      ["Zakup", "470 000 zł"],
      ["Budżet remontu", "83 000 zł"],
      ["Cena realna", "631 000 zł"],
    ].map(([k, v]) => (
      <p key={k} className="fy-cc-kv">
        <span>{k}</span>
        <b>{v}</b>
      </p>
    ))}
    <p className="fy-cc-sum">
      <span>
        Zysk
        <b className="fy-g">+78 000 zł</b>
      </span>
      <span>
        ROI
        <b>14,1%</b>
      </span>
    </p>
  </Card>
);

const Stages = () => (
  <Card
    head={
      <>
        <GFlag width="15" />
        Etapy
      </>
    }
    aside="Remont w 70%"
  >
    <div className="fy-cc-st">
      {STAGES.slice(1).map((s, i) => (
        <StageRow key={s.name} stage={s} n={i + 2} />
      ))}
    </div>
  </Card>
);

const ROLES: [PersonId, string, string][] = [
  ["anna", "Flipper", "Ceny i zysk"],
  ["piotr", "Koordynator", "Etapy i zadania bez cen"],
  ["pawel", "Sprzedawca", "Ceny ofertowe i klienci"],
  ["marta", "Inwestor", "Swoje pieniądze"],
  ["karolina", "Gość", "Tylko ten flip"],
];

const Roles = () => (
  <Card
    head={
      <>
        <GUsers width="15" />
        Zespół
      </>
    }
    aside="Mokotów 12/3"
  >
    {ROLES.map(([who, role, sees]) => (
      <p key={who} className="fy-cc-role">
        <Face who={who} size={26} />
        <span>
          <b>{PEOPLE[who].name}</b>
          <small>{sees}</small>
        </span>
        <i className="fy-pill">{role}</i>
      </p>
    ))}
  </Card>
);

const Investor = () => (
  <Card
    head={
      <>
        <Face who="marta" size={20} />
        Marta W. · Inwestor
      </>
    }
    aside={
      <>
        <GEye width="12" />
        podgląd
      </>
    }
  >
    {[
      ["02.09", "Wpłata", "120 000 zł"],
      ["15.09", "Wpłata", "80 000 zł"],
    ].map(([day, what, sum]) => (
      <p key={day} className="fy-cc-pay">
        <em>{day}</em>
        <span>
          <GCheck width="13" />
          {what}
        </span>
        <b>{sum}</b>
      </p>
    ))}
    <p className="fy-cc-sum">
      <span>
        Udział w zysku
        <b>40%</b>
      </span>
      <span>
        Prognoza
        <b className="fy-g">+31 200 zł</b>
      </span>
    </p>
  </Card>
);

const FILES: [string, PersonId, string][] = [
  ["Umowa przedwstępna.pdf", "anna", "02.09"],
  ["Protokół odbioru elektryki.pdf", "piotr", "03.10"],
];

const Files = () => (
  <Card
    head={
      <>
        <GFile width="15" />
        Dokumenty
      </>
    }
    aside="Mokotów 12/3"
  >
    {FILES.map(([name, who, day]) => (
      <p key={name} className="fy-cc-file">
        <GFile width="15" />
        <span>{name}</span>
        <Face who={who} />
        <em>{day}</em>
      </p>
    ))}
    <div className="fy-cc-pics">
      {[2, 3, 5].map((n) => (
        <img
          key={n}
          src={`/img/photos/apartment-${n}.jpg`}
          alt=""
          width="96"
          height="64"
          loading="lazy"
          decoding="async"
        />
      ))}
      <span>
        Łazienka
        <small>24 zdjęcia</small>
      </span>
    </div>
  </Card>
);

const LOG: [PersonId, string, string][] = [
  ["anna", "zmieniła cenę realną na 631 000 zł", "dziś 14:20"],
  ["karolina", "dodała koszt Płytki · 2 340 zł", "12.10 09:12"],
  ["piotr", "zamknął etap Instalacje", "03.10 17:45"],
];

const History = () => (
  <Card
    head={
      <>
        <GHistory width="15" />
        Historia działań
      </>
    }
    aside="Mokotów 12/3"
  >
    {LOG.map(([who, what, when]) => (
      <p key={what} className="fy-cc-log">
        <Face who={who} size={22} />
        <span>
          <b>{PEOPLE[who].name}</b> {what}
          <small>{when}</small>
        </span>
      </p>
    ))}
  </Card>
);

type Tool = "excel" | "whatsapp" | "gmail" | "google-drive";
const TOOL_NAMES: Record<Tool, string> = {
  excel: "Excel",
  whatsapp: "WhatsApp",
  gmail: "Gmail",
  "google-drive": "Dysk Google",
};

const JOBS: {
  name: string;
  tool: Tool;
  was: string;
  title: string;
  text: string;
  card: ReactNode;
}[] = [
  {
    name: "Koszty",
    tool: "excel",
    was: "Przepisujesz paragony",
    title: "Faktury z KSeF trafiają do flipa",
    text: "Estats pobiera faktury zakupowe. Proponuje flipa i koszt. Ty tylko zatwierdzasz.",
    card: <Invoices />,
  },
  {
    name: "Zysk",
    tool: "excel",
    was: "Liczysz ręcznie po każdej zmianie",
    title: "Prognoza zysku bez liczenia",
    text: "Estats liczy zysk i ROI z ceny zakupu, budżetu remontu i ceny sprzedaży. Przekroczony budżet od razu obniża prognozę.",
    card: <Forecast />,
  },
  {
    name: "Remont",
    tool: "whatsapp",
    was: "Dopytujesz o postępy remontu",
    title: "Etapy i zadania z terminami",
    text: "Koordynator aktualizuje etapy i zadania. Ty widzisz postęp remontu bez dzwonienia.",
    card: <Stages />,
  },
  {
    name: "Zespół",
    tool: "google-drive",
    was: "Każdy widzi wszystko albo nic",
    title: "Koordynator i sprzedawca nie widzą zysku",
    text: "Koordynator prowadzi remont bez cen. Sprzedawca widzi cenę ofertową bez kosztów. Gościa zapraszasz tylko do wybranego flipa.",
    card: <Roles />,
  },
  {
    name: "Inwestor",
    tool: "gmail",
    was: "Zrzuty ekranu i maile",
    title: "Podgląd swoich pieniędzy",
    text: "Inwestor sam sprawdza swoje wpłaty i udział w zysku. Cudzych wpłat nie widzi.",
    card: <Investor />,
  },
  {
    name: "Zdjęcia i umowy",
    tool: "whatsapp",
    was: "Rozsiane po telefonach",
    title: "Dokumenty i zdjęcia przy flipie",
    text: "Umowy i protokoły masz w Dokumentach flipa. Zdjęcia z remontu w jego Aktualnościach.",
    card: <Files />,
  },
  {
    name: "Historia",
    tool: "excel",
    was: "Zmiany bez autora i daty",
    title: "Każda zmiana ma autora i godzinę",
    text: "Historia działań zapisuje każdą zmianę. Usunięty koszt przywrócisz z kosza.",
    card: <History />,
  },
];
const JOB_LENGTH = 6000;
// What one tick of the clock adds to a job's line
const JOB_STEP = TICK / JOB_LENGTH;
const setLine = (list: HTMLElement | null, p: number) =>
  list?.style.setProperty("--p", Math.min(1, p).toFixed(4));

// ClickUp's capability panel from Super Agents ("But works like superheroes"): the jobs of a flip
// numbered on the left, the app doing each in the middle over the old way struck through, and how
// Estats does it on the right. It walks by itself while on screen; a job picked by hand holds for 14 s.
// Every job's picture and text share one cell, so the panel keeps one height.
//
// The line under the lit job is moved by the clock ten times a second and eased from tick to tick in
// CSS (flipy.css, .fy-jobs-l i), so it runs without a step. For that it is told where it will be a tick
// from now: it then never waits for the clock and reaches the end as the job changes. A job's first step
// is taken after the new job is lit (the effect below), so the line of the job before is never seen
// running backwards.
export function Compare() {
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  // A job picked by hand holds with its line full
  const held = useRef(false);
  const [job, pick] = useAutoAdvance({
    count: JOBS.length,
    duration: JOB_LENGTH,
    active: () => inView(ref.current, 0.6),
    resumeAfter: 14000,
    onProgress: (p) => {
      held.current = p === 1;
      if (p > 0) setLine(listRef.current, p + JOB_STEP);
    },
  });

  useLayoutEffect(() => {
    if (prefersReducedMotion()) setLine(listRef.current, 1);
    else if (!held.current) setLine(listRef.current, JOB_STEP);
  }, [job]);

  return (
    <section className="fy-sec fy-jobs">
      <div className="fy-w">
        <Head
          label="Porównanie"
          title={
            <>
              Ile z tego robisz
              <br />
              jeszcze ręcznie?
            </>
          }
        />
        <div className="fy-jobs-box" ref={ref} data-rv="1">
          <div className="fy-jobs-l">
            <p className="fy-jobs-k">Siedem rzeczy przy flipie</p>
            <ol ref={listRef} role="tablist" aria-label="Porównanie">
              {JOBS.map((j, i) => (
                <li key={j.name}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={job === i}
                    data-on={flag(job === i)}
                    onClick={() => pick(i)}
                  >
                    <em>{String(i + 1).padStart(2, "0")}</em>
                    {j.name}
                    <i aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="fy-jobs-c" aria-hidden="true">
            {JOBS.map((j, i) => (
              <div key={j.name} className="fy-jobs-scene" data-on={flag(job === i)}>
                <div className="fy-jobs-old">
                  <p>
                    <img src={`/img/logos/${j.tool}.svg`} alt="" width="16" height="16" />
                    {TOOL_NAMES[j.tool]}
                  </p>
                  <s>{j.was}</s>
                  <i />
                  <i />
                </div>
                {j.card}
              </div>
            ))}
          </div>
          <div className="fy-jobs-r">
            <p className="fy-jobs-no" aria-hidden="true">
              <span key={job}>{String(job + 1).padStart(2, "0")}</span>
            </p>
            <div className="fy-jobs-txts">
              {JOBS.map((j, i) => (
                <div key={j.name} className="fy-jobs-txt" data-on={flag(job === i)}>
                  <h3>{j.title}</h3>
                  <p>{j.text}</p>
                </div>
              ))}
            </div>
            <Link className="fy-btn" data-k="white" data-s="md" to="/waitlista">
              Zacznij
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- FAQ: Super Agents' questions, centred under their two-tone headline ----------

// Every answer is checked in the app (2026-11-27): the forecast's sums, the ways an invoice reaches a
// cost, the KSeF connection, the roles' presets and the investors' switches in Role i uprawnienia
const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Czym jest Estats Flipy?",
    a: "To aplikacja do prowadzenia flipów nieruchomości. Zakup, remont i\u00a0sprzedaż mieszkania masz w\u00a0jednym miejscu. Obok są koszty z\u00a0fakturami, etapy prac i\u00a0pieniądze inwestorów.",
  },
  {
    q: "Jak Estats liczy zysk?",
    a: "Od ceny sprzedaży odejmuje cenę zakupu, budżet remontu i\u00a0odsetki od pożyczek. Po przekroczeniu budżetu liczy rzeczywiste wydatki. Zysk widzisz w\u00a0trzech scenariuszach ceny: pesymistycznym, realistycznym i\u00a0optymistycznym.",
  },
  {
    q: "Jak dodać fakturę do kosztu?",
    a: "Faktury zakupowe Estats sam pobiera z\u00a0KSeF. Fakturę w\u00a0PDF albo zdjęcie paragonu przeciągasz do kosztu. Plik wybierzesz też z\u00a0Dysku Google.",
  },
  {
    q: "Jak działa połączenie z KSeF?",
    a: "Łączysz firmę z\u00a0KSeF tokenem do przeglądania faktur. Estats co 30 minut pobiera nowe faktury zakupowe. Do każdej proponuje flipa i\u00a0koszt. Ty tylko przyjmujesz propozycję. Faktury od wybranych sprzedawców możesz pomijać.",
  },
  {
    q: "Kogo mogę zaprosić do flipa?",
    a: "Wspólnika jako flippera. Koordynatora remontu i\u00a0sprzedawcę mieszkania. Inwestora do podglądu jego pieniędzy. Inne osoby zaprosisz jako gości z\u00a0dostępem tylko do wybranych rzeczy. Możesz też dodać własną rolę.",
  },
  {
    q: "Co robi sprzedawca?",
    a: (
      <>
        Sprzedaje Twoje mieszkania w&nbsp;Agencji Estats. Widzi ceny ofertowe i&nbsp;prowadzi
        kupujących. Umawia prezentacje i&nbsp;zapisuje rezerwacje. Kosztów i&nbsp;zysku flipa nie
        widzi. <Link to="/agencja">Poznaj Agencję</Link>
      </>
    ),
  },
  {
    q: "Co widzi inwestor?",
    a: (
      <>
        Zawsze swoje pieniądze: wpłaty, udział w&nbsp;zysku i&nbsp;wypłatę. Resztę ustala
        administrator w&nbsp;Rolach i&nbsp;uprawnieniach. Może pokazać inwestorom etapy
        i&nbsp;koszty albo faktury i&nbsp;dokumenty. Cudzych wpłat inwestor nie widzi.{" "}
        <Link to="/inwestor">Poznaj Estats Inwestor</Link>
      </>
    ),
  },
  {
    q: "Czy mogę prowadzić kilka flipów naraz?",
    a: "Tak. Wszystkie flipy masz na jednej liście ze statusem i\u00a0zyskiem. Terminy ze wszystkich flipów zbiera jeden kalendarz. Mieszkania kupione razem łączysz w\u00a0inwestycję ze wspólnymi kosztami.",
  },
  {
    q: "Czy mogę zacząć od szablonu?",
    a: "Tak. Szablon flipa ma etapy z\u00a0podetapami i\u00a0kategorie budżetu. Kwoty i\u00a0daty wpisujesz już przy flipie.",
  },
  {
    q: "Co jeśli ktoś coś usunie albo zmieni?",
    a: "Historia działań pokazuje autora i\u00a0godzinę każdej zmiany. Usunięte rzeczy trafiają do kosza. Przez 30 dni przywrócisz je stamtąd.",
  },
  {
    q: "Czy Flipy działa na telefonie?",
    a: "Tak. Estats działa w\u00a0przeglądarce na komputerze i\u00a0na telefonie. Na telefonie dodasz go do ekranu głównego jak aplikację.",
  },
  {
    q: "Gdzie są moje dane?",
    a: "Aplikacja i\u00a0baza danych działają na serwerach w\u00a0Polsce. Pliki przechowujemy w\u00a0Unii Europejskiej. Działamy zgodnie z\u00a0RODO.",
  },
  {
    q: "Jak zacząć i ile to kosztuje?",
    a: (
      <>
        Dołącz do listy oczekujących. Zaproszenie przyjdzie e-mailem. Plany i&nbsp;ceny znajdziesz
        w&nbsp;cenniku. <Link to="/cennik">Zobacz plany</Link>
      </>
    ),
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="fy-sec fy-faq">
      <div className="fy-w">
        <div className="fy-head fy-center" data-rv="1">
          <p className="fy-label">FAQ</p>
          <h2 className="fy-h2">
            <span className="hfade">Często zadawane pytania</span>
          </h2>
        </div>
        <div className="fy-qs" data-rv="1">
          {QUESTIONS.map((item, i) => (
            <div key={item.q} className="fy-qa" data-on={flag(open === i)}>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`fy-a-${i}`}
                onClick={() => setOpen((was) => (was === i ? -1 : i))}
              >
                <span>{item.q}</span>
                <GChevron width="18" />
              </button>
              <div className="fy-an" id={`fy-a-${i}`}>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ClickUp's last card, its glow in blues, with the line the user asked for as the headline
export function Closing() {
  return (
    <section className="fy-end">
      <div className="fy-end-in">
        <h2 className="fy-h2" data-rv="1">
          Za długo robisz to
          <br />
          na piechotę.
        </h2>
        <p className="fy-sub" data-rv="1">
          Poprowadź kolejnego flipa w Estats. Koszty i etapy. Zespół i zysk. Wszystko w jednej
          aplikacji.
        </p>
        <div className="fy-end-b" data-rv="1">
          <Link className="fy-btn" data-k="white" to="/waitlista">
            Dołącz do waitlisty
          </Link>
          <Link className="fy-btn" data-k="glass" to="/cennik">
            Zobacz plany
          </Link>
        </div>
        <i className="fy-end-glow" aria-hidden="true" />
        <i className="fy-grain" aria-hidden="true" />
      </div>
    </section>
  );
}
