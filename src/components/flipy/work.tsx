import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type SVGProps,
} from "react";

import { useAutoAdvance } from "../../hooks/use-auto-advance";
import { useEvenSteps } from "../../hooks/use-even-steps";
import { cubicBezier, prefersReducedMotion } from "../../lib/ui";
import { IconCheck } from "../icons";
import {
  GlyphCalendar,
  GlyphCamera,
  GlyphFile,
  GlyphReceipt,
  GlyphTask,
  SectionHead,
  SectionQuote,
} from "./shared";

// Who does the actions below: their picture stands in the panel's corner
const PEOPLE = ["koordynator", "flipper"] as const;

type Action = {
  key: string;
  Glyph: ComponentType<SVGProps<SVGSVGElement>>;
  name: string;
  text: string;
  title: string;
  meta: string;
  steps: [string, string, string];
  crumb: string[];
  screen: string;
  alt: string;
  who: (typeof PEOPLE)[number];
  toast: string;
};

// The everyday actions of a flip, each with what Estats does with it and the app's own screen of it
const ACTIONS: Action[] = [
  {
    key: "ksef",
    Glyph: GlyphReceipt,
    name: "Koszt z faktury KSeF",
    text: "Faktura przychodzi z KSeF, a Estats podpowiada flipa i kategorię budżetu.",
    title: "Faktura FV/10/1042 · Castorama Polska",
    meta: "2 340,00 zł",
    steps: [
      "Pobrana z KSeF o 14:30",
      "Dopasowana do flipa Mokotów 12/3",
      "Proponuje kategorię: Płytki łazienka",
    ],
    crumb: ["Flipy", "Faktury", "Do przypisania"],
    screen: "/img/flipy/screens/ksef-propose.webp",
    alt: "Faktury z KSeF z propozycjami flipa i kategorii",
    who: "koordynator",
    toast: "Piotr dodał koszt 2 340 zł do kategorii Łazienka",
  },
  {
    key: "post",
    Glyph: GlyphCamera,
    name: "Aktualizacja z remontu",
    text: "Zdjęcia i opis prosto z remontu trafiają do Aktualności flipa.",
    title: "Aktualizacja · Mokotów 12/3 · Instalacje",
    meta: "3 zdjęcia",
    steps: [
      "Zdjęcia dodane z telefonu",
      "Przypisana do etapu Instalacje",
      "Publikuje w Aktualnościach",
    ],
    crumb: ["Flipy", "Mokotów 12/3", "Aktualności"],
    screen: "/img/flipy/screens/flips-updates.webp",
    alt: "Aktualizacja z remontu ze zdjęciami w Aktualnościach",
    who: "koordynator",
    toast: "Piotr dodał aktualizację z 3 zdjęciami z remontu",
  },
  {
    key: "task",
    Glyph: GlyphTask,
    name: "Zadanie dla ekipy",
    text: "Zadanie z osobą i terminem, na liście etapu, którego dotyczy.",
    title: "Zadanie · Zamówić płytki",
    meta: "Instalacje",
    steps: ["Na liście etapu Instalacje", "Osoba: Karolina M.", "Termin: 11.10.2026"],
    crumb: ["Flipy", "Mokotów 12/3", "Zadania"],
    screen: "/img/flipy/screens/flips-tasks.webp",
    alt: "Zadania etapu Instalacje z osobami i terminami",
    who: "koordynator",
    toast: "Piotr przypisał zadanie Karolinie",
  },
  {
    key: "cal",
    Glyph: GlyphCalendar,
    name: "Termin w kalendarzu",
    text: "Odbiory, akty i wpłaty ze wszystkich flipów w jednym kalendarzu.",
    title: "Odbiór instalacji · pt 10:00",
    meta: "Mokotów 12/3",
    steps: ["Ekipa: Hydro-Instal", "Etap: Instalacje", "Dodaje do kalendarza wszystkich flipów"],
    crumb: ["Kalendarz", "Listopad"],
    screen: "/img/flipy/screens/inwestor-calendar.webp",
    alt: "Kalendarz z terminami i wpłatą",
    who: "koordynator",
    toast: "Piotr dodał odbiór instalacji na piątek",
  },
  {
    key: "file",
    Glyph: GlyphFile,
    name: "Plik dla inwestora",
    text: "Umowy i protokoły w folderach flipa, udostępniane osobom albo linkiem.",
    title: "Umowa z ekipą.pdf",
    meta: "1,2 MB",
    steps: ["Folder: Umowy", "Flip: Ursynów 8/12", "Udostępnia Adamowi, inwestorowi"],
    crumb: ["Flipy", "Ursynów 8/12", "Dysk"],
    screen: "/img/flipy/screens/flips-documents.webp",
    alt: "Dysk flipa z folderami i plikami",
    who: "flipper",
    toast: "Mateusz udostępnił plik Adamowi",
  },
];

