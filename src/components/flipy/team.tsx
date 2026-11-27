import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { BUDGET, STAGES } from "./data";
import {
  BudgetRow,
  Face,
  GBank,
  GCalendar,
  GChevronLeft,
  GChevronRight,
  GFile,
  GFolder,
  GTask,
  GWallet,
  Head,
  StageRow,
  Who,
} from "./shared";

type Card = { title: string; text: string; thumb: ReactNode };

const Scenarios = () => (
  <>
    <p className="fy-tt">
      <b>Scenariusze sprzedaży</b>
      <span>Mokotów 12/3</span>
    </p>
    <p className="fy-tr fy-th" data-g="sc">
      <span>Scenariusz</span>
      <span>Cena</span>
      <span>Zysk</span>
      <span>ROI</span>
    </p>
    {[
      ["Pesymistyczny", "601 000", "+48 000", "8,7%"],
      ["Realistyczny", "631 000", "+78 000", "14,1%"],
      ["Optymistyczny", "661 000", "+108 000", "19,5%"],
    ].map(([name, price, profit, roi], i) => (
      <p key={name} className="fy-tr" data-g="sc" data-hl={i === 1 ? "1" : undefined}>
        <span>{name}</span>
        <span>{price}</span>
        <span className="fy-g">{profit}</span>
        <span>{roi}</span>
      </p>
    ))}
  </>
);

const Budget = () => (
  <>
    <p className="fy-tt">
      <b>Budżet remontu</b>
      <span>48 300 / 83 000 zł</span>
    </p>
    {BUDGET.slice(0, 4).map((c) => (
      <BudgetRow key={c.name} c={c} short />
    ))}
  </>
);

const Flips = () => (
  <>
    <p className="fy-tt">
      <b>Wszystkie flipy</b>
      <span>4</span>
    </p>
    {[
      ["Mokotów 12/3", "amber", "Aktywne", <span className="fy-g">+78 000</span>],
      ["Żoliborz 2/5", "amber", "Aktywne", <span className="fy-dim">remont 38%</span>],
      ["Ursynów 8/12", "blue", "Zarezerwowane", <span>745 000</span>],
      ["Wola 3/21", "grey", "Sprzedane", <span className="fy-g">+83 000</span>],
    ].map(([name, c, status, end]) => (
      <p key={name as string} className="fy-tr" data-g="fl">
        <span>
          <i className="fy-dot" data-c={c as string} />
          {name}
        </span>
        <span>
          <i className="fy-pill" data-c={c as string}>
            {status}
          </i>
        </span>
        <span className="fy-r">{end}</span>
      </p>
    ))}
  </>
);

const Calendar = () => (
  <>
    <p className="fy-tt">
      <b>Kalendarz</b>
      <span>wszystkie flipy</span>
    </p>
    {[
      ["20.10", "Odbiór łazienki", "Mokotów 12/3"],
      ["28.10", "Koniec podłóg", "Mokotów 12/3"],
      ["06.11", "Koniec remontu", "Mokotów 12/3"],
      ["14.01", "Akt notarialny", "Ursynów 8/12"],
    ].map(([day, what, flip]) => (
      <p key={what} className="fy-tr" data-g="ca">
        <span className="fy-day">{day}</span>
        <span>
          <GCalendar width="13" />
          {what}
        </span>
        <span className="fy-r fy-dim">{flip}</span>
      </p>
    ))}
  </>
);

const Stages = () => (
  <>
    <p className="fy-tt">
      <b>Etapy</b>
      <span>Mokotów 12/3</span>
    </p>
    {STAGES.slice(1).map((s, i) => (
      <StageRow key={s.name} stage={s} n={i + 2} />
    ))}
  </>
);

const Tasks = () => (
  <>
    <p className="fy-tt">
      <b>Zadania · Łazienka</b>
      <span>4</span>
    </p>
    {(
      [
        ["Odbiór elektryki", "piotr", "15.10"],
        ["Zamówić fugi", "karolina", "11.10", true],
        ["Montaż kabiny", "piotr", "17.10"],
        ["Silikony", "anna", "19.10"],
      ] as const
    ).map(([what, who, day, late]) => (
      <p key={what} className="fy-tr" data-g="ta">
        <span>
          <GTask width="13" />
          {what}
        </span>
        <Who who={who} />
        <span className={late ? "fy-r fy-late" : "fy-r"}>{day}</span>
      </p>
    ))}
  </>
);

