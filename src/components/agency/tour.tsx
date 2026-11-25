import { useRef, type CSSProperties } from "react";

import { useAutoAdvance } from "../../hooks/use-auto-advance";
import { flag, inView } from "../../lib/ui";
import {
  GlyphBars,
  GlyphCalendar,
  GlyphDeal,
  GlyphHome,
  GlyphPeople,
  GlyphPercent,
  SectionHead,
  Signals,
} from "./shared";

const face = (name: string) => `/img/avatars/${name}.jpg`;

const Face = ({ name }: { name: string }) => (
  <img loading="lazy" decoding="async" src={face(name)} alt="" width="22" height="22" />
);

// ---------- Nieruchomości: the list, one property turning from offered to reserved ----------
const PROPERTIES = [
  {
    name: "Mokotów 12/3",
    size: "62 m²",
    status: "Zarezerwowane",
    tone: "res",
    price: "640 000 zł",
    clients: 4,
  },
  {
    name: "Ursynów 8/12",
    size: "54 m²",
    status: "W ofercie",
    tone: "off",
    price: "735 000 zł",
    clients: 6,
    turns: true,
  },
  {
    name: "Żoliborz 2/5",
    size: "58 m²",
    status: "Zarezerwowane",
    tone: "res",
    price: "712 000 zł",
    clients: 3,
  },
  {
    name: "Wola 3/21",
    size: "41 m²",
    status: "Zadatkowane",
    tone: "dep",
    price: "586 000 zł",
    clients: 2,
  },
  {
    name: "Praga 4/9",
    size: "37 m²",
    status: "Sprzedane",
    tone: "sold",
    price: "498 000 zł",
    clients: 5,
  },
];

function Properties() {
  return (
    <div className="ag-vt">
      <p className="ag-vh ag-prow">
        <span>Nieruchomość</span>
        <span>Status</span>
        <span>
          Cena<i> ofertowa</i>
        </span>
        <span>Klienci</span>
      </p>
      {PROPERTIES.map((p) => (
        <p key={p.name} className="ag-vr ag-prow" data-turn={p.turns ? "1" : undefined}>
          <span className="nm">
            {p.name}
            <small>{p.size}</small>
          </span>
          <span>
            <em className={`ag-pill ${p.tone}`}>{p.status}</em>
            {p.turns ? <em className="ag-pill res late">Zarezerwowane</em> : null}
          </span>
          <span className="mo">{p.price}</span>
          <span className="mo">{p.clients}</span>
        </p>
      ))}
      <p className="ag-vf">
        <span>Wszystkie</span>
        <span>Pozyski</span>
        <span>Flipy</span>
      </p>
    </div>
  );
}

// ---------- Klienci: the board, one client moved on ----------
const Initials = ({ of }: { of: string }) => <i className="ag-ini">{of}</i>;

function Clients() {
  return (
    <div className="ag-board">
      <div>
        <p className="ag-vh">
          Nowy<b>2</b>
        </p>
        <p className="ag-cc">
          <Initials of="EK" />
          <span>
            Ewa K.<small>Ursynów 8/12</small>
          </span>
        </p>
        <p className="ag-cc">
          <Initials of="TL" />
          <span>
            Tomasz L.<small>Żoliborz 2/5</small>
          </span>
        </p>
      </div>
      <div>
        <p className="ag-vh">
          Po prezentacji<b>2</b>
        </p>
        <p className="ag-cc">
          <Initials of="JB" />
          <span>
            Joanna B.<small>Żoliborz 2/5</small>
          </span>
        </p>
        <p className="ag-cc go">
          <Initials of="MS" />
          <span>
            Marek S.<small>Ursynów 8/12</small>
          </span>
        </p>
      </div>
      <div>
        <p className="ag-vh">
          Rezerwacja<b>1</b>
        </p>
        <p className="ag-cc">
          <Face name="anna" />
          <span>
            Anna W.<small>Mokotów 12/3</small>
          </span>
        </p>
        <p className="ag-cc come">
          <Initials of="MS" />
          <span>
            Marek S.<small>Ursynów 8/12</small>
          </span>
        </p>
      </div>
    </div>
  );
}

// ---------- Kalendarz: a week, its events landing one by one ----------
const DAYS = ["Pn 23", "Wt 24", "Śr 25", "Cz 26", "Pt 27"];
const EVENTS = [
  { day: 1, at: 0.5, long: 1.4, kind: "show", what: "Prezentacja", where: "Mokotów 12/3" },
  { day: 0, at: 2.4, long: 1.4, kind: "meet", what: "Spotkanie", where: "Właściciel" },
  { day: 2, at: 1.6, long: 1.4, kind: "show", what: "Prezentacja", where: "Żoliborz 2/5" },
  { day: 3, at: 3.3, long: 1.4, kind: "show", what: "Prezentacja", where: "Ursynów 8/12" },
  { day: 4, at: 1, long: 1.9, kind: "deed", what: "Akt", where: "Praga 4/9" },
];

