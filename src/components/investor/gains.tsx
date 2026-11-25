import { useRef, type CSSProperties } from "react";

import { useLive } from "../../hooks/use-live";
import { flag } from "../../lib/ui";
import { IconProductInvestor } from "../icons";
import { Firm, SectionHead, Tick } from "./shared";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

// The facts of one flip as they reach the investor
const FACTS = [
  ["flip", "Ursynów 8/12"],
  ["wkład", "300 000 zł"],
  ["udział", "40% zysku flipa"],
  ["cena sprzedaży", "689 000 zł"],
  ["akt", "22 grudnia 10:00"],
  ["twój zysk", "+51 200 zł"],
  ["wypłata", "351 200 zł po akcie"],
];

const DATES = [
  { name: "Rata 4 z 4", day: "12 gru" },
  { name: "Wypłata po akcie", day: "22 gru" },
  { name: "Rata 1 z 2", day: "15 sty" },
  { name: "Wypłata po akcie", day: "12 mar" },
];

// Everything a funder reads, as ClickUp's wall of skills
const WALL = [
  ["Wkład", "Zysk", "Cena zakupu", "Raty", "ROI", "Wypłata"],
  ["Etapy", "Zdjęcia", "Koszty", "Akt notarialny", "Zespół", "Postęp"],
  ["Możliwy zysk", "Kalendarz", "Zwrot", "Scenariusze", "Transze", "Do wpłaty"],
  ["Posty", "Terminy", "Udział w zysku", "Pożyczki", "Dokumenty", "Odbiory"],
  ["Inwestycje", "Firmy", "Alokacja", "Zadania", "Najbliższe", "Status"],
];
const LIT = new Set(["Zysk", "Cena zakupu", "Koszty", "Scenariusze", "Pożyczki", "Alokacja"]);

const NOTES = [
  "Instalacje odebrane. Ekipa zaczyna tynki.",
  "Łazienka po fugowaniu. Jutro biały montaż.",
  "Mieszkanie po sprzątaniu i gotowe do zdjęć.",
];

// A caption written out word by word, then the next one
function Notes() {
  const ref = useRef<HTMLParagraphElement>(null);
  const note = useLive(ref, { period: 4200, count: NOTES.length });

  return (
    <p className="iw-note" ref={ref}>
      {NOTES.map((text, i) => (
        <span key={text} data-on={flag(note === i)}>
          {text.split(" ").map((word, w) => (
            <i key={w} style={at(w)}>
              {word}{" "}
            </i>
          ))}
        </span>
      ))}
    </p>
  );
}

const FEED = [
  { text: "Rata 3 z 4 wpłacona", where: "Mokotów 12/3 · 12 lis" },
  { text: "Dodano 6 zdjęć z remontu", where: "Mokotów 12/3 · dziś 9:14" },
  { text: "Etap Instalacje ukończony", where: "Mokotów 12/3 · wczoraj" },
  { text: "Nowy koszt: płytki 4 280 zł", where: "Mokotów 12/3 · dziś 9:20" },
  { text: "Akt notarialny: 22 grudnia", where: "Ursynów 8/12 · pon" },
  { text: "Klucze do mieszkania odebrane", where: "Żoliborz 2/5 · wt" },
  { text: "Wypłata 314 600 zł rozliczona", where: "Ochota 9/3 · 3 wrz" },
];

// What an investor gains, in ClickUp's grid: three cards, two cards and the list of what got done
export function Gains() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);

  return (
    <section className="iw-sec">
      <div className="iw-fr">
        <SectionHead
          label="Co z tego masz"
          title={
            <>
              Inwestujesz spokojniej
              <br /> z&nbsp;pełnym obrazem flipa
            </>
          }
          join
        />
        <div className="iw-cards" ref={ref} data-rv="1">
          <div className="iw-c">
            <div className="iw-cp">
              <h3>Jedno źródło liczb</h3>
              <p>Koszty i&nbsp;zysk są prosto z&nbsp;flipa. Flipper niczego Ci nie przepisuje.</p>
            </div>
            <div className="iw-kv" aria-hidden="true">
              {FACTS.map(([key, value]) => (
                <p key={key}>
                  <b>{key}</b>
                  <span>&quot;{value}&quot;</span>
                </p>
              ))}
            </div>
          </div>
          <div className="iw-c">
            <div className="iw-cp">
              <h3>Każdy termin z&nbsp;datą</h3>
              <p>Widzisz dzień każdej wpłaty i&nbsp;dzień wypłaty.</p>
            </div>
            <div className="iw-pick" aria-hidden="true">
              <small>Najbliższe</small>
              {DATES.map((row, i) => (
                <p key={row.day} style={at(i)}>
                  <b>{row.name}</b>
                  <span>{row.day}</span>
                </p>
              ))}
            </div>
          </div>
          <div className="iw-c">
            <div className="iw-cp">
              <h3>Wszystkie firmy naraz</h3>
              <p>Inwestujesz u&nbsp;kilku flipperów? Wszystko masz na jednym koncie.</p>
            </div>
            <div className="iw-stk" aria-hidden="true">
              <span className="pl">
                <IconProductInvestor width="22" height="22" />
              </span>
              <span className="w" style={at(0)}>
                <Firm id="d" />
                Dom i Klucz
              </span>
              <span className="w" style={at(1)}>
                <Firm id="k" />
                Kamienica
              </span>
              <span className="w" style={at(2)}>
                <Firm id="f" />
                Flip Invest
              </span>
            </div>
          </div>
          <div className="iw-c half">
            <div className="iw-cp">
              <h3>Od zakupu po wypłatę</h3>
              <p>
                Widzisz cenę zakupu i&nbsp;koszty oraz swój zysk w&nbsp;każdym scenariuszu
                sprzedaży.
              </p>
            </div>
            <div className="iw-wall" aria-hidden="true">
              {WALL.map((row, r) => (
                <div key={r} style={at(r)}>
                  {[0, 1].map((copy) => (
                    <span key={copy}>
                      {row.map((word) => (
                        <i key={word} data-on={flag(LIT.has(word))}>
                          {word}
                        </i>
                      ))}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="iw-c half">
            <div className="iw-cp">
              <h3>Remont na zdjęciach</h3>
              <p>Posty i&nbsp;zdjęcia z&nbsp;każdego etapu zamiast przewijania czatu.</p>
            </div>
            <div className="iw-cam" aria-hidden="true">
              <div>
                {[2, 3, 4].map((n) => (
                  <img
                    key={n}
                    loading="lazy"
                    decoding="async"
                    src={`/img/photos/apartment-${n}.jpg`}
                    alt=""
                  />
                ))}
                <span>
                  <i />
                  Nowe zdjęcia z&nbsp;remontu
                </span>
              </div>
              <Notes />
            </div>
          </div>
          <div className="iw-c full">
            <p className="iw-fdh">
              <i />
              Ostatnio w&nbsp;Twoich flipach
              <span>3 flipy</span>
            </p>
            <div className="iw-feed">
              <div>
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy === 1}>
                    {FEED.map((row) => (
                      <li key={row.text}>
                        <i>
                          <Tick size={12} />
                        </i>
                        <b>{row.text}</b>
                        <span>{row.where}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
