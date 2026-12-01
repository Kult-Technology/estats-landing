import { useEffect, useRef, useState, type CSSProperties } from "react";

import { useLive } from "../../hooks/use-live";
import { nb } from "../../lib/text";
import { flag, prefersReducedMotion } from "../../lib/ui";
import { Cursor, Firm } from "./shared";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

// ---------- the field of signs under a picture, as ClickUp lays one over its gradients ----------
const SIGNS = " .:-=+*#";
const COLS = 112;
const ROWS = 24;

// Rolling hills of signs: the denser the sign the higher the ground
function field(t: number) {
  let out = "";
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const ground =
        0.5 +
        0.24 * Math.sin(x * 0.07 + t) +
        0.16 * Math.sin(x * 0.17 - t * 0.7 + 2) +
        0.06 * Math.sin(x * 0.41 + t * 1.3);
      const depth = y / ROWS - (1 - ground);
      const k = Math.max(0, Math.min(1, depth * 2.1 + 0.08 * Math.sin(x * 1.7 + y * 2.3)));
      out += SIGNS[Math.floor(k * (SIGNS.length - 1))];
    }
    out += "\n";
  }
  return out;
}

const STILL = field(0);

// They roll only while their picture is the one shown and on screen
function Signs({ on }: { on: boolean }) {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !on || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    let t = 0;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => {
        t += 0.05;
        el.textContent = field(t);
      }, 120);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [on]);

  return (
    <pre className="iw-signs" ref={ref}>
      {STILL}
    </pre>
  );
}

// ---------- the three cards ----------
// The invitation: ClickUp's deck, the front card drawn with its construction lines
function Invite() {
  return (
    <div className="iw-deckc">
      <i className="lay two" />
      <i className="lay" />
      <div className="cd">
        <svg viewBox="0 0 456 262" fill="none" preserveAspectRatio="xMidYMid slice">
          <path d="M0 119H456M228 0V262M100 0L356 262M356 0L100 262" />
          <rect x="130" y="21" width="196" height="196" />
          <circle cx="228" cy="119" r="98" />
        </svg>
        <img src="/img/products/inwestor.webp" alt="" loading="lazy" decoding="async" />
        <p className="ca">
          <small>Zaproszenie do flipa</small>
          <b>
            <Firm id="f" />
            Flip Invest
          </b>
        </p>
        <span className="iw-gbtn">
          Przyjmij zaproszenie
          <Cursor />
        </span>
      </div>
    </div>
  );
}

// The gutter of numbered lines both editors carry
function Gutter() {
  return (
    <span className="gu">
      {Array.from({ length: 17 }, (_, i) => (
        <i key={i}>{i + 1}</i>
      ))}
    </span>
  );
}

type Row = { k?: string; v?: string; c?: string; bars?: number[] };

// What the flipper has entered in the flat, line by line; the rest is drawn as bars
const LOG: Row[] = [
  { c: "# Mokotów 12/3" },
  { k: "wpłacone", v: "150 000 zł" },
  { k: "remont", v: "70%" },
  {},
  { c: "# dziś" },
  { k: "płytki", v: "4 280 zł" },
  { k: "zdjęcia", v: "6" },
  { k: "etap", v: "instalacje gotowe" },
  {},
  { bars: [38, 60, 24] },
  { bars: [52, 30] },
  { bars: [30, 72] },
  {},
  { bars: [64, 26, 40] },
  { bars: [40, 22] },
  { bars: [26, 48] },
  { bars: [58] },
];

function Lines({ rows }: { rows: Row[] }) {
  return (
    <div className="li">
      {rows.map((row, i) => (
        <p key={i} style={at(i)}>
          {row.c ? <em>{row.c}</em> : null}
          {row.k ? (
            <>
              <b>{row.k}</b>
              <u>=</u>
              <span>{row.v}</span>
            </>
          ) : null}
          {row.bars?.map((w, n) => (
            <i key={n} style={{ width: w }} />
          ))}
        </p>
      ))}
    </div>
  );
}

function Live() {
  return (
    <div className="iw-ed">
      <Gutter />
      <Lines rows={LOG} />
      <span className="iw-gbtn hot">
        Nowy koszt
        <Cursor />
      </span>
    </div>
  );
}

const SUM: Row[] = [
  { c: "# Ursynów 8/12" },
  { k: "kapitał", v: "300 000 zł" },
  { k: "zysk", v: "51 200 zł" },
  {},
  { c: "# akt 22 grudnia" },
  { k: "wypłata", v: "351 200 zł" },
];

// Realised profit month by month, the last one lit by the payout
const MONTHS = [16, 16, 16, 16, 44, 44, 44, 64, 64, 64, 64, 98];

function Settled() {
  return (
    <div className="iw-ed win">
      <p className="dots">
        <i />
        <i />
        <i />
      </p>
      <Gutter />
      <Lines rows={SUM} />
      <div className="ch">
        <span className="ys">
          <i>150 tys.</i>
          <i>100 tys.</i>
          <i>50 tys.</i>
          <i>0</i>
        </span>
        <div>
          {MONTHS.map((h, i) => (
            <p key={i} data-on={flag(i === MONTHS.length - 1)} style={at(i)}>
              <i style={{ height: `${h}%` }} />
              <small>{String(i + 1).padStart(2, "0")}</small>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  {
    title: "Flipper zaprasza Cię do flipa",
    text: "Wpisuje Twój wkład i wysyła Ci zaproszenie. Po przyjęciu od razu widzisz tego flipa na swoim koncie.",
    Screen: Invite,
  },
  {
    title: "Śledzisz swój wkład i remont",
    text: "Widzisz raty z terminami i koszty z opisem. Każdy wpis flippera jest od razu u Ciebie.",
    Screen: Live,
  },
  {
    title: "Po akcie widzisz swoją wypłatę",
    text: "Kapitał i Twoja część zysku są policzone z ceny sprzedaży. Rozliczony flip trafia do zysku zrealizowanego.",
    Screen: Settled,
  },
];

function Picture({ index, on }: { index: number; on: boolean }) {
  const { Screen } = STEPS[index];
  return (
    <div className={`iw-pic p${index}`} data-on={flag(on)} aria-hidden="true">
      <Signs on={on} />
      <i className="grain" />
      <Screen />
    </div>
  );
}

// ClickUp's three features beside a picture that stays while they are scrolled past: the one in the middle
// of the window is lit and the picture turns to it. On a phone each step carries its own picture.
export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useLive(ref);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const follow = () => {
      const middle = window.innerHeight / 2;
      let best = 0;
      let least = Infinity;
      root.querySelectorAll(".iw-step").forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const away = Math.abs(r.top + r.height / 2 - middle);
        if (away < least) {
          least = away;
          best = i;
        }
      });
      setStep(best);
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, []);

  return (
    <section className="iw-sec iw-dash" id="jak-to-dziala">
      <div className="iw-fr iw-steps" ref={ref}>
        <ol className="iw-stl">
          {STEPS.map((item, i) => (
            <li key={item.title} className="iw-step" data-on={flag(step === i)}>
              <p className="iw-eb">Krok {i + 1}</p>
              <h3>{item.title}</h3>
              <p className="tx">{nb(item.text)}</p>
              <Picture index={i} on />
            </li>
          ))}
        </ol>
        <div className="iw-stv">
          <div>
            {STEPS.map((item, i) => (
              <Picture key={item.title} index={i} on={step === i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
