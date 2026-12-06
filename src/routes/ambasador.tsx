import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";

import { useStageScale } from "../components/home/use-scroll-scenes";
import {
  IconAdjustments,
  IconBook,
  IconBriefcase,
  IconBuildingBank,
  IconCheck,
  IconCopy,
  IconFilePdf,
  IconHome,
  IconLink,
  IconLock,
  IconMenu,
  IconMessage,
  IconPresentation,
  IconQrcode,
  IconSearch,
  IconUserCircle,
  IconUserPlus,
  IconUsers,
  IconX,
} from "../components/icons";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useAutoAdvance } from "../hooks/use-auto-advance";
import { useReveal } from "../hooks/use-reveal";
import { AMBASSADOR_CHANNELS, type AmbassadorChannel } from "../lib/ambassador";
import { applyToAmbassadorProgram } from "../lib/api/ambassador.functions";
import { pageHead } from "../lib/seo";
import { AMBASSADOR_RULES_URL, AMBASSADOR_URL, CONTACT_URL } from "../lib/site";
import { flag, inView } from "../lib/ui";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/ambasador.css?url";

export const Route = createFileRoute("/ambasador")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/ambasador",
      title: "Estats | Program ambasadorów",
      description:
        "Polecaj Estats i zarabiaj na poleceniach. Za każde konto założone z Twojego linku dostajesz prowizję, a przelew przychodzi co miesiąc. Zostań ambasadorem.",
      crumb: "Program ambasadorów",
      stylesheet: pageCss,
    }),
  component: AmbassadorPage,
});

// A block's place in a row: the row's blocks rise one after another (on a phone, all at once)
const delay = (i: number) => ({ "--d": i }) as CSSProperties;

// The page, laid out as ClickUp's affiliates page: the offer, the terms, how it works, the ambassador
// app, who it is for, the guidelines, the questions and the application
function AmbassadorPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  return (
    <div className="es am" ref={rootRef}>
      <SiteNav />
      <main>
        <Hero />
        <Terms />
        <Steps />
        <AppPreview />
        <Audiences />
        <Guidelines />
        <Questions />
        <Application />
      </main>
      <SiteFooter />
    </div>
  );
}

// A commission's status, or a transfer's, as the ambassador app shows it
function Pill({
  tone,
  check,
  children,
}: {
  tone: "b" | "w" | "s" | "n";
  check?: boolean;
  children: ReactNode;
}) {
  return (
    <span className={`ampl ampl-${tone}${check ? " ampl-c" : ""}`}>
      {check && <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />}
      {children}
    </span>
  );
}

// A QR code as the app draws one for a link - a picture of one, not a working code
const QR =
  "M0 0h7v1h-7zM8 0h2v1h-2zM11 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h2v1h-2zM11 1h2v1h-2zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h3v1h-3zM12 2h1v1h-1zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM11 4h2v1h-2zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM11 5h1v1h-1zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h7v1h-7zM9 7h1v1h-1zM11 7h2v1h-2zM0 8h1v1h-1zM2 8h2v1h-2zM5 8h3v1h-3zM10 8h1v1h-1zM15 8h1v1h-1zM17 8h2v1h-2zM20 8h1v1h-1zM1 9h1v1h-1zM7 9h1v1h-1zM11 9h1v1h-1zM16 9h1v1h-1zM0 10h2v1h-2zM3 10h6v1h-6zM10 10h3v1h-3zM14 10h2v1h-2zM20 10h1v1h-1zM0 11h2v1h-2zM4 11h2v1h-2zM7 11h2v1h-2zM11 11h4v1h-4zM0 12h1v1h-1zM5 12h4v1h-4zM10 12h11v1h-11zM10 13h5v1h-5zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM8 14h2v1h-2zM11 14h2v1h-2zM14 14h5v1h-5zM0 15h1v1h-1zM6 15h1v1h-1zM9 15h3v1h-3zM14 15h1v1h-1zM18 15h1v1h-1zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h1v1h-1zM12 16h3v1h-3zM16 16h1v1h-1zM18 16h2v1h-2zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM10 17h5v1h-5zM18 17h1v1h-1zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM14 18h7v1h-7zM0 19h1v1h-1zM6 19h1v1h-1zM10 19h3v1h-3zM15 19h1v1h-1zM19 19h1v1h-1zM0 20h7v1h-7zM8 20h2v1h-2zM14 20h1v1h-1zM17 20h4v1h-4z";

function QrCode() {
  return (
    <svg viewBox="0 0 21 21" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#0a0a0a" d={QR} />
    </svg>
  );
}

/* ---------- 1. hero ---------- */

// From the link down to the three accounts it brought
const WIRES = [
  "M270 210V244Q270 260 254 260H116Q100 260 100 276V310",
  "M270 210V310",
  "M270 210V244Q270 260 286 260H424Q440 260 440 276V310",
];

const HERO_ACCOUNTS = [
  { photo: "/img/avatars/marta.jpg", day: "dziś", link: "z linku Webinar", status: "hold" },
  { photo: "/img/avatars/karolina.jpg", day: "30 paź", link: "z linku Instagram", status: "due" },
  { photo: "/img/avatars/pawel.jpg", day: "2 paź", link: "z linku głównego", status: "paid" },
] as const;