// Whether any part of an element is inside the window
const onScreen = (el: Element | null) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < (window.innerHeight || 800);
};

const UPLOAD_CYCLE = 5200;
const UPLOAD_EASE = cubicBezier(0.3, 0.1, 0.5, 1);

// The upload in the phone card, "Wysyłanie zdjęć · 3 z 5 · 64%" over its bar: it fills over and over while
// the card is on screen, starting a tenth of a screen early so it is moving as it arrives. It is drawn by
// script - from an animated custom property through a CSS counter, Safari never painted the numbers in
// between. The server draws it two-thirds through, which is how it stays without script or with reduced
// motion.
function Upload() {
  const countRef = useRef<HTMLSpanElement>(null);
  const shareRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const count = countRef.current;
    const share = shareRef.current;
    const bar = barRef.current;
    if (!count || !share || !bar || prefersReducedMotion() || !("IntersectionObserver" in window))
      return;
    let frame = 0;
    let start = 0;
    let shown = -1;
    const draw = (now: number) => {
      // Full by 82% of a round, held there for the rest
      const t = ((now - start) % UPLOAD_CYCLE) / UPLOAD_CYCLE;
      const p = t < 0.82 ? UPLOAD_EASE(t / 0.82) : 1;
      const percent = Math.round(p * 100);
      if (percent !== shown) {
        shown = percent;
        count.textContent = String(Math.round(1 + p * 4));
        share.textContent = `${percent}%`;
        bar.style.setProperty("--fyup", String(percent));
      }
      frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        start = performance.now();
        frame = requestAnimationFrame(draw);
      },
      { rootMargin: "10% 0px 10% 0px" },
    );
    observer.observe(bar);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <p>
        <span>
          Wysyłanie zdjęć · <span ref={countRef}>3</span> z 5
        </span>
        <b ref={shareRef}>64%</b>
      </p>
      <i ref={barRef}>
        <u />
      </i>
    </>
  );
}

