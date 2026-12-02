import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { nb } from "../../lib/text";
import { flag, inView, prefersReducedMotion, TOUCH } from "../../lib/ui";
import {
  IconCalendarDue,
  IconChevronDown,
  IconCoins,
  IconEye,
  IconFileText,
  IconUsers,
} from "../icons";
import { Firm, SectionHead, Tick, type FirmId } from "./shared";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

// ---------- the people of a flip, and the investor's own app ----------
const PEOPLE = {
  mateusz: { name: "Mateusz", face: "/img/avatars/adam.jpg" },
  piotr: { name: "Piotr", face: "/img/avatars/piotr.jpg" },
  marta: { name: "Marta", face: "/img/avatars/marta.jpg" },
  app: { name: "Inwestor", face: "/img/products/inwestor.webp" },
} as const;

type Who = keyof typeof PEOPLE;

function Face({ who }: { who: Who }) {
  return (
    <span className={who === "app" ? "iw-face app" : "iw-face"}>
      <img loading="lazy" decoding="async" src={PEOPLE[who].face} alt="" width="32" height="32" />
    </span>
  );
}

// ---------- the cards the app answers with ----------
type Bar = { name: string; w: number; note: string; tone?: "up" | "hot"; mark?: FirmId };

function Bars({ head, rows }: { head: string; rows: Bar[] }) {
  return (
    <div className="iw-k bars">
      <p className="hd">{head}</p>
      {rows.map((row, i) => (
        <p key={row.name} className="rw" style={at(i)} data-tone={row.tone}>
          {row.mark ? <Firm id={row.mark} /> : null}
          <b>{row.name}</b>
          <i style={{ "--w": `${row.w}%` } as CSSProperties} />
          <small>{row.note}</small>
        </p>
      ))}
    </div>
  );
}

function Table({
  head,
  cols,
  rows,
  total,
}: {
  head: string;
  cols: [string, string];
  rows: [string, string][];
  total: [string, string];
}) {
  return (
    <div className="iw-k tab">
      <p className="hd">{head}</p>
      <p className="th">
        <span>{cols[0]}</span>
        <span>{cols[1]}</span>
      </p>
      {rows.map(([name, value], i) => (
        <p key={name} className="rw" style={at(i)}>
          <span>{name}</span>
          <b>{value}</b>
        </p>
      ))}
      <p className="rw sum" style={at(rows.length)}>
        <span>{total[0]}</span>
        <b>{total[1]}</b>
      </p>
    </div>
  );
}

function Chain({
  head,
  rows,
}: {
  head: string;
  rows: { name: string; note: string; tag: string; tone: "blue" | "amber" | "green" }[];
}) {
  return (
    <div className="iw-k chain">
      <p className="hd">
        <IconCalendarDue width="14" height="14" aria-hidden="true" />
        {head}
      </p>
      {rows.map((row, i) => (
        <p key={row.name} className="rw" style={at(i)} data-tone={row.tone}>
          <span>
            <b>{row.name}</b>
            <small>{row.note}</small>
          </span>
          <em>{row.tag}</em>
        </p>
      ))}
    </div>
  );
}

function Done({ head, rows }: { head: string; rows: string[] }) {
  return (
    <div className="iw-k done">
      <p className="hd">{head}</p>
      {rows.map((row, i) => (
        <p key={row} className="rw" style={at(i)}>
          <i>
            <Tick size={10} />
          </i>
          {row}
        </p>
      ))}
    </div>
  );
}

function Options({ rows, pick }: { rows: [string, string, string][]; pick: number }) {
  return (
    <div className="iw-k opts">
      {rows.map(([mark, name, value], i) => (
        <p key={mark} className="rw" style={at(i)} data-on={flag(i === pick)}>
          <i>{mark}</i>
          <span>{name}</span>
          <b>{value}</b>
        </p>
      ))}
    </div>
  );
}

function Photos() {
  return (
    <div className="iw-k pics">
      {[1, 2, 3].map((n, i) => (
        <img
          key={n}
          loading="lazy"
          decoding="async"
          src={`/img/photos/apartment-${n}.jpg`}
          alt=""
          width="120"
          height="84"
          style={at(i)}
        />
      ))}
    </div>
  );
}