// The offer on the left; on the right the referral link, copied and running down to the accounts it
// brings, each lit as it arrives - a CSS loop held while the hero is off screen
function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  useStageScale(stageRef);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="amh" ref={heroRef} data-go={flag(onScreen)}>
      <div className="w amhw">
        <div className="amht">
          <h1 className="amh1">
            <span className="hfade">Polecaj Estats. Zarabiaj na poleceniach.</span>
          </h1>
          <p className="amhs">
            Udostępniaj swój link flipperom, inwestorom i&nbsp;klientom. Za każde konto założone
            z&nbsp;Twojego linku dostajesz prowizję.
          </p>
          <div className="amhb">
            <a className="btn" href="#zgloszenie">
              Zgłoś się do programu
            </a>
            <a className="btn btn-g" href="#jak-to-dziala">
              Jak to działa
            </a>
          </div>
          <p className="amhn">
            Masz już konto ambasadora? <a href={AMBASSADOR_URL}>Zaloguj się</a>
          </p>
        </div>
        <div className="amhv" ref={stageRef} aria-hidden="true">
          <div className="amst">
            <div className="amdots" />
            <svg className="amwire" viewBox="0 0 540 510">
              {WIRES.map((d) => (
                <path key={d} className="wl" d={d} />
              ))}
              <path className="wl" d="M95 305l5 5l5 -5M265 305l5 5l5 -5M435 305l5 5l5 -5" />
              {WIRES.map((d) => (
                <path key={`pulse-${d}`} className="wp" pathLength={100} d={d} />
              ))}
            </svg>
            <div className="amcard amlk">
              <div className="amlkh">
                <img className="ammk" src="/img/brand/mark.svg" alt="" width="22" height="22" />
                Twój link polecający
                <span className="amlbl">Link główny</span>
              </div>
              <div className="amurl">
                <span className="amu">
                  app.estats.pl/signup?ref=<b>anna-nowak</b>
                </span>
                <span className="amcopy">
                  <span className="c1">
                    <IconCopy width="14" height="14" />
                    Kopiuj link
                  </span>
                  <span className="c2">
                    <IconCheck width="14" height="14" strokeWidth="2.4" />
                    Skopiowano
                  </span>
                </span>
              </div>
              <div className="amlkf">
                <span>Rejestracje z Twojego linku</span>
                <b className="num">14</b>
              </div>
            </div>
            {HERO_ACCOUNTS.map((account, i) => (
              <div key={account.photo} className={`amcard amac amac${i + 1}`}>
                <div className="amach">
                  <img className="amav" src={account.photo} alt="" width="36" height="36" />
                  <span className="amlbl">{account.day}</span>
                </div>
                <b>Konto założone</b>
                <small>{account.link}</small>
                {account.status === "hold" && <Pill tone="b">W karencji</Pill>}
                {account.status === "due" && <Pill tone="w">Do wypłaty</Pill>}
                {account.status === "paid" && (
                  <Pill tone="s" check>
                    Wypłacone
                  </Pill>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. wynagrodzenie ---------- */

const TERMS = [
  {
    label: "Prowizja",
    value: "Za konto",
    text: "Za każde konto Estats założone z Twojego linku.",
  },
  {
    label: "Karencja",
    value: "14 dni",
    text: "Tyle czeka naliczona prowizja. Potem przechodzi do wypłaty.",
  },
  {
    label: "Przelew",
    value: "Do 10. dnia",
    text: "Co miesiąc, na numer konta podany w Estats Ambassador.",
  },
  {
    label: "Stawka",
    value: "Z góry",
    text: "Ustala ją zespół Estats. Poznasz ją w zaproszeniu, zanim dołączysz.",
  },
];

// The terms in four columns, as the home page sets out its plans
function Terms() {
  return (
    <section className="ams" id="wynagrodzenie">
      <div className="w">
        <div className="amhd" data-rv="1">
          <span className="eb">Wynagrodzenie</span>
          <h2 className="h2">
            <span className="hfade">Bez skomplikowanych warunków. Liczy się założone konto.</span>
          </h2>
          <p className="sub">
            Konta założone z&nbsp;Twojego linku są przypisane do Ciebie. Każdą prowizję i&nbsp;każdy
            przelew widzisz w&nbsp;aplikacji Estats Ambassador.
          </p>
        </div>
        <div className="amtr">
          {TERMS.map((term, i) => (
            <div key={term.label} className="amtc" data-rv="1" style={delay(i)}>
              <span className="eb">{term.label}</span>
              <b>{term.value}</b>
              <p>{term.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. jak to działa ---------- */

const LINKS = [
  { name: "Link główny", code: "anna-nowak", registrations: 9 },
  { name: "Instagram", code: "anna-instagram", registrations: 3 },
  { name: "Webinar", code: "anna-webinar", registrations: 2 },
];

// The three steps from the programme's rules, each beside a piece of the ambassador app
function Steps() {
  return (
    <section className="ams" id="jak-to-dziala">
      <div className="w">
        <div className="amhd" data-rv="1">
          <span className="eb">Jak to działa</span>
          <h2 className="h2">
            <span className="hfade">Od rejestracji do przelewu. W&nbsp;trzech krokach.</span>
          </h2>
        </div>
        <div className="amj3">
          <article className="amjc" data-rv="1" style={delay(0)}>
            <div className="amjv" aria-hidden="true">
              <div className="amdots" />
              <div className="amcard ammini">
                <div className="ammh">
                  <span>Moje linki</span>
                  <em>3</em>
                </div>
                {LINKS.map((link, i) => (
                  <div key={link.code} className="amrow">
                    <i>
                      <IconLink width="14" height="14" />
                    </i>
                    <span>
                      <b>{link.name}</b>
                      <small>
                        ?ref=<u>{link.code}</u>
                      </small>
                    </span>
                    {i === 0 ? (
                      <span className="amib on">
                        <IconCheck width="13" height="13" strokeWidth="2.4" />
                        Skopiowano
                      </span>
                    ) : (
                      <span className="amib">
                        {i === 1 ? (
                          <IconCopy width="13" height="13" />
                        ) : (
                          <IconQrcode width="13" height="13" />
                        )}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="amjt">
              <span className="amjn">01</span>
              <h3>Udostępniasz swój link</h3>
              <p>
                Każdy link ma Twój kod polecenia. Możesz mieć osobny link dla każdego miejsca, w
                którym polecasz Estats - także jako kod QR.
              </p>
            </div>
          </article>
          <article className="amjc" data-rv="1" style={delay(1)}>
            <div className="amjv" aria-hidden="true">
              <div className="amdots" />
              <div className="amcard ammini">
                <div className="ammh">
                  <span>Polecone konta</span>
                  <em>14</em>
                </div>
                <div className="amrow new">
                  <i>
                    <IconUserCircle width="14" height="14" />
                  </i>
                  <span>
                    <b>Konto #48213901</b>
                    <small>Webinar · dziś</small>
                  </span>
                  <Pill tone="b">W karencji</Pill>
                </div>
                <div className="amrow">
                  <i>
                    <IconUserCircle width="14" height="14" />
                  </i>
                  <span>
                    <b>Konto #52190447</b>
                    <small>Instagram · 6 lis</small>
                  </span>
                  <Pill tone="b">W karencji</Pill>
                </div>
                <div className="amrow">
                  <i>
                    <IconUserCircle width="14" height="14" />
                  </i>
                  <span>
                    <b>Konto #61734820</b>
                    <small>Link główny · 30 paź</small>
                  </span>
                  <Pill tone="w">Do wypłaty</Pill>
                </div>
              </div>
            </div>
            <div className="amjt">
              <span className="amjn">02</span>
              <h3>Ktoś zakłada konto w&nbsp;Estats</h3>
              <p>
                Konto zostaje przypisane do Ciebie, a prowizja jest naliczana od razu. W Estats
                Ambassador widzisz je pod identyfikatorem konta.
              </p>
            </div>
          </article>
          <article className="amjc" data-rv="1" style={delay(2)}>
            <div className="amjv" aria-hidden="true">
              <div className="amdots" />
              <div className="amcard ammini">
                <div className="ammh">
                  <span>Konto #52190447</span>
                  <em>6 lis</em>
                </div>
                <div className="amcs">
                  <Pill tone="b">W karencji</Pill>
                  <div className="amhold">
                    <span className="ambar">
                      <i style={{ width: "64%" }} />
                    </span>
                    <span className="amterm">jeszcze 5 dni · do 20 lis</span>
                  </div>
                </div>
                <div className="amxfer">
                  <i>
                    <IconBuildingBank width="15" height="15" />
                  </i>
                  <span>
                    <b>Przelew do&nbsp;10&nbsp;gru</b>
                    <small>na konto •••• 4822</small>
                  </span>
                  <Pill tone="n">Zaplanowany</Pill>
                </div>
              </div>
            </div>
            <div className="amjt">
              <span className="amjn">03</span>
              <h3>Po karencji przychodzi przelew</h3>
              <p>
                Prowizja czeka 14 dni, potem przechodzi do wypłaty. Przelew wychodzi do 10. dnia
                każdego miesiąca.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. estats ambassador ---------- */

const VIEWS = [
  { id: "o", label: "Przegląd" },
  { id: "l", label: "Moje linki" },
  { id: "a", label: "Polecone konta" },
] as const;

const ACTIVITY = [
  {
    icon: "account",
    title: "Nowa rejestracja - konto #48213901",
    sub: "Link: Webinar",
    day: "15 lis",
  },
  {
    icon: "account",
    title: "Nowa rejestracja - konto #52190447",
    sub: "Link: Instagram",
    day: "6 lis",
  },
  { icon: "transfer", title: "Przelew wysłany", sub: "na konto •••• 4822", day: "10 lis" },
  { icon: "link", title: "Utworzono link „Webinar”", sub: "Anna Nowak", day: "3 lis" },
] as const;

const TRANSFERS = [
  { title: "Przelew do 10 gru", month: "listopad 2026", paid: false },
  { title: "Przelew z 10 lis", month: "październik 2026", paid: true },
  { title: "Przelew z 10 paź", month: "wrzesień 2026", paid: true },
  { title: "Przelew z 10 wrz", month: "sierpień 2026", paid: true },
];

const ACCOUNTS = [
  {
    id: "48213901",
    link: "Webinar",
    day: "15 lis",
    state: "hold",
    hold: 0,
    term: "jeszcze 14 dni · do 29 lis",
  },
  {
    id: "52190447",
    link: "Instagram",
    day: "6 lis",
    state: "hold",
    hold: 64,
    term: "jeszcze 5 dni · do 20 lis",
  },
  {
    id: "61734820",
    link: "Link główny",
    day: "30 paź",
    state: "due",
    hold: 0,
    term: "w przelewie do 10 gru",
  },
  {
    id: "39021756",
    link: "Instagram",
    day: "2 paź",
    state: "paid",
    hold: 0,
    term: "przelew z 10 lis",
  },
  {
    id: "27760318",
    link: "Link główny",
    day: "21 wrz",
    state: "paid",
    hold: 0,
    term: "przelew z 10 paź",
  },
] as const;

// The ambassador app's three views in a window, walked by tabs: by themselves every 6 s while on
// screen, held for 20 s after a pick. The views share one cell, so the window never changes height.
function AppPreview() {
  const winRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [index, pick] = useAutoAdvance({
    count: VIEWS.length,
    duration: 6000,
    active: () => inView(winRef.current, 0.9),
    resumeAfter: 20000,
    onProgress: (p) => tabsRef.current?.style.setProperty("--vp", p.toFixed(3)),
  });

  return (
    <section className="ams" id="aplikacja">
      <div className="w">
        <div className="amhd" data-rv="1">
          <span className="eb">Estats Ambassador</span>
          <h2 className="h2">
            <span className="hfade">
              Wszystko w&nbsp;jednym miejscu. Linki, konta i&nbsp;przelewy.
            </span>
          </h2>
          <p className="sub">
            Na ambassador.estats.pl masz swoje linki, konta z nich założone i status każdej prowizji
            - w karencji, do wypłaty albo wypłaconej.
          </p>
        </div>
        <div
          className="amtabs"
          role="group"
          aria-label="Widoki aplikacji Estats Ambassador"
          ref={tabsRef}
          data-rv="1"
        >
          {VIEWS.map((view, i) => (
            <button
              key={view.id}
              type="button"
              className="amtab"
              data-on={flag(i === index)}
              aria-pressed={i === index}
              onClick={() => pick(i)}
            >
              <span className="amdial" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <circle className="tr" cx="10" cy="10" r="8" />
                  <circle className="fl" cx="10" cy="10" r="8" />
                </svg>
              </span>
              {view.label}
            </button>
          ))}
        </div>
        <div
          className="amwin"
          data-view={VIEWS[index].id}
          ref={winRef}
          data-rv="1"
          aria-hidden="true"
        >
          <div className="amwb">
            <i />
            <i />
            <i />
            <span>
              <IconLock width="12" height="12" strokeWidth="2" />
              ambassador.estats.pl
            </span>
          </div>
          <div className="amapp">
            <div className="amah">
              <span>
                <img className="ammk" src="/img/brand/mark.svg" alt="" width="24" height="24" />
                Estats Ambassador
              </span>
              <div>
                <span className="ammenu">
                  <IconMenu width="14" height="14" />
                  Menu
                </span>
                <span className="amme">AN</span>
              </div>
            </div>
            <div className="amab">
              <div className="amside">
                <b>Polecenia</b>
                <div className="amnav">
                  <span className="amnv amnv-o">
                    <IconHome width="16" height="16" strokeWidth="2" />
                    Przegląd
                  </span>
                  <span className="amnv amnv-l">
                    <IconLink width="16" height="16" />
                    Moje linki<em>3</em>
                  </span>
                  <span className="amnv amnv-a">
                    <IconUsers width="16" height="16" strokeWidth="2" />
                    Polecone konta<em>14</em>
                  </span>
                </div>
                <div className="amsep" />
                <div className="amnav">
                  <span className="amnv">
                    <IconBook width="16" height="16" />
                    Zasady programu
                  </span>
                  <span className="amnv">
                    <IconAdjustments width="16" height="16" />
                    Ustawienia
                  </span>
                </div>
              </div>
              <div className="ammain">
                <OverviewView />
                <LinksView />
                <AccountsView />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OverviewView() {
  return (
    <div className="amv amv-o">
      <span className="amcr">Polecenia / Przegląd</span>
      <h3 className="amvt">Dzień dobry, Anna</h3>
      <p className="amvl">
        Twoje linki przyniosły <b>14 rejestracji</b>.
      </p>
      <div className="amlb">
        <span>
          <small>Twój link polecający</small>
          <b>
            app.estats.pl/signup?ref=<u>anna-nowak</u>
          </b>
        </span>
        <span className="ambt">
          <IconCopy width="14" height="14" />
          Kopiuj link
        </span>
        <span className="ambt ambt-g">Wszystkie linki</span>
      </div>
      <div className="amfig">
        <div className="amfg">
          <small>Rejestracje</small>
          <b>14</b>
          <span>3 w listopadzie</span>
        </div>
        <div className="amfg">
          <small>Najbliższy przelew</small>
          <b>do 10 gru</b>
          <span>na konto •••• 4822</span>
        </div>
      </div>
      <div className="amcols">
        <div className="amsh">
          <b>Ostatnia aktywność</b>
          {ACTIVITY.map((line) => (
            <div key={line.title} className="amev">
              <i>
                {line.icon === "account" && <IconUserPlus width="15" height="15" />}
                {line.icon === "transfer" && <IconBuildingBank width="15" height="15" />}
                {line.icon === "link" && <IconLink width="15" height="15" />}
              </i>
              <span>
                <b>{line.title}</b>
                <small>{line.sub}</small>
              </span>
              <time>{line.day}</time>
            </div>
          ))}
        </div>
        <div className="amsh">
          <b>Wypłaty</b>
          {TRANSFERS.map((transfer) => (
            <div key={transfer.title} className="amev">
              <span>
                <b>{transfer.title}</b>
                <small>{transfer.month}</small>
              </span>
              {transfer.paid ? (
                <Pill tone="s" check>
                  Wypłacony
                </Pill>
              ) : (
                <Pill tone="n">Zaplanowany</Pill>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LinksView() {
  return (
    <div className="amv amv-l">
      <span className="amcr">Polecenia / Moje linki</span>
      <h3 className="amvt">Moje linki</h3>
      <div className="amtool">
        <span className="amseg2">
          <span className="on">
            Aktywne <em>3</em>
          </span>
          <span>
            Wyłączone <em>0</em>
          </span>
        </span>
        <span className="amsrch">
          <IconSearch width="14" height="14" strokeWidth="2" />
          Szukaj linku
        </span>
      </div>
      <div className="amtb amtl">
        <div className="amtrw amth">
          <span>Nazwa</span>
          <span>Link</span>
          <span>Rejestracje</span>
          <span />
        </div>
        {LINKS.map((link, i) => (
          <div key={link.code} className="amtrw">
            <b>{link.name}</b>
            <span>
              app.estats.pl/signup?ref=<u>{link.code}</u>
            </span>
            <span className="num">{link.registrations}</span>
            <span className="amact">
              <span className="amib">
                <IconCopy width="13" height="13" />
              </span>
              <span className={i === LINKS.length - 1 ? "amib on" : "amib"}>
                <IconQrcode width="13" height="13" />
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="amqr">
        <b>Kod QR</b>
        <small>Webinar · anna-webinar</small>
        <QrCode />
        <span>
          <i>Mały</i>
          <i className="on">Średni</i>
          <i>Duży</i>
        </span>
      </div>
    </div>
  );
}

function AccountsView() {
  return (
    <div className="amv amv-a">
      <span className="amcr">Polecenia / Polecone konta</span>
      <h3 className="amvt">Polecone konta</h3>
      <div className="amtool">
        <span className="amseg2">
          <span className="on">
            Wszystkie <em>14</em>
          </span>
          <span>
            W karencji <em>2</em>
          </span>
          <span>
            Do wypłaty <em>1</em>
          </span>
          <span>
            Wypłacone <em>11</em>
          </span>
        </span>
      </div>
      <div className="amtb amta">
        <div className="amtrw amth">
          <span>Konto</span>
          <span>Link</span>
          <span>Data</span>
          <span>Status</span>
        </div>
        {ACCOUNTS.map((account) => (
          <div key={account.id} className="amtrw">
            <b>Konto #{account.id}</b>
            <span>{account.link}</span>
            <span>{account.day}</span>
            <span className="amcst">
              {account.state === "hold" && <Pill tone="b">W karencji</Pill>}
              {account.state === "due" && <Pill tone="w">Do wypłaty</Pill>}
              {account.state === "paid" && (
                <Pill tone="s" check>
                  Wypłacone
                </Pill>
              )}
              {account.state === "hold" ? (
                <span className="amhold">
                  <span className="ambar">
                    <i style={{ width: `${account.hold}%` }} />
                  </span>
                  <span className="amterm">{account.term}</span>
                </span>
              ) : (
                <span className="amterm">{account.term}</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 5. dla kogo ---------- */

// Three kinds of people who know flippers, each with its own way of sharing the link
function Audiences() {
  return (
    <section className="ams" id="dla-kogo">
      <div className="w">
        <div className="amhd" data-rv="1">
          <span className="eb">Dla kogo</span>
          <h2 className="h2">
            <span className="hfade">
              Rozmawiasz z&nbsp;flipperami? Ten program jest dla Ciebie.
            </span>
          </h2>
          <p className="sub">
            Szkolisz, flipujesz albo obsługujesz flipy - polecasz Estats tam, gdzie już rozmawiasz o
            nieruchomościach.
          </p>
        </div>
        <div className="amd3">
          <article className="amjc" data-rv="1" style={delay(0)}>
            <div className="amjv" aria-hidden="true">
              <div className="amdots" />
              <div className="amslide">
                <span className="amlbl">Webinar</span>
                <b>Jak prowadzić kilka flipów naraz</b>
                <img
                  className="amcam"
                  src="/img/avatars/anna.jpg"
                  alt=""
                  width="46"
                  height="46"
                  loading="lazy"
                  decoding="async"
                />
                <span className="amqrb">
                  <QrCode />
                  Załóż konto
                </span>
              </div>
            </div>
            <div className="amjt">
              <h3>
                <i>
                  <IconPresentation width="16" height="16" />
                </i>
                Szkoleniowcy i&nbsp;twórcy
              </h3>
              <p>
                Kursy, webinary, kanały i podcasty o flipach. Link dodasz pod filmem albo w opisie
                kursu, a kod QR - na slajd.
              </p>
              <div className="amtags">
                <span>Opis kursu</span>
                <span>Slajd z kodem QR</span>
                <span>Link pod filmem</span>
              </div>
            </div>
          </article>
          <article className="amjc" data-rv="1" style={delay(1)}>
            <div className="amjv" aria-hidden="true">
              <div className="amdots" />
              <div className="amchat">
                <div className="ammsg">
                  <img
                    src="/img/avatars/piotr.jpg"
                    alt=""
                    width="26"
                    height="26"
                    loading="lazy"
                    decoding="async"
                  />
                  <p>Jak ogarniasz budżety remontów? Ja już nie nadążam z excelami.</p>
                </div>
                <div className="ammsg out">
                  <p>
                    Mam wszystko w Estats. Załóż konto z mojego linku:
                    <u>
                      app.estats.pl/signup
                      <wbr />
                      ?ref=anna-nowak
                    </u>
                    <span className="ampv">
                      <img src="/img/brand/mark.svg" alt="" width="22" height="22" />
                      <span>
                        <b>Estats</b>
                        Cały biznes nieruchomości w jednym miejscu
                      </span>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="amjt">
              <h3>
                <i>
                  <IconMessage width="16" height="16" />
                </i>
                Flipperzy i&nbsp;inwestorzy
              </h3>
              <p>
                Znasz ludzi z branży i wiesz, jak pracują. Wystarczy jedna wiadomość z Twoim
                linkiem.
              </p>
              <div className="amtags">
                <span>Wiadomość</span>
                <span>Grupa na Facebooku</span>
                <span>Spotkanie branżowe</span>
              </div>
            </div>
          </article>
          <article className="amjc" data-rv="1" style={delay(2)}>
            <div className="amjv" aria-hidden="true">
              <div className="amdots" />
              <div className="amcard ammini">
                <div className="ammh">
                  <span>Dane do wypłaty</span>
                </div>
                <div className="amseg">
                  <span>Osoba prywatna</span>
                  <span className="on">Firma</span>
                </div>
                <div className="amkv">
                  <small>Nazwa firmy</small>
                  <b>Nowak Invest</b>
                </div>
                <div className="amfile">
                  <IconFilePdf width="16" height="16" />
                  <span>FV 11_2026.pdf</span>
                  <Pill tone="b">Wgrana</Pill>
                </div>
              </div>
            </div>
            <div className="amjt">
              <h3>
                <i>
                  <IconBriefcase width="16" height="16" />
                </i>
                Firmy wokół flipów
              </h3>
              <p>
                Ekipy remontowe, home staging, pośrednicy, doradcy kredytowi i księgowi. Polecasz
                Estats klientom, a rozliczasz się fakturą.
              </p>
              <div className="amtags">
                <span>Rozmowa z klientem</span>
                <span>Wizytówka z kodem QR</span>
                <span>Stopka e-maila</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. zasady polecania ---------- */

const DO = [
  <>
    Polecaj Estats tam, gdzie mówisz o nieruchomościach: na szkoleniach, w mediach społecznościowych
    i w rozmowach z klientami.
  </>,
  <>Używaj osobnych linków dla różnych miejsc - zobaczysz, które przynoszą konta.</>,
  <>
    Mów o Estats zgodnie z prawdą. Logo i materiały znajdziesz na stronie{" "}
    <Link to="/marka">Marka</Link>.
  </>,
];

const DONT = [
  "Nie wysyłaj spamu ani wiadomości do osób, które o nie nie prosiły.",
  "Nie kupuj reklam na nazwę Estats i nie podawaj się za zespół Estats.",
  "Nie zakładaj kont z własnego linku - dla siebie ani dla swojej firmy.",
  "Nie obiecuj w imieniu Estats rabatów ani funkcjonalności, których nie ma.",
];

// What to do and what not to, as ClickUp's guidelines for its affiliates
function Guidelines() {
  return (
    <section className="ams" id="zasady">
      <div className="w">
        <div className="amhd" data-rv="1">
          <span className="eb">Zasady polecania</span>
          <h2 className="h2">
            <span className="hfade">Polecaj uczciwie. Wtedy to działa.</span>
          </h2>
        </div>
        <div className="amz2">
          <div className="amzc amzy" data-rv="1" style={delay(0)}>
            <h3>
              <i>
                <IconCheck width="16" height="16" strokeWidth="2.6" aria-hidden="true" />
              </i>
              Rób tak
            </h3>
            <ul>
              {DO.map((item, i) => (
                <li key={i}>
                  <IconCheck width="18" height="18" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="amzc amzn" data-rv="1" style={delay(1)}>
            <h3>
              <i>
                <IconX width="16" height="16" strokeWidth="2.6" aria-hidden="true" />
              </i>
              Tego nie rób
            </h3>
            <ul>
              {DONT.map((item) => (
                <li key={item}>
                  <IconX width="18" height="18" strokeWidth="2.4" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="amfoot" data-rv="1">
          Pełne zasady programu przeczytasz przed dołączeniem:{" "}
          <a href={AMBASSADOR_RULES_URL}>Zasady programu</a>
        </p>
      </div>
    </section>
  );
}

/* ---------- 7. pytania ---------- */

const QUESTIONS = [
  {
    q: "Jak dołączyć do programu?",
    a: "Wyślij zgłoszenie na tej stronie. Odpowiemy e-mailem, a jeśli zaprosimy Cię do programu, dostaniesz link do założenia konta ambasadora.",
  },
  {
    q: "Ile wynosi prowizja?",
    a: "Stawkę ustala zespół Estats. Zobaczysz ją w zaproszeniu i w zasadach programu, zanim założysz konto - a potem w aplikacji Estats Ambassador.",
  },
  {
    q: "Kiedy konto jest przypisane do mnie?",
    a: "Gdy zostanie założone z Twojego linku - z Twoim kodem polecenia w adresie. Konto założone bez kodu nie jest przypisywane nikomu.",
  },
  {
    q: "Kiedy dostanę pieniądze?",
    a: "Naliczona prowizja czeka 14 dni karencji, potem przechodzi do wypłaty. Przelew wychodzi do 10. dnia miesiąca na numer konta podany w Estats Ambassador.",
  },
  {
    q: "Rozliczam się jako firma - co z fakturą?",
    a: "Na każdy przelew wystawiasz Estats fakturę na jego kwotę i wgrywasz ją w PDF w Estats Ambassador, przy zaplanowanym przelewie. Przelew zostanie wysłany, gdy nasz zespół ją sprawdzi.",
  },
  {
    q: "Gdzie zobaczę swoje polecenia?",
    a: "W aplikacji Estats Ambassador na ambassador.estats.pl: Twoje linki, konta z nich założone i status każdej prowizji.",
  },
];

// The answers in cards, three to a row of even height, with the way to ask anything else under them
function Questions() {
  return (
    <section className="ams" id="pytania">
      <div className="w">
        <div className="amhd" data-rv="1">
          <span className="eb">Pytania</span>
          <h2 className="h2">Najczęstsze pytania</h2>
        </div>
        <div className="amfq">
          {QUESTIONS.map((item, i) => (
            <div key={item.q} className="amfc" data-rv="1" style={delay(i % 3)}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
        <p className="amfoot" data-rv="1">
          Masz inne pytanie? Napisz do nas przez <a href={CONTACT_URL}>formularz kontaktowy</a> -
          odpowiedź przyjdzie e-mailem.
        </p>
      </div>
    </section>
  );
}

/* ---------- 8. zgłoszenie ---------- */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Problem = "" | "name" | "email" | "channels" | "consent" | "server";

// The application: it goes to the team by e-mail, and the team answers and invites. Once it is sent,
// the answer takes the form's place in the same cell, so the card keeps its height.
function Application() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [channels, setChannels] = useState<AmbassadorChannel[]>([]);
  const [link, setLink] = useState("");
  const [about, setAbout] = useState("");
  const [consent, setConsent] = useState(false);
  const [problem, setProblem] = useState<Problem>("");
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState("");

  const toggle = (channel: AmbassadorChannel) => {
    setChannels((picked) =>
      picked.includes(channel) ? picked.filter((c) => c !== channel) : [...picked, channel],
    );
    if (problem === "channels") setProblem("");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const address = email.trim();
    if (!name.trim()) {
      setProblem("name");
      nameRef.current?.focus();
      return;
    }
    if (!EMAIL_PATTERN.test(address)) {
      setProblem("email");
      emailRef.current?.focus();
      return;
    }
    if (!channels.length) {
      setProblem("channels");
      return;
    }
    if (!consent) {
      setProblem("consent");
      return;
    }

    setSending(true);
    setProblem("");
    try {
      await applyToAmbassadorProgram({
        data: {
          name: name.trim(),
          email: address,
          channels: AMBASSADOR_CHANNELS.filter((c) => channels.includes(c)),
          link: link.trim(),
          about: about.trim(),
          consent: true,
        },
      });
      setSentTo(address);
    } catch {
      setProblem("server");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="ams" id="zgloszenie">
      <div className="w">
        <div className="amgp" data-rv="1">
          <div className="amdots" />
          <div className="amgl">
            <span className="eb">Zgłoszenie</span>
            <h2 className="h2">
              <span className="hfade">Chcesz polecać Estats? Zgłoś się.</span>
            </h2>
            <p className="sub">
              Do programu dołącza się z&nbsp;zaproszenia. Przeczytamy zgłoszenie i&nbsp;odpowiemy
              e&#8209;mailem.
            </p>
            <ol className="amsteps">
              <li className="amstep">
                <span className="amrail">
                  <b>1</b>
                  <i />
                </span>
                <span>
                  <strong>Wysyłasz zgłoszenie</strong>
                  <small>Kilka pytań o to, gdzie polecisz Estats.</small>
                </span>
              </li>
              <li className="amstep">
                <span className="amrail">
                  <b>2</b>
                  <i />
                </span>
                <span>
                  <strong>Zespół Estats odpowiada</strong>
                  <small>Odpowiedź przyjdzie na Twój adres e&#8209;mail.</small>
                </span>
              </li>
              <li className="amstep">
                <span className="amrail">
                  <b>3</b>
                </span>
                <span>
                  <strong>Zakładasz konto ambasadora</strong>
                  <small>
                    Z linku w zaproszeniu, ważnego 7 dni - i od razu dostajesz swój link.
                  </small>
                </span>
              </li>
            </ol>
          </div>
          <div className="amform" data-sent={flag(!!sentTo)}>
            <form aria-label="Zgłoszenie do programu ambasadorów" noValidate onSubmit={submit}>
              <label className="amfl" htmlFor="am-name">
                Imię i nazwisko <i>*</i>
              </label>
              <input
                className="amin"
                id="am-name"
                type="text"
                autoComplete="name"
                placeholder="Anna Nowak"
                maxLength={120}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (problem === "name") setProblem("");
                }}
                aria-invalid={problem === "name"}
                data-bad={flag(problem === "name")}
                ref={nameRef}
              />
              <p className="amer" data-on={flag(problem === "name")} role="alert">
                Podaj imię i nazwisko.
              </p>
              <label className="amfl" htmlFor="am-mail">
                Adres e-mail <i>*</i>
              </label>
              <input
                className="amin"
                id="am-mail"
                type="email"
                autoComplete="email"
                placeholder="anna@firma.pl"
                maxLength={254}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (problem === "email") setProblem("");
                }}
                aria-invalid={problem === "email"}
                data-bad={flag(problem === "email")}
                ref={emailRef}
              />
              <p className="amer" data-on={flag(problem === "email")} role="alert">
                Podaj poprawny adres e-mail.
              </p>
              <span className="amfl" id="am-where">
                Gdzie polecisz Estats? <i>*</i>
              </span>
              <div className="amchips" role="group" aria-labelledby="am-where">
                {AMBASSADOR_CHANNELS.map((channel) => (
                  <label
                    key={channel}
                    className="amchip"
                    data-on={flag(channels.includes(channel))}
                  >
                    <input
                      type="checkbox"
                      checked={channels.includes(channel)}
                      onChange={() => toggle(channel)}
                    />
                    {channel}
                  </label>
                ))}
              </div>
              <p className="amer" data-on={flag(problem === "channels")} role="alert">
                Wybierz, gdzie polecisz Estats.
              </p>
              <label className="amfl" htmlFor="am-link">
                Link do profilu lub strony <em>(opcjonalnie)</em>
              </label>
              <input
                className="amin"
                id="am-link"
                type="url"
                inputMode="url"
                autoComplete="url"
                placeholder="https://"
                maxLength={300}
                value={link}
                onChange={(e) => setLink(e.target.value)}
              />
              <label className="amfl" htmlFor="am-about">
                Kilka słów o sobie <em>(opcjonalnie)</em>
              </label>
              <textarea
                className="amin"
                id="am-about"
                placeholder="Czym się zajmujesz i komu chcesz polecać Estats?"
                maxLength={1000}
                value={about}
                onChange={(e) => setAbout(e.target.value)}
              />
              <label className="amck" data-bad={flag(problem === "consent")}>
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (problem === "consent") setProblem("");
                  }}
                />
                <span>
                  Akceptuję <Link to="/prywatnosc">Politykę prywatności</Link>.
                </span>
              </label>
              <p className="amer" data-on={flag(problem === "consent")} role="alert">
                Zaznacz zgodę, aby wysłać zgłoszenie.
              </p>
              <p className="amer" data-on={flag(problem === "server")} role="alert">
                Nie udało się wysłać zgłoszenia. Spróbuj ponownie za chwilę.
              </p>
              <button type="submit" className="amgo" disabled={sending} aria-busy={sending}>
                {sending ? "Wysyłanie..." : "Wyślij zgłoszenie"}
              </button>
              <p className="amnote">Odpowiedź przyjdzie e-mailem.</p>
            </form>
            <div className="amdone" role="status">
              {sentTo && (
                <>
                  <i>
                    <IconCheck width="26" height="26" strokeWidth="2.2" aria-hidden="true" />
                  </i>
                  <h3>Zgłoszenie zostało wysłane</h3>
                  <p>
                    Odpowiedź przyjdzie na adres <b>{sentTo}</b>. Do tego czasu możesz przeczytać
                    zasady programu.
                  </p>
                  <a href={AMBASSADOR_RULES_URL}>Zasady programu</a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
