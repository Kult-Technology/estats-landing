import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";

import { IconArrowRight, IconArrowUpRight, IconShieldCheck } from "../components/icons";
import { HoverRing } from "../components/hover-ring";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useAutoAdvance } from "../hooks/use-auto-advance";
import { useReveal } from "../hooks/use-reveal";
import { COMPANY } from "../lib/company";
import { pageHead } from "../lib/seo";
import { FEEDBACK_URL } from "../lib/site";
import { flag, inView, prefersReducedMotion } from "../lib/ui";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/o-nas.css?url";

export const Route = createFileRoute("/o-nas")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/o-nas",
      title: "Estats | O nas",
      description:
        "Tworzymy Estats - aplikację do wszystkiego w nieruchomościach - dla flipperów, inwestorów, biur nieruchomości i deweloperów. Poznaj naszą historię i misję.",
      crumb: "O nas",
      stylesheet: pageCss,
    }),
  component: AboutPage,
});

// Ten values, laid out as ClickUp lays out its own: a grid around the heading on a wide screen, a
// carousel of one card at a time on a phone
const VALUES = [
  { lead: "Stawiamy", rest: "na prostotę", tag: "#prostota" },
  { lead: "Dbamy", rest: "o szczegóły", tag: "#jakość" },
  { lead: "Mówimy", rest: "otwarcie", tag: "#otwartość" },
  { lead: "Słuchamy", rest: "klientów", tag: "#klient" },
  { lead: "Dotrzymujemy", rest: "słowa", tag: "#odpowiedzialność" },
  { lead: "Szanujemy", rest: "terminy", tag: "#terminowość" },
  { lead: "Rozwijamy się", rest: "każdego dnia", tag: "#rozwój" },
  { lead: "Działamy", rest: "zespołowo", tag: "#współpraca" },
  { lead: "Podejmujemy", rest: "trudne wyzwania", tag: "#ambicja" },
  { lead: "Budujemy", rest: "zaufanie", tag: "#zaufanie" },
];

const valueCard = (item: (typeof VALUES)[number]) => (
  <div key={item.tag} className="abvc">
    <h3>
      <span>{item.lead}</span> <span>{item.rest}</span>
    </h3>
    <p>{item.tag}</p>
  </div>
);