// ---------- the six questions, each a short thread ----------
type Line = {
  who: Who;
  time: string;
  // When it comes, in ms, and how long its writer is seen typing before it
  at: number;
  typing?: number;
  text: ReactNode;
  card?: ReactNode;
};

type Story = {
  title: string;
  ask: string;
  place: string;
  firm: FirmId;
  page: string;
  answer: string;
  length: number;
  lines: Line[];
};

const STORIES: Story[] = [
  {
    title: "Mój zysk",
    ask: "Ile zarabiam na flipach",
    place: "Ochota 9/3",
    firm: "f",
    page: "Sprzedaż",
    answer: "Dwa sprzedane flipy dały 96 400 zł zysku.",
    length: 13000,
    lines: [
      { who: "marta", time: "9:12", at: 400, text: "Akt podpisany 🎉" },
      { who: "mateusz", time: "9:13", at: 1700, text: "Kupujący zapłacił całość" },
      { who: "mateusz", time: "9:14", at: 2900, text: "Rozliczam flipa z inwestorami" },
      {
        who: "app",
        time: "9:14",
        at: 5000,
        typing: 1300,
        text: "Twoja część jest policzona:",
        card: (
          <Table
            head="Rozliczenie · Ochota 9/3"
            cols={["Pozycja", "Kwota"]}
            rows={[
              ["Twój wkład", "260 000 zł"],
              ["Twój zysk", "+54 600 zł"],
            ]}
            total={["Twoja wypłata", "314 600 zł"]}
          />
        ),
      },
      {
        who: "app",
        time: "9:15",
        at: 8800,
        typing: 1200,
        text: "Zysk jest już w Twoim portfelu:",
        card: (
          <Bars
            head="Zysk zrealizowany · 96 400 zł"
            rows={[
              { name: "Ochota 9/3", w: 100, note: "54 600 zł", mark: "f", tone: "up" },
              { name: "Bielany 4/15", w: 77, note: "41 800 zł", mark: "k" },
            ]}
          />
        ),
      },
    ],
  },
  {
    title: "Moja wypłata",
    ask: "Kiedy wrócą pieniądze",
    place: "Ursynów 8/12",
    firm: "f",
    page: "Kalendarz",
    answer: "Najbliższa wypłata to 351 200 zł w dniu aktu 22 grudnia.",
    length: 12600,
    lines: [
      { who: "marta", time: "14:02", at: 400, text: "Notariusz potwierdził termin 📅" },
      { who: "mateusz", time: "14:03", at: 1800, text: "Pieniądze wychodzą w dniu aktu" },
      {
        who: "app",
        time: "14:03",
        at: 4000,
        typing: 1300,
        text: "Termin jest w Twoim kalendarzu:",
        card: (
          <Chain
            head="Grudzień 2026"
            rows={[
              {
                name: "Rata 4 z 4",
                note: "12 grudnia · Mokotów 12/3",
                tag: "Wpłata",
                tone: "amber",
              },
              {
                name: "Akt notarialny",
                note: "22 grudnia 10:00 · Ursynów 8/12",
                tag: "Akt",
                tone: "blue",
              },
              {
                name: "Wypłata po akcie",
                note: "22 grudnia · 351 200 zł",
                tag: "Wypłata",
                tone: "green",
              },
            ]}
          />
        ),
      },
      {
        who: "app",
        time: "14:04",
        at: 8600,
        typing: 1200,
        text: "Wszystko masz w jednym miejscu:",
        card: (
          <Done
            head="Ursynów 8/12"
            rows={["Termin w Kalendarzu", "Kwota w Przeglądzie", "Umowa na Dysku"]}
          />
        ),
      },
    ],
  },
  {
    title: "Moje raty",
    ask: "Ile i do kiedy wpłacam",
    place: "Mokotów 12/3",
    firm: "f",
    page: "Finansowanie",
    answer: "Do wpłaty zostało 50 000 zł do 12 grudnia.",
    length: 12200,
    lines: [
      { who: "mateusz", time: "10:18", at: 400, text: "Trzecia rata doszła 🙌" },
      {
        who: "app",
        time: "10:18",
        at: 2600,
        typing: 1300,
        text: "Została Ci jedna rata:",
        card: (
          <Table
            head="Twoje raty · Mokotów 12/3"
            cols={["Rata", "Kwota"]}
            rows={[
              ["Rata 1 · wpłacona", "50 000 zł"],
              ["Rata 2 · wpłacona", "50 000 zł"],
              ["Rata 3 · wpłacona", "50 000 zł"],
            ]}
            total={["Rata 4 · do 12 grudnia", "50 000 zł"]}
          />
        ),
      },
      { who: "mateusz", time: "10:21", at: 6800, text: "Czwarta dopiero w grudniu" },
      {
        who: "app",
        time: "10:21",
        at: 8800,
        typing: 1200,
        text: "Tyle już pracuje we flipie:",
        card: (
          <Bars
            head="Wpłacone · 150 000 z 200 000 zł"
            rows={[{ name: "Mokotów 12/3", w: 75, note: "3 z 4 rat", mark: "f", tone: "up" }]}
          />
        ),
      },
    ],
  },
  {
    title: "Koszty",
    ask: "Na co idą pieniądze",
    place: "Mokotów 12/3",
    firm: "f",
    page: "Koszty",
    answer: "Ostatni koszt to płytki za 4 280 zł dodane dziś.",
    length: 12600,
    lines: [
      { who: "piotr", time: "9:18", at: 400, text: "Płytki do łazienki kupione 🧱" },
      { who: "piotr", time: "9:20", at: 1800, text: "Koszt dodany w Estats" },
      {
        who: "app",
        time: "9:20",
        at: 3900,
        typing: 1300,
        text: "Masz to już u siebie:",
        card: (
          <Bars
            head="Koszty remontu · 54 480 zł"
            rows={[
              { name: "Kuchnia", w: 100, note: "22 700 zł" },
              { name: "Łazienka", w: 81, note: "18 400 zł" },
              { name: "Elektryka", w: 40, note: "9 100 zł" },
              { name: "Płytki", w: 19, note: "nowy koszt", tone: "hot" },
            ]}
          />
        ),
      },
      {
        who: "app",
        time: "9:21",
        at: 8600,
        typing: 1200,
        text: "Razem z ceną zakupu:",
        card: (
          <Table
            head="Koszty · Mokotów 12/3"
            cols={["Pozycja", "Kwota"]}
            rows={[
              ["Cena zakupu", "498 000 zł"],
              ["Remont", "54 480 zł"],
            ]}
            total={["Razem", "552 480 zł"]}
          />
        ),
      },
    ],
  },
  {
    title: "Remont",
    ask: "Jak idą prace",
    place: "Mokotów 12/3",
    firm: "f",
    page: "Aktualności",
    answer: "Instalacje są gotowe i trwają tynki.",
    length: 12200,
    lines: [
      { who: "piotr", time: "9:12", at: 400, text: "Instalacje odebrane 💪" },
      { who: "piotr", time: "9:13", at: 1900, text: "Zdjęcia z dziś", card: <Photos /> },
      {
        who: "app",
        time: "9:14",
        at: 5000,
        typing: 1300,
        text: "Tak wygląda postęp:",
        card: (
          <Bars
            head="Etapy · Mokotów 12/3"
            rows={[
              { name: "Rozbiórka", w: 100, note: "gotowe", tone: "up" },
              { name: "Instalacje", w: 100, note: "gotowe", tone: "up" },
              { name: "Tynki", w: 40, note: "40%" },
              { name: "Malowanie", w: 4, note: "w planie" },
            ]}
          />
        ),
      },
      { who: "piotr", time: "9:16", at: 9000, text: "Malowanie rusza w poniedziałek" },
    ],
  },
  {
    title: "Sprzedaż",
    ask: "Ile dostanę po akcie",
    place: "Ursynów 8/12",
    firm: "f",
    page: "Sprzedaż",
    answer: "Przy cenie 689 000 zł wraca do Ciebie 351 200 zł.",
    length: 12600,
    lines: [
      { who: "marta", time: "16:40", at: 400, text: "Mamy ofertę za 689 000 zł 🔥" },
      {
        who: "app",
        time: "16:40",
        at: 2600,
        typing: 1300,
        text: "Twoja wypłata w każdym scenariuszu:",
        card: (
          <Options
            pick={1}
            rows={[
              ["A", "Pesymistyczny 655 000 zł", "337 600 zł"],
              ["B", "Realistyczny 689 000 zł", "351 200 zł"],
              ["C", "Optymistyczny 715 000 zł", "361 600 zł"],
            ]}
          />
        ),
      },
      { who: "mateusz", time: "16:43", at: 6600, text: "Bierzemy 👍" },
      {
        who: "app",
        time: "16:43",
        at: 8600,
        typing: 1200,
        text: "Przy tej cenie wraca do Ciebie:",
        card: (
          <Table
            head="Ursynów 8/12 · udział 40%"
            cols={["Pozycja", "Kwota"]}
            rows={[
              ["Kapitał", "300 000 zł"],
              ["Twój zysk", "+51 200 zł"],
            ]}
            total={["Twoja wypłata", "351 200 zł"]}
          />
        ),
      },
    ],
  },
];

