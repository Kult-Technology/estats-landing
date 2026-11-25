import { useRef, type CSSProperties } from "react";

import { useLive } from "../../hooks/use-live";
import { IconCheckbox, IconFolder } from "../icons";
import { Firm, FirmLogo, JoinSmall, SectionHead, Tick } from "./shared";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

const FIRMS = [
  { id: "f" as const, name: "Flip Invest", note: "450 000 zł w 2 flipach" },
  { id: "k" as const, name: "Kamienica", note: "150 000 zł w 1 flipie" },
  { id: "d" as const, name: "Dom i Klucz", note: "zaproszenie czeka" },
];

const FILES = ["Umowa inwestycyjna.pdf", "Potwierdzenie wpłaty.pdf", "Moje notatki"];
const TASKS = [
  { text: "Przelew raty 4", done: true },
  { text: "Zapytać o termin aktu" },
  { text: "Umowa do księgowej" },
];

// One account over every flipper, and the investor's own place beside it
export function Account() {
  const ref = useRef<HTMLDivElement>(null);
  useLive(ref);

  return (
    <section className="iw-sec iw-dash">
      <div className="iw-fr">
        <SectionHead label="Kilka firm" title="Jedno konto na wszystkich flipperów" />
        <div className="iw-acc" ref={ref} data-rv="1">
          <div className="iw-acf">
            <div className="cp">
              <h3>Pieniądze u&nbsp;kilku flipperów widzisz w&nbsp;jednym Przeglądzie.</h3>
              <JoinSmall />
              <p className="iw-mono">Każda firma osobno</p>
              <ul>
                {FIRMS.map((firm) => (
                  <li key={firm.id}>
                    <FirmLogo id={firm.id} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="vz" aria-hidden="true">
              <i className="gl" />
              <div className="src">
                {FIRMS.map((firm, i) => (
                  <p key={firm.id} style={at(i)} data-wait={firm.id === "d" ? "1" : undefined}>
                    <Firm id={firm.id} />
                    <span>
                      <b>{firm.name}</b>
                      <small>{firm.note}</small>
                    </span>
                  </p>
                ))}
              </div>
              <svg viewBox="0 0 120 240" fill="none" preserveAspectRatio="none">
                <path d="M0 40C70 40 50 120 120 120" />
                <path d="M0 120H120" />
                <path className="wait" d="M0 200C70 200 50 120 120 120" />
                <path className="mv" pathLength={1} d="M0 40C70 40 50 120 120 120" />
                <path className="mv two" pathLength={1} d="M0 120H120" />
              </svg>
              <div className="hub">
                <p>
                  <Firm id="me" />
                  <b>Fundusz rodzinny</b>
                </p>
                <small>Zainwestowane teraz</small>
                <strong>600 000 zł</strong>
                <span>
                  Możliwy zysk <b className="up">+112 800 zł</b>
                </span>
                <span>
                  Najbliższa wypłata <b>22 gru</b>
                </span>
              </div>
            </div>
          </div>
          <div className="iw-acr">
            <div>
              <div className="pic" aria-hidden="true">
                <span className="iw-rim">
                  <span className="fls">
                    {FILES.map((file, i) => (
                      <i key={file} style={at(i)}>
                        <IconFolder width="14" height="14" />
                        {file}
                      </i>
                    ))}
                  </span>
                </span>
              </div>
              <h3>Własny Dysk</h3>
              <p>Twoje pliki i&nbsp;dokumenty finansowanych flipów.</p>
            </div>
            <div>
              <div className="pic" aria-hidden="true">
                <span className="iw-rim">
                  <span className="fls">
                    {TASKS.map((task, i) => (
                      <i key={task.text} style={at(i)} data-done={task.done ? "1" : undefined}>
                        {task.done ? (
                          <em>
                            <Tick size={10} />
                          </em>
                        ) : (
                          <IconCheckbox width="14" height="14" />
                        )}
                        {task.text}
                      </i>
                    ))}
                  </span>
                </span>
              </div>
              <h3>Własne zadania</h3>
              <p>Twoja lista zadań. Flipper jej nie widzi.</p>
            </div>
            <div>
              <div className="pic" aria-hidden="true">
                <span className="iw-rim">
                  <span className="fc2">
                    <Firm id="me" />
                    <b>Fundusz rodzinny</b>
                    <em />
                  </span>
                </span>
              </div>
              <h3>Nazwa i&nbsp;ikona</h3>
              <p>Nazwij swoje konto inwestora. Tę nazwę widzisz tylko Ty.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