function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  // The values' carousel on a phone: swiped, or walked with the arrows and dots beneath it, the dot
  // following the card in view
  const valuesRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const valueCards = () => [...(valuesRef.current?.querySelectorAll<HTMLElement>(".abvc") ?? [])];
  const followValues = () => {
    const list = valuesRef.current;
    if (!list) return;
    const away = valueCards().map((card) => Math.abs(card.offsetLeft - list.scrollLeft));
    setValue(away.indexOf(Math.min(...away)));
  };
  const showValue = (i: number) => {
    const card = valueCards()[i];
    valuesRef.current?.scrollTo({
      left: card?.offsetLeft ?? 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  // The products walk one after another while the block is on screen; one picked by hand holds for 14 s
  const [tab, pickTab] = useAutoAdvance({
    count: 5,
    duration: 3600,
    active: () => inView(tabsRef.current, 0.9),
    resumeAfter: 14000,
  });

  return (
    <div className="es ab" ref={rootRef}>
      <SiteNav />
      <main className="abm">
        <section className="abh">
          <div className="abw abhw">
            <div className="abhx">
              <p className="abe">O nas</p>
              <h1 className="abgt">Aplikacja do wszystkiego w nieruchomościach.</h1>
              <p className="abhs">
                <span>Tworzymy Estats dla flipperów, inwestorów,</span>
                <span>biur nieruchomości i deweloperów.</span>
              </p>
              <div className="abhb">
                <Link className="btn" to="/waitlista">
                  <HoverRing />
                  Zacznij. ZA DARMO
                </Link>
              </div>
            </div>
            <div
              className="abhv"
              role="img"
              aria-label="Pięć szklanych budynków od najmniejszego do największego: dom, kamienica, dwa bloki i wieżowiec w budowie"
            >
              <img src="/img/about/history.webp" alt="" />
            </div>
            <ol className="abhc">
              <li>Pierwszy flip</li>
              <li>Kilka flipów naraz</li>
              <li>Zespół i inwestorzy</li>
              <li>Biuro nieruchomości</li>
              <li className="abhcs">
                Deweloper<span className="tag">Wkrótce</span>
              </li>
            </ol>
          </div>
        </section>
        <section className="abms">
          <div className="abma">
            <h2 className="abmt">Nasza misja.</h2>
            <img
              loading="lazy"
              decoding="async"
              className="abmi"
              src="/img/about/mission.webp"
              alt=""
            />
            <i className="abcl abcl1" />
            <i className="abcl abcl2" />
            <span className="abfl" role="img" aria-label="Flaga z logo Estats na szczycie">
              <img
                loading="lazy"
                decoding="async"
                className="abfa"
                src="/img/about/flag.webp"
                alt=""
              />
              <img
                loading="lazy"
                decoding="async"
                className="abfs"
                src="/img/about/flag-shadow.webp"
                alt=""
              />
            </span>
          </div>
          <div className="abmc">
            <h3 data-rv="1">Cały biznes nieruchomości w jednym miejscu.</h3>
            <p data-rv="1">
              Stworzyliśmy Estats, bo flipy prowadzi się dziś w zbyt wielu miejscach naraz. Budżet
              jest w Excelu, ustalenia na WhatsAppie, faktury na mailu, a zdjęcia z remontu w
              telefonie. To, co najważniejsze, ginie gdzieś pomiędzy. Uznaliśmy, że da się to robić
              prościej i zbudowaliśmy jedno miejsce, które zastępuje je wszystkie.
            </p>
            <p data-rv="1">
              Estats jest dla każdego flippera. Dla osoby, która robi pierwszego flipa po godzinach
              wszystko ma na własnej głowie. I dla zespołu, w którym koordynator prowadzi remonty,
              pośrednik rozmawia z klientami, a inwestorzy czekają na rozliczenie. Zaczynasz w
              pojedynkę, a gdy flipów i ludzi przybywa, Estats rośnie razem z Tobą.
            </p>
            <p data-rv="1">
              Dziś prowadzisz w Estats flipy od zakupu do rozliczenia. Budżet, etapy, koszty,
              dokumenty i zysk są w jednym miejscu, a każdy widzi tylko to, co powinien. Biura
              nieruchomości i pośrednicy prowadzą sprzedaż w Agencji, a następni w kolejce są
              deweloperzy.
            </p>
            <p data-rv="1">
              Nasza misja jest prosta: cały biznes nieruchomości w jednym miejscu. Chcemy, żeby
              mniej czasu szło na szukanie, przepisywanie i dopytywanie, a więcej na kolejne
              inwestycje.
            </p>
          </div>
        </section>
        <section className="abq">
          <div className="abqc">
            <p className="abe" data-rv="1">
              Nasze motto
            </p>
            <h3 data-rv="1">Mniej chaosu. Więcej transakcji.</h3>
          </div>
          <div className="abwk" data-rv="1" aria-hidden="true">
            <div className="abd">
              <b>01</b>
              <span>Zakup</span>
            </div>
            <div className="abd">
              <b>02</b>
              <span>Remont</span>
            </div>
            <div className="abd">
              <b>03</b>
              <span>Sprzedaż</span>
            </div>
            <div className="abd">
              <b>04</b>
              <span>Rozliczenie</span>
            </div>
            <div className="abd abdn">
              <b>+1</b>
              <span>Kolejna transakcja</span>
            </div>
          </div>
        </section>
        <section className="abv">
          {/* On a phone the heading stands above the carousel; on a wider screen it sits in the grid */}
          <div className="abvh">
            <h2 className="abvt">Nasze wartości</h2>
          </div>
          <div className="abvg" data-rv="1" ref={valuesRef} onScroll={followValues}>
            {VALUES.slice(0, 5).map(valueCard)}
            <div className="abvx">
              <h2 className="abvt">Nasze wartości</h2>
            </div>
            {VALUES.slice(5).map(valueCard)}
          </div>
          <div className="abvn">
            <button
              type="button"
              className="abva abvp"
              aria-label="Poprzednia wartość"
              disabled={value === 0}
              onClick={() => showValue(value - 1)}
            >
              <IconArrowRight width="20" height="20" aria-hidden="true" />
            </button>
            <div className="abvd">
              {VALUES.map((item, i) => (
                <button
                  key={item.tag}
                  type="button"
                  aria-label={`Wartość ${i + 1} z ${VALUES.length}`}
                  aria-current={i === value}
                  onClick={() => showValue(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="abva"
              aria-label="Następna wartość"
              disabled={value === VALUES.length - 1}
              onClick={() => showValue(value + 1)}
            >
              <IconArrowRight width="20" height="20" aria-hidden="true" />
            </button>
          </div>
        </section>
        <section className="abj">
          <div className="abjw" ref={tabsRef}>
            <h2 className="abjt" data-rv="1">
              Co budujemy.
            </h2>
            <div data-rv="1">
              <p className="abjy">
                <span>Dziś</span>
                <b>Wkrótce</b>
              </p>
              <div className="abjl">
                <button
                  type="button"
                  className="abjd"
                  data-on={flag(tab === 0)}
                  aria-pressed={tab === 0}
                  onClick={() => pickTab(0)}
                >
                  <i />
                  Flipy
                </button>
                <button
                  type="button"
                  className="abjd"
                  data-on={flag(tab === 1)}
                  aria-pressed={tab === 1}
                  onClick={() => pickTab(1)}
                >
                  <i />
                  Inwestor
                </button>
                <button
                  type="button"
                  className="abjd"
                  data-on={flag(tab === 2)}
                  aria-pressed={tab === 2}
                  onClick={() => pickTab(2)}
                >
                  <i />
                  Agencja
                </button>
                <button
                  type="button"
                  className="abjd abjs"
                  data-on={flag(tab === 3)}
                  aria-pressed={tab === 3}
                  onClick={() => pickTab(3)}
                >
                  <i />
                  Deweloper
                </button>
                <button
                  type="button"
                  className="abjd abjs"
                  data-on={flag(tab === 4)}
                  aria-pressed={tab === 4}
                  onClick={() => pickTab(4)}
                >
                  <i />
                  Aplikacja mobilna
                </button>
              </div>
              <div className="abjc">
                <div className="abjp" data-on={flag(tab === 0)}>
                  <div className="abjx">
                    <span className="abjg">Dostępne</span>
                    <h3>Flipy</h3>
                    <p>Budżet, etapy, koszty i zysk każdego flipa w jednym miejscu.</p>
                    <Link to="/flipy">
                      Poznaj Flipy
                      <IconArrowUpRight width="16" height="16" strokeWidth="2" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="abjv abjv1" aria-hidden="true">
                    <img loading="lazy" decoding="async" src="/img/products/flipy.webp" alt="" />
                  </div>
                </div>
                <div className="abjp" data-on={flag(tab === 1)}>
                  <div className="abjx">
                    <span className="abjg">Dostępne</span>
                    <h3>Inwestor</h3>
                    <p>Wkład, zysk i wypłaty inwestora bez Excela i bez pytań o stan flipa.</p>
                    <Link to="/inwestor">
                      Poznaj Inwestora
                      <IconArrowUpRight width="16" height="16" strokeWidth="2" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="abjv abjv2" aria-hidden="true">
                    <img loading="lazy" decoding="async" src="/img/products/inwestor.webp" alt="" />
                  </div>
                </div>
                <div className="abjp" data-on={flag(tab === 2)}>
                  <div className="abjx">
                    <span className="abjg">Dostępne</span>
                    <h3>Agencja</h3>
                    <p>
                      Nieruchomości, klienci, kalendarz i prowizje dla biur nieruchomości i
                      pośredników.
                    </p>
                    <Link to="/agencja">
                      Poznaj Agencję
                      <IconArrowUpRight width="16" height="16" strokeWidth="2" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="abjv abjv3" aria-hidden="true">
                    <img loading="lazy" decoding="async" src="/img/products/agencja.webp" alt="" />
                  </div>
                </div>
                <div className="abjp" data-on={flag(tab === 3)}>
                  <div className="abjx">
                    <span className="abjg abjgs">Wkrótce</span>
                    <h3>Deweloper</h3>
                    <p>Narzędzie dla deweloperów. Już niedługo.</p>
                  </div>
                  <div className="abjv abjv4" aria-hidden="true">
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/img/about/journey-phone.webp"
                      alt=""
                    />
                  </div>
                </div>
                <div className="abjp" data-on={flag(tab === 4)}>
                  <div className="abjx">
                    <span className="abjg abjgs">Wkrótce</span>
                    <h3>Aplikacja mobilna</h3>
                    <p>Estats w telefonie. Już niedługo.</p>
                  </div>
                  <div className="abjv abjv5" aria-hidden="true">
                    <img loading="lazy" decoding="async" src="/img/about/journey-app.webp" alt="" />
                    <u />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="abg">
          <div className="abw">
            <div className="abgh">
              <div>
                <p className="abe" data-rv="1">
                  Firma
                </p>
                <h2 className="abgt" data-rv="1">
                  Kto tworzy Estats.
                </h2>
              </div>
              <div className="abgr" data-rv="1">
                <p>
                  Estats tworzy i utrzymuje Kult Technology sp. z o.o. z siedzibą w Białymstoku.
                </p>
                <div className="abgb">
                  <a className="abbs" href={`mailto:${COMPANY.email}`}>
                    Napisz do nas
                  </a>
                  <Link className="abbs abbg" to="/waitlista">
                    Dołącz do waitlisty
                  </Link>
                </div>
              </div>
            </div>
            <div className="abgc">
              <Link className="abgk" data-rv="1" to="/bezpieczenstwo">
                <i className="abgi">
                  <IconShieldCheck width="20" height="20" strokeWidth="1.7" aria-hidden="true" />
                </i>
                <em>
                  <IconArrowUpRight width="18" height="18" aria-hidden="true" />
                </em>
                <b>Bezpieczeństwo</b>
                <span>Jak chronimy dane i kto ma do nich dostęp.</span>
              </Link>
              <a className="abgk abd1" data-rv="1" href="https://help.estats.pl">
                <i className="abgi">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
                    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    <path d="M15 15l3.35 3.35" />
                    <path d="M9 15l-3.35 3.35" />
                    <path d="M5.65 5.65l3.35 3.35" />
                    <path d="M18.35 5.65l-3.35 3.35" />
                  </svg>
                </i>
                <em>
                  <IconArrowUpRight width="18" height="18" aria-hidden="true" />
                </em>
                <b>Centrum pomocy</b>
                <span>Poradniki i filmy o pracy w Estats.</span>
              </a>
              <a className="abgk abd2" data-rv="1" href={FEEDBACK_URL}>
                <i className="abgi">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" />
                    <path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" />
                    <path d="M9.7 17l4.6 0" />
                  </svg>
                </i>
                <em>
                  <IconArrowUpRight width="18" height="18" aria-hidden="true" />
                </em>
                <b>Zgłoś pomysł</b>
                <span>Pomysły użytkowników trafiają do naszego centrum opinii.</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