const Post = () => (
  <>
    <p className="fy-post-a">
      <Face who="piotr" size={26} />
      <b>Piotr Z.</b>
      <span>dziś 14:20</span>
    </p>
    <p className="fy-post-t">Łazienka wyłożona. Jutro fugi i&nbsp;montaż kabiny.</p>
    <p className="fy-post-ph">
      {[1, 3, 5].map((n) => (
        <img
          key={n}
          src={`/img/photos/apartment-${n}.jpg`}
          alt=""
          width="70"
          height="52"
          loading="lazy"
          decoding="async"
        />
      ))}
    </p>
    <p className="fy-post-f">
      <i className="fy-pill" data-c="blue">
        Łazienka
      </i>
      <span>@Anna N.</span>
    </p>
  </>
);

const Docs = () => (
  <>
    <p className="fy-tt">
      <b>Dokumenty</b>
      <span>Mokotów 12/3</span>
    </p>
    {[
      [GFolder, "Akt notarialny", "1 plik"],
      [GFolder, "Umowy", "2 pliki"],
      [GFolder, "Zdjęcia", "48 plików"],
      [GFile, "Projekt łazienki.pdf", "4,1 MB"],
    ].map(([Icon, name, size]) => {
      const G = Icon as typeof GFile;
      return (
        <p key={name as string} className="fy-tr" data-g="do">
          <span>
            <G width="14" />
            {name as string}
          </span>
          <span className="fy-r fy-dim">{size as string}</span>
        </p>
      );
    })}
  </>
);

// The seller works the flats in Agencja (checked in the app 2026-11-27): their statuses and asking
// prices, the buyers by the app's client statuses, the calendar's event kinds and a hold's fields
const Offer = () => (
  <>
    <p className="fy-tt">
      <b>Nieruchomości</b>
      <span>cena ofertowa</span>
    </p>
    {[
      ["Mokotów 12/3", "amber", "W ofercie", "649 000"],
      ["Ursynów 8/12", "blue", "Zarezerwowane", "745 000"],
      ["Wola 3/21", "grey", "Sprzedane", "598 000"],
    ].map(([name, c, status, price]) => (
      <p key={name} className="fy-tr" data-g="fl">
        <span>
          <i className="fy-dot" data-c={c} />
          {name}
        </span>
        <span>
          <i className="fy-pill" data-c={c}>
            {status}
          </i>
        </span>
        <span className="fy-r">{price}</span>
      </p>
    ))}
  </>
);

const Buyers = () => (
  <>
    <p className="fy-tt">
      <b>Klienci</b>
      <span>Mokotów 12/3</span>
    </p>
    {[
      ["Tomasz B.", "blue", "Umówiona prezentacja"],
      ["Ewa K.", "", "Po prezentacji"],
      ["Michał R.", "", "Nowy"],
      ["Joanna S.", "amber", "Rezerwacja"],
    ].map(([name, c, status]) => (
      <p key={name} className="fy-tr" data-g="cl">
        <span>
          <i className="fy-ini">{name.slice(0, 1)}</i>
          {name}
        </span>
        <span>
          <i className="fy-pill" data-c={c || undefined}>
            {status}
          </i>
        </span>
      </p>
    ))}
  </>
);

const Viewings = () => (
  <>
    <p className="fy-tt">
      <b>Kalendarz</b>
      <span>sprzedaż</span>
    </p>
    {[
      ["18.10", "Prezentacja · Tomasz B.", "Mokotów 12/3"],
      ["21.10", "Prezentacja · Ewa K.", "Mokotów 12/3"],
      ["24.10", "Umowa rezerwacyjna", "Mokotów 12/3"],
      ["14.01", "Akt notarialny", "Ursynów 8/12"],
    ].map(([day, what, flip]) => (
      <p key={what} className="fy-tr" data-g="ca">
        <span className="fy-day">{day}</span>
        <span>
          <GCalendar width="13" />
          {what}
        </span>
        <span className="fy-r fy-dim">{flip}</span>
      </p>
    ))}
  </>
);

