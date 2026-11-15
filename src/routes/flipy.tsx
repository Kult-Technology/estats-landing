import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import {
  IconArrowRight,
  IconCheck,
  IconDeviceMobile,
  IconEyeOff,
  IconLayoutList,
  IconLock,
  IconPlus,
  IconProductFlips,
  IconWorld,
} from "../components/icons";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { pageHead } from "../lib/seo";
import { flag } from "../lib/ui";
import pageCss from "../styles/pages/flipy.css?url";

export const Route = createFileRoute("/flipy")({
  head: () =>
    pageHead({
      path: "/flipy",
      title: "Estats Flipy | Zarządzanie flipami nieruchomości",
      description:
        "Prowadź flipy w jednym miejscu: budżet i koszty, etapy remontu, faktury, finansowanie i sprzedaż - razem z zespołem i inwestorami. Darmowy plan na zawsze.",
      crumb: "Flipy",
      stylesheet: pageCss,
    }),
  component: FlipsPage,
});

function FlipsPage() {
  // Which role's view of a flip is shown
  const [role, setRole] = useState(0);

  return (
    <div className="es fp-page">
      <SiteNav variant="dark" />
      <main className="fpm">
        <section className="fph">
          <div className="fpw">
            <span className="fppill">
              <i>
                <IconProductFlips width="14" height="14" aria-hidden="true" />
              </i>
              Produkt Estats: Flipy
            </span>{" "}
            <h1 className="fph1">
              Każdy flip pod kontrolą. <i>Od zakupu</i> po rozliczenie.
            </h1>
            <div className="fpck">
              <span>
                <IconCheck width="16" height="16" aria-hidden="true" />
                Budżet i koszty na bieżąco
              </span>
              <span>
                <IconCheck width="16" height="16" aria-hidden="true" />
                Etapy, zadania i ekipy
              </span>
              <span>
                <IconCheck width="16" height="16" aria-hidden="true" />
                Rozliczenia z inwestorami
              </span>
            </div>
            <div className="fphb">
              <Link className="fpb" to="/waitlista">
                Dołącz do listy
              </Link>
              <a className="fpb g" href="#fp-role">
                Zobacz, jak działa
              </a>
            </div>
            <div className="fppf">
              <span>
                <IconWorld width="14" height="14" strokeWidth="1.8" aria-hidden="true" />
                Przeglądarka
              </span>
              <span>
                <IconDeviceMobile width="14" height="14" aria-hidden="true" />
                iOS <em>Wkrótce</em>
              </span>
              <span>
                <IconDeviceMobile width="14" height="14" aria-hidden="true" />
                Android <em>Wkrótce</em>
              </span>
            </div>
            <div className="fpd" aria-hidden="true">
              <div className="fpdc c1">
                <b>
                  <i>01</i>Budżet i koszty
                </b>
                <span>Kategorie budżetu</span>
                <span>Faktury i KSeF</span>
                <span>Transze zakupu</span>
              </div>
              <div className="fpdc c2">
                <b>
                  <i>02</i>Etapy i zadania
                </b>
                <span>Listy kontrolne</span>
                <span>Postęp liczony sam</span>
                <span>Oś czasu</span>
              </div>
              <div className="fpdc c3">
                <b>
                  <i>03</i>Finansowanie
                </b>
                <span>Środki własne</span>
                <span>Inwestorzy</span>
                <span>Pożyczki</span>
              </div>
              <div className="fpdc c4">
                <b>
                  <i>04</i>Sprzedaż
                </b>
                <span>Scenariusze ceny</span>
                <span>Rezerwacja i akt</span>
                <span>Podział zysku</span>
              </div>
              <div className="fpst l">
                <div className="fptr">
                  <span className="fppl">
                    <i className="" />
                    faktura z KSeF
                  </span>
                  <span className="fppl">
                    <i className="g" />
                    zdjęcia z remontu
                  </span>
                  <span className="fppl">
                    <i className="o" />
                    koszt: płytki
                  </span>
                  <span className="fppl">
                    <i className="v" />
                    transza inwestora
                  </span>
                  <span className="fppl">
                    <i className="" />
                    umowa.pdf
                  </span>
                  <span className="fppl">
                    <i className="g" />
                    etap: instalacje
                  </span>
                  <span className="fppl">
                    <i className="" />
                    faktura z KSeF
                  </span>
                  <span className="fppl">
                    <i className="g" />
                    zdjęcia z remontu
                  </span>
                  <span className="fppl">
                    <i className="o" />
                    koszt: płytki
                  </span>
                  <span className="fppl">
                    <i className="v" />
                    transza inwestora
                  </span>
                  <span className="fppl">
                    <i className="" />
                    umowa.pdf
                  </span>
                  <span className="fppl">
                    <i className="g" />
                    etap: instalacje
                  </span>
                </div>
                <div className="fptr">
                  <span className="fppl">
                    <i className="o" />
                    zadanie: odbiór
                  </span>
                  <span className="fppl">
                    <i className="" />
                    wycena ekipy
                  </span>
                  <span className="fppl">
                    <i className="v" />
                    wkład inwestora
                  </span>
                  <span className="fppl">
                    <i className="g" />
                    protokół.pdf
                  </span>
                  <span className="fppl">
                    <i className="" />
                    koszt: kuchnia
                  </span>
                  <span className="fppl">
                    <i className="o" />
                    rezerwacja
                  </span>
                  <span className="fppl">
                    <i className="o" />
                    zadanie: odbiór
                  </span>
                  <span className="fppl">
                    <i className="" />
                    wycena ekipy
                  </span>
                  <span className="fppl">
                    <i className="v" />
                    wkład inwestora
                  </span>
                  <span className="fppl">
                    <i className="g" />
                    protokół.pdf
                  </span>
                  <span className="fppl">
                    <i className="" />
                    koszt: kuchnia
                  </span>
                  <span className="fppl">
                    <i className="o" />
                    rezerwacja
                  </span>
                </div>
              </div>
              <div className="fpst r">
                <div className="fptr">
                  <span>
                    <b>[budżet]</b> 100 500 / 140 000 zł
                  </span>
                  <span>
                    <b>[etap]</b> Instalacje 60%
                  </span>
                  <span>
                    <b>[zysk]</b> prognoza +84 tys. zł
                  </span>
                  <span>
                    <b>[sprzedaż]</b> rezerwacja podpisana
                  </span>
                  <span>
                    <b>[budżet]</b> 100 500 / 140 000 zł
                  </span>
                  <span>
                    <b>[etap]</b> Instalacje 60%
                  </span>
                  <span>
                    <b>[zysk]</b> prognoza +84 tys. zł
                  </span>
                  <span>
                    <b>[sprzedaż]</b> rezerwacja podpisana
                  </span>
                </div>
              </div>
              <span className="fpdl t">Zakup</span>
              <span className="fpdl r">Remont</span>
              <span className="fpdl b">Sprzedaż</span>
              <span className="fpdl l">Rozliczenie</span>
              <div className="fpo pic">
                <img src="/img/flipy/overview.webp" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="fps">
          <div className="fpw">
            <span className="fpe">Zbudowane dla flipperów</span>
            <h2>
              Flip to setki decyzji. <span>Estats pilnuje każdej.</span>
            </h2>
            <p className="fpp">
              Jedyne takie narzędzie na rynku: budżet, harmonogram, faktury, finansowanie i sprzedaż
              każdej nieruchomości w jednym miejscu - razem z zespołem i inwestorami.
            </p>
            <div className="fpg fpg4" style={{ marginTop: "48px" }}>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Na rynku
                </p>
                <p className="fpn">1</p>
                <span className="fpnn">jedyne takie narzędzie dla flipperów</span>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Cały flip
                </p>
                <p className="fpn">4</p>
                <span className="fpnn">etapy: zakup, remont, sprzedaż, rozliczenie</span>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Zamiast
                </p>
                <p className="fpn">5</p>
                <span className="fpnn">narzędzi: arkusz, tablica, czat, dysk, kalendarz</span>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Flipy
                </p>
                <p className="fpn">200+</p>
                <span className="fpnn">prowadzonych w Estats</span>
              </div>
            </div>
          </div>
        </section>
        <section className="fps" style={{ paddingTop: "0" }}>
          <div className="fpw">
            <div className="fpsh">
              <div>
                <span className="fpe">Co nowego</span>
                <h2>
                  Nic nie dorównuje <span>Estats Flipy</span>
                </h2>
              </div>
              <div className="fpsr">
                <p>
                  Zbudowaliśmy Estats od podstaw dla flipperów. Żaden arkusz ani tablica zadań nie
                  policzy flipa od zakupu po rozliczenie.
                </p>
                <Link className="fpb w" to="/waitlista">
                  Dołącz do listy
                </Link>
              </div>
            </div>
            <div className="fpg fpg3 fpnc">
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Kapitał
                </p>
                <p className="fpcd">
                  Ile kapitału pracuje we flipach, kiedy wraca i ile możesz przeznaczyć na kolejny
                  zakup.
                </p>
                <div className="fpvz">
                  <div className="fpu">
                    <div className="fpuh">
                      Kiedy wraca kapitał<small>Kapitał</small>
                    </div>
                    <div className="fpub">
                      <div className="fpcols">
                        <span>
                          <i style={{ height: "22%" }} />
                          <em>lis</em>
                        </span>
                        <span>
                          <i className="v" style={{ height: "16%" }} />
                          <i style={{ height: "30%" }} />
                          <em>gru</em>
                        </span>
                        <span>
                          <i style={{ height: "18%" }} />
                          <em>sty</em>
                        </span>
                        <span>
                          <i className="o" style={{ height: "14%" }} />
                          <i className="v" style={{ height: "22%" }} />
                          <i style={{ height: "42%" }} />
                          <em>lut</em>
                        </span>
                        <span>
                          <i style={{ height: "28%" }} />
                          <em>mar</em>
                        </span>
                        <span>
                          <i className="v" style={{ height: "20%" }} />
                          <i style={{ height: "34%" }} />
                          <em>kwi</em>
                        </span>
                      </div>
                      <div className="fplg">
                        <span>
                          <i style={{ background: "#4d9dff" }} />
                          Środki własne
                        </span>
                        <span>
                          <i style={{ background: "#a78bfa" }} />
                          Inwestorzy
                        </span>
                        <span>
                          <i style={{ background: "#f59e0b" }} />
                          Pożyczki
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Oś czasu
                </p>
                <p className="fpcd">
                  Wszystkie flipy na jednej osi - od zakupu po planowaną sprzedaż. Termin sprzedaży
                  przesuniesz jednym ruchem.
                </p>
                <div className="fpvz">
                  <div className="fpu">
                    <div className="fpuh">
                      Oś czasu<small>4 flipy</small>
                    </div>
                    <div className="fpub">
                      <div className="fpgt">
                        <span>Mokotów 12/3</span>
                        <div>
                          <i className="b" style={{ left: "0", width: "6%" }} />
                          <i style={{ left: "8%", width: "58%" }} />
                          <i className="d" style={{ left: "68%", width: "24%" }} />
                        </div>
                        <span>Ursynów 8/12</span>
                        <div>
                          <i style={{ left: "0", width: "38%" }} />
                          <i className="d" style={{ left: "40%", width: "26%" }} />
                        </div>
                        <span>Żoliborz 2/5</span>
                        <div>
                          <i className="b" style={{ left: "20%", width: "7%" }} />
                          <i style={{ left: "29%", width: "40%" }} />
                          <i className="d" style={{ left: "71%", width: "20%" }} />
                        </div>
                        <span>Wola 3/21</span>
                        <div>
                          <i className="b" style={{ left: "48%", width: "7%" }} />
                          <i style={{ left: "57%", width: "38%" }} />
                        </div>
                      </div>
                      <div className="fplg">
                        <span>
                          <i style={{ background: "#4d9dff" }} />
                          Zakup
                        </span>
                        <span>
                          <i style={{ background: "#34d399" }} />
                          Remont
                        </span>
                        <span>
                          <i style={{ background: "#1d4ed8" }} />
                          Sprzedaż
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Faktury z KSeF
                </p>
                <p className="fpcd">
                  Faktury zakupowe trafiają do Estats, a aplikacja podpowiada flip i kategorię
                  budżetu.
                </p>
                <div className="fpvz">
                  <div className="fpu">
                    <div className="fpuh">
                      Faktura z KSeF<small>Propozycja</small>
                    </div>
                    <div className="fpub">
                      <div className="fprw">
                        <span className="nm">Hurtownia budowlana</span>
                        <b>4 280,00 zł</b>
                      </div>
                      <div className="fprw">
                        <span className="nm">Flip</span>
                        <span className="fptg b">Mokotów 12/3</span>
                      </div>
                      <div className="fprw">
                        <span className="nm">Kategoria</span>
                        <span className="fptg m">Łazienka</span>
                      </div>
                      <div className="fprw">
                        <span className="nm">Płatność</span>
                        <span className="fptg o">Do zapłaty</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Wpływy
                </p>
                <p className="fpcd">
                  Nadchodzące sprzedaże na jednej liście: ile wróci z każdej i skąd znamy termin.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Ursynów 8/12</span>
                    <span className="fptg b">Akt</span>
                    <b>128 tys. zł</b>
                  </div>
                  <div className="fprw">
                    <span className="nm">Mokotów 12/3</span>
                    <span className="fptg m">Rezerwacja</span>
                    <b>84 tys. zł</b>
                  </div>
                  <div className="fprw">
                    <span className="nm">Żoliborz 2/5</span>
                    <span className="fptg m">Plan</span>
                    <b>96 tys. zł</b>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Przegląd
                </p>
                <p className="fpcd">
                  Cztery liczby na start dnia - policzone ze wszystkich Twoich flipów.
                </p>
                <div className="fpvz">
                  <div className="fpfig">
                    <span>
                      <small>Kapitał we flipach</small>
                      <b>1,24 mln zł</b>
                    </span>
                    <span>
                      <small>Zysk zrealizowany</small>
                      <b className="g">+312 tys. zł</b>
                    </span>
                    <span>
                      <small>Prognoza zysku</small>
                      <b className="g">+268 tys. zł</b>
                    </span>
                    <span>
                      <small>Saldo 30 dni</small>
                      <b>+86 tys. zł</b>
                    </span>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Widok inwestora
                </p>
                <p className="fpcd">
                  Każdy inwestor ma własny widok swoich pieniędzy - bez wysyłania arkuszy.{" "}
                  <Link className="fpil" to="/inwestor">
                    Poznaj Estats Inwestor
                  </Link>
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Twój wkład</span>
                    <b>300 000 zł</b>
                  </div>
                  <div className="fprw">
                    <span className="nm">Twój zysk</span>
                    <b>+84 tys. zł</b>
                  </div>
                  <div className="fprw">
                    <span className="nm">Inni inwestorzy</span>
                    <small>niewidoczni</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fps" id="fp-role" style={{ scrollMarginTop: "80px" }}>
          <div className="fpw">
            <span className="fpe">Jeden flip. Każda rola.</span>
            <h2>
              Każdy widzi tyle, ile powinien. <span>Ani złotówki więcej.</span>
            </h2>
            <p className="fpp">
              Jedna rola na osobę, a pieniądze jako osobne uprawnienie. Ten sam flip wygląda inaczej
              dla flippera, koordynatora i inwestora.
            </p>
            <div className="fprl" style={{ marginTop: "48px" }}>
              <div className="fprt" role="tablist" aria-label="Role">
                <button
                  type="button"
                  className="fprb"
                  role="tab"
                  id="fp-role-tab-0"
                  aria-controls="fp-role-panel"
                  data-on={flag(role === 0)}
                  aria-selected={role === 0}
                  onClick={() => setRole(0)}
                >
                  <b>Flipper</b>
                  <span>Widzi wszystko: budżet, zysk i finansowanie każdego flipa.</span>
                </button>
                <button
                  type="button"
                  className="fprb"
                  role="tab"
                  id="fp-role-tab-1"
                  aria-controls="fp-role-panel"
                  data-on={flag(role === 1)}
                  aria-selected={role === 1}
                  onClick={() => setRole(1)}
                >
                  <b>Koordynator</b>
                  <span>Prowadzi remont, koszty i ekipy - bez wglądu w zysk.</span>
                </button>
                <button
                  type="button"
                  className="fprb"
                  role="tab"
                  id="fp-role-tab-2"
                  aria-controls="fp-role-panel"
                  data-on={flag(role === 2)}
                  aria-selected={role === 2}
                  onClick={() => setRole(2)}
                >
                  <b>Inwestor</b>
                  <span>Widzi tylko flipy, w które zainwestował, i własne kwoty.</span>
                </button>
                <button
                  type="button"
                  className="fprb"
                  role="tab"
                  id="fp-role-tab-3"
                  aria-controls="fp-role-panel"
                  data-on={flag(role === 3)}
                  aria-selected={role === 3}
                  onClick={() => setRole(3)}
                >
                  <b>Gość</b>
                  <span>Widzi wyłącznie to, co mu udostępnisz.</span>
                </button>
              </div>
              <div
                className="fpwin"
                role="tabpanel"
                id="fp-role-panel"
                aria-labelledby={`fp-role-tab-${role}`}
              >
                {role === 0 && (
                  <>
                    {" "}
                    <div className="fpwh">
                      <i>
                        <IconProductFlips width="13" height="13" aria-hidden="true" />
                      </i>
                      Przegląd<small>Flipper</small>
                    </div>
                    <div className="fpwb">
                      <div className="fpk">
                        <div>
                          <small>Kapitał we flipach</small>
                          <b>1,24 mln zł</b>
                        </div>
                        <div>
                          <small>Zysk zrealizowany</small>
                          <b className="up">+312 tys. zł</b>
                        </div>
                        <div>
                          <small>Prognoza zysku</small>
                          <b className="up">+268 tys. zł</b>
                        </div>
                        <div>
                          <small>Saldo 30 dni</small>
                          <b>+86 tys. zł</b>
                        </div>
                      </div>
                      <p className="fpsub">Moja praca</p>
                      <div className="fprw">
                        <span className="nm">Wpłata kapitału - Mokotów 12/3</span>
                        <small>dziś</small>
                      </div>
                      <div className="fprw">
                        <span className="nm">Faktura do zapłaty - Żoliborz 2/5</span>
                        <small>jutro</small>
                      </div>
                      <div className="fprw">
                        <span className="nm">Odbiór instalacji - Mokotów 12/3</span>
                        <small>pt</small>
                      </div>
                    </div>{" "}
                  </>
                )}{" "}
                {role === 1 && (
                  <>
                    {" "}
                    <div className="fpwh">
                      <i>
                        <IconProductFlips width="13" height="13" aria-hidden="true" />
                      </i>
                      Mokotów 12/3<small>Koordynator</small>
                    </div>
                    <div className="fpwb">
                      <p className="fpsub" style={{ marginTop: "0" }}>
                        Etapy - Mokotów 12/3
                      </p>
                      <div className="fprw">
                        <span className="nm">Rozbiórka</span>
                        <span className="fpbar">
                          <i className="g" style={{ width: "100%" }} />
                        </span>
                        <b>100%</b>
                      </div>
                      <div className="fprw">
                        <span className="nm">Instalacje</span>
                        <span className="fpbar">
                          <i className="" style={{ width: "60%" }} />
                        </span>
                        <b>60%</b>
                      </div>
                      <div className="fprw">
                        <span className="nm">Tynki</span>
                        <span className="fpbar">
                          <i className="" style={{ width: "0%" }} />
                        </span>
                        <b>0%</b>
                      </div>
                      <div className="fprw">
                        <span className="nm">Łazienka</span>
                        <span className="fpbar">
                          <i className="" style={{ width: "0%" }} />
                        </span>
                        <b>0%</b>
                      </div>
                      <p className="fpsub">Koszty remontu</p>
                      <div className="fprw">
                        <span className="nm">Budżet remontu</span>
                        <span className="fpbar">
                          <i className="" style={{ width: "72%" }} />
                        </span>
                        <b>100 500 / 140 000 zł</b>
                      </div>
                      <div className="fphid">
                        <IconEyeOff width="15" height="15" strokeWidth="1.8" aria-hidden="true" />{" "}
                        Zysk, cena zakupu i finansowanie są ukryte dla tej roli.
                      </div>
                    </div>{" "}
                  </>
                )}{" "}
                {role === 2 && (
                  <>
                    {" "}
                    <div className="fpwh">
                      <i>
                        <IconProductFlips width="13" height="13" aria-hidden="true" />
                      </i>
                      Estats Inwestor<small>Inwestor</small>
                    </div>
                    <div className="fpwb">
                      <div className="fpk">
                        <div>
                          <small>Twój wkład</small>
                          <b>300 000 zł</b>
                        </div>
                        <div>
                          <small>Twój zysk (prognoza)</small>
                          <b className="up">+84 tys. zł</b>
                        </div>
                      </div>
                      <p className="fpsub">Twoje flipy</p>
                      <div className="fprw">
                        <span className="nm">Mokotów 12/3</span>
                        <small>remont 60%</small>
                        <b>200 000 zł</b>
                      </div>
                      <div className="fprw">
                        <span className="nm">Ursynów 8/12</span>
                        <small>sprzedaż</small>
                        <b>100 000 zł</b>
                      </div>
                      <div className="fphid">
                        <IconLock width="15" height="15" strokeWidth="1.8" aria-hidden="true" />{" "}
                        Inwestor nie widzi wkładów ani zysków innych osób.
                      </div>
                    </div>{" "}
                  </>
                )}{" "}
                {role === 3 && (
                  <>
                    {" "}
                    <div className="fpwh">
                      <i>
                        <IconProductFlips width="13" height="13" aria-hidden="true" />
                      </i>
                      Udostępnione mi<small>Gość</small>
                    </div>
                    <div className="fpwb">
                      <p className="fpsub" style={{ marginTop: "0" }}>
                        Udostępnione mi
                      </p>
                      <div className="fprw">
                        <span className="nm">Mokotów 12/3</span>
                        <small>flip</small>
                      </div>
                      <p className="fpsub">Co widzi gość</p>
                      <div className="fpchips">
                        <span className="fpchip">
                          <IconCheck width="13" height="13" aria-hidden="true" /> Podsumowanie
                        </span>
                        <span className="fpchip">
                          <IconCheck width="13" height="13" aria-hidden="true" /> Etapy
                        </span>
                        <span className="fpchip">
                          <IconCheck width="13" height="13" aria-hidden="true" /> Dokumenty
                        </span>
                        <span className="fpchip">
                          <IconCheck width="13" height="13" aria-hidden="true" /> Aktualności
                        </span>
                        <span className="fpchip n">
                          <IconLock width="13" height="13" aria-hidden="true" /> Koszty
                        </span>
                        <span className="fpchip n">
                          <IconLock width="13" height="13" aria-hidden="true" /> Finansowanie
                        </span>
                        <span className="fpchip n">
                          <IconLock width="13" height="13" aria-hidden="true" /> Zysk
                        </span>
                      </div>
                    </div>{" "}
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
        <section className="fps" style={{ paddingTop: "0" }}>
          <div className="fpw">
            <div className="fpsh">
              <div>
                <span className="fpe">Od zakupu do rozliczenia</span>
                <h2>
                  To, co decyduje o zysku. <span>Pod kontrolą na każdym etapie.</span>
                </h2>
              </div>
              <div className="fpsr">
                <Link className="fpb w" to="/waitlista">
                  Dołącz do listy
                </Link>
              </div>
            </div>
            <div className="fpg fpg3">
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Budżet i koszty
                </p>
                <p className="fpcd">
                  Każdy koszt i faktura trafia do kategorii budżetu. Od razu widać, ile zostało i
                  gdzie budżet jest przekroczony.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Łazienka</span>
                    <span className="fpbar">
                      <i className="o" style={{ width: "92%" }} />
                    </span>
                    <b>18 400 / 20 000 zł</b>
                  </div>
                  <div className="fprw">
                    <span className="nm">Elektryka</span>
                    <span className="fpbar">
                      <i className="" style={{ width: "65%" }} />
                    </span>
                    <b>9 100 / 14 000 zł</b>
                  </div>
                  <div className="fprw">
                    <span className="nm">Podłogi</span>
                    <span className="fpbar">
                      <i className="" style={{ width: "52%" }} />
                    </span>
                    <b>6 300 / 12 000 zł</b>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Etapy
                </p>
                <p className="fpcd">
                  Etapy remontu z listami kontrolnymi. Postęp flipa liczy się sam - z odhaczonych
                  punktów.
                </p>
                <div className="fpvz">
                  <div className="fpchips">
                    <span className="fpchip">
                      <IconCheck width="13" height="13" aria-hidden="true" /> Wyburzenia
                    </span>
                    <span className="fpchip">
                      <IconCheck width="13" height="13" aria-hidden="true" /> Elektryka
                    </span>
                    <span className="fpchip">
                      <IconCheck width="13" height="13" aria-hidden="true" /> Hydraulika
                    </span>
                    <span className="fpchip n">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                      </svg>{" "}
                      Gładzie
                    </span>
                    <span className="fpchip n">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                      </svg>{" "}
                      Podłogi
                    </span>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Finansowanie
                </p>
                <p className="fpcd">
                  Środki własne, inwestorzy i pożyczki. Wkłady i transze każdego flipa w jednym
                  widoku.
                </p>
                <div className="fpvz">
                  <div className="fpbt">
                    <i style={{ width: "46%", background: "#4d9dff" }} />
                    <i style={{ width: "34%", background: "#a78bfa" }} />
                    <i style={{ width: "20%", background: "#f59e0b" }} />
                  </div>
                  <div className="fplg">
                    <span>
                      <i style={{ background: "#4d9dff" }} />
                      Środki własne
                    </span>
                    <span>
                      <i style={{ background: "#a78bfa" }} />
                      Inwestorzy
                    </span>
                    <span>
                      <i style={{ background: "#f59e0b" }} />
                      Pożyczki
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="fpg fpg2" style={{ borderTop: "0" }}>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Sprzedaż
                </p>
                <p className="fpcd">
                  Scenariusze ceny, rezerwacja i akt. Wiesz, na jakim etapie jest każda transakcja.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Cena ofertowa</span>
                    <b>689 000 zł</b>
                  </div>
                  <div className="fprw">
                    <span className="nm">Rezerwacja</span>
                    <span className="fptg b">Podpisana</span>
                  </div>
                  <div className="fprw">
                    <span className="nm">Akt notarialny</span>
                    <small>14 sty</small>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Rozliczenie
                </p>
                <p className="fpcd">
                  Zysk dzieli się według umowy z inwestorem. Każda strona widzi swoją część.
                </p>
                <div className="fpvz">
                  <div className="fpbt">
                    <i style={{ width: "60%", background: "#4d9dff" }} />
                    <i style={{ width: "40%", background: "#a78bfa" }} />
                  </div>
                  <div className="fplg">
                    <span>
                      <i style={{ background: "#4d9dff" }} />
                      Flipper 60%
                    </span>
                    <span>
                      <i style={{ background: "#a78bfa" }} />
                      Inwestor 40%
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: "24px" }}>
              <div className="fpu">
                <div className="fpuh">
                  Dziś w Twoich flipach<small>Aktywność</small>
                </div>
                <div className="fpub">
                  <div className="fprw">
                    <span className="fpok">
                      <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                    </span>
                    <span className="nm">Piotr zakończył etap Instalacje</span>
                    <small>Mokotów 12/3 - 09:42</small>
                  </div>
                  <div className="fprw">
                    <span className="fpok">
                      <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                    </span>
                    <span className="nm">Piotr dodał fakturę do kategorii Łazienka</span>
                    <small>Żoliborz 2/5 - 10:15</small>
                  </div>
                  <div className="fprw">
                    <span className="fpok">
                      <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                    </span>
                    <span className="nm">Mateusz oznaczył transzę jako zapłaconą</span>
                    <small>Wola 3/21 - 11:03</small>
                  </div>
                  <div className="fprw">
                    <span className="fpok">
                      <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                    </span>
                    <span className="nm">Marta dodała rezerwację</span>
                    <small>Ursynów 8/12 - 12:30</small>
                  </div>
                  <div className="fprw">
                    <span className="fpok n">
                      <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                    </span>
                    <span className="nm">Odbiór instalacji</span>
                    <small>Mokotów 12/3 - jutro</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fpx pic">
          <div className="fpw">
            <span className="fpxm">
              <IconProductFlips width="34" height="34" aria-hidden="true" />
            </span>{" "}
            <h2>
              Wszystko o flipie. <i>W jednym</i> miejscu.
            </h2>
            <div>
              <Link className="fpb w" to="/waitlista">
                Dołącz do listy
              </Link>
            </div>
          </div>
          <div className="fpxh" aria-hidden="true">
            <img
              loading="lazy"
              decoding="async"
              src="/img/flipy/stages-hero.webp"
              srcSet="/img/flipy/stages-hero.webp 1344w, /img/flipy/stages-hero@2x.webp 2688w"
              sizes="(min-width: 1220px) 1180px, 100vw"
              width="1344"
              height="752"
              alt=""
            />
            <span style={{ left: "13.9%" }}>
              <i>01</i>Zakup
            </span>
            <span style={{ left: "36.8%" }}>
              <i>02</i>Remont
            </span>
            <span style={{ left: "60.2%" }}>
              <i>03</i>Sprzedaż
            </span>
            <span style={{ left: "82.8%" }}>
              <i>04</i>Rozliczenie
            </span>
          </div>
        </section>
        <section className="fps" style={{ paddingTop: "40px" }}>
          <div className="fpw">
            <div className="fpr">
              <div>
                <h3>Budżet, który pilnuje się sam</h3>
                <p>
                  Planujesz budżet w kategoriach, a każdy koszt i faktura trafia do swojej. Od razu
                  widzisz, ile zostało i co wychodzi ponad plan.
                </p>
              </div>
              <div className="fpv pic">
                <img loading="lazy" decoding="async" src="/img/flipy/budget.webp" alt="" />
                <div className="fpu">
                  <div className="fpuh">
                    Budżet remontu<small>Mokotów 12/3</small>
                  </div>
                  <div className="fpub">
                    <div className="fprw">
                      <span className="nm">Łazienka</span>
                      <span className="fpbar">
                        <i className="o" style={{ width: "92%" }} />
                      </span>
                      <b>18 400 zł</b>
                    </div>
                    <div className="fprw">
                      <span className="nm">Elektryka</span>
                      <span className="fpbar">
                        <i className="" style={{ width: "65%" }} />
                      </span>
                      <b>9 100 zł</b>
                    </div>
                    <div className="fprw">
                      <span className="nm">Kuchnia</span>
                      <span className="fpbar">
                        <i className="" style={{ width: "76%" }} />
                      </span>
                      <b>22 700 zł</b>
                    </div>
                    <div className="fprw">
                      <span className="nm">Podłogi</span>
                      <span className="fpbar">
                        <i className="" style={{ width: "52%" }} />
                      </span>
                      <b>6 300 zł</b>
                    </div>
                    <div className="fprw">
                      <span className="nm">Razem</span>
                      <b>100 500 / 140 000 zł</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="fpr">
              <div>
                <h3>Harmonogram, który liczy postęp za Ciebie</h3>
                <p>
                  Etapy mają listy kontrolne, a postęp flipa wynika z odhaczonych punktów. Nikt nie
                  wpisuje procentów ręcznie.
                </p>
              </div>
              <div className="fpv pic">
                <img loading="lazy" decoding="async" src="/img/flipy/stages.webp" alt="" />
                <div className="fpu">
                  <div className="fpuh">
                    Etapy<small>2 z 5</small>
                  </div>
                  <div className="fpub">
                    <div className="fprw">
                      <span className="fpok">
                        <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                      </span>
                      <span className="nm">Rozbiórka</span>
                      <small>100%</small>
                    </div>
                    <div className="fprw">
                      <span className="fpok n">
                        <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                      </span>
                      <span className="nm">Instalacje</span>
                      <small>60%</small>
                    </div>
                    <div className="fprw">
                      <span className="fpok n">
                        <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                      </span>
                      <span className="nm">Tynki i gładzie</span>
                      <small>0%</small>
                    </div>
                    <div className="fprw">
                      <span className="fpok n">
                        <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                      </span>
                      <span className="nm">Łazienka</span>
                      <small>0%</small>
                    </div>
                    <div className="fprw">
                      <span className="fpok n">
                        <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                      </span>
                      <span className="nm">Malowanie</span>
                      <small>0%</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="fpr">
              <div>
                <h3>Rozliczenie bez arkusza</h3>
                <p>
                  Wkłady, transze i podział zysku są policzone dla każdego flipa. Inwestor widzi
                  swoją część - i tylko swoją.
                </p>
              </div>
              <div className="fpv pic">
                <img loading="lazy" decoding="async" src="/img/flipy/settlement.webp" alt="" />
                <div className="fpu">
                  <div className="fpuh">
                    Rozliczenie<small>Ursynów 8/12</small>
                  </div>
                  <div className="fpub">
                    <div className="fprw">
                      <span className="nm">Cena sprzedaży</span>
                      <b>689 000 zł</b>
                    </div>
                    <div className="fprw">
                      <span className="nm">Koszty i zakup</span>
                      <b>561 000 zł</b>
                    </div>
                    <div className="fprw">
                      <span className="nm">Zysk</span>
                      <b>128 000 zł</b>
                    </div>
                    <div className="fprw">
                      <span className="nm">Flipper 60%</span>
                      <b>76 800 zł</b>
                    </div>
                    <div className="fprw">
                      <span className="nm">Inwestor 40%</span>
                      <b>51 200 zł</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fps">
          <div className="fpw">
            <div className="fpsh">
              <div>
                <span className="fpe">Wszystko w komplecie</span>
                <h2>Wszystko, czego potrzebuje flip</h2>
              </div>
              <div className="fpsr">
                <p>Narzędzia, które do tej pory były w pięciu różnych aplikacjach.</p>
                <Link className="fpb w" to="/waitlista">
                  Dołącz do listy
                </Link>
              </div>
            </div>
            <div className="fpg fpg3">
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Zadania
                </p>
                <p className="fpcd">
                  Listy zadań z osobami, terminami i podzadaniami - dla flipa, firmy i całej
                  przestrzeni.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="fpok">
                      <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                    </span>
                    <span className="nm">Zamówić płytki</span>
                    <small>PZ</small>
                  </div>
                  <div className="fprw">
                    <span className="fpok n">
                      <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                    </span>
                    <span className="nm">Odbiór instalacji</span>
                    <small>MK</small>
                  </div>
                  <div className="fprw">
                    <span className="fpok n">
                      <IconCheck width="12" height="12" strokeWidth="2.6" aria-hidden="true" />
                    </span>
                    <span className="nm">Wycena kuchni</span>
                    <small>KK</small>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Dysk
                </p>
                <p className="fpcd">
                  Dokumenty każdego flipa w folderach. Udostępniasz je osobom, zespołom albo
                  linkiem.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Akt notarialny.pdf</span>
                    <small>PDF</small>
                  </div>
                  <div className="fprw">
                    <span className="nm">Umowa z ekipą.pdf</span>
                    <small>PDF</small>
                  </div>
                  <div className="fprw">
                    <span className="nm">Protokół odbioru.pdf</span>
                    <small>PDF</small>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Aktualności
                </p>
                <p className="fpcd">
                  Wpisy ze zdjęciami prosto z remontu. Zespół i inwestorzy wiedzą, co się dzieje.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Wyburzenia skończone, gruz wywieziony.</span>
                    <small>+4 zdjęcia</small>
                  </div>
                  <div className="fprw">
                    <span className="nm">Klucze odebrane, ekipa wchodzi w poniedziałek.</span>
                    <small>dziś</small>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Ekipy
                </p>
                <p className="fpcd">
                  Baza wykonawców z branżami i historią współpracy przy Twoich flipach.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Elektryk</span>
                    <small>3 flipy</small>
                  </div>
                  <div className="fprw">
                    <span className="nm">Hydraulik</span>
                    <small>2 flipy</small>
                  </div>
                  <div className="fprw">
                    <span className="nm">Glazurnik</span>
                    <small>4 flipy</small>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Szablony
                </p>
                <p className="fpcd">
                  Gotowe zestawy etapów, budżetów i zadań. Nowy flip zaczynasz w kilka minut.
                </p>
                <div className="fpvz">
                  <div className="fpchips">
                    <span className="fpchip">
                      <IconLayoutList width="13" height="13" strokeWidth="2" aria-hidden="true" />{" "}
                      Etapy remontu
                    </span>
                    <span className="fpchip">
                      <IconLayoutList width="13" height="13" strokeWidth="2" aria-hidden="true" />{" "}
                      Budżet 50 m²
                    </span>
                    <span className="fpchip">
                      <IconLayoutList width="13" height="13" strokeWidth="2" aria-hidden="true" />{" "}
                      Zadania startowe
                    </span>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Kalendarz
                </p>
                <p className="fpcd">
                  Terminy, spotkania i zadania ze wszystkich flipów w jednym kalendarzu.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Odbiór instalacji</span>
                    <small>pt 10:00</small>
                  </div>
                  <div className="fprw">
                    <span className="nm">Akt notarialny</span>
                    <small>14 sty</small>
                  </div>
                  <div className="fprw">
                    <span className="nm">Spotkanie z inwestorem</span>
                    <small>wt 15:00</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fps" style={{ paddingTop: "0" }}>
          <div className="fpw">
            <h2 style={{ marginBottom: "40px" }}>Twoje flipy na każdym urządzeniu</h2>
            <div className="fpg" style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
              <div className="fpc fpdv">
                <div>
                  <h3>
                    Biuro, budowa, spotkanie z inwestorem. Swoje flipy masz zawsze przy sobie.
                  </h3>
                  <p className="fpcd" style={{ marginTop: "14px" }}>
                    Estats już dziś działa w przeglądarce telefonu, a aplikacja na iOS i Androida
                    jest w drodze.
                  </p>
                  <div className="fppf" style={{ justifyContent: "flex-start", marginTop: "30px" }}>
                    <span>
                      <IconWorld width="14" height="14" strokeWidth="1.8" aria-hidden="true" />
                      Przeglądarka
                    </span>
                    <span>
                      <IconDeviceMobile width="14" height="14" aria-hidden="true" />
                      iOS <em>Wkrótce</em>
                    </span>
                    <span>
                      <IconDeviceMobile width="14" height="14" aria-hidden="true" />
                      Android <em>Wkrótce</em>
                    </span>
                  </div>
                </div>
                <div className="fpdvs" aria-hidden="true">
                  <div className="fpu dk">
                    <div className="fpuh">
                      Flipy<small>Lista</small>
                    </div>
                    <div className="fpub">
                      <div className="fprw">
                        <span className="nm">Mokotów 12/3</span>
                        <span className="fpbar">
                          <i className="" style={{ width: "60%" }} />
                        </span>
                        <b>100 500 / 140 000 zł</b>
                      </div>
                      <div className="fprw">
                        <span className="nm">Ursynów 8/12</span>
                        <span className="fpbar">
                          <i className="o" style={{ width: "80%" }} />
                        </span>
                        <b>96 650 / 91 500 zł</b>
                      </div>
                      <div className="fprw">
                        <span className="nm">Żoliborz 2/5</span>
                        <span className="fpbar">
                          <i className="" style={{ width: "20%" }} />
                        </span>
                        <b>58 700 / 142 000 zł</b>
                      </div>
                      <div className="fprw">
                        <span className="nm">Wola 3/21</span>
                        <span className="fpbar">
                          <i className="" style={{ width: "0%" }} />
                        </span>
                        <b>0 / 117 000 zł</b>
                      </div>
                      <div className="fprw">
                        <span className="nm">Śródmieście 27/6</span>
                        <span className="fpbar">
                          <i className="" style={{ width: "25%" }} />
                        </span>
                        <b>31 200 / 126 000 zł</b>
                      </div>
                    </div>
                  </div>
                  <div className="fpph">
                    <div className="fpphs">
                      <b>Mokotów 12/3</b>
                      <small>Remont w toku - etap 2 z 5</small>
                      <div className="fpphc">
                        <div className="fprw">
                          <span className="nm">Budżet</span>
                          <b>100 500 zł</b>
                        </div>
                        <div className="fprw">
                          <span className="nm">Postęp</span>
                          <span className="fpbar">
                            <i className="" style={{ width: "60%" }} />
                          </span>
                          <b>60%</b>
                        </div>
                      </div>
                      <div className="fpphc">
                        <div className="fprw">
                          <span className="nm">Instalacje</span>
                          <small>60%</small>
                        </div>
                        <div className="fprw">
                          <span className="nm">Tynki</span>
                          <small>0%</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="fpg fpg3" style={{ borderTop: "0" }}>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Aktualizacja z nieruchomości
                </p>
                <p className="fpcd">Zdjęcia i opis dodasz, zanim wyjdziesz z lokalu.</p>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Koszt w kilka sekund
                </p>
                <p className="fpcd">
                  Kwota, kategoria i faktura od razu trafiają do budżetu flipa.
                </p>
              </div>
              <div className="fpc">
                <p className="fpct">
                  <i />
                  Zadania pod ręką
                </p>
                <p className="fpcd">Co jest na dziś i co po terminie, na jednym ekranie.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="fps fpsec" style={{ paddingTop: "0" }}>
          <div className="fpw">
            <h2 style={{ marginBottom: "40px" }}>
              Twoje flipy widzą <span>tylko Twoi ludzie</span>
            </h2>
            <div className="fpg fpg3">
              <div className="fpc">
                <h3>Role i uprawnienia</h3>
                <p className="fpcd">
                  Każda osoba ma jedną rolę, a zysk, cena zakupu i finansowanie to osobne
                  uprawnienia.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Flipper</span>
                    <small>wszystko</small>
                  </div>
                  <div className="fprw">
                    <span className="nm">Koordynator</span>
                    <small>bez zysku</small>
                  </div>
                  <div className="fprw">
                    <span className="nm">Gość</span>
                    <small>tylko udostępnione</small>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <h3>Inwestor widzi tylko swoje</h3>
                <p className="fpcd">
                  Wyłącznie flipy, w które zainwestował, a z kwot - tylko własny wkład, zysk i
                  wypłaty.
                </p>
                <div className="fpvz">
                  <div className="fprw">
                    <span className="nm">Twój wkład</span>
                    <b>300 000 zł</b>
                  </div>
                  <div className="fprw">
                    <span className="nm">Twój zysk</span>
                    <b>+84 tys. zł</b>
                  </div>
                  <div className="fprw">
                    <span className="nm">Inni inwestorzy</span>
                    <small>niewidoczni</small>
                  </div>
                </div>
              </div>
              <div className="fpc">
                <h3>Nie korzystamy z Twoich danych</h3>
                <p className="fpcd">
                  Twórcy Estats nie wykorzystują danych użytkowników do własnych celów.
                </p>
                <div className="fpvz">
                  <div className="fpchips">
                    <span className="fpchip">
                      <IconCheck width="13" height="13" aria-hidden="true" /> Bez wykorzystania do
                      własnych celów
                    </span>
                    <span className="fpchip">
                      <IconCheck width="13" height="13" aria-hidden="true" /> Nie sprzedajemy danych
                    </span>
                    <span className="fpchip">
                      <IconCheck width="13" height="13" aria-hidden="true" /> Zgodnie z RODO, dane w
                      UE
                    </span>
                  </div>
                </div>
              </div>
            </div>{" "}
            <Link className="fpsl" to="/bezpieczenstwo">
              Więcej o bezpieczeństwie
              <IconArrowRight width="16" height="16" aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section className="fps" style={{ paddingTop: "0" }}>
          <div className="fpw fpfq">
            <h2>
              Masz pytania? <span>Mamy odpowiedzi.</span>
            </h2>
            <div className="fpfl">
              <details className="fpqa">
                <summary>
                  Czym jest Estats Flipy?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  To produkt Estats do prowadzenia flipów: od zakupu nieruchomości, przez remont i
                  koszty, po sprzedaż i rozliczenie z inwestorami.
                </p>
              </details>
              <details className="fpqa">
                <summary>
                  Ile to kosztuje?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Darmowy plan jest na zawsze i nie wymaga karty. Plan płatny wybierzesz, gdy
                  będziesz potrzebował więcej.
                </p>
              </details>
              <details className="fpqa">
                <summary>
                  Czy mogę zaprosić inwestora?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Tak. Inwestor dostaje własny widok i widzi wyłącznie flipy, w które zainwestował -
                  oraz tylko własne kwoty.
                </p>
              </details>
              <details className="fpqa">
                <summary>
                  Kto widzi zysk i cenę zakupu?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Tylko role, którym na to pozwolisz. Koordynator domyślnie prowadzi remont i koszty
                  bez wglądu w zysk i finansowanie.
                </p>
              </details>
              <details className="fpqa">
                <summary>
                  Jak działają faktury z KSeF?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Po połączeniu z KSeF faktury zakupowe trafiają do Estats, a aplikacja podpowiada,
                  do którego flipa i kategorii budżetu je przypisać. Automatyczne przypisywanie jest
                  w wersji beta.
                </p>
              </details>
              <details className="fpqa">
                <summary>
                  Czy aplikacja działa na telefonie?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>Tak, w przeglądarce telefonu. Aplikacja na iOS i Androida jest w drodze.</p>
              </details>
              <details className="fpqa">
                <summary>
                  Kiedy mogę zacząć?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Rejestracja rusza wkrótce. Dołącz do listy oczekujących - zaproszenie przyjdzie
                  e-mailem.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section className="fpend">
          <div className="fpw">
            <h3>Poprowadź kolejny flip w Estats.</h3>
            <p>
              Rejestracja rusza wkrótce. Dołącz do listy oczekujących - zaproszenie przyjdzie
              e-mailem.
            </p>{" "}
            <Link className="fpb" to="/waitlista">
              Dołącz do listy
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter variant="dark" />
    </div>
  );
}