// ClickUp's "Do more than humanly possible": the everyday actions on the left walk by themselves while
// the panel is on screen (a pick holds for 20 s), the app on the right shows what each one does, with
// the person who did it in the corner. Every screen stands in one cell, so the panel never changes height.
//
// The move from one action to the next is one motion: a single white card slides to the new action
// while its description opens as the old one closes (all descriptions padded to one height, so the list
// keeps its height), and the new screen fades in over the old one, which stays whole underneath only
// until it is covered. The person and the note stand outside the screens: dots on a clear ground would
// show the old person through the new one, so the old person steps out before the new one comes in (and
// stays put when the same person does the next thing too), and the note pops up once the screen is in.
export function Work() {
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  useEvenSteps(listRef, ".fywa", ".fywd > span");
  const [index, pick] = useAutoAdvance({
    count: ACTIONS.length,
    duration: 6500,
    active: () => onScreen(panelRef.current),
    resumeAfter: 20000,
    onProgress: (p) => listRef.current?.style.setProperty("--wp", p.toFixed(3)),
  });

  // The screen shown and the one it replaces, which stays under it while the new one fades in
  const [view, setView] = useState({ on: index, was: -1 });
  if (view.on !== index) setView({ on: index, was: view.on });

  // The sliding card's size: a closed action's height, plus the description the open one shows. Read
  // as a step's height less its description's, which holds while a step is still opening or closing -
  // a closing step read as "closed" made the card as tall as two steps until the list was next resized.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !("ResizeObserver" in window)) return;
    const height = (el: Element | null | undefined) => el?.getBoundingClientRect().height ?? 0;
    const measure = () => {
      const steps = [...list.querySelectorAll<HTMLElement>(".fywa")];
      if (!steps.length) return;
      const closed = height(steps[0]) - height(steps[0].querySelector(".fywd"));
      const text = Math.max(...steps.map((s) => height(s.querySelector(".fywd > span > span"))));
      list.style.setProperty("--fyw-h0", `${closed.toFixed(2)}px`);
      list.style.setProperty("--fyw-d", `${text.toFixed(2)}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    let live = true;
    document.fonts?.ready.then(() => live && measure());
    return () => {
      live = false;
      observer.disconnect();
    };
  }, []);

  return (
    <section className="fyw">
      <div className="w">
        <SectionHead
          label="Codzienna praca"
          title={
            <>
              Mniej telefonów.
              <br /> Więcej flipów.
            </>
          }
          aside={
            <SectionQuote
              text="System pozwolił nam lepiej organizować pracę i oszczędzać czas."
              who="Wiktoria Panasewicz, Tryb Comfort"
            />
          }
        />

        <div className="fywp" ref={panelRef} data-rv="2">
          <div className="fywlw">
            <h3>Wszystko, co dzieje się przy flipie, trafia w jedno miejsce</h3>
            <div
              className="fywl"
              role="tablist"
              aria-label="Codzienna praca w Estats"
              ref={listRef}
              style={{ "--fyw-i": index } as CSSProperties}
            >
              <span className="fywhl" aria-hidden="true">
                <i key={index} />
              </span>
              {ACTIONS.map((a, i) => (
                <button
                  key={a.key}
                  type="button"
                  role="tab"
                  id={`fyw-tab-${a.key}`}
                  aria-selected={i === index}
                  aria-controls="fyw-panel"
                  className={i === index ? "fywa on" : "fywa"}
                  onClick={() => pick(i)}
                >
                  <span className="fywn">
                    <a.Glyph width="17" height="17" />
                    {a.name}
                  </span>
                  <span className="fywd">
                    <span>
                      <span>{a.text}</span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div
            className="fyws"
            id="fyw-panel"
            role="tabpanel"
            aria-labelledby={`fyw-tab-${ACTIONS[index].key}`}
          >
            {ACTIONS.map((a, i) => (
              <div
                key={a.key}
                className={i === view.on ? "fywv on" : i === view.was ? "fywv was" : "fywv"}
                aria-hidden={i !== index}
              >
                <div className="fywst">
                  <p className="fywsh">
                    <span>
                      <a.Glyph width="15" height="15" />
                    </span>
                    <b>{a.title}</b>
                    <em>{a.meta}</em>
                  </p>
                  <ul>
                    <li>
                      <IconCheck width="15" height="15" aria-hidden="true" />
                      {a.steps[0]}
                    </li>
                    <li>
                      <IconCheck width="15" height="15" aria-hidden="true" />
                      {a.steps[1]}
                    </li>
                    <li className="now">
                      <i aria-hidden="true" />
                      {a.steps[2]}
                    </li>
                  </ul>
                </div>
                <div className="fywwin">
                  <p className="fywcr">
                    {a.crumb.map((c, j) =>
                      j === a.crumb.length - 1 ? (
                        <b key={c}>{c}</b>
                      ) : (
                        <span key={c}>
                          {c}
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <path d="M9 6l6 6l-6 6" />
                          </svg>
                        </span>
                      ),
                    )}
                  </p>
                  <img
                    src={a.screen}
                    alt={a.alt}
                    width="744"
                    height="536"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            ))}
            {PEOPLE.map((who) => (
              <img
                key={who}
                className={who === ACTIONS[index].who ? "fywme on" : "fywme"}
                src={`/img/flipy/people/ht-${who}.webp`}
                alt=""
                width="480"
                height="600"
                loading="lazy"
                decoding="async"
              />
            ))}
            <p className="fywto" key={index}>
              <IconCheck width="16" height="16" aria-hidden="true" />
              {ACTIONS[index].toast}
            </p>
          </div>
        </div>

        <div className="fywc" data-rv="3">
          <div className="fywcc">
            <div className="fywpost" aria-hidden="true">
              <p>
                <img src="/img/flipy/people/av-koordynator.jpg" alt="" width="28" height="28" />
                <b>Piotr</b>
                <span>· Mokotów 12/3 · Instalacje</span>
              </p>
              <p>
                Elektryka w kuchni rozprowadzona, puszki osadzone. Jutro hydraulik kończy łazienkę.
              </p>
              <div>
                <img src="/img/photos/apartment-2.jpg" alt="" loading="lazy" decoding="async" />
                <img src="/img/photos/apartment-3.jpg" alt="" loading="lazy" decoding="async" />
                <img src="/img/photos/apartment-1.jpg" alt="" loading="lazy" decoding="async" />
              </div>
              <span className="fycur c1">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 3l15 7-6.5 1.8L10 18z" />
                </svg>
                <em>Mateusz</em>
              </span>
              <span className="fycur c2">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 3l15 7-6.5 1.8L10 18z" />
                </svg>
                <em>Adam</em>
              </span>
            </div>
            <h4>Pracujecie razem</h4>
            <p>Aktualizację z remontu widzą od razu wszyscy, którzy powinni</p>
          </div>
          <div className="fywcc">
            <div className="fywph" aria-hidden="true">
              <div>
                <b>Mokotów 12/3</b>
                <small>Remont w toku · Instalacje</small>
                <img src="/img/photos/apartment-2.jpg" alt="" loading="lazy" decoding="async" />
                <Upload />
                <span>+ Nowa aktualizacja</span>
              </div>
            </div>
            <h4>Prosto z budowy</h4>
            <p>Zdjęcia i koszty dodasz z telefonu. Aplikacja na iOS i Androida w drodze</p>
          </div>
        </div>
      </div>
    </section>
  );
}
