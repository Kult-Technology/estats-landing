import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { SectionHead } from "./shared";

const bars = (rows: [string, number, string, string?][]) => (
  <div className="fyxbars">
    {rows.map(([label, width, value, tone]) => (
      <p key={label}>
        <span>{label}</span>
        <i>
          <u className={tone} style={{ width: `${width}%` }} />
        </i>
        <b>{value}</b>
      </p>
    ))}
  </div>
);

const rows = (items: [string, ReactNode][]) => (
  <div className="fyxrows">
    {items.map(([label, value]) => (
      <p key={label}>
        <span>{label}</span>
        {value}
      </p>
    ))}
  </div>
);

// A folder's files as the app lists them: each led by the app's own mark for its type
const files = (items: [string, string][]) => (
  <div className="fyxrows fyxfiles">
    {items.map(([name, size]) => (
      <p key={name}>
        <span>
          <img src="/img/flipy/files/pdf.svg" alt="" width="20" height="20" />
          {name}
        </span>
        <b>{size}</b>
      </p>
    ))}
  </div>
);

// The seven tools of a flip, each with the site's glass render and one live detail of it
const TOOLS: { name: string; img: string; text: string; detail: ReactNode }[] = [
  {
    name: "Budżet i koszty",
    img: "/img/flipy/budget.webp",
    text: "Planujesz budżet w kategoriach, a każdy koszt i faktura trafia do swojej. Od razu widzisz, ile zostało i co wychodzi ponad plan.",
    detail: bars([
      ["Łazienka", 92, "18 400 / 20 000", "o"],
      ["Elektryka", 65, "9 100 / 14 000"],
      ["Podłogi", 52, "6 300 / 12 000"],
    ]),
  },
  {
    name: "Etapy i zadania",
    img: "/img/flipy/stages.webp",
    text: "Etapy mają listy kontrolne, a postęp flipa wynika z odhaczonych punktów. Nikt nie wpisuje procentów ręcznie.",
    detail: bars([
      ["Rozbiórka", 100, "100%", "g"],
      ["Instalacje", 60, "60%"],
      ["Tynki", 0, "0%"],
    ]),
  },
  {
    name: "Faktury z KSeF",
    img: "/img/inwestor/purchase-price.webp",
    text: "Faktury zakupowe trafiają do Estats same, a aplikacja podpowiada flipa i kategorię budżetu.",
    detail: rows([
      ["Hurtownia budowlana", <b key="v">4 280,00 zł</b>],
      ["Flip", <em key="v">Mokotów 12/3</em>],
      ["Kategoria", <em key="v">Łazienka</em>],
    ]),
  },
  {
    name: "Finansowanie",
    img: "/img/products/inwestor.webp",
    text: "Środki własne, inwestorzy i pożyczki. Wkłady i transze każdego flipa w jednym widoku.",
    detail: (
      <div className="fyxsplit">
        <p>
          <i style={{ width: "46%" }} />
          <i className="v" style={{ width: "31%" }} />
          <i className="o" style={{ width: "23%" }} />
        </p>
        <span>
          <i />
          Środki własne
        </span>
        <span>
          <i className="v" />
          Inwestorzy
        </span>
        <span>
          <i className="o" />
          Pożyczki
        </span>
      </div>
    ),
  },
  {
    name: "Sprzedaż",
    img: "/img/products/agencja.webp",
    text: "Scenariusze ceny, rezerwacja i akt. Wiesz, na jakim etapie jest każda transakcja.",
    detail: rows([
      ["Cena ofertowa", <b key="v">689 000 zł</b>],
      [
        "Rezerwacja",
        <em key="v" className="ok">
          Podpisana
        </em>,
      ],
      ["Akt notarialny", <b key="v">14 sty</b>],
    ]),
  },
  {
    name: "Rozliczenie",
    img: "/img/flipy/settlement.webp",
    text: "Zysk dzieli się według umowy z inwestorem. Każda strona widzi swoją część.",
    detail: (
      <div className="fyxsplit">
        <p>
          <i style={{ width: "60%" }} />
          <i className="v" style={{ width: "40%" }} />
        </p>
        <span>
          <i />
          Flipper 60% · 76 800 zł
        </span>
        <span>
          <i className="v" />
          Inwestor 40% · 51 200 zł
        </span>
      </div>
    ),
  },
  {
    name: "Dysk i dokumenty",
    img: "/img/inwestor/always-open.webp",
    text: "Dokumenty każdego flipa w folderach. Udostępniasz je osobom, zespołom albo linkiem.",
    detail: files([
      ["Akt notarialny.pdf", "2,4 MB"],
      ["Umowa z ekipą.pdf", "1,2 MB"],
      ["Protokół odbioru.pdf", "0,8 MB"],
    ]),
  },
];