const Hold = () => (
  <>
    <p className="fy-tt">
      <b>Rezerwacja</b>
      <span>Ursynów 8/12</span>
    </p>
    {[
      ["Kupujący", "Joanna S."],
      ["Ustalona cena", "745 000 zł"],
      ["Zaliczka", "15 000 zł"],
      ["Sprzedaż do", "14.01"],
    ].map(([what, value]) => (
      <p key={what} className="fy-tr" data-g="fu">
        <span className="fy-dim">{what}</span>
        <span className="fy-r">{value}</span>
      </p>
    ))}
  </>
);

const Share = () => (
  <>
    <p className="fy-post-a">
      <Face who="marta" size={26} />
      <b>Marta W.</b>
      <span>Inwestor · Mokotów 12/3</span>
    </p>
    <p className="fy-inv-l">Prognoza Twojego zysku</p>
    <p className="fy-inv-n fy-g">+31&nbsp;200&nbsp;zł</p>
    <p className="fy-inv-k">
      <span>
        Wpłacono <b>200 000 zł</b>
      </span>
      <span>
        Udział <b>40%</b>
      </span>
    </p>
  </>
);

const Funding = () => (
  <>
    <p className="fy-tt">
      <b>Finansowanie</b>
      <span>553 000 zł</span>
    </p>
    <p className="fy-tr" data-g="fu">
      <span>
        <GWallet width="13" />
        Środki własne
      </span>
      <span className="fy-r">253 000</span>
    </p>
    <p className="fy-tr" data-g="fu" data-hl="1">
      <span>
        <Face who="marta" />
        Marta W. <i className="fy-tag">Udział w zysku</i>
      </span>
      <span className="fy-r">200 000</span>
    </p>
    <p className="fy-tr" data-g="fu">
      <span>
        <GBank width="13" />
        Jan L. <i className="fy-tag">Pożyczka</i>
      </span>
      <span className="fy-r">100 000</span>
    </p>
    <p className="fy-tr fy-sumrow" data-g="fu">
      <span>Zakup i remont</span>
      <span className="fy-r">553 000</span>
    </p>
  </>
);

const Split = () => (
  <>
    <p className="fy-tt">
      <b>Podział zysku</b>
      <span>przy cenie 631 000 zł</span>
    </p>
    <p className="fy-split">
      <s style={{ width: "60%" }} />
      <s style={{ width: "40%" }} />
    </p>
    <p className="fy-tr" data-g="fu">
      <span>
        <i className="fy-sq" data-c="1" />
        Ty · 60%
      </span>
      <span className="fy-r fy-g">+46 800 zł</span>
    </p>
    <p className="fy-tr" data-g="fu">
      <span>
        <i className="fy-sq" data-c="2" />
        Marta W. · 40%
      </span>
      <span className="fy-r fy-g">+31 200 zł</span>
    </p>
    <p className="fy-tr fy-sumrow" data-g="fu">
      <span>Zysk z flipa</span>
      <span className="fy-r fy-g">+78 000 zł</span>
    </p>
  </>
);

const Payments = () => (
  <>
    <p className="fy-tt">
      <b>Kalendarz wpłat</b>
      <span>Marta W.</span>
    </p>
    {[
      ["02.09", "Wpłata na zakup", "120 000 zł"],
      ["15.09", "Wpłata na remont", "80 000 zł"],
      ["06.11", "Koniec remontu", ""],
    ].map(([day, what, sum]) => (
      <p key={what} className="fy-tr" data-g="ca">
        <span className="fy-day">{day}</span>
        <span>
          <GCalendar width="13" />
          {what}
        </span>
        <span className="fy-r">{sum}</span>
      </p>
    ))}
  </>
);

