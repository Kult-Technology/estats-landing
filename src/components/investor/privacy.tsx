import { useRef, type CSSProperties } from "react";

import { useLive } from "../../hooks/use-live";
import { IconX } from "../icons";
import { SectionHead, Tick } from "./shared";

// What the investor's account opens and what it never does
const ROWS = [
  { text: "Twój wkład i raty", note: "widzisz zawsze", ok: true },
  { text: "Twój zysk i wypłata", note: "widzisz zawsze", ok: true },
  { text: "Kwoty innych inwestorów", note: "niewidoczne", ok: false },
  { text: "Cena zakupu mieszkania", note: "widzisz zawsze", ok: true },
  { text: "Rozliczenia innych stron", note: "niewidoczne", ok: false },
  { text: "Faktury z KSeF", note: "niewidoczne", ok: false },
];

// The signs behind the safe: fixed, so the server and the browser draw the same
const SIGNS = Array.from({ length: 13 }, (_, row) =>
  Array.from({ length: 34 }, (_, col) => "01ZŁ%+·#x"[(row * 7 + col * 5 + row * col) % 9]).join(""),
);

const RING = ["Etapy", "Koszty", "Zdjęcia", "Kalendarz"];

// Whose money shows where, in ClickUp's three security cards
export function Privacy() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);

  return (
    <section className="iw-sec">
      <div className="iw-fr">
        <SectionHead
          label="Bezpieczeństwo"
          title={
            <>
              Twoich kwot <u>nie&nbsp;widzi</u>
              <span> żaden inny inwestor</span>
            </>
          }
        />
        <div className="iw-sc" ref={ref} data-rv="1">
          <div className="iw-c">
            <div className="iw-cp">
              <h3>Tylko Twoje pieniądze</h3>
              <p>Widzisz własny wkład i&nbsp;zysk. Kwoty innych inwestorów są ukryte.</p>
            </div>
            <div className="iw-log" aria-hidden="true">
              <div>
                {[0, 1].map((copy) => (
                  <ul key={copy}>
                    {ROWS.map((row) => (
                      <li key={row.text} data-ok={row.ok ? "1" : "0"}>
                        <i>
                          {row.ok ? (
                            <Tick size={11} />
                          ) : (
                            <IconX width="11" height="11" strokeWidth="3" />
                          )}
                        </i>
                        <span>
                          <b>{row.text}</b>
                          <small>{row.note}</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
          <div className="iw-c">
            <div className="iw-cp">
              <h3>Zawsze otwarte dla Ciebie</h3>
              <p>Finansowania i&nbsp;Sprzedaży flipa nie da się przed Tobą zamknąć.</p>
            </div>
            <div className="iw-safe" aria-hidden="true">
              <p>
                {SIGNS.map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </p>
              <img
                loading="lazy"
                decoding="async"
                src="/img/inwestor/always-open-blue.webp"
                alt=""
              />
            </div>
          </div>
          <div className="iw-c">
            <div className="iw-cp">
              <h3>Jasne zasady dostępu</h3>
              <p>
                Etapy i&nbsp;koszty oraz zdjęcia są otwarte od początku. Zamknąć je może tylko
                administrator u&nbsp;flippera.
              </p>
            </div>
            <div className="iw-orb" aria-hidden="true">
              <div>
                <svg viewBox="0 0 200 200" fill="none">
                  <circle cx="100" cy="100" r="76" />
                </svg>
                {RING.map((word, i) => (
                  <span key={word} style={{ "--i": i } as CSSProperties}>
                    <b>{word}</b>
                    <i />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
