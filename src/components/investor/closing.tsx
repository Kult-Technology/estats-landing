import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { useLive } from "../../hooks/use-live";
import { nb } from "../../lib/text";
import { flag, prefersReducedMotion, TOUCH } from "../../lib/ui";
import { IconArrowSmall, IconChevronDown } from "../icons";
import { Firm, JoinSmall, SectionHead } from "./shared";

// The line across the middle of the page, over ClickUp's grained glow
export function Callout() {
  const ref = useRef<HTMLElement>(null);
  useLive(ref);

  return (
    <section className="iw-call" ref={ref}>
      <i className="iw-glow" aria-hidden="true" />
      <div className="iw-w">
        <img loading="lazy" decoding="async" src="/img/products/inwestor.webp" alt="" />
        <h2>
          Twoje pieniądze pracują
          <br /> na&nbsp;<em>Twoich</em> oczach.
        </h2>
        <JoinSmall />
      </div>
    </section>
  );
}

// Word for word as it was said
const QUOTE = nb(
  "„Największe zaufanie buduje we mnie fakt, że widzę te same dane na których pracuje osoba prowadząca projekt. Bez rozbieżnych raportów, nieaktualnych exceli i domysłów. Po prostu przejrzyste informacje o mojej inwestycji, dostępne zawsze kiedy ich potrzebuję.”",
).split(" ");

// ClickUp's quote: it stays in the window while its words light up with the scroll. On a touch screen the
// words are simply lit (Safari paints a word that changes mid-scroll late).
export function Quote() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || window.matchMedia(TOUCH).matches) return;
    el.setAttribute("data-run", "1");
    const follow = () => {
      const r = el.getBoundingClientRect();
      const way = r.height - window.innerHeight;
      if (way <= 0) return;
      const p = Math.min(1, Math.max(0, (-r.top / way) * 1.25 - 0.05));
      el.style.setProperty("--p", p.toFixed(4));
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
    <section className="iw-quote" ref={ref} style={{ "--n": QUOTE.length } as CSSProperties}>
      <div>
        <blockquote>
          {QUOTE.map((word, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </blockquote>
        <p className="by">
          <b>Kalicki Invest</b>
          <span>
            <strong>Dariusz Kalicki</strong>
            <small>CEO, Inwestor</small>
          </span>
        </p>
      </div>
    </section>
  );
}

const QUESTIONS = [
  {
    q: "Czym jest Estats Inwestor?",
    a: "To konto inwestora w aplikacji Estats. Zbiera Twój wkład i zysk ze wszystkich finansowanych flipów. Obok masz raty i wypłaty oraz postęp remontu.",
  },
  {
    q: "Dla kogo jest Estats Inwestor?",
    a: "Dla osób i firm finansujących flipy. Możesz mieć udział w zysku albo udzielić pożyczki. Własnych flipów nie musisz prowadzić.",
  },
  {
    q: "Skąd biorą się liczby?",
    a: "Z flipa prowadzonego w Estats. Nowy koszt albo zamknięty etap od razu widać u Ciebie.",
  },
  {
    q: "Czy flipper musi korzystać z Estats?",
    a: "Tak. Flipper wpisuje Twój wkład we flipie i wysyła Ci zaproszenie. Możesz też poprosić go o dostęp.",
  },
  {
    q: "Czy inni inwestorzy widzą moje kwoty?",
    a: "Nie. Każdy inwestor widzi tylko własne pieniądze.",
  },
  {
    q: "Czy mogę coś zmienić we flipie?",
    a: "Kwoty i warunki zmienia flipper. Ty dodajesz własne dokumenty. Swoje wpłaty oznaczysz za zgodą flippera.",
  },
  {
    q: "Inwestuję u kilku flipperów. Czy potrzebuję kilku kont?",
    a: "Nie. Jedno konto łączy wszystkie firmy. Każdą zobaczysz też osobno.",
  },
  {
    q: "Gdzie są moje dane?",
    a: "Aplikacja i baza danych działają na serwerach w Polsce. Pliki przechowujemy w Unii Europejskiej. Działamy zgodnie z RODO.",
  },
  {
    q: "Jak zacząć?",
    a: "Dołącz do listy. Zaproszenie przyjdzie e-mailem. Konto inwestora założysz jeszcze przed pierwszym flipem.",
  },
];

// The questions open one at a time; pressing the open one closes it
export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="iw-sec iw-dash">
      <div className="iw-fr">
        <SectionHead label="FAQ" title="Pytania i odpowiedzi" />
        <div className="iw-faq" data-rv="1">
          {QUESTIONS.map((item, i) => (
            <div key={item.q} className="iw-qa" data-on={flag(open === i)}>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`iw-a-${i}`}
                onClick={() => setOpen((was) => (was === i ? -1 : i))}
              >
                <span>{item.q}</span>
                <IconChevronDown width="20" height="20" strokeWidth="1.8" aria-hidden="true" />
              </button>
              <div className="iw-an" id={`iw-a-${i}`}>
                <p>{nb(item.a)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// The last call, as ClickUp closes its page: the companies run into one account over the grained glow
export function Closing() {
  const ref = useRef<HTMLElement>(null);
  useLive(ref);

  return (
    <section className="iw-end" ref={ref}>
      <i className="iw-glow" aria-hidden="true" />
      <div className="iw-w">
        <div className="iw-lock" aria-hidden="true">
          <span>
            <Firm id="f" />
            <Firm id="k" />
            <Firm id="d" />
          </span>
          <i />
          <b>
            <img loading="lazy" decoding="async" src="/img/products/inwestor.webp" alt="" />
          </b>
        </div>
        <h2>Zobacz swoje inwestycje w&nbsp;jednym miejscu</h2>
        <p className="iw-lede">
          Wpuszczamy kolejne osoby do zamkniętych testów.
          <br />
          Zaproszenie przyjdzie e-mailem.
        </p>
        <Link className="iw-btn" to="/waitlista">
          Dołącz do waitlisty
          <IconArrowSmall width="14" height="14" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