// What each role does in the app, in ClickUp's gallery rows: a role per row, a card per view
const ROWS: { role: string; cards: Card[] }[] = [
  {
    role: "Flipper",
    cards: [
      {
        title: "Prognoza zysku",
        text: "Trzy ceny sprzedaży i zysk przy każdej",
        thumb: <Scenarios />,
      },
      {
        title: "Budżet remontu",
        text: "Ile wydano i ile zostało w każdej kategorii",
        thumb: <Budget />,
      },
      {
        title: "Wszystkie flipy",
        text: "Każdy flip i jego zysk na jednej liście",
        thumb: <Flips />,
      },
      {
        title: "Kalendarz",
        text: "Odbiory i akty notarialne ze wszystkich flipów",
        thumb: <Calendar />,
      },
    ],
  },
  {
    role: "Koordynator",
    cards: [
      { title: "Etapy prac", text: "Termin i postęp każdego etapu remontu", thumb: <Stages /> },
      { title: "Zadania z terminem", text: "Kto robi co i do kiedy", thumb: <Tasks /> },
      {
        title: "Aktualności z remontu",
        text: "Posty ze zdjęciami prosto z budowy",
        thumb: <Post />,
      },
      {
        title: "Dokumenty",
        text: "Umowy i zdjęcia przy flipie zamiast w telefonie",
        thumb: <Docs />,
      },
    ],
  },
  {
    role: "Sprzedawca",
    cards: [
      {
        title: "Mieszkania w ofercie",
        text: "Cena ofertowa i status każdego mieszkania",
        thumb: <Offer />,
      },
      {
        title: "Klienci",
        text: "Kupujący i etap rozmowy z każdym z nich",
        thumb: <Buyers />,
      },
      {
        title: "Prezentacje i umowy",
        text: "Spotkania z kupującymi w jednym kalendarzu",
        thumb: <Viewings />,
      },
      {
        title: "Rezerwacja",
        text: "Ustalona cena i termin aktu bez kosztów flipa",
        thumb: <Hold />,
      },
    ],
  },
  {
    role: "Inwestor",
    cards: [
      {
        title: "Podgląd swoich pieniędzy",
        text: "Inwestor widzi swoje wpłaty i swój zysk",
        thumb: <Share />,
      },
      {
        title: "Finansowanie flipa",
        text: "Twoje środki i pieniądze inwestorów w jednym miejscu",
        thumb: <Funding />,
      },
      { title: "Podział zysku", text: "Kto dostaje ile po sprzedaży", thumb: <Split /> },
      {
        title: "Kalendarz wpłat",
        text: "Wpłaty i najważniejsze terminy flipa",
        thumb: <Payments />,
      },
    ],
  },
];

// One row: the cards slide sideways, by the arrows on a wide screen and by a finger on a phone
function Row({ role, cards }: { role: string; cards: Card[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const check = () =>
      setEdge({
        start: track.scrollLeft < 4,
        end: track.scrollLeft + track.clientWidth > track.scrollWidth - 4,
      });
    check();
    track.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      track.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".fy-card");
    if (!track || !card) return;
    track.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <div className="fy-row" data-rv="1">
      <div className="fy-row-h">
        <h3>{role}</h3>
        <span className="fy-arrows">
          <button
            type="button"
            aria-label="Poprzednie"
            disabled={edge.start}
            onClick={() => move(-1)}
          >
            <GChevronLeft width="18" />
          </button>
          <button type="button" aria-label="Następne" disabled={edge.end} onClick={() => move(1)}>
            <GChevronRight width="18" />
          </button>
        </span>
      </div>
      <div className="fy-track" ref={trackRef}>
        {cards.map((c) => (
          <article key={c.title} className="fy-card">
            <div className="fy-thumb" aria-hidden="true">
              {c.thumb}
            </div>
            <h4>{c.title}</h4>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

// ClickUp's "Get started quickly" gallery, holding Super Agents' roles: who works on a flip and what each
// of them sees. It ends on the template, in ClickUp's "Your turn" card.
export function Team() {
  return (
    <section className="fy-sec fy-gal">
      <div className="fy-w">
        <Head
          label="Zespół"
          title={
            <>
              Cały zespół
              <br />w jednym flipie.
            </>
          }
          sub="Koordynator prowadzi remont. Sprzedawca umawia prezentacje. Inwestor sprawdza swoje wpłaty. Ty widzisz całość."
        />
        {ROWS.map((r) => (
          <Row key={r.role} role={r.role} cards={r.cards} />
        ))}
        <div className="fy-turn" data-rv="1">
          <div>
            <p className="fy-turn-k">Szablon flipa</p>
            <p className="fy-turn-t">
              Zacznij od szablonu. Etapy prac i&nbsp;kategorie budżetu gotowe od razu.
            </p>
          </div>
          <Link className="fy-btn" data-k="white" data-s="md" to="/waitlista">
            Dołącz do listy
          </Link>
        </div>
      </div>
    </section>
  );
}
