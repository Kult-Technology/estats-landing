import { createFileRoute, Link } from "@tanstack/react-router";

import { IconCheck, IconCheckbox, IconCircleMinus, IconUsers, IconX } from "../../components/icons";
import { HoverRing } from "../../components/hover-ring";
import { SiteFooter } from "../../components/site-footer";
import { SiteNav } from "../../components/site-nav";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/porownaj.css?url";

export const Route = createFileRoute("/porownaj/estats-vs-kalendarz-google")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/porownaj/estats-vs-kalendarz-google",
      title: "Estats vs. Kalendarz Google | Porównanie dla flipperów",
      description:
        "Akt, odbiór etapu, rata inwestora - w Estats każdy termin jest połączony z flipem, kwotą i ludźmi. Porównaj Estats z Kalendarzem Google.",
      crumb: "Estats vs. Kalendarz Google",
      stylesheet: pageCss,
    }),
  component: VsCalendarPage,
});

function VsCalendarPage() {
  return (
    <div className="es vs">
      <SiteNav />
      <main className="vsm">
        <section className="vsh vshc">
          <div className="vsw">
            <div className="vshct">
              <span className="vse">Estats vs. Kalendarz Google</span>
              <h1>
                <span className="hfade">Kalendarz zna datę. Estats wie, co się za nią kryje.</span>
              </h1>
              <p className="vsp">
                Akt, odbiór etapu, rata inwestora - w Estats termin jest połączony z flipem, kwotą i
                ludźmi.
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
                <img src="/img/logos/google-calendar.svg" alt="" />
                <b>Kalendarz Google</b>
              </p>
            </div>
            <div className="vsv vsvw vsgE" aria-hidden="true">
              <div className="vsk vse1">
                <div className="vskh">
                  <img src="/img/logos/google-calendar.svg" alt="" />
                  Grudzień 2026<small>Tydzień</small>
                </div>
                <div className="vswk">
                  <div>
                    <b>pon 7</b>
                  </div>
                  <div>
                    <b>wt 8</b>
                    <span className="vsev">9:00 Odbiór instalacji</span>
                  </div>
                  <div>
                    <b>śr 9</b>
                  </div>
                  <div>
                    <b>czw 10</b>
                    <span className="vsev vsev2">12:00 Akt notarialny</span>
                  </div>
                  <div>
                    <b>pt 11</b>
                  </div>
                  <div>
                    <b>sob 12</b>
                    <span className="vsev vsev3">Rata inwestora</span>
                  </div>
                  <div>
                    <b>nd 13</b>
                  </div>
                </div>
              </div>
              <div className="vsk vspop vspop1">
                <div className="vskh">
                  <img src="/img/brand/mark.svg" alt="" />
                  Odbiór instalacji
                </div>
                <div className="vskr">
                  Flip<b>Mokotów 12/3</b>
                </div>
                <div className="vskr">
                  Etap Instalacje<b>3 z 3</b>
                </div>
                <div className="vskr">
                  Odbiera
                  <b>
                    <img className="vsav vsavi" src="/img/avatars/piotr.jpg" alt="" />
                    Piotr
                  </b>
                </div>
              </div>
              <div className="vsk vspop vspop2">
                <div className="vskh">
                  <img src="/img/brand/mark.svg" alt="" />
                  Akt notarialny
                </div>
                <div className="vskr">
                  Flip<b>Ursynów 8/12</b>
                </div>
                <div className="vskr">
                  Cena sprzedaży<b>689 000 zł</b>
                </div>
                <div className="vskr">
                  Wypłata inwestora<b>351 200 zł</b>
                </div>
              </div>
              <div className="vsk vspop vspop3">
                <div className="vskh">
                  <img src="/img/brand/mark.svg" alt="" />
                  Rata inwestora
                </div>
                <div className="vskr">
                  Flip<b>Mokotów 12/3</b>
                </div>
                <div className="vskr">
                  Kwota<b>50 000 zł</b>
                </div>
                <div className="vskr">
                  Rata<b>3 z 4</b>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc">
          <div className="vsw">
            <span className="vse">Jedna data, pełny kontekst</span>
            <h2>
              <span className="hfade">Ten sam termin. Zupełnie inna wiedza.</span>
            </h2>
            <p className="vsp">
              W kalendarzu wydarzenie ma tytuł i godzinę. W Estats wiadomo też, którego flipa
              dotyczy, o jakie pieniądze chodzi i kto za nie odpowiada.
            </p>
            <div className="vsd3">
              <div className="vsdcard vsgE">
                <b>Akt notarialny</b>
                <div className="vsk vsold">
                  <div className="vskh">
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/img/logos/google-calendar.svg"
                      alt=""
                    />
                    Kalendarz Google
                  </div>
                  <div className="vskr">
                    Akt - Ursynów<b>czw, 12:00</b>
                  </div>
                </div>
                <div className="vsk">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Ursynów 8/12 · Sprzedaż
                  </div>
                  <div className="vskr">
                    Cena sprzedaży<b>689 000 zł</b>
                  </div>
                  <div className="vskr">
                    Zysk<b>128 000 zł</b>
                  </div>
                  <div className="vskr">
                    Wypłata inwestora<b>351 200 zł</b>
                  </div>
                </div>
              </div>
              <div className="vsdcard vsgA">
                <b>Odbiór etapu</b>
                <div className="vsk vsold">
                  <div className="vskh">
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/img/logos/google-calendar.svg"
                      alt=""
                    />
                    Kalendarz Google
                  </div>
                  <div className="vskr">
                    Odbiór instalacji<b>wt, 9:00</b>
                  </div>
                </div>
                <div className="vsk">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Mokotów 12/3 · Etapy
                  </div>
                  <div className="vsck">
                    <i>
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Elektryka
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
                    Hydraulika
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
                    Odbiór instalacji
                    <img
                      loading="lazy"
                      decoding="async"
                      className="vsav vsavr"
                      src="/img/avatars/piotr.jpg"
                      alt=""
                    />
                  </div>
                  <div className="vsbar">
                    <u style={{ width: "67%" }} />
                  </div>
                </div>
              </div>
              <div className="vsdcard vsgB">
                <b>Rata inwestora</b>
                <div className="vsk vsold">
                  <div className="vskh">
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/img/logos/google-calendar.svg"
                      alt=""
                    />
                    Kalendarz Google
                  </div>
                  <div className="vskr">
                    Rata - przelew<b>sob</b>
                  </div>
                </div>
                <div className="vsk">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Mokotów 12/3 · Finansowanie
                  </div>
                  <div className="vskr">
                    Kwota<b>50 000 zł</b>
                  </div>
                  <div className="vskr">
                    Rata<b>3 z 4</b>
                  </div>
                  <div className="vskr">
                    Wpłacono dotąd<b>100 000 zł</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss">
          <div className="vsw">
            <div className="vssplit">
              <div>
                <span className="vse">Bez przepisywania</span>
                <h2 className="vsl">Terminy flipa same trafiają do kalendarza</h2>
                <p className="vsp">
                  Zadania flipów, wydarzenia zespołu, a u inwestora raty i wypłaty - nie przenosisz
                  ich ręcznie z innego miejsca.
                </p>
              </div>
              <div>
                <div className="vsli">
                  <i>
                    <IconCheckbox width="18" height="18" strokeWidth="1.8" aria-hidden="true" />
                  </i>
                  Zadania z flipów<small>Flipy</small>
                </div>
                <div className="vsli">
                  <i>
                    <IconUsers width="18" height="18" strokeWidth="1.8" aria-hidden="true" />
                  </i>
                  Wydarzenia i spotkania<small>Zespół</small>
                </div>
                <div className="vsli">
                  <i>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3" />
                      <path d="M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3" />
                    </svg>
                  </i>
                  Wydarzenia cykliczne i prywatne<small>Ty</small>
                </div>
                <div className="vsli">
                  <i>
                    <svg
                      width="18"
                      height="18"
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
                  Raty i wypłaty<small>Inwestor</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc" id="porownanie">
          <div className="vsw">
            <span className="vse">Porównanie</span>
            <h2>
              <span className="hfade">Kalendarz flipów kontra kalendarz ogólny</span>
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
                        <img
                          loading="lazy"
                          decoding="async"
                          src="/img/logos/google-calendar.svg"
                          alt=""
                        />
                        Kalendarz Google
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      <b>Wydarzenia jednorazowe i cykliczne</b>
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
                      <b>Wydarzenia prywatne</b>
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
                      <b>Zadania flipów w kalendarzu</b>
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
                      <b>Termin połączony z flipem i kwotą</b>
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
                      <b>Raty i wypłaty inwestora</b>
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
                      <b>Widok dopasowany do roli</b>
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
                      <b>Powiadomienia i przypomnienia</b>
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
                  <tr>
                    <th scope="row">
                      <b>Synchronizacja z Kalendarzem Google</b>
                    </th>
                    <td className="vsE">
                      <i className="vssoon">Wkrótce</i>
                    </td>
                    <td>
                      <span className="vsmk vsN">-</span>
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
        <section className="vss">
          <div className="vsw">
            <div className="vsband">
              <div>
                <h3>Nie musisz wybierać</h3>
                <p>
                  Kalendarz Google zostaje do prywatnych spraw i spotkań poza flipami.
                  Synchronizacja z Kalendarzem Google jest w planach.
                </p>
              </div>
              <i className="vssoon">Wkrótce</i>
            </div>
          </div>
        </section>
        <section className="vscta">
          <div className="vsw">
            <h2>
              <span className="hfade">Każdy termin flipa z flipem w tle.</span>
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
