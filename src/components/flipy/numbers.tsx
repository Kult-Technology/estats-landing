import { Link } from "@tanstack/react-router";
import { useRef, type CSSProperties, type ReactNode } from "react";

import { useLive } from "../../hooks/use-live";
import { IconCheck } from "../icons";
import {
  GlyphCalendar,
  GlyphCamera,
  GlyphFolder,
  GlyphLayers,
  GlyphList,
  GlyphWrench,
  SectionHead,
  SectionQuote,
} from "./shared";

// Columns of dots, one per fortnight, the capital out in flips; the line over them is what has come back
const COLS = [
  3, 5, 4, 6, 8, 5, 7, 9, 6, 8, 10, 7, 5, 6, 8, 11, 9, 7, 8, 10, 12, 9, 7, 9, 11, 10, 12, 13,
];
const LINE = [
  104, 92, 98, 86, 72, 80, 70, 54, 64, 58, 44, 52, 66, 60, 48, 30, 40, 52, 46, 34, 22, 36, 48, 38,
  26, 32, 20, 12,
];
const linePath = LINE.map((y, i) => `${i ? "L" : "M"}${12 + i * 24} ${y}`).join(" ");
// The fortnights a sale brought capital back: each blips as the scan passes it
const RETURNS = [7, 10, 15, 20, 24];

// What the overview ticks through while it is on screen, one step every few seconds: the capital in
// flips and the two flips still on a forecast. Realised profit stays put.
const CAPITAL = ["1,24 mln", "1,26 mln", "1,25 mln", "1,28 mln"];
const RANKED: { name: string; photo: string; value: number | number[] }[] = [
  { name: "Ursynów 8/12", photo: "apartment-5", value: 128 },
  { name: "Żoliborz 2/5", photo: "apartment-4", value: 96 },
  { name: "Mokotów 12/3", photo: "apartment-3", value: 84 },
  { name: "Wola 3/21", photo: "apartment-2", value: [61, 63, 62, 66] },
  { name: "Śródmieście 27/6", photo: "apartment-1", value: [47, 47, 49, 48] },
];
const TOP = 128;

const Sparkles = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z" />
  </svg>
);

// An invoice's three steps, each with the note it leaves on its screen when its turn comes
const FIGURES: { file: string; caption: string; alt: string; chip: ReactNode }[] = [
  {
    file: "ksef-arrive-dark",
    caption: "Faktura przychodzi z KSeF",
    alt: "Faktury pobrane z KSeF, do przypisania",
    chip: (
      <>
        <i className="ksg" />
        FV/10/1042 · 2 340,00 zł
      </>
    ),
  },
  {
    file: "ksef-propose-dark",
    caption: "Estats proponuje flip i kategorię",
    alt: "Propozycje flipa i kategorii dla faktur",
    chip: (
      <>
        <Sparkles />
        Mokotów 12/3 · Łazienka
      </>
    ),
  },
  {
    file: "ksef-pay-dark",
    caption: "Oznaczasz, co już zapłacone",
    alt: "Faktura oznaczana jako zapłacona",
    chip: (
      <>
        <IconCheck width="13" height="13" strokeWidth="2.6" aria-hidden="true" />
        Zapłacona
      </>
    ),
  },
];

const SMALL = [
  {
    Glyph: GlyphList,
    name: "Zadania",
    text: "Listy z osobami i terminami - dla flipa i całej firmy.",
  },
  {
    Glyph: GlyphFolder,
    name: "Dysk",
    text: "Dokumenty każdego flipa w folderach, udostępniane linkiem.",
  },
  { Glyph: GlyphCamera, name: "Aktualności", text: "Wpisy ze zdjęciami prosto z remontu." },
  { Glyph: GlyphWrench, name: "Ekipy", text: "Wykonawcy z historią pracy przy Twoich flipach." },
  { Glyph: GlyphLayers, name: "Szablony", text: "Gotowe etapy, budżety i zadania na start." },
  {
    Glyph: GlyphCalendar,
    name: "Kalendarz",
    text: "Terminy ze wszystkich flipów w jednym widoku.",
  },
];

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

// A number drawn as rolling digit strips: they roll up to their value when the row scrolls in, as
// ClickUp's counters do, and a digit that changes later rolls to its new value. The value itself is
// there for a screen reader; the strips are only drawn.
function Odometer({ value }: { value: string }) {
  let k = 0;
  return (
    <>
      <span className="fysr">{value}</span>
      <span className="fyodw" aria-hidden="true">
        {[...value].map((ch, i) =>
          /\d/.test(ch) ? (
            <span
              key={i}
              className="fyod"
              style={{ "--n": Number(ch), "--k": k++ } as CSSProperties}
            >
              <u>
                {DIGITS.map((d) => (
                  <i key={d}>{d}</i>
                ))}
              </u>
            </span>
          ) : (
            <span key={i}>{ch}</span>
          ),
        )}
      </span>
    </>
  );
}

const vars = (v: Record<string, number | string>) => v as CSSProperties;

