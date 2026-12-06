import { createFileRoute, Link } from "@tanstack/react-router";

import { IconCheck, IconCircleMinus, IconEye, IconX } from "../../components/icons";
import { HoverRing } from "../../components/hover-ring";
import { SiteFooter } from "../../components/site-footer";
import { SiteNav } from "../../components/site-nav";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/porownaj.css?url";

export const Route = createFileRoute("/porownaj/estats-vs-trello")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/porownaj/estats-vs-trello",
      title: "Estats vs. Trello | Porównanie dla flipperów",
      description:
        "Tablica dobrze pokazuje zadania. Flip to także budżet, finansowanie, sprzedaż i inwestorzy - w Estats wszystko jest w jednym miejscu. Porównaj z Trello.",
      crumb: "Estats vs. Trello",
      stylesheet: pageCss,
    }),
  component: VsTrelloPage,
});

function VsTrelloPage() {
  return (
    <div className="es vs">
      <SiteNav />
      <main className="vsm">
        <section className="vsh">
          <div className="vsw vshi">
            <div>
              <span className="vse">Estats vs. Trello</span>
              <h1>
                <span className="hfade">Trello przesuwa karty. Estats dopina flipy.</span>
              </h1>
              <p className="vsp">
                Tablica dobrze pokazuje zadania. Flip to także budżet, finansowanie, sprzedaż i
                inwestorzy - w Estats wszystko jest w jednym miejscu.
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
                <img src="/img/logos/trello.svg" alt="" />
                <b>Trello</b>
              </p>
            </div>
            <div className="vsv vsgB" aria-hidden="true">
              <div className="vsk vsb1">
                <div className="vskh">
                  <img src="/img/logos/trello.svg" alt="" />
                  Remont Mokotów<small>Tablica</small>
                </div>
                <div className="vsb1c">
                  <div>
                    <b>Do zrobienia</b>
                    <span>Zamówić drzwi</span>
                  </div>
                  <div>
                    <b>W toku</b>
                    <span>Elektryka</span>
                    <span className="vsgap" />
                  </div>
                  <div>
                    <b>Gotowe</b>
                    <span>Wyburzenia</span>
                    <span>Hydraulika</span>
                    <span className="vsgap vsgp3" />
                  </div>
                </div>
                <span className="vsdrag">
                  Płytki do łazienki
                  <i className="vsptr" />
                </span>
              </div>
              <div className="vsk vsb2k">
                <div className="vskh">
                  <img src="/img/brand/mark.svg" alt="" />
                  Mokotów 12/3<i className="vstag vsG">Remont</i>
                </div>
                <div className="vskr">
                  Etap Łazienka<b>3 z 5</b>
                </div>
                <div className="vskr">
                  Budżet remontu<b>104 780 / 140 000 zł</b>
                </div>
                <div className="vsbar">
                  <u style={{ width: "75%" }} />
                </div>
                <div className="vskr">
                  Zysk
                  <b className="vsgn">
                    <span className="vswipe">+84 000 zł</span>
                  </b>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc">
          <div className="vsw">
            <h2>Tablica to nie cały flip</h2>
            <p className="vsp">
              Karty dobrze pokazują, co jest do zrobienia. O pieniądzach flipa milczą.
            </p>
            <div className="vspn">
              <div className="vspi">
                <i>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2m4 -14h6m-6 4h6m-2 4h2" />
                  </svg>
                </i>
                <div>
                  <b>Karta nie zna budżetu</b>
                  <span>Koszty i faktury liczysz w osobnym pliku.</span>
                </div>
              </div>
              <div className="vspi">
                <i>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    <path d="M14.8 9a2 2 0 0 0 -1.8 -1h-2a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4h-2a2 2 0 0 1 -1.8 -1" />
                    <path d="M12 7v10" />
                  </svg>
                </i>
                <div>
                  <b>Zysk liczysz obok</b>
                  <span>Podział zysku i wypłaty nie mieszczą się na tablicy.</span>
                </div>
              </div>
              <div className="vspi">
                <i>
                  <IconEye width="22" height="22" strokeWidth="1.8" aria-hidden="true" />
                </i>
                <div>
                  <b>Inwestor nie ma swojego widoku</b>
                  <span>Zapraszasz go do tablicy albo wysyłasz podsumowania.</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc">
          <div className="vsw">
            <span className="vse">Flip to więcej niż zadania</span>
            <h2>
              <span className="hfade">Zadania to dopiero początek flipa</span>
            </h2>
            <div className="vsfr">
              <div>
                <h3>Etapy z postępem, nie tylko kolumny</h3>
                <p className="vsp">
                  Etap ma listę kontrolną, terminy i osoby. Postęp flipa liczy się z odhaczonych
                  punktów.
                </p>
              </div>
              <div className="vsfv vsgB" aria-hidden="true">
                <div className="vsk vskm">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Etap: Łazienka<i className="vstag vsG">W toku</i>
                  </div>
                  <div className="vsck">
                    <i>
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Hydraulika - podejścia
                    <img
                      loading="lazy"
                      decoding="async"
                      className="vsav vsavr"
                      src="/img/avatars/jan.jpg"
                      alt=""
                    />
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
                    <i>
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Płytki podłogowe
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
                  <div className="vsck">
                    <i className="vsN">
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Odbiór etapu
                    <img
                      loading="lazy"
                      decoding="async"
                      className="vsav vsavr"
                      src="/img/avatars/karolina.jpg"
                      alt=""
                    />
                  </div>
                  <div className="vsbar">
                    <u style={{ width: "60%" }} />
                  </div>
                  <div className="vskr">
                    Postęp etapu<b>3 z 5</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="vsfr vsalt">
              <div>
                <h3>Budżet obok zadań</h3>
                <p className="vsp">
                  Koszty, kategorie i faktury są przy flipie. Plan i wykonanie budżetu widzisz bez
                  drugiego narzędzia.
                </p>
              </div>
              <div className="vsfv vsgA" aria-hidden="true">
                <div className="vsk vskm">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Mokotów 12/3 · Budżet
                  </div>
                  <div className="vskr">
                    Łazienka<b>18 400 / 22 000 zł</b>
                  </div>
                  <div className="vsbar">
                    <u style={{ width: "84%" }} />
                  </div>
                  <div className="vskr">
                    Kuchnia<b>22 700 / 30 000 zł</b>
                  </div>
                  <div className="vsbar">
                    <u style={{ width: "76%" }} />
                  </div>
                  <div className="vskr">
                    Elektryka<b>9 100 / 12 000 zł</b>
                  </div>
                  <div className="vsbar">
                    <u style={{ width: "76%" }} />
                  </div>
                  <div className="vskr">
                    Razem budżet<b>104 780 / 140 000 zł</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="vsfr">
              <div>
                <h3>Finansowanie i podział zysku</h3>
                <p className="vsp">
                  Środki własne, inwestorzy i pożyczki, raty i wypłaty - a po sprzedaży rozliczenie.
                </p>
              </div>
              <div className="vsfv vsgE" aria-hidden="true">
                <div className="vsk vskm">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Ursynów 8/12 · Finansowanie<i className="vstag vsG">Rozliczone</i>
                  </div>
                  <div className="vskr">
                    Środki własne<b>198 000 zł</b>
                  </div>
                  <div className="vskr">
                    Inwestor<b>300 000 zł</b>
                  </div>
                  <div className="vssp">
                    <u style={{ width: "40%" }} />
                    <s />
                  </div>
                  <div className="vskr">
                    Zysk po sprzedaży<b>128 000 zł</b>
                  </div>
                  <div className="vskr">
                    Flipper 60% · Inwestor 40%<b>76 800 · 51 200 zł</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="vsfr vsalt">
              <div>
                <h3>Każdy ma swój widok</h3>
                <p className="vsp">
                  Koordynator widzi remont, sprzedawca sprzedaż, a inwestor swoje pieniądze.
                </p>
              </div>
              <div className="vsfv vsgD" aria-hidden="true">
                <div className="vsk vskm">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Mokotów 12/3 · Zespół
                  </div>
                  <div className="vskr">
                    <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <img
                        loading="lazy"
                        decoding="async"
                        className="vsav"
                        src="/img/avatars/karolina.jpg"
                        alt=""
                      />
                      Mateusz
                    </span>
                    <b>Flipper</b>
                  </div>
                  <div className="vskr">
                    <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <img
                        loading="lazy"
                        decoding="async"
                        className="vsav"
                        src="/img/avatars/piotr.jpg"
                        alt=""
                      />
                      Piotr
                    </span>
                    <b>Koordynator</b>
                  </div>
                  <div className="vskr">
                    <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <img
                        loading="lazy"
                        decoding="async"
                        className="vsav"
                        src="/img/avatars/marta.jpg"
                        alt=""
                      />
                      Marta
                    </span>
                    <b>Sprzedawca</b>
                  </div>
                  <div className="vskr">
                    <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <i className="vsav vsavf">F</i>Fundusz rodzinny
                    </span>
                    <b>Inwestor</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc" id="porownanie">
          <div className="vsw">
            <span className="vse">Porównanie</span>
            <h2>
              <span className="hfade">Estats daje flipperom więcej niż tablica</span>
            </h2>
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
                        <img loading="lazy" decoding="async" src="/img/logos/trello.svg" alt="" />
                        Trello
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      <b>Zadania z osobami i terminami</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Listy kontrolne</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Etapy remontu z postępem</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsP">
                        <IconCircleMinus width="18" height="18" aria-hidden="true" />
                        <em>na listach</em>
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Budżet remontu i koszty</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsN">
                        <IconX width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Faktury z KSeF</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsN">
                        <IconX width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Automatyczne przypisywanie faktur do kosztów</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                        <i className="vsbeta">Beta</i>
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsN">
                        <IconX width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Finansowanie: środki własne, inwestorzy, pożyczki</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsN">
                        <IconX width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Podział zysku i rozliczenie sprzedaży</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsN">
                        <IconX width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Widok inwestora</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsN">
                        <IconX width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Role: koordynator, sprzedawca, inwestor</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsN">
                        <IconX width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Dokumenty i zdjęcia przy flipie</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsP">
                        <IconCircleMinus width="18" height="18" aria-hidden="true" />
                        <em>załączniki kart</em>
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Ekipy i wykonawcy</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsN">
                        <IconX width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Szablony etapów i budżetu</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsP">
                        <IconCircleMinus width="18" height="18" aria-hidden="true" />
                        <em>szablony tablic</em>
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Automatyzacje i integracje</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk vsN">
                        <IconX width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Aplikacja mobilna</b>
                    </th>
                    <td className="vsE">
                      <i className="vssoon">Wkrótce</i>
                    </td>
                    <td>
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="vsleg">
              <span>
                <IconCheck width="16" height="16" aria-hidden="true" /> Jest
              </span>
              <span>
                <IconCircleMinus width="16" height="16" aria-hidden="true" /> Częściowo lub ręcznie
              </span>
              <span>
                <IconX width="16" height="16" aria-hidden="true" /> Brak
              </span>
            </p>
          </div>
        </section>
        <section className="vscta">
          <div className="vsw">
            <h2>
              <span className="hfade">Wszystko, czego potrzebuje flip. Nie tylko zadania.</span>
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
