import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";

import {
  IconArrowSmall,
  IconCalendarDue,
  IconCheck,
  IconCheckbox,
  IconChevronDown,
  IconCoins,
  IconFileText,
  IconFolder,
  IconHome,
  IconKey,
  IconLayoutList,
  IconLock,
  IconPercentage,
  IconProductAgency,
  IconShieldCheck,
  IconUser,
  IconUsers,
} from "../components/icons";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useAutoAdvance } from "../hooks/use-auto-advance";
import { useEvenSteps } from "../hooks/use-even-steps";
import { useReveal } from "../hooks/use-reveal";
import { pageHead } from "../lib/seo";
import { flag, inView } from "../lib/ui";
import pageCss from "../styles/pages/agencja.css?url";

export const Route = createFileRoute("/agencja")({
  head: () =>
    pageHead({
      path: "/agencja",
      title: "Estats Agencja | System dla biur nieruchomości i pośredników",
      description:
        "Nieruchomości, klienci, kalendarz prezentacji i prowizje w jednym miejscu. Estats Agencja dla biur nieruchomości i pośredników - już wkrótce.",
      crumb: "Agencja",
      stylesheet: pageCss,
    }),
  component: AgencyPage,
});

function AgencyPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const exampleRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  // The worked example walks its four steps while on screen; a step picked by hand holds for 14 s
  const [step, pickStep] = useAutoAdvance({
    count: 4,
    duration: 3400,
    active: () => inView(exampleRef.current, 0.9),
    resumeAfter: 14000,
  });
  // The open step's description is padded to the longest one, so the list keeps one height
  const stepsRef = useRef<HTMLDivElement>(null);
  useEvenSteps(stepsRef, ".agsb", ".agsx > span");

  // The questions open one at a time; pressing the open one closes it
  const [openQuestion, setOpenQuestion] = useState(0);
  const toggleQuestion = (question: number) =>
    setOpenQuestion((open) => (open === question ? -1 : question));

  return (
    <div className="es ag" ref={rootRef}>
      <SiteNav variant="dark" />
      <main className="agm">
        <section className="agh">
          <div className="aghv" aria-hidden="true">
            <img src="/img/agencja/hero.webp" alt="" fetchPriority="high" />
            {/* The agent's animation is 4.6 MB: the still frame under it is what the page opens on, so
                it is fetched first and this after it */}
            <img
              className="aghm"
              src="/img/agencja/hero-agent.webp"
              alt=""
              fetchPriority="low"
              decoding="async"
            />
            <span className="aghl">Pośrednik</span>
            <svg className="aghs" viewBox="0 0 216 62" fill="none">
              <path d="M.5 .5H132L214 60" stroke="#fff" strokeOpacity=".75" />
            </svg>
          </div>
          <div className="agw aghc">
            <p className="agk">/Wkrótce</p>
            <h1>Agencja</h1>
            <p className="aghp">
              Nieruchomości, klienci, kalendarz i prowizje w jednym miejscu. Dla{" "}
              <b>biur nieruchomości</b> i <b>pośredników</b>.
            </p>
            <div className="aghb">
              <Link className="agb" to="/waitlista">
                Dołącz do listy
                <IconArrowSmall width="14" height="14" aria-hidden="true" />
              </Link>
              <small>Już niedługo. Zaproszenie przyjdzie e-mailem.</small>
            </div>
            <div
              className="agf"
              role="img"
              aria-label="Przegląd dnia w Agencji: dwie prezentacje i akt, rezerwacja z wpłaconym zadatkiem, kończąca się umowa z właścicielem"
            >
              <div className="agfh">
                <span className="agfm">
                  <i>
                    <IconProductAgency
                      width="16"
                      height="16"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    />
                  </i>
                </span>
                <span className="agfn">
                  Agencja
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 6l6 6l-6 6" />
                  </svg>
                </span>
                <small>Przegląd · dziś</small>
              </div>
              <p className="agfb agfb1">Dziś w kalendarzu: dwie prezentacje i jeden akt.</p>
              <p className="agfb agfb2">
                <b>
                  Mokotów 12/3: <em>zarezerwowane</em>
                  <svg className="agok" viewBox="0 0 16 16" aria-hidden="true">
                    <rect width="16" height="16" rx="4" fill="#22c55e" />
                    <path
                      d="M4.4 8.3l2.3 2.3 4.9-5"
                      stroke="#fff"
                      strokeWidth="1.9"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </b>
                <span>Zadatek wpłacony. Akt 22 gru.</span>
              </p>
              <p className="agfb agfb3">
                <b>
                  Ursynów 8/12: <em>prezentacja dziś</em>
                  <svg className="agok" viewBox="0 0 16 16" aria-hidden="true">
                    <rect width="16" height="16" rx="4" fill="#22c55e" />
                    <path
                      d="M4.4 8.3l2.3 2.3 4.9-5"
                      stroke="#fff"
                      strokeWidth="1.9"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </b>
                <span>Godzina 16:30, prowadzi Marta.</span>
              </p>
              <p className="agfb agfb4">
                <b>
                  Żoliborz 2/5: <em>umowa do 30 lis</em>
                  <svg className="agok" viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" fill="#f5b83d" />
                  </svg>
                </b>
                <span>Umowa z właścicielem kończy się za 18 dni.</span>
              </p>
            </div>
          </div>
        </section>
        <section className="agst" aria-label="Co jest w Agencji">
          <div className="agw agsti">
            <p className="agk">W jednym miejscu</p>
            <span>
              <IconHome width="17" height="17" strokeWidth="1.7" aria-hidden="true" />
              Nieruchomości
            </span>
            <span>
              <IconUsers width="17" height="17" strokeWidth="1.7" aria-hidden="true" />
              Klienci
            </span>
            <span>
              <IconCalendarDue width="17" height="17" strokeWidth="1.7" aria-hidden="true" />
              Kalendarz
            </span>
            <span>
              <IconKey width="17" height="17" strokeWidth="1.7" aria-hidden="true" />
              Rezerwacje
            </span>
            <span>
              <IconPercentage width="17" height="17" strokeWidth="1.7" aria-hidden="true" />
              Prowizje
            </span>
            <span>
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                <path d="M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" />
                <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
              </svg>
              Cele i wyniki
            </span>
          </div>
        </section>
        <section className="ags">
          <div className="agl agl0">
            <p className="age" data-rv="1">
              Problem
            </p>
            <i className="agr" />
            <h2 data-rv="1">
              Jedna sprzedaż,<span>pięć różnych miejsc</span>
            </h2>
            <div className="agbl">
              <div className="agc agc2" data-rv="1">
                <div className="agp1">
                  <h3>Nikt nie widzi całej transakcji</h3>
                  <p className="agtx">
                    Nieruchomości są w arkuszu, klienci w telefonach pośredników, prezentacje w
                    prywatnych kalendarzach, a prowizję liczy się ręcznie po akcie. Żeby sprawdzić,
                    co dzieje się ze sprzedażą, trzeba zadzwonić do pośrednika.
                  </p>
                  <ul className="agtl">
                    <li>Oferty i klienci: w kilku miejscach</li>
                    <li>Prowizje: liczone ręcznie</li>
                    <li className="lok">Agencja: cała transakcja w jednym miejscu</li>
                  </ul>
                </div>
                <div className="agp2">
                  <p className="age">[ Jedna transakcja ]</p>
                  <div
                    className="agdg"
                    role="img"
                    aria-label="Jedna transakcja prowadzona w pięciu miejscach: nieruchomość w arkuszu, klient w telefonie, prezentacja w prywatnym kalendarzu, rezerwacja w e-mailach, prowizja w kalkulatorze"
                  >
                    <svg viewBox="0 0 640 230" fill="none" aria-hidden="true">
                      <path
                        d="M58 66V166M193 66V166M322 66V166M463 66V166M596 66V166"
                        stroke="#4a4a4a"
                        strokeDasharray="3 4"
                      />
                      <path d="M121 181H150M236 181H265M379 181H408M518 181H547" stroke="#2c2c2c" />
                      <path
                        d="M131 177l8 8m0 -8l-8 8M246 177l8 8m0 -8l-8 8M389 177l8 8m0 -8l-8 8M528 177l8 8m0 -8l-8 8"
                        stroke="#ff5a4f"
                        strokeWidth="1.4"
                      />
                    </svg>
                    <span className="agdn dm" style={{ left: "0px", top: "20px", width: "116px" }}>
                      Arkusz<small>oferty</small>
                    </span>
                    <span className="agdn " style={{ left: "0px", top: "166px", width: "116px" }}>
                      Nieruchomość
                    </span>
                    <span className="agdn dm" style={{ left: "155px", top: "20px", width: "76px" }}>
                      Telefon<small>kontakty</small>
                    </span>
                    <span className="agdn " style={{ left: "155px", top: "166px", width: "76px" }}>
                      Klient
                    </span>
                    <span
                      className="agdn dm"
                      style={{ left: "270px", top: "20px", width: "104px" }}
                    >
                      Kalendarz<small>prywatny</small>
                    </span>
                    <span className="agdn " style={{ left: "270px", top: "166px", width: "104px" }}>
                      Prezentacja
                    </span>
                    <span
                      className="agdn dm"
                      style={{ left: "413px", top: "20px", width: "100px" }}
                    >
                      E-mail<small>ustalenia</small>
                    </span>
                    <span className="agdn " style={{ left: "413px", top: "166px", width: "100px" }}>
                      Rezerwacja
                    </span>
                    <span className="agdn dm" style={{ left: "552px", top: "20px", width: "88px" }}>
                      Kalkulator<small>po akcie</small>
                    </span>
                    <span className="agdn " style={{ left: "552px", top: "166px", width: "88px" }}>
                      Prowizja
                    </span>
                    <i className="agdp" />
                  </div>
                  <p className="agro">
                    JEDNA TRANSAKCJA · 5 MIEJSC · ETAP SPRZEDAŻY: TRZEBA ZADZWONIĆ
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="ags">
          <div className="agl">
            <i className="agr" style={{ marginTop: "0" }} />
            <div className="aghd">
              <h2 data-rv="1">
                Agencja prowadzi sprzedaż<span>od pozyskania do aktu</span>
              </h2>
              <p className="agsd agd1" data-rv="1">
                Nieruchomość, klient, prezentacja, rezerwacja i prowizja są ze sobą połączone. Każdy
                pośrednik widzi, co ma dziś do zrobienia.
              </p>
            </div>
            <div className="agbl">
              <div className="agc agpr" data-rv="1">
                <div className="agpl">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="agp3">
                  <div>
                    <p className="agk">Krok 1</p>
                    <h3 className="agct">Pozyskanie</h3>
                    <p>Nieruchomość z właścicielem, umową i prowizją od właściciela.</p>
                  </div>
                  <div>
                    <p className="agk">Krok 2</p>
                    <h3 className="agct">Prezentacje</h3>
                    <p>Klienci i spotkania w jednym kalendarzu, przypisane do nieruchomości.</p>
                  </div>
                  <div>
                    <p className="agk">Krok 3</p>
                    <h3 className="agct">Rezerwacja i akt</h3>
                    <p>
                      Rezerwacja z wpłatami, termin aktu i podział prowizji między biurem a
                      pośrednikami.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="agcta">
              <Link className="agb" to="/waitlista">
                Dołącz do listy
                <IconArrowSmall width="14" height="14" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
        <section className="ags">
          <div className="agl agl1">
            <div className="agbl" style={{ marginTop: "0" }}>
              <div className="agg3">
                <div className="agc" data-rv="1">
                  <span className="agi">
                    <IconUsers width="18" height="18" aria-hidden="true" />
                  </span>
                  <p className="agk">Klienci</p>
                  <h3>Wszyscy klienci biura</h3>
                  <p className="agtx">
                    Kupujący i właściciele w jednym miejscu. Każdy ma opiekuna, swoje nieruchomości,
                    rezerwacje i najbliższy termin.
                  </p>
                </div>
                <div className="agc agd1" data-rv="1">
                  <span className="agi">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12" />
                      <path d="M16 3l0 4" />
                      <path d="M8 3l0 4" />
                      <path d="M4 11l16 0" />
                      <path d="M8 15h2v2h-2l0 -2" />
                    </svg>
                  </span>
                  <p className="agk">Kalendarz</p>
                  <h3>Jeden kalendarz biura</h3>
                  <p className="agtx">
                    Prezentacje, spotkania i akty przypisane do nieruchomości i osób. Jedno
                    wydarzenie może dotyczyć kilku nieruchomości.
                  </p>
                </div>
                <div className="agc agd2" data-rv="1">
                  <span className="agi">
                    <IconPercentage width="18" height="18" aria-hidden="true" />
                  </span>
                  <p className="agk">Prowizje</p>
                  <h3>Prowizja zawsze policzona</h3>
                  <p className="agtx">
                    Od właściciela i od kupującego, z podziałem między biurem a pośrednikami.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="agpw">
          <div className="agw">
            <p className="age" data-rv="1">
              Razem z Flipami
            </p>
            <h2 data-rv="1">Mieszkanie z flipa od razu w ofercie</h2>
            <p className="agsd2 agd1" data-rv="1">
              Prowadzisz też flipy? Mieszkanie trafia do sprzedaży bez przepisywania danych.
              Pośrednik widzi etapy, dokumenty i aktualności z remontu.
            </p>
            <Link className="aglk agd1" data-rv="1" to="/flipy">
              Poznaj Flipy
              <IconArrowSmall width="14" height="14" aria-hidden="true" />
            </Link>
            <div
              className="agx agd2"
              data-rv="1"
              role="img"
              aria-label="Dane nieruchomości, prezentacje i wpłaty trafiają do Agencji, a z nich powstaje rezerwacja i policzona prowizja"
            >
              <div className="agxt">
                <div className="agxr">
                  <span>
                    <b>Metraż:</b>62 m²
                  </span>
                  <span>
                    <b>Cena ofertowa:</b>640 000 zł
                  </span>
                  <span>
                    <b>Umowa do:</b>30 lis
                  </span>
                  <span>
                    <b>Pozyskał:</b>Marta
                  </span>
                  <span>
                    <b>Metraż:</b>62 m²
                  </span>
                  <span>
                    <b>Cena ofertowa:</b>640 000 zł
                  </span>
                  <span>
                    <b>Umowa do:</b>30 lis
                  </span>
                  <span>
                    <b>Pozyskał:</b>Marta
                  </span>
                </div>
                <div className="agxr">
                  <span>
                    <b>Prezentacja:</b>sob. 11:00
                  </span>
                  <span>
                    <b>Opiekun klienta:</b>Marta
                  </span>
                  <span>
                    <b>Finansowanie:</b>kredyt
                  </span>
                  <span>
                    <b>Zadatek:</b>wpłacony
                  </span>
                  <span>
                    <b>Prezentacja:</b>sob. 11:00
                  </span>
                  <span>
                    <b>Opiekun klienta:</b>Marta
                  </span>
                  <span>
                    <b>Finansowanie:</b>kredyt
                  </span>
                  <span>
                    <b>Zadatek:</b>wpłacony
                  </span>
                </div>
                <div className="agxr">
                  <span>
                    <b>Rezerwacja:</b>Mokotów 12/3
                  </span>
                  <span>
                    <b>Ustalona cena:</b>640 000 zł
                  </span>
                  <span>
                    <b>Akt:</b>22 gru
                  </span>
                  <span>
                    <b>Prowizja:</b>2% od kupującego
                  </span>
                  <span>
                    <b>Rezerwacja:</b>Mokotów 12/3
                  </span>
                  <span>
                    <b>Ustalona cena:</b>640 000 zł
                  </span>
                  <span>
                    <b>Akt:</b>22 gru
                  </span>
                  <span>
                    <b>Prowizja:</b>2% od kupującego
                  </span>
                </div>
              </div>
              <div className="agxc">
                <em className="tn">Klienci · Kalendarz</em>
                <span className="agxm">
                  <IconProductAgency width="22" height="22" strokeWidth="1.8" aria-hidden="true" />
                </span>
                <small>Agencja</small>
                <em className="ts">Rezerwacje · Prowizje</em>
              </div>
              <i className="agxn" />
              <div className="agxk agxk1">
                <p className="agxh">
                  <span>Nieruchomość</span>
                  <b>3 z 4</b>
                </p>
                <p className="agxv">Mokotów 12/3</p>
                <span className="agxs">Zarezerwowane</span>
                <p className="agxd">Zadatek wpłacony, akt 22 gru.</p>
                <p className="agxdots">
                  <i className="don" />
                  <i className="don" />
                  <i className="don" />
                  <i />
                </p>
              </div>
              <i className="agxn" />
              <div className="agxk agxk2">
                <p className="agxh">
                  <span>Prowizja</span>
                  <b>Do zarobienia</b>
                </p>
                <p className="agxv">12 800 zł</p>
                <p className="agxw">
                  <span>Biuro 40%</span>
                  <b>5 120 zł</b>
                </p>
                <p className="agxw">
                  <span>Pośrednik 60%</span>
                  <b>7 680 zł</b>
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="ags">
          <div className="agl">
            <i className="agr" style={{ marginTop: "0" }} />
            <h2 data-rv="1">Co znajdziesz w Agencji</h2>
            <p className="agsd2 agd1" data-rv="1">
              Wszystko, czego biuro potrzebuje od pozyskania nieruchomości do rozliczenia prowizji.
            </p>
            <div className="agbl">
              <div className="agg3">
                <div className="agc" data-rv="1">
                  <span className="agi">
                    <IconHome width="18" height="18" strokeWidth="1.6" aria-hidden="true" />
                  </span>
                  <p className="agk">Nieruchomości</p>
                  <h3 className="agct">Oferty i pozyski na jednej liście</h3>
                  <p className="agtx">
                    Rodzaj, metraż, cena ofertowa, właściciel i umowa przy każdej nieruchomości.
                  </p>
                </div>
                <div className="agc" data-rv="1">
                  <span className="agi">
                    <IconUsers width="18" height="18" aria-hidden="true" />
                  </span>
                  <p className="agk">Klienci</p>
                  <h3 className="agct">Kupujący, właściciele, tablica</h3>
                  <p className="agtx">
                    Trzy widoki tej samej bazy klientów, z najbliższym terminem na każdej karcie.
                  </p>
                </div>
                <div className="agc" data-rv="1">
                  <span className="agi">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12" />
                      <path d="M16 3l0 4" />
                      <path d="M8 3l0 4" />
                      <path d="M4 11l16 0" />
                      <path d="M8 15h2v2h-2l0 -2" />
                    </svg>
                  </span>
                  <p className="agk">Kalendarz</p>
                  <h3 className="agct">Prezentacje, spotkania, akty</h3>
                  <p className="agtx">
                    Wydarzenia jednorazowe i powtarzające się, także dla kilku nieruchomości naraz.
                  </p>
                </div>
                <div className="agc" data-rv="1">
                  <span className="agi">
                    <IconKey width="18" height="18" strokeWidth="1.6" aria-hidden="true" />
                  </span>
                  <p className="agk">Rezerwacje</p>
                  <h3 className="agct">Rezerwacja z wpłatami</h3>
                  <p className="agtx">
                    Finansowanie, ustalona cena, termin sprzedaży i prowizja od kupującego w jednym
                    oknie.
                  </p>
                </div>
                <div className="agc" data-rv="1">
                  <span className="agi">
                    <IconPercentage width="18" height="18" aria-hidden="true" />
                  </span>
                  <p className="agk">Prowizje</p>
                  <h3 className="agct">Podział między biurem a pośrednikami</h3>
                  <p className="agtx">Procent ceny albo kwota, od właściciela i od kupującego.</p>
                </div>
                <div className="agc" data-rv="1">
                  <span className="agi">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                      <path d="M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" />
                      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    </svg>
                  </span>
                  <p className="agk">Cele i wyniki</p>
                  <h3 className="agct">Cele biura i każdego pośrednika</h3>
                  <p className="agtx">
                    Transakcje miesiąc po miesiącu, wyniki i ranking pośredników.
                  </p>
                </div>
              </div>
            </div>
            <div className="agcta">
              <Link className="agb" to="/waitlista">
                Dołącz do listy
                <IconArrowSmall width="14" height="14" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
        <section className="ags">
          <div className="agl agl0">
            <p className="age" data-rv="1">
              Przykład
            </p>
            <i className="agr" />
            <h2 data-rv="1">
              Jedna transakcja,<span>policzona do końca</span>
            </h2>
            <div className="agbl">
              <div className="agg2">
                <div className="agc" data-rv="1" ref={exampleRef}>
                  <p className="agmh">Przebieg</p>
                  <p className="agms">Mieszkanie za 640 000 zł, prowizja 2% od kupującego.</p>
                  <div className="agsp" ref={stepsRef}>
                    <button
                      type="button"
                      className="agsb"
                      data-on={flag(step === 0)}
                      aria-pressed={step === 0}
                      onClick={() => pickStep(0)}
                    >
                      <span className="agi">
                        <IconHome width="17" height="17" strokeWidth="1.6" aria-hidden="true" />
                      </span>
                      <span className="agsn">Pozyskanie</span>
                      <span className="agsx">
                        <span>
                          Pośrednik dodaje nieruchomość z umową i prowizją od właściciela.
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="agsb"
                      data-on={flag(step === 1)}
                      aria-pressed={step === 1}
                      onClick={() => pickStep(1)}
                    >
                      <span className="agi">
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12" />
                          <path d="M16 3l0 4" />
                          <path d="M8 3l0 4" />
                          <path d="M4 11l16 0" />
                          <path d="M8 15h2v2h-2l0 -2" />
                        </svg>
                      </span>
                      <span className="agsn">Prezentacja</span>
                      <span className="agsx">
                        <span>Spotkanie trafia do kalendarza i na kartę klienta.</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="agsb"
                      data-on={flag(step === 2)}
                      aria-pressed={step === 2}
                      onClick={() => pickStep(2)}
                    >
                      <span className="agi">
                        <IconKey width="17" height="17" strokeWidth="1.6" aria-hidden="true" />
                      </span>
                      <span className="agsn">Rezerwacja</span>
                      <span className="agsx">
                        <span>Klient rezerwuje. Wpłaty i termin aktu są przy nieruchomości.</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="agsb"
                      data-on={flag(step === 3)}
                      aria-pressed={step === 3}
                      onClick={() => pickStep(3)}
                    >
                      <span className="agi">
                        <IconCoins width="17" height="17" strokeWidth="1.6" aria-hidden="true" />
                      </span>
                      <span className="agsn">Akt</span>
                      <span className="agsx">
                        <span>
                          Po akcie prowizja jest zarobiona, a jej podział między biurem a
                          pośrednikiem policzony.
                        </span>
                      </span>
                    </button>
                  </div>
                  <div className="agnt">
                    <p className="agk">Stawki ustawiasz sam</p>
                    <p>
                      Udział biura i pośredników ustawiasz raz dla całego biura albo osobno dla
                      nieruchomości.
                    </p>
                  </div>
                </div>
                <div className="agc agd1" data-rv="1">
                  <p className="agmh">Rozliczenie</p>
                  <div className="agsts">
                    <div className="agstt sth">
                      <b>12 800 zł</b>
                      <strong>Prowizja od kupującego</strong>
                      <span>2% z ceny 640 000 zł. Zarobiona w dniu aktu.</span>
                    </div>
                    <div className="agstt">
                      <b>5 120 zł</b>
                      <strong>Dla biura - 40%</strong>
                    </div>
                    <div className="agstt">
                      <b>7 680 zł</b>
                      <strong>Dla pośrednika - 60%</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="ags">
          <div className="agl agl0">
            <p className="age" data-rv="1">
              Dla biura
            </p>
            <i className="agr" />
            <h2 data-rv="1">
              Więcej niż kalendarz<span>i lista klientów</span>
            </h2>
            <div className="agbl">
              <div className="agg3">
                <div className="agc agsc" data-rv="1">
                  <div className="agsct">
                    <span className="agtg">W planach</span>
                    <h3>Umowy z szablonu</h3>
                    <p className="agtx">
                      Umowa uzupełnia się danymi nieruchomości i klienta. Bez przepisywania.
                    </p>
                  </div>
                  <div className="agsv" aria-hidden="true">
                    <div className="agpo">
                      <p className="agpoo">
                        <u />
                        <span>
                          <b>Mokotów 12/3</b>
                          <small>3 pokoje · 62 m² · 640 000 zł</small>
                        </span>
                      </p>
                      <i className="agpol" />
                      <p className="agpor">
                        <i>
                          <IconHome width="15" height="15" strokeWidth="1.8" aria-hidden="true" />
                        </i>
                        Dane nieruchomości
                        <span>
                          <IconCheck width="11" height="11" strokeWidth="2.8" aria-hidden="true" />
                          Gotowe
                        </span>
                      </p>
                      <p className="agpor">
                        <i>
                          <IconUser width="15" height="15" strokeWidth="1.8" aria-hidden="true" />
                        </i>
                        Dane klienta
                        <span>
                          <IconCheck width="11" height="11" strokeWidth="2.8" aria-hidden="true" />
                          Gotowe
                        </span>
                      </p>
                      <p className="agpor agpord">
                        <i>
                          <IconFileText width="15" height="15" aria-hidden="true" />
                        </i>
                        Umowa
                        <span className="ppw">
                          <u className="agspin" />
                          Generowanie
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="agc agsc agd1" data-rv="1">
                  <div className="agsct">
                    <span className="agtg agtg0">Uprawnienia</span>
                    <h3>Prowizje: swoje albo całego biura</h3>
                    <p className="agtx">
                      Pośrednik widzi prowizje ze swoich transakcji. Wgląd w całe biuro ma ten, komu
                      go nadasz.
                    </p>
                  </div>
                  <div className="agsv" aria-hidden="true">
                    <div className="agcm">
                      <p className="agcmh">
                        <span className="con">Swoje transakcje</span>
                        <span>Całe biuro</span>
                      </p>
                      <p className="agcr">
                        <img loading="lazy" decoding="async" src="/img/avatars/marta.jpg" alt="" />
                        Mokotów 12/3<b>7 680 zł</b>
                      </p>
                      <p className="agcr">
                        <img loading="lazy" decoding="async" src="/img/avatars/marta.jpg" alt="" />
                        Ochota 14/2<b>6 240 zł</b>
                      </p>
                      <p className="agcr cx">
                        <img loading="lazy" decoding="async" src="/img/avatars/agent.jpg" alt="" />
                        Ursynów 8/12
                        <b>
                          <IconLock width="12" height="12" aria-hidden="true" />
                          ••••
                        </b>
                      </p>
                      <p className="agcr cx">
                        <img loading="lazy" decoding="async" src="/img/avatars/kamil.jpg" alt="" />
                        Żoliborz 2/5
                        <b>
                          <IconLock width="12" height="12" aria-hidden="true" />
                          ••••
                        </b>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="agc agsc agd2" data-rv="1">
                  <div className="agsct">
                    <span className="agtg">W planach</span>
                    <h3>Klienci dopasowani do oferty</h3>
                    <p className="agtx">
                      Dodajesz nieruchomość, a Agencja pokazuje klientów, którzy szukają właśnie
                      takiej.
                    </p>
                  </div>
                  <div className="agsv" aria-hidden="true">
                    <div className="agmt">
                      <p className="agmth">
                        <IconHome width="13" height="13" aria-hidden="true" />
                        Nowa oferta · Mokotów 12/3
                      </p>
                      <div className="agmr mtop">
                        <p>
                          <img loading="lazy" decoding="async" src="/img/avatars/anna.jpg" alt="" />
                          Anna W.<b>3 z 3</b>
                        </p>
                        <p className="agmk">
                          <span>
                            <IconCheck
                              width="11"
                              height="11"
                              strokeWidth="2.8"
                              aria-hidden="true"
                            />
                            3 pokoje
                          </span>
                          <span>
                            <IconCheck
                              width="11"
                              height="11"
                              strokeWidth="2.8"
                              aria-hidden="true"
                            />
                            Mokotów
                          </span>
                          <span>
                            <IconCheck
                              width="11"
                              height="11"
                              strokeWidth="2.8"
                              aria-hidden="true"
                            />
                            do 700 tys.
                          </span>
                        </p>
                      </div>
                      <div className="agmr">
                        <p>
                          <img
                            loading="lazy"
                            decoding="async"
                            src="/img/avatars/piotr.jpg"
                            alt=""
                          />
                          Piotr Z.<b>2 z 3</b>
                        </p>
                        <p className="agmk">
                          <span>
                            <IconCheck
                              width="11"
                              height="11"
                              strokeWidth="2.8"
                              aria-hidden="true"
                            />
                            3 pokoje
                          </span>
                          <span>
                            <IconCheck
                              width="11"
                              height="11"
                              strokeWidth="2.8"
                              aria-hidden="true"
                            />
                            Mokotów
                          </span>
                          <span className="mno">do 600 tys.</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="agmore" data-rv="1">
                W planach także: mapa nieruchomości · Kalendarz Google · powiadomienia · aplikacja
                mobilna
              </p>
            </div>
          </div>
        </section>
        <section className="ags">
          <div className="agl">
            <p className="age" data-rv="1">
              W każdej nieruchomości
            </p>
            <i className="agr" />
            <h2 data-rv="1">
              Agencja korzysta z tego,<span>co już jest w Estats</span>
            </h2>
            <div className="agbl">
              <div className="agc aggm" data-rv="1">
                <p className="agk">Każda nieruchomość ma swoje</p>
                <div className="aggr">
                  <span>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9" />
                      <path d="M5 21v-7" />
                    </svg>
                    Etapy
                  </span>
                  <span>
                    <IconCheckbox width="24" height="24" aria-hidden="true" />
                    Zadania
                  </span>
                  <span>
                    <IconFolder width="24" height="24" aria-hidden="true" />
                    Dokumenty
                  </span>
                  <span>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M16 6h3a1 1 0 0 1 1 1v11a2 2 0 0 1 -4 0v-13a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1v12a3 3 0 0 0 3 3h11" />
                      <path d="M8 8l4 0" />
                      <path d="M8 12l4 0" />
                      <path d="M8 16l4 0" />
                    </svg>
                    Aktualności
                  </span>
                  <span>
                    <IconUsers width="24" height="24" strokeWidth="1.5" aria-hidden="true" />
                    Zespół
                  </span>
                  <span>
                    <IconCalendarDue width="24" height="24" aria-hidden="true" />
                    Kalendarz
                  </span>
                  <span>
                    <IconLayoutList width="24" height="24" aria-hidden="true" />
                    Szablony
                  </span>
                  <span>
                    <IconShieldCheck width="24" height="24" aria-hidden="true" />
                    Role i uprawnienia
                  </span>
                  <span>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 8l0 4l2 2" />
                      <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
                    </svg>
                    Aktywność
                  </span>
                  <span>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 7l16 0" />
                      <path d="M10 11l0 6" />
                      <path d="M14 11l0 6" />
                      <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                      <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                    </svg>
                    Kosz
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="agend">
          <div className="agw">
            <img
              loading="lazy"
              decoding="async"
              className="agdr"
              src="/img/agencja/closing.webp"
              alt=""
            />
            <h2 data-rv="1">
              Od pozyskania<span style={{ color: "#eee" }}>do prowizji.</span>
            </h2>
            <p className="agsd2 agd1" data-rv="1">
              Agencja będzie dostępna już niedługo. Dołącz do listy oczekujących - zaproszenie
              przyjdzie e-mailem.
            </p>
            <Link className="agb" to="/waitlista">
              Dołącz do listy
              <IconArrowSmall width="14" height="14" aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section className="ags">
          <div className="agl">
            <i className="agr" style={{ marginTop: "0" }} />
            <h2 className="agfqh" data-rv="1">
              Pytania i odpowiedzi
            </h2>
            <div className="agfq" data-rv="1">
              <div className="agfi" data-on={flag(openQuestion === 0)}>
                <button
                  type="button"
                  className="agfqb"
                  aria-expanded={openQuestion === 0}
                  onClick={() => toggleQuestion(0)}
                >
                  <span>Kiedy Agencja będzie dostępna?</span>
                  <IconChevronDown width="18" height="18" strokeWidth="2" aria-hidden="true" />
                </button>
                <div className="agfa">
                  <p>
                    Już niedługo. Dołącz do listy oczekujących, a zaproszenie przyjdzie e-mailem,
                    gdy Agencja będzie gotowa.
                  </p>
                </div>
              </div>
              <div className="agfi" data-on={flag(openQuestion === 1)}>
                <button
                  type="button"
                  className="agfqb"
                  aria-expanded={openQuestion === 1}
                  onClick={() => toggleQuestion(1)}
                >
                  <span>Dla kogo jest Agencja?</span>
                  <IconChevronDown width="18" height="18" strokeWidth="2" aria-hidden="true" />
                </button>
                <div className="agfa">
                  <p>
                    Dla biur nieruchomości i pośredników. Właściciel biura widzi całą sprzedaż, a
                    pośrednik swoje nieruchomości, klientów, kalendarz i prowizje.
                  </p>
                </div>
              </div>
              <div className="agfi" data-on={flag(openQuestion === 2)}>
                <button
                  type="button"
                  className="agfqb"
                  aria-expanded={openQuestion === 2}
                  onClick={() => toggleQuestion(2)}
                >
                  <span>Czy muszę prowadzić flipy, żeby korzystać z Agencji?</span>
                  <IconChevronDown width="18" height="18" strokeWidth="2" aria-hidden="true" />
                </button>
                <div className="agfa">
                  <p>
                    Nie. Agencja działa samodzielnie. Jeśli prowadzisz też flipy, oba produkty
                    pracują na tych samych mieszkaniach.
                  </p>
                </div>
              </div>
              <div className="agfi" data-on={flag(openQuestion === 3)}>
                <button
                  type="button"
                  className="agfqb"
                  aria-expanded={openQuestion === 3}
                  onClick={() => toggleQuestion(3)}
                >
                  <span>Jak liczona jest prowizja?</span>
                  <IconChevronDown width="18" height="18" strokeWidth="2" aria-hidden="true" />
                </button>
                <div className="agfa">
                  <p>
                    Od właściciela i od kupującego, jako procent ceny albo kwota. Biuro ustawia swój
                    udział, a reszta trafia do pośredników.
                  </p>
                </div>
              </div>
              <div className="agfi" data-on={flag(openQuestion === 4)}>
                <button
                  type="button"
                  className="agfqb"
                  aria-expanded={openQuestion === 4}
                  onClick={() => toggleQuestion(4)}
                >
                  <span>Czy pośrednik widzi prowizje innych?</span>
                  <IconChevronDown width="18" height="18" strokeWidth="2" aria-hidden="true" />
                </button>
                <div className="agfa">
                  <p>
                    Domyślnie widzi prowizje ze swoich transakcji. Wgląd w prowizje całego biura ma
                    ten, komu go nadasz.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter variant="dark" />
    </div>
  );
}