function RowText({ title, text, note }: { title: string; text: string; note?: string }) {
  return (
    <div className="fyzt">
      <h3>{title}</h3>
      <p>{text}</p>
      {note && <p className="fyzno">{note}</p>}
      <Link className="btn btn-sm btn-w" to="/waitlista">
        Dołącz do listy
      </Link>
    </div>
  );
}

// ClickUp's Agent Analytics: the capital in flips ticks like a live counter (its changed digits roll),
// the arrow flies out and back, a light runs along the bar, and the flips stand on bars of their profit -
// a forecast's bar striped and moving, its figure flashing as it changes.
function Overview() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useLive(ref, { period: 3400, count: CAPITAL.length, first: 3600 });
  return (
    <div className="fyzr r3" data-rv="1" ref={ref}>
      <RowText
        title="Przegląd"
        text="Cztery liczby na start dnia: kapitał, zysk, prognoza i saldo - policzone ze wszystkich Twoich flipów."
      />
      <div className="fyzc">
        <p className="fyzk">Kapitał w flipach</p>
        <p className="fyzbig">
          <Odometer value={CAPITAL[step]} />
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17L17 7 M8 7h9v9" />
          </svg>
        </p>
        <p className="fyzblk" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={i}
              className={i < 11 ? "on" : i === 11 ? "nx" : undefined}
              style={vars({ "--b": i })}
            />
          ))}
        </p>
        <p className="fyzm g">+312 tys. zł zysku zrealizowanego</p>
        <p className="fyzm">Z 1,84 mln zł · do wpłacenia 120 tys.</p>
      </div>
      <div className="fyzc">
        <p className="fyzk">Flipy według zysku</p>
        <ol className="fyzrank">
          {RANKED.map(({ name, photo, value }, i) => {
            const forecast = Array.isArray(value);
            const v = forecast ? value[step % value.length] : value;
            return (
              <li
                key={name}
                className={forecast ? "fc" : undefined}
                style={vars({ "--r": i, "--v": (v / TOP).toFixed(3) })}
              >
                {forecast && <em key={v} aria-hidden="true" />}
                <span>{i + 1}.</span>
                <img src={`/img/photos/${photo}.jpg`} alt="" loading="lazy" decoding="async" />
                {name}
                <b className={forecast ? undefined : "g"}>
                  {forecast && "prognoza "}
                  <Odometer value={String(v)} /> tys.
                </b>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

// ClickUp's Ambient Awareness and Live Intelligence in one: over the columns of capital a scan runs
// along the months, lighting each column as it passes, and every sale it reaches blips like a radar
// contact; the newest point keeps pulsing.
function Returns() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);
  return (
    <div className="fyzr r2" data-rv="1" ref={ref}>
      <RowText
        title="Kiedy wraca kapitał"
        text="Oś czasu i wpływy pokazują sprzedaże ze wszystkich flipów, więc wiesz, kiedy kupisz kolejne mieszkanie."
      />
      <div className="fyzc fyzcap">
        <svg viewBox="0 0 684 156" className="fyzdots" aria-hidden="true">
          <defs>
            <pattern id="fyz-dots" x="0" y="0" width="24" height="12" patternUnits="userSpaceOnUse">
              <circle cx="12" cy="6" r="2.4" />
            </pattern>
            <pattern id="fyz-dotg" x="0" y="0" width="24" height="12" patternUnits="userSpaceOnUse">
              <circle cx="12" cy="6" r="2.6" className="g" />
            </pattern>
            <linearGradient id="fyz-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#34d399" stopOpacity=".32" />
              <stop offset="1" stopColor="#34d399" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fyz-trail" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#34d399" stopOpacity="0" />
              <stop offset="1" stopColor="#34d399" stopOpacity=".2" />
            </linearGradient>
          </defs>
          <g className="cols">
            {COLS.map((h, i) => (
              <rect
                key={i}
                x={i * 24}
                y={156 - h * 12}
                width="24"
                height={h * 12}
                fill="url(#fyz-dots)"
              />
            ))}
          </g>
          <g className="glow">
            {COLS.map((h, i) => (
              <rect
                key={i}
                x={i * 24}
                y={156 - h * 12}
                width="24"
                height={h * 12}
                fill="url(#fyz-dotg)"
                style={vars({ "--c": i })}
              />
            ))}
          </g>
          <path d={`${linePath} L660 156 L12 156 Z`} fill="url(#fyz-area)" className="ar" />
          <path d={linePath} className="ln" />
          {RETURNS.map((i) => (
            <g key={i} className="blip" style={vars({ "--c": i })}>
              <circle cx={12 + i * 24} cy={LINE[i]} r="8" className="br" />
              <circle cx={12 + i * 24} cy={LINE[i]} r="3.2" className="bd" />
            </g>
          ))}
          <circle cx="660" cy="12" r="9" className="hdr" />
          <circle cx="660" cy="12" r="4" className="hd" />
          <g className="scan">
            <rect x="-84" y="0" width="84" height="156" fill="url(#fyz-trail)" />
            <path d="M0 0V156" />
          </g>
        </svg>
        <div className="fyzcaph">
          <p>
            <b>29 gru</b>
            <span className="fyzk">Najbliższa wypłata</span>
          </p>
          <span className="fyzlive">
            <i />4 flipy w sprzedaży
          </span>
        </div>
        <div className="fyzms">
          <p className="on" style={vars({ "--r": 0 })}>
            <span>Następny wpływ · Ursynów 8/12</span>
            <span>128 000 zł · 14 sty</span>
          </p>
          <p style={vars({ "--r": 1 })}>
            <span>Wpływ · Mokotów 12/3</span>
            <span>84 000 zł · 28 lut</span>
          </p>
          <p className="done" style={vars({ "--r": 2 })}>
            <span>Wpływ otrzymany · Wola 9/4</span>
            <span>71 000 zł · 3 lis</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// The gauge: its arc runs to the value under a sweeping scan
function Forecast() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);
  return (
    <div className="fyzr r3b" data-rv="1" ref={ref}>
      <RowText
        title="Prognoza zysku"
        text="Trzy scenariusze ceny sprzedaży - z zyskiem i ROI dla każdego flipa, zanim wystawisz go na rynek."
      />
      <div className="fyzc fyzsc">
        <p className="fyzk">Scenariusze · Mokotów 12/3</p>
        <img
          src="/img/flipy/screens/flips-forecast-dark.webp"
          alt="Scenariusze: pesymistyczny 57 000 zł, realistyczny 92 000 zł, optymistyczny 127 000 zł"
          width="744"
          height="536"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="fyzc fyzroi">
        <p className="fyzk">
          <i />
          ROI · realistyczny
        </p>
        <svg viewBox="0 0 284 160" aria-hidden="true">
          <path d="M12 150 A130 130 0 0 1 272 150" className="a1" />
          <path d="M42 150 A100 100 0 0 1 242 150" className="a2" />
          <path d="M72 150 A70 70 0 0 1 212 150" className="a3" />
          <path d="M102 150 A40 40 0 0 1 182 150" className="a4" />
          <path
            d="M142 150 L142 20 M142 150 L50 58 M142 150 L234 58 M142 150 L12 150 M142 150 L272 150"
            className="sp"
          />
          <g className="sw">
            <path d="M142 150 L142 24 A126 126 0 0 0 98.9 31.6 Z" className="wg" />
            <path d="M142 150 L142 24" className="sl" />
          </g>
          <path d="M12 150 A130 130 0 0 1 143 20" className="val" pathLength="1" />
          <circle cx="143" cy="20" r="5" className="dot" />
        </svg>
        <p className="fyzroiv">
          <Odometer value="14,5%" />
        </p>
        <p className="fyzroie">
          <span>9,0%</span>
          <span>20,1%</span>
        </p>
      </div>
    </div>
  );
}

// ClickUp's three figures: the invoice walks its three steps in turn - the step lights up with the note
// it leaves on its screen, a light passes over the screen, and the line to the next step fills as the
// invoice moves on.
function Invoices() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);
  return (
    <div className="fyzr r2" data-rv="1" ref={ref}>
      <RowText
        title="Faktury z KSeF"
        text="Faktury zakupowe trafiają do Estats same, a aplikacja podpowiada flipa i kategorię budżetu. Ty tylko zatwierdzasz."
        note="Automatyczne przypisywanie jest w wersji beta."
      />
      <div className="fyzc fyzfig">
        {FIGURES.map(({ file, caption, alt, chip }, i) => (
          <figure key={file} className={`f${i}`} style={vars({ "--f": i })}>
            <p className="fyzk fyzst">
              <i aria-hidden="true" />
              Ryc. {i + 1}
              {i < FIGURES.length - 1 && (
                <span aria-hidden="true">
                  <u />
                </span>
              )}
            </p>
            <div>
              <img
                src={`/img/flipy/screens/${file}.webp`}
                alt={alt}
                width="744"
                height="536"
                loading="lazy"
                decoding="async"
              />
              <span className="fyzchip" aria-hidden="true">
                {chip}
              </span>
            </div>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

// ClickUp's "Proprietary Agentic Technology": each of a flip's numbers in its own row with a detailed
// dashboard, then the smaller tools in a grid. A row's dashboard comes alive as it scrolls in and keeps
// moving while it is on screen (held still off screen), each in its own ClickUp way.
export function Numbers() {
  return (
    <section className="fydk fyz">
      <div className="w">
        <SectionHead
          label="Przegląd"
          title={
            <>
              Liczby, które
              <br /> decydują o zysku
            </>
          }
          aside={
            <SectionQuote
              text="Zarządzanie dziesiątkami inwestycji jednocześnie nigdy nie było tak proste."
              who="Dominik Torebko, TRBK"
            />
          }
        />

        <div className="fyzg">
          <Overview />
          <Returns />
          <Forecast />
          <Invoices />

          <div className="fyzs" data-rv="1">
            {SMALL.map((s, i) => (
              <div key={s.name} style={vars({ "--s": i })}>
                <s.Glyph width="22" height="22" strokeWidth="1.8" />
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
