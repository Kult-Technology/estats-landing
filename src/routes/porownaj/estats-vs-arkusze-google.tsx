import { createFileRoute, Link } from "@tanstack/react-router";

import { IconArrowRight, IconCheck, IconPlus } from "../../components/icons";
import { HoverRing } from "../../components/hover-ring";
import { SiteFooter } from "../../components/site-footer";
import { SiteNav } from "../../components/site-nav";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/porownaj.css?url";

export const Route = createFileRoute("/porownaj/estats-vs-arkusze-google")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/porownaj/estats-vs-arkusze-google",
      title: "Estats vs. Arkusze Google | Porównanie dla flipperów",
      description:
        "Arkusz liczy komórki, Estats prowadzi flipy: etapy, budżet, finansowanie, sprzedaż i widok inwestora w jednej aplikacji - bez formuł do pilnowania.",
      crumb: "Estats vs. Arkusze Google",
      stylesheet: pageCss,
    }),
  component: VsSheetsPage,
});

function VsSheetsPage() {
  return (
    <div className="es vs">
      <SiteNav />
      <main className="vsm">
        <section className="vsh">
          <div className="vsw vshi">
            <div>
              <span className="vse">Estats vs. Arkusze Google</span>
              <h1>
                <span className="hfade">Arkusz liczy komórki. Estats prowadzi flipy.</span>
              </h1>
              <p className="vsp">
                Alternatywa dla arkuszy przy flipach: etapy, budżet, finansowanie, sprzedaż i widok
                inwestora w jednej aplikacji - bez formuł do pilnowania.
              </p>
              <div className="vshb">
                <Link className="btn" to="/waitlista">
                  <HoverRing />
                  Zacznij. ZA DARMO
                </Link>
                <a className="vsb2" href="#porownanie">
                  Zobacz porównanie
                </a>
                <span className="vsfree">
                  <b>Trwają zamknięte testy.</b>Wpuszczamy kolejne osoby.
                </span>
              </div>
              <p className="vsnote">
                <img src="/img/brand/mark.svg" alt="" />
                <b>Estats</b>vs
                <img src="/img/logos/google-sheets.svg" alt="" />
                <b>Arkusze Google</b>
              </p>
            </div>
            <div className="vsv vsgA" aria-hidden="true">
              <div className="vsk vsa1">
                <div className="vskh">
                  <img src="/img/logos/google-sheets.svg" alt="" />
                  Flipy 2026 - kopia (3)<small>Edytują 4 osoby</small>
                </div>
                <div className="vsa1g">
                  <b />
                  <b>A</b>
                  <b>B</b>
                  <b>C</b>
                  <b>D</b>
                  <b>1</b>
                  <span>Flip</span>
                  <span>Zakup</span>
                  <span>Remont</span>
                  <span>Zysk</span>
                  <b>2</b>
                  <span>Mokotów 12/3</span>
                  <span>412 000</span>
                  <span>98 400</span>
                  <span>84 000</span>
                  <b>3</b>
                  <span>Ursynów 8/12</span>
                  <span>498 000</span>
                  <span>63 000</span>
                  <i>
                    <u>128 000</u>
                    <s>#REF!</s>
                  </i>
                  <b>4</b>
                  <span>Żoliborz 2/5</span>
                  <span>365 000</span>
                  <span>41 200</span>
                  <span>=D2+D3</span>
                  <b>5</b>
                  <span>Razem</span>
                  <span>1 275 000</span>
                  <span>202 600</span>
                  <i>
                    <u>212 000</u>
                    <s>#REF!</s>
                  </i>
                </div>
              </div>
              <div className="vsk vsa2">
                <div className="vskh">
                  <img src="/img/brand/mark.svg" alt="" />
                  Ursynów 8/12<i className="vstag vsG">Sprzedaż</i>
                </div>
                <div className="vskr">
                  Budżet remontu<b>63 000 / 70 000 zł</b>
                </div>
                <div className="vsbar">
                  <u style={{ width: "90%" }} />
                </div>
                <div className="vskr">
                  Finansowanie<b>Środki własne · Inwestor</b>
                </div>
                <div className="vskr">
                  Zysk
                  <b className="vsgn">
                    <span className="vswipe">+128 000 zł</span>
                  </b>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss">
          <div className="vsw">
            <div className="vsvd">
              <div className="vsvdl">
                <span className="vse">Werdykt</span>
                <h2 className="vsl">
                  Estats sprawdza się lepiej, gdy flipów, ludzi i pieniędzy przybywa
                </h2>
                <p className="vsp">
                  Zwykle zaczyna się od jednego arkusza. Potem dochodzą kolejne flipy, inwestor,
                  ekipa i druga karta z kosztami - i arkusz, który pasował jednej osobie, przestaje
                  pasować wszystkim.
                </p>
                <p className="vschips">
                  <span>
                    <IconCheck width="16" height="16" aria-hidden="true" />
                    Kilka flipów naraz
                  </span>
                  <span>
                    <IconCheck width="16" height="16" aria-hidden="true" />
                    Zespół i ekipy
                  </span>
                  <span>
                    <IconCheck width="16" height="16" aria-hidden="true" />
                    Flipy z inwestorami
                  </span>
                </p>
              </div>
              <div className="vsrs">
                <small>Cztery powody</small>
                <div className="vsr">
                  <b>Budżet i koszty liczą się same.</b>
                  <span>
                    Koszt dodajesz raz. Kategorie, plan i wykonanie budżetu aktualizują się bez
                    formuł.
                  </span>
                </div>
                <div className="vsr">
                  <b>Każdy widzi tyle, ile powinien.</b>
                  <span>Role i uprawnienia zamiast udostępniania całego pliku.</span>
                </div>
                <div className="vsr">
                  <b>Inwestor ma własny widok.</b>
                  <span>
                    Wkład, zysk i wypłaty czyta w Estats Inwestor - bez osobnego pliku dla każdego.
                  </span>
                </div>
                <div className="vsr">
                  <b>Etapy, zadania i dokumenty są przy flipie.</b>
                  <span>To, co w arkuszu jest kolorem komórki, tu ma termin, osobę i postęp.</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc" id="porownanie">
          <div className="vsw">
            <span className="vse">Zobacz różnicę</span>
            <h2>
              <span className="hfade">Estats i Arkusze Google w szczegółach</span>
            </h2>
            <p className="vsp">
              Co każde narzędzie robi samo, a co trzeba w nim zbudować i pilnować ręcznie.
            </p>
            <div className="vstw">
              <table className="vst">
                <thead>
                  <tr>
                    <th />
                    <th className="vsE" scope="col">
                      <p>
                        <span>
                          <img
                            loading="lazy"
                            decoding="async"
                            src="/img/brand/logo.svg"
                            alt="Estats"
                          />
                        </span>
                      </p>
                      <Link className="btn" to="/waitlista">
                        Zacznij
                      </Link>
                    </th>
                    <th scope="col">
                      <span>
                        <img
                          loading="lazy"
                          decoding="async"
                          src="/img/logos/google-sheets.svg"
                          alt=""
                        />
                        Arkusze Google
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="vsg">
                    <th scope="colgroup">W skrócie</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Czym jest</b>
                      <small>Do czego powstało narzędzie.</small>
                    </th>
                    <td className="vsE">
                      <b>Aplikacja do flipów</b>
                      <small>Etapy, pieniądze, ludzie i dokumenty razem</small>
                    </td>
                    <td>
                      <b>Arkusz kalkulacyjny</b>
                      <small>Do wszystkiego - strukturę budujesz sam</small>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Dla kogo</b>
                      <small>Kto pracuje w nim na co dzień.</small>
                    </th>
                    <td className="vsE">
                      <b>Flipperzy, zespoły i inwestorzy</b>
                    </td>
                    <td>
                      <b>Każdy, kto liczy w tabelach</b>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Plan darmowy</b>
                      <small>Czy można zacząć bez płacenia.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Tak
                      </b>
                      <small>Płatne narzędzie z darmowym planem</small>
                    </td>
                    <td>
                      <b>Tak</b>
                      <small>W ramach konta Google</small>
                    </td>
                  </tr>
                  <tr className="vsg">
                    <th scope="colgroup">Flip</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Etapy remontu</b>
                      <small>Harmonogram i postęp prac.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Etapy z listami kontrolnymi
                      </b>
                      <small>Postęp liczy się z odhaczonych punktów</small>
                    </td>
                    <td>
                      <b>Ręcznie</b>
                      <small>Kolumny, kolory i własne formuły</small>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Budżet i koszty</b>
                      <small>Plan i wykonanie budżetu remontu.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Budżet według kategorii
                      </b>
                      <small>Plan i wykonanie przy każdym koszcie</small>
                    </td>
                    <td>
                      <b>Ręcznie</b>
                      <small>Tabela kosztów i formuły sum</small>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Faktury z KSeF</b>
                      <small>Faktury zakupowe przy kosztach.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Faktury pobierane z KSeF
                      </b>
                      <small>Automatyczne przypisywanie do kosztów - w wersji beta</small>
                    </td>
                    <td>
                      <b>Brak</b>
                      <small>Faktury przepisujesz sam</small>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Finansowanie i podział zysku</b>
                      <small>Skąd są pieniądze i kto ile zarabia.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Środki własne, inwestorzy, pożyczki
                      </b>
                      <small>Raty, wypłaty i udział w zysku</small>
                    </td>
                    <td>
                      <b>Ręcznie</b>
                      <small>Własne formuły podziału</small>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Sprzedaż i rozliczenie</b>
                      <small>Od rezerwacji do wypłat po akcie.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Rezerwacja, akt, rozliczenie
                      </b>
                    </td>
                    <td>
                      <b>Ręcznie</b>
                    </td>
                  </tr>
                  <tr className="vsg">
                    <th scope="colgroup">Ludzie i dostęp</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Role i uprawnienia</b>
                      <small>Kto co widzi i zmienia.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Role w przestrzeni
                      </b>
                      <small>
                        Administrator, Flipper, Koordynator, Sprzedawca, Gość i własne role
                      </small>
                    </td>
                    <td>
                      <b>Uprawnienia do pliku</b>
                      <small>Przeglądanie, komentowanie albo edycja</small>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Widok inwestora</b>
                      <small>Co dostaje osoba, która finansuje flipa.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Estats Inwestor
                      </b>
                      <small>Każdy inwestor widzi tylko swoje pieniądze</small>
                    </td>
                    <td>
                      <b>Osobny plik lub karta</b>
                      <small>Przygotowujesz i aktualizujesz ją sam</small>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Zadania i terminy</b>
                      <small>Kto, co i do kiedy.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Zadania z osobami i terminami
                      </b>
                    </td>
                    <td>
                      <b>Ręcznie</b>
                      <small>Lista w komórkach</small>
                    </td>
                  </tr>
                  <tr className="vsg">
                    <th scope="colgroup">Pliki i historia</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Dokumenty i zdjęcia</b>
                      <small>Umowy, faktury, zdjęcia z remontu.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Dysk przy każdym flipie
                      </b>
                    </td>
                    <td>
                      <b>Linki do plików</b>
                      <small>Pliki trzymasz osobno</small>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Historia zmian</b>
                      <small>Kto, co i kiedy zmienił.</small>
                    </th>
                    <td className="vsE">
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Aktywność flipa
                      </b>
                    </td>
                    <td>
                      <b>Historia wersji pliku</b>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Dowolne obliczenia</b>
                      <small>Własne analizy i wykresy.</small>
                    </th>
                    <td className="vsE">
                      <b>Gotowe liczby flipa</b>
                      <small>Bez własnych formuł</small>
                    </td>
                    <td>
                      <b>Dowolne formuły i wykresy</b>
                      <small>Tu arkusz jest mocniejszy</small>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="vss vsc">
          <div className="vsw">
            <span className="vse">Co naprawdę robi różnicę</span>
            <h2>Co się zmienia, gdy flip ma swoją aplikację</h2>
            <div className="vsfr">
              <div>
                <h3>Jedna nadpisana formuła zmienia wynik całego arkusza</h3>
                <p className="vsp">
                  W arkuszu budżet jest tak dobry, jak ostatnia osoba, która go edytowała. W Estats
                  koszt to wpis z kategorią, kwotą i fakturą - suma nie zależy od formuły, którą
                  ktoś mógł przesunąć.
                </p>
                <Link className="vslk" to="/flipy">
                  Zobacz Estats Flipy
                  <IconArrowRight width="16" height="16" aria-hidden="true" />
                </Link>
              </div>
              <div className="vsfv vsgA" aria-hidden="true">
                <div className="vsk vsold vsk1">
                  <div className="vskh">
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/img/logos/google-sheets.svg"
                      alt=""
                    />
                    Budżet remontu
                  </div>
                  <span className="vscell">=SUMA(C2:C19)</span>
                  <span className="vscell vsR">#REF!</span>
                </div>
                <div className="vsk vsk2">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Mokotów 12/3 · Budżet
                  </div>
                  <div className="vskr">
                    Wydano<b>104 780 / 140 000 zł</b>
                  </div>
                  <div className="vsbar">
                    <u style={{ width: "75%" }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="vsfr vsalt">
              <div>
                <h3>Inwestor dostaje swój widok, a nie kopię pliku</h3>
                <p className="vsp">
                  Żeby pokazać inwestorowi tylko jego liczby, w arkuszu przygotowujesz osobny plik i
                  pilnujesz, by był aktualny. W Estats inwestor loguje się do swojego Inwestora i
                  widzi własny wkład, zysk i wypłaty.
                </p>
                <Link className="vslk" to="/inwestor">
                  Zobacz Estats Inwestor
                  <IconArrowRight width="16" height="16" aria-hidden="true" />
                </Link>
              </div>
              <div className="vsfv vsgE" aria-hidden="true">
                <div className="vsk vsold vsk1">
                  <div className="vskh">
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/img/logos/google-sheets.svg"
                      alt=""
                    />
                    Udostępnione inwestorom
                  </div>
                  <span className="vscell">Inwestor_A.xlsx</span>
                  <span className="vscell">Inwestor_B (nowy).xlsx</span>
                </div>
                <div className="vsk vsk2">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Fundusz rodzinny<small>Inwestor</small>
                  </div>
                  <div className="vskr">
                    Twój wkład<b>300 000 zł</b>
                  </div>
                  <div className="vskr">
                    Twój zysk<b className="vsgn">+51 200 zł</b>
                  </div>
                  <div className="vskr">
                    Wypłata po akcie<b>29 gru</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="vsfr">
              <div>
                <h3>Etap to coś więcej niż kolor komórki</h3>
                <p className="vsp">
                  Zielona komórka nie powie, kto odpowiada za odbiór i co zostało do zrobienia. Etap
                  w Estats ma listę kontrolną, osoby i terminy, a postęp flipa liczy się sam.
                </p>
              </div>
              <div className="vsfv vsgB" aria-hidden="true">
                <div className="vsk vsold vsk1">
                  <div className="vskh">
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/img/logos/google-sheets.svg"
                      alt=""
                    />
                    Harmonogram
                  </div>
                  <span className="vscell vsG">Rozbiórka</span>
                  <span className="vscell vsG">Instalacje</span>
                  <span className="vscell vsY">Łazienka</span>
                  <span className="vscell">Kuchnia</span>
                </div>
                <div className="vsk vsk2">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Etap: Łazienka<i className="vstag vsG">3 z 5</i>
                  </div>
                  <div className="vsck">
                    <i>
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Płytki ścienne
                    <img
                      loading="lazy"
                      decoding="async"
                      className="vsav vsavr"
                      src="/img/avatars/piotr.jpg"
                      alt=""
                    />
                  </div>
                  <div className="vsck">
                    <i className="vsN">
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Biały montaż
                    <img
                      loading="lazy"
                      decoding="async"
                      className="vsav vsavr"
                      src="/img/avatars/jan.jpg"
                      alt=""
                    />
                  </div>
                  <div className="vsbar">
                    <u style={{ width: "60%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss">
          <div className="vsw">
            <h2 className="vsl">Flip w liczbach, a nie w formułach</h2>
            <p className="vsp">
              Policzmy na przykładzie: 5 flipów i 3 inwestorów. W arkuszu to karta na każdego flipa,
              zestawienie zbiorcze i osobny plik dla każdego inwestora.
            </p>
            <div className="vsnum">
              <p className="vsnl">
                <i />
                Arkusze Google
                <i className="vsnE" />
                Estats
              </p>
              <div>
                <b>
                  <s>9</s>
                  <IconArrowRight width="26" height="26" aria-hidden="true" />
                  <u>1</u>
                </b>
                <em>Miejsca, które trzeba aktualizować</em>
                <span>
                  W arkuszu 5 kart flipów, zestawienie i 3 pliki inwestorów. W Estats jedna
                  przestrzeń.
                </span>
              </div>
              <div>
                <b>
                  <s>4</s>
                  <IconArrowRight width="26" height="26" aria-hidden="true" />
                  <u>1</u>
                </b>
                <em>Zmiany po dodaniu jednego kosztu</em>
                <span>
                  W arkuszu wiersz, suma kategorii, zestawienie i plik inwestora. W Estats jeden
                  wpis.
                </span>
              </div>
              <div>
                <b>
                  <s>3</s>
                  <IconArrowRight width="26" height="26" aria-hidden="true" />
                  <u>0</u>
                </b>
                <em>Pliki przygotowywane dla inwestorów</em>
                <span>W Estats każdy inwestor ma własny widok swoich pieniędzy.</span>
              </div>
            </div>
            <p className="vsfoot">
              To przykład do policzenia na własnych flipach, a nie wynik pomiaru.
            </p>
          </div>
        </section>
        <section className="vss">
          <div className="vsw">
            <span className="vse">Co wybrać</span>
            <h2>Estats czy Arkusze Google?</h2>
            <p className="vsp">
              Arkusz wystarczy do jednej kalkulacji. Do prowadzenia flipów z zespołem i inwestorami
              lepszy będzie Estats.
            </p>
            <div className="vsdc">
              <div>
                <div className="vspick">
                  <h3>Kiedy wybrać Estats</h3>
                  <ul className="vsul">
                    <li>
                      <IconCheck width="16" height="16" aria-hidden="true" />
                      Prowadzisz kilka flipów naraz i chcesz widzieć je w jednym miejscu.
                    </li>
                    <li>
                      <IconCheck width="16" height="16" aria-hidden="true" />
                      Flipy finansują inwestorzy, którzy mają widzieć swoje pieniądze.
                    </li>
                    <li>
                      <IconCheck width="16" height="16" aria-hidden="true" />
                      Nad flipem pracuje zespół: koordynator, ekipy, sprzedawca.
                    </li>
                  </ul>{" "}
                  <Link className="btn" to="/waitlista">
                    Zacznij
                  </Link>
                </div>
                <div className="vswhen">
                  <b>Kiedy arkusz wystarczy</b>
                  <ul className="vsul vsN">
                    <li>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12l14 0" />
                      </svg>
                      Liczysz opłacalność jednego zakupu.
                    </li>
                    <li>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12l14 0" />
                      </svg>
                      Pracujesz sam i nikomu nie udostępniasz liczb.
                    </li>
                    <li>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12l14 0" />
                      </svg>
                      Potrzebujesz niestandardowej analizy lub wykresu.
                    </li>
                  </ul>
                </div>
              </div>
              <table className="vsfit">
                <thead>
                  <tr>
                    <th scope="col">Werdykt według sytuacji</th>
                    <th scope="col">Lepszy wybór</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Kilka flipów jednocześnie</td>
                    <td>
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Estats
                      </b>
                    </td>
                  </tr>
                  <tr>
                    <td>Flipy finansowane przez inwestorów</td>
                    <td>
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Estats
                      </b>
                    </td>
                  </tr>
                  <tr>
                    <td>Zespół i ekipy remontowe</td>
                    <td>
                      <b>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Estats
                      </b>
                    </td>
                  </tr>
                  <tr>
                    <td>Pierwsza kalkulacja zakupu</td>
                    <td>Arkusze Google</td>
                  </tr>
                  <tr>
                    <td>Własna analiza rynku</td>
                    <td>Arkusze Google</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="vss vsc">
          <div className="vsw">
            <span className="vse">Zmiana</span>
            <h2>Od arkusza do pierwszego flipa w Estats</h2>
            <div className="vsst">
              <div className="vsstep">
                <i>1</i>
                <b>Dołącz do listy</b>
                <span>
                  Wpuszczamy kolejne osoby do zamkniętych testów.
                  <br />
                  Zaproszenie przyjdzie e-mailem.
                </span>
              </div>
              <div className="vsstep">
                <i>2</i>
                <b>Dodaj flipa i budżet</b>
                <span>Zacznij od szablonu etapów i budżetu albo wpisz własne kategorie.</span>
              </div>
              <div className="vsstep">
                <i>3</i>
                <b>Zaproś zespół i inwestorów</b>
                <span>Każdy dostaje rolę i widzi tyle, ile powinien.</span>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc">
          <div className="vsw">
            <span className="vse">Odpowiedzi</span>
            <h2>Najczęstsze pytania</h2>
            <div className="vsfq">
              <details className="vsqa">
                <summary>
                  Czy Estats zastąpi mi arkusz?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>
                  W prowadzeniu flipów - tak: etapy, koszty, finansowanie, sprzedaż i rozliczenie
                  mają w Estats swoje miejsce. Do własnych analiz i nietypowych wyliczeń arkusz
                  nadal się przyda.
                </p>
              </details>
              <details className="vsqa">
                <summary>
                  Czy muszę znać formuły?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>
                  Nie. Sumy budżetu, postęp etapów i podział zysku liczą się na podstawie tego, co
                  wpisujesz we flipie.
                </p>
              </details>
              <details className="vsqa">
                <summary>
                  Co widzi inwestor?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>
                  Flipy, w które zainwestował, a z pieniędzy wyłącznie własny wkład, zysk i wypłaty.
                </p>
              </details>
              <details className="vsqa">
                <summary>
                  Ile to kosztuje?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>Estats to płatne narzędzie z darmowym planem.</p>
              </details>
              <details className="vsqa">
                <summary>
                  Gdzie są przechowywane dane?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>
                  W Unii Europejskiej. Więcej na stronie{" "}
                  <Link to="/bezpieczenstwo">Bezpieczeństwo</Link>.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section className="vscta">
          <div className="vsw">
            <h2>
              <span className="hfade">Zamień arkusz na aplikację, która zna Twoje flipy.</span>
            </h2>
            <p className="vsp">
              Wpuszczamy kolejne osoby do zamkniętych testów.
              <br />
              Zaproszenie przyjdzie e-mailem.
            </p>{" "}
            <Link className="btn" to="/waitlista">
              Dołącz do waitlisty
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