const n = (i: number) => String(i + 1).padStart(2, "0");

// ClickUp's "But works like superheroes": a numbered list, a picture in the middle and the details on the
// right. On a computer the panel holds still while the page scrolls past it and each stretch of scroll
// moves the list one tool on; a tool picked in the list scrolls to its stretch. On a phone the tools are
// a row of cards a finger moves along, the next one peeking.
export function Tools() {
  const trackRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [card, setCard] = useState(0);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 900px)");
    let frame = 0;
    const update = () => {
      const track = trackRef.current;
      if (!track || !wide.matches) return;
      const r = track.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(0.999, Math.max(0, -r.top / span)) : 0;
      setStep(Math.floor(p * TOOLS.length));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const go = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const r = track.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    window.scrollTo({ top: window.scrollY + r.top + (span * (i + 0.5)) / TOOLS.length });
  }, []);

  // Which card a phone shows, for the bar under the row
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const first = row.querySelector<HTMLElement>(".fyxc");
        const stride = first ? first.offsetWidth + 12 : 1;
        setCard(Math.min(TOOLS.length - 1, Math.round(row.scrollLeft / stride)));
      });
    };
    row.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="fydk fyx">
      <div className="w">
        <SectionHead
          label="Możliwości"
          title={
            <>
              Siedem narzędzi.
              <br /> Jeden flip.
            </>
          }
          aside={
            <p>
              Budżet, etapy, faktury, finansowanie, sprzedaż, rozliczenie i dokumenty są połączone,
              więc każda liczba zgadza się z resztą.
            </p>
          }
        />
      </div>

      <div className="fyxt" ref={trackRef}>
        <div className="fyxs">
          <div className="w">
            <div className="fyxp">
              <div className="fyxl">
                <p className="fyxk">Możliwości</p>
                <ol>
                  {TOOLS.map((t, i) => (
                    <li key={t.name}>
                      <button
                        type="button"
                        className={i === step ? "on" : undefined}
                        aria-current={i === step ? "step" : undefined}
                        onClick={() => go(i)}
                      >
                        <i>{n(i)}</i>
                        {t.name}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="fyxi" aria-hidden="true">
                <div className="fyxg" />
                {TOOLS.map((t, i) => (
                  <img
                    key={t.name}
                    src={t.img}
                    alt=""
                    width="800"
                    height="800"
                    loading="lazy"
                    decoding="async"
                    data-on={i === step ? "1" : "0"}
                  />
                ))}
                <p>
                  {TOOLS.map((t, i) => (
                    <i key={t.name} className={i === step ? "on" : undefined} />
                  ))}
                </p>
              </div>
              <div className="fyxd">
                {TOOLS.map((t, i) => (
                  <div key={t.name} data-on={i === step ? "1" : "0"} aria-hidden={i !== step}>
                    <p className="fyxn">{n(i)}</p>
                    <div>
                      <h3>{t.name}</h3>
                      <p>{t.text}</p>
                      {t.detail}
                      <Link
                        className="btn btn-sm btn-w"
                        to="/waitlista"
                        tabIndex={i === step ? 0 : -1}
                      >
                        Dołącz do listy
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fyxm" ref={rowRef}>
        {TOOLS.map((t, i) => (
          <article key={t.name} className="fyxc">
            <div className="fyxci">
              <img src={t.img} alt="" width="800" height="800" loading="lazy" decoding="async" />
              <span>
                {n(i)} / {n(TOOLS.length - 1)}
              </span>
            </div>
            <div className="fyxcb">
              <h3>{t.name}</h3>
              <p>{t.text}</p>
              {t.detail}
            </div>
          </article>
        ))}
      </div>
      <p className="fyxmb" aria-hidden="true">
        {TOOLS.map((t, i) => (
          <i key={t.name} className={i === card ? "on" : undefined} />
        ))}
      </p>
    </section>
  );
}