function Calendar() {
  return (
    <div className="ag-cal">
      <p className="ag-vh ag-days">
        <span />
        {DAYS.map((day) => (
          <span key={day} className={day === "Śr 25" ? "now" : undefined}>
            {day}
          </span>
        ))}
      </p>
      <div className="ag-grid">
        {["9:00", "11:00", "13:00", "15:00", "17:00"].map((hour) => (
          <span key={hour} className="hr">
            {hour}
          </span>
        ))}
        {EVENTS.map((event, i) => (
          <span
            key={event.where}
            className={`ag-ev ${event.kind}`}
            data-day={event.day}
            style={
              {
                "--d": event.day,
                top: `${(event.at / 5) * 100}%`,
                height: `${(event.long / 5) * 100}%`,
                animationDelay: `${0.15 + i * 0.28}s`,
              } as CSSProperties
            }
          >
            <b>{event.what}</b>
            {event.where}
          </span>
        ))}
        <i className="ag-now" />
      </div>
    </div>
  );
}

// ---------- Transakcje: what is late on top, each sale's four papers as squares ----------
const DEALS = [
  { group: "Po terminie", late: true },
  { name: "Wilanów 7/1", who: "Piotr", done: 1, next: "Zadatek do 20 lis", late: true },
  { group: "W toku" },
  { name: "Mokotów 12/3", who: "Marta", done: 2, next: "Zadatek do 5 gru" },
  { name: "Wola 3/21", who: "Karolina", done: 3, next: "Akt 11 gru" },
  { group: "Sprzedane" },
  { name: "Praga 4/9", who: "Marta", done: 4, next: "Akt 18 lis" },
];

function Deals() {
  return (
    <div className="ag-vt">
      <p className="ag-vh ag-drow">
        <span>Nieruchomość</span>
        <span>Etapy</span>
        <span>Następny krok</span>
      </p>
      {DEALS.map((deal) =>
        deal.name ? (
          <p key={deal.name} className={deal.late ? "ag-vr ag-drow late" : "ag-vr ag-drow"}>
            <span className="nm">
              {deal.name}
              <small>{deal.who}</small>
            </span>
            <span className="ag-sq">
              {[0, 1, 2, 3].map((i) => (
                <i
                  key={i}
                  className={i < (deal.done ?? 0) ? "on" : undefined}
                  style={{ animationDelay: `${0.2 + i * 0.22}s` }}
                />
              ))}
            </span>
            <span className="mo">{deal.next}</span>
          </p>
        ) : (
          <p key={deal.group} className={deal.late ? "ag-vg late" : "ag-vg"}>
            {deal.group}
          </p>
        ),
      )}
    </div>
  );
}

// ---------- Prowizje: each commission parted between the agency and its agent ----------
const FEES = [
  {
    name: "Mokotów 12/3",
    sum: "12 800 zł",
    who: "Marta",
    office: "5 120 zł",
    agent: "7 680 zł",
    state: "W toku",
  },
  {
    name: "Żoliborz 2/5",
    sum: "14 240 zł",
    who: "Piotr",
    office: "5 696 zł",
    agent: "8 544 zł",
    state: "W toku",
  },
  {
    name: "Praga 4/9",
    sum: "9 960 zł",
    who: "Marta",
    office: "3 984 zł",
    agent: "5 976 zł",
    state: "Zarobiona",
  },
];