// ClickUp's "watch it work": the tabs walk by themselves, a thin line filling along the open one, and in the
// panel the people of a flip write while the app answers with the investor's own figures. The thread moves
// up as it grows, so the panel keeps its height. The round button holds it.
export function Questions() {
  const ref = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  // The server draws the first thread whole; with script on a wide screen it starts from nothing
  const [view, setView] = useState({ shown: STORIES[0].lines.length, typing: false });
  const [held, setHeld] = useState(false);
  const clock = useRef({ t: 0, open: 0, held: false });

  useEffect(() => {
    if (prefersReducedMotion()) {
      setView({ shown: 99, typing: false });
      return;
    }
    const c = clock.current;
    if (window.matchMedia(TOUCH).matches) {
      // On a touch screen the first thread stays as the server drew it, whole, and the walk goes on from
      // its last line once the panel is in view: a panel that came in empty and then filled read as a
      // flash on a phone (use-reveal.ts)
      const first = STORIES[0];
      c.t = first.lines[first.lines.length - 1].at;
      ref.current?.style.setProperty("--p", (c.t / first.length).toFixed(3));
    } else {
      setView({ shown: 0, typing: false });
    }
    const timer = setInterval(() => {
      const root = ref.current;
      if (c.held || !root || !inView(root, 0.85)) return;
      const story = STORIES[c.open];
      c.t += 100;
      if (c.t >= story.length) {
        c.open = (c.open + 1) % STORIES.length;
        c.t = 0;
        setOpen(c.open);
        setView({ shown: 0, typing: false });
      } else {
        const shown = story.lines.filter((line) => line.at <= c.t).length;
        const next = story.lines[shown];
        const typing = Boolean(next?.typing && c.t >= next.at - next.typing);
        setView((v) => (v.shown === shown && v.typing === typing ? v : { shown, typing }));
      }
      root.style.setProperty("--p", (c.t / story.length).toFixed(3));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // The thread is moved up by as much as it overflows
  useEffect(() => {
    const thread = threadRef.current;
    const track = thread?.firstElementChild as HTMLElement | null;
    if (!thread || !track) return;
    const settle = () => {
      const over = Math.max(0, track.scrollHeight - thread.clientHeight);
      track.style.transform = `translateY(${-over}px)`;
      thread.setAttribute("data-over", flag(over > 0));
    };
    settle();
    window.addEventListener("resize", settle);
    return () => window.removeEventListener("resize", settle);
  }, [open, view]);

  // On a phone the tabs lie in a row wider than the screen: the open one is brought into sight, the row
  // alone moving
  useEffect(() => {
    const row = ref.current?.querySelector<HTMLElement>(".iw-qt");
    const tab = row?.children[open] as HTMLElement | undefined;
    if (!row || !tab || row.scrollWidth <= row.clientWidth + 1) return;
    row.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
  }, [open]);

  const pick = (i: number) => {
    Object.assign(clock.current, { open: i, t: 0 });
    setOpen(i);
    setView({ shown: prefersReducedMotion() ? 99 : 0, typing: false });
    ref.current?.style.setProperty("--p", "0");
  };

  const hold = () => {
    clock.current.held = !clock.current.held;
    setHeld(clock.current.held);
  };

  const story = STORIES[open];
  const next = story.lines[view.shown];

  return (
    <section className="iw-sec">
      <div className="iw-fr">
        <SectionHead
          label="Bez dopytywania"
          title={
            <>
              Nie musisz pytać flippera. <span>Odpowiedź już masz.</span>
            </>
          }
        />
        <p className="iw-tx iw-under" data-rv="1">
          Sześć pytań zwykle kierowanych do flippera. W&nbsp;aplikacji odpowiedź jest od razu.
        </p>
        <div className="iw-qs" ref={ref}>
          <div className="iw-qt" role="tablist" aria-label="Pytania inwestora">
            {STORIES.map((item, i) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                id={`iw-q-${i}`}
                aria-selected={open === i}
                aria-controls="iw-qp"
                data-on={flag(open === i)}
                onClick={() => pick(i)}
              >
                <i />
                <b>{item.title}</b>
                <span>{item.ask}</span>
              </button>
            ))}
          </div>
          <div className="iw-qstage">
            <i className="iw-qglow" aria-hidden="true" />
            <div className="iw-app" id="iw-qp" role="tabpanel" aria-labelledby={`iw-q-${open}`}>
              <p className="iw-vh">{story.answer}</p>
              <div className="iw-apph" aria-hidden="true">
                <p>
                  <Firm id={story.firm} />
                  <b>{story.place}</b>
                  <IconChevronDown width="16" height="16" strokeWidth="1.8" />
                  <span>
                    <IconCalendarDue width="16" height="16" />
                  </span>
                  <span>
                    <IconUsers width="16" height="16" />
                    Zespół
                  </span>
                </p>
                <p>
                  <b>
                    <i>
                      <IconFileText width="10" height="10" strokeWidth="2.4" />
                    </i>
                    {story.page}
                  </b>
                  <span>Podsumowanie</span>
                </p>
              </div>
              <div className="iw-thread" ref={threadRef} aria-hidden="true">
                <div key={open}>
                  {story.lines.slice(0, view.shown).map((line, i) => (
                    <div key={i} className="iw-msg">
                      <Face who={line.who} />
                      <div>
                        <p className="hd">
                          <b>{PEOPLE[line.who].name}</b>
                          <small>{line.time}</small>
                        </p>
                        <p className="tx">
                          {typeof line.text === "string" ? nb(line.text) : line.text}
                        </p>
                        {line.card}
                      </div>
                    </div>
                  ))}
                  {view.typing && next ? (
                    <div className="iw-msg typing">
                      <Face who={next.who} />
                      <span>
                        <i />
                        <i />
                        <i />
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
              <button
                className="iw-hold"
                type="button"
                aria-label={held ? "Wznów animację" : "Zatrzymaj animację"}
                aria-pressed={held}
                onClick={hold}
              >
                <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <circle cx="18" cy="18" r="16.5" />
                  <circle className="go" cx="18" cy="18" r="16.5" pathLength={1} />
                  {held ? (
                    <path d="M15.5 13.2v9.6l7.4-4.8z" />
                  ) : (
                    <path d="M14.6 13.6h2.4v8.8h-2.4zM19 13.6h2.4v8.8H19z" />
                  )}
                </svg>
              </button>
              <div className="iw-foot" aria-hidden="true">
                <p>Widzisz to samo co flipper</p>
                <p>
                  <i>
                    <IconEye width="16" height="16" />
                  </i>
                  <IconCoins width="16" height="16" strokeWidth="1.6" />
                  <IconCalendarDue width="16" height="16" />
                  <IconFileText width="16" height="16" />
                  <IconUsers width="16" height="16" />
                  <span>Tylko odczyt</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
