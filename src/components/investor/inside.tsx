import { useRef, type CSSProperties } from "react";

import { useLive } from "../../hooks/use-live";
import { nb } from "../../lib/text";
import { flag } from "../../lib/ui";
import { IconProductInvestor } from "../icons";
import { Coins, Firm, SectionHead, Tick } from "./shared";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

const VALUES = [
  { label: "Zysk zrealizowany", value: "+96 400 zł" },
  { label: "Możliwy zysk", value: "+112 800 zł" },
  { label: "Do wpłaty", value: "50 000 zł" },
];

// A small card that says one figure after another, its edge turning through the colours
function Account() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useLive(ref, { period: 2600, count: VALUES.length });

  return (
    <div className="iw-v mem" ref={ref} aria-hidden="true">
      <i className="gl" />
      <div className="rim">
        <div>
          <p>
            Twój portfel
            <Coins />
          </p>
          {VALUES.map((row, i) => (
            <b key={row.label} data-on={flag(step === i)}>
              <small>{row.label}</small>
              {row.value}
            </b>
          ))}
        </div>
      </div>
    </div>
  );
}

const REEL = [
  { firm: "f" as const, name: "Ursynów 8/12" },
  { firm: "f" as const, name: "Mokotów 12/3" },
  { firm: "k" as const, name: "Żoliborz 2/5" },
];

// The reel of flips, as ClickUp's picker of models: the middle one is the frame itself, larger and lit, and the
// rest lie smaller above and below it. Six places, so the one that goes round does it unseen.
const TURN = [...REEL, ...REEL];

function Reel() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useLive(ref, { period: 2200, count: TURN.length });

  return (
    <div className="iw-v reel" ref={ref} aria-hidden="true">
      <i className="gl" />
      <i className="ar l" />
      {TURN.map((row, i) => (
        <p key={i} data-p={((i - step + 8) % 6) - 2}>
          <Firm id={row.firm} />
          {row.name}
        </p>
      ))}
      <i className="ar r" />
    </div>
  );
}

const WHOLE = [
  { name: "Lipowa 2", sold: "3 z 8" },
  { name: "Kwiatowa 11", sold: "1 z 4" },
  { name: "Rynek 5", sold: "6 z 6" },
];

// A deck of investments, the front one changing
function Deck() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useLive(ref, { period: 2400, count: WHOLE.length });

  return (
    <div className="iw-v deck" ref={ref} aria-hidden="true">
      {WHOLE.map((row, i) => {
        const place = (i - step + WHOLE.length) % WHOLE.length;
        return (
          <p key={row.name} data-p={place}>
            <b>{row.name}</b>
            <small>sprzedane {row.sold}</small>
            <i>{place === 0 ? <Tick size={12} /> : null}</i>
          </p>
        );
      })}
    </div>
  );
}

// Four weeks from Monday, 30 November: the 0 is that day
const MONTH = Array.from({ length: 28 }, (_, i) => i);

// A month with three days lit one after another
function Month() {
  return (
    <div className="iw-v mon" aria-hidden="true">
      <div>
        {MONTH.map((day) => (
          <i
            key={day}
            className={day === 12 ? "due" : day === 18 ? "ev" : day === 22 ? "up" : undefined}
          />
        ))}
      </div>
      <p>
        <span className="due">Rata</span>
        <span className="ev">Odbiór</span>
        <span className="up">Wypłata</span>
      </p>
    </div>
  );
}

const CHIPS = [
  { text: "Płytki położone", c: "#4f9dff" },
  { text: "Instalacje odebrane", c: "#42cc77" },
  { text: "Ściany pomalowane", c: "#b8dcff" },
];

function News() {
  return (
    <div className="iw-v news" aria-hidden="true">
      <p>
        <i className="sp" />
        Nowe posty z&nbsp;remontu
        <IconProductInvestor width="22" height="22" />
      </p>
      {CHIPS.map((chip, i) => (
        <span key={chip.text} style={{ ...at(i), "--c": chip.c } as CSSProperties}>
          <i />
          {chip.text}
        </span>
      ))}
    </div>
  );
}

const BELLS = ["Wypłata rozliczona", "Wzmianka w komentarzu", "Nowe zadanie dla Ciebie"];

function Bell() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useLive(ref, { period: 2800, count: BELLS.length });

  return (
    <div className="iw-v bell" ref={ref} aria-hidden="true">
      <p>
        <span>
          <IconProductInvestor width="24" height="24" />
        </span>
        <em>
          {BELLS.map((text, i) => (
            <b key={text} data-on={flag(step === i)}>
              {text}
            </b>
          ))}
          <i key={step} />
        </em>
      </p>
    </div>
  );
}

const CARDS = [
  {
    name: "Przegląd",
    text: "Zysk zrealizowany i pieniądze w pracy na jednym ekranie.",
    Visual: Account,
  },
  {
    name: "Flipy",
    text: "Status i postęp remontu obok Twojego wkładu i zysku.",
    Visual: Reel,
  },
  {
    name: "Inwestycje",
    text: "Inwestycje finansowane w całości i liczba sprzedanych mieszkań.",
    Visual: Deck,
  },
  {
    name: "Kalendarz",
    text: "Twoje wpłaty i wypłaty obok aktów i odbiorów.",
    Visual: Month,
  },
  {
    name: "Aktualności",
    text: "Posty i zdjęcia z remontów Twoich flipów.",
    Visual: News,
  },
  {
    name: "Powiadomienia",
    text: "Wypłaty i wzmianki oraz zadania w jednej skrzynce.",
    Visual: Bell,
  },
];

// The pages of Inwestor, one card each, in ClickUp's "what's new" grid
export function Inside() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);

  return (
    <section className="iw-sec">
      <div className="iw-fr">
        <SectionHead
          label="Co jest w środku"
          title={
            <>
              Sześć stron
              <br /> na cały Twój portfel
            </>
          }
          note={nb("Każda strona zbiera dane ze wszystkich firm na Twoim koncie.")}
          join
        />
        <div className="iw-six" ref={ref} data-rv="1">
          {CARDS.map(({ name, text, Visual }) => (
            <div key={name} className="iw-c">
              <div className="iw-cp">
                <h3>{name}</h3>
                <p>{nb(text)}</p>
              </div>
              <Visual />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