function Fees() {
  return (
    <div className="ag-fees">
      {FEES.map((fee, i) => (
        <div key={fee.name} className="ag-fee">
          <p>
            <b>{fee.name}</b>
            <em className={fee.state === "Zarobiona" ? "ag-pill sold" : "ag-pill off"}>
              {fee.state}
            </em>
            <strong>{fee.sum}</strong>
          </p>
          <span className="ag-bar">
            <i style={{ animationDelay: `${0.15 + i * 0.2}s` }} />
          </span>
          <p className="pt">
            <span>
              Biuro 40%<b>{fee.office}</b>
            </span>
            <span>
              {fee.who} 60%<b>{fee.agent}</b>
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}

// ---------- Wyniki: the goal of the month and the ranking towards it ----------
const RANKING = [
  { name: "Marta", face: "marta", sold: 4, goal: 4 },
  { name: "Piotr", face: "piotr", sold: 3, goal: 4 },
  { name: "Karolina", face: "karolina", sold: 2, goal: 4 },
  { name: "Kamil", face: "kamil", sold: 1, goal: 3 },
];

function Results() {
  return (
    <div className="ag-res">
      <div className="ag-goal">
        <p className="ag-vh">Sprzedane · listopad</p>
        <p className="ag-big">
          10<small> / 15</small>
        </p>
        <span className="ag-bar wide">
          <i style={{ width: "66.7%" }} />
        </span>
      </div>
      {RANKING.map((seller, i) => (
        <p key={seller.name} className="ag-rk">
          <em>{i + 1}</em>
          <Face name={seller.face} />
          <span>{seller.name}</span>
          <span className="ag-bar">
            <i
              style={{
                width: `${(seller.sold / seller.goal) * 100}%`,
                animationDelay: `${0.2 + i * 0.15}s`,
              }}
            />
          </span>
          <b>
            {seller.sold} / {seller.goal}
          </b>
        </p>
      ))}
    </div>
  );
}

const PAGES = [
  {
    id: "nieruchomosci",
    tab: "Nieruchomości",
    Icon: GlyphHome,
    View: Properties,
    title: "Wszystkie oferty biura na jednej liście",
    text: "Cena i\u00a0umowa oraz sprzedawca są przy każdej nieruchomości. Status zmienia się razem ze sprzedażą.",
    facts: [
      "Pozyski i flipy w osobnych widokach",
      "Umowa na wyłączność albo otwarta",
      "Zdjęcia i dokumenty w środku",
    ],
  },
  {
    id: "klienci",
    tab: "Klienci",
    Icon: GlyphPeople,
    View: Clients,
    title: "Baza klientów należąca do biura",
    text: "Kupujący i właściciele na liście i na tablicy. Każdy ma opiekuna i\u00a0następny termin.",
    facts: [
      "Od „Nowy” do „Kupił”",
      "Finansowanie: gotówka lub kredyt",
      "Rezerwacja prosto z karty klienta",
    ],
  },
  {
    id: "kalendarz",
    tab: "Kalendarz",
    Icon: GlyphCalendar,
    View: Calendar,
    title: "Jeden kalendarz dla całego biura",
    text: "Prezentacje i\u00a0akty są przypisane do ludzi i\u00a0nieruchomości.",
    facts: [
      "Widok tygodnia i\u00a0miesiąca",
      "Ostrzega o\u00a0zajętym terminie",
      "Wydarzenia prywatne i powtarzane",
    ],
  },
  {
    id: "transakcje",
    tab: "Transakcje",
    Icon: GlyphDeal,
    View: Deals,
    title: "Każda sprzedaż od rezerwacji do aktu",
    text: "Zadatek i\u00a0akt mają swoje daty. Spóźnione pozycje są na górze listy.",
    facts: [
      "Wpłaty oznaczasz prosto z listy",
      "Cena uzgodniona obok ofertowej",
      "Widok miesięcy z celem sprzedaży",
    ],
  },
  {
    id: "prowizje",
    tab: "Prowizje",
    Icon: GlyphPercent,
    View: Fees,
    title: "Prowizja policzona od razu",
    text: "Od właściciela i\u00a0od kupującego jako procent albo kwota. Z\u00a0podziałem między biuro i\u00a0pośredników.",
    facts: [
      "Część przy rezerwacji i\u00a0reszta przy akcie",
      "Wpłaty i wypłaty oznaczone osobno",
      "Pośrednik widzi swoje prowizje",
    ],
  },
  {
    id: "wyniki",
    tab: "Wyniki",
    Icon: GlyphBars,
    View: Results,
    title: "Cele i ranking bez zestawień w Excelu",
    text: "Prowizje i\u00a0sprzedaże każdego pośrednika na bieżąco.",
    facts: [
      "Cel biura i każdego pośrednika",
      "Okres od tygodnia do roku",
      "Wykres okres po okresie",
    ],
  },
];

// Inside Agencja: its six pages as ClickUp's grid of cells, the one picked drawn under it. It walks through
// them while on screen; a page picked by hand holds for 18 s. The pages lie one over another, so nothing
// changes height as they take turns.
export function Tour() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [page, pick] = useAutoAdvance({
    count: PAGES.length,
    duration: 5600,
    active: () => inView(cardRef.current, 0.85),
    resumeAfter: 18000,
    onProgress: (p) => cardRef.current?.style.setProperty("--p", p.toFixed(3)),
  });

  return (
    <section className="ag-sec">
      <div className="ag-lines">
        <SectionHead
          label="W aplikacji"
          title="Co jest w Agencji"
          note="Na sześciu stronach biuro prowadzi całą sprzedaż."
        />
        <div className="ag-bleed">
          <div className="ag-tour" ref={cardRef} data-rv="1">
            <div className="ag-tabs" role="group" aria-label="Strony Agencji">
              {PAGES.map(({ id, tab, Icon }, i) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={page === i}
                  data-on={flag(page === i)}
                  onClick={() => pick(i)}
                >
                  <Icon width="22" height="22" />
                  {tab}
                  <i />
                </button>
              ))}
            </div>
            <div className="ag-pages">
              {PAGES.map(({ id, title, text, facts, tab, View }, i) => (
                <div
                  key={id}
                  aria-hidden={page !== i}
                  className="ag-page"
                  data-on={flag(page === i)}
                >
                  <div className="ag-left">
                    <h3>{title}</h3>
                    <p className="ag-tx">{text}</p>
                    <Signals items={facts.map((fact) => ({ text: fact }))} />
                  </div>
                  <div className="ag-right">
                    <p className="ag-eb">[ {tab} ]</p>
                    <div className="ag-view" aria-hidden="true">
                      <View />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
