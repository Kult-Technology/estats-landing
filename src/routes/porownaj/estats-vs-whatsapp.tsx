import { createFileRoute, Link } from "@tanstack/react-router";

import { IconCheck, IconCircleMinus, IconSearch, IconX } from "../../components/icons";
import { HoverRing } from "../../components/hover-ring";
import { SiteFooter } from "../../components/site-footer";
import { SiteNav } from "../../components/site-nav";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/porownaj.css?url";

export const Route = createFileRoute("/porownaj/estats-vs-whatsapp")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/porownaj/estats-vs-whatsapp",
      title: "Estats vs. WhatsApp | Porównanie dla flipperów",
      description:
        "WhatsApp zostaje do rozmów. Zdjęcia z remontu, koszty, terminy i ustalenia trafiają do flipa, gdzie każdy je znajdzie. Porównaj Estats z WhatsAppem.",
      crumb: "Estats vs. WhatsApp",
      stylesheet: pageCss,
    }),
  component: VsWhatsAppPage,
});

function VsWhatsAppPage() {
  return (
    <div className="es vs">
      <SiteNav />
      <main className="vsm">
        <section className="vsh">
          <div className="vsw vshi">
            <div>
              <span className="vse">Estats vs. WhatsApp</span>
              <h1>
                <span className="hfade">
                  Koniec z szukaniem w czacie. Flip ma swoje miejsce w Estats.
                </span>
              </h1>
              <p className="vsp">
                WhatsApp zostaje do rozmów. Zdjęcia z remontu, koszty, terminy i ustalenia trafiają
                do flipa, gdzie każdy je znajdzie.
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
                <img src="/img/logos/whatsapp.svg" alt="" />
                <b>WhatsApp</b>
              </p>
            </div>
            <div className="vsv vsgC" aria-hidden="true">
              <div className="vsk vsc1">
                <div className="vskh">
                  <img src="/img/logos/whatsapp.svg" alt="" />
                  Remont Mokotów<small>12 osób</small>
                </div>
                <div className="vsc1m">
                  <div className="vsc1f">
                    <div className="vsbs">
                      <p className="vsbl">Ile wyszło za płytki?</p>
                    </div>
                    <div className="vsbs vsme">
                      <p className="vsbl">4 280, faktura u mnie</p>
                    </div>
                    <div className="vsbs">
                      <p className="vsbl">A która to łazienka?</p>
                    </div>
                    <div className="vsbs">
                      <p className="vsbl vsbp">
                        <u />
                        <u />
                      </p>
                    </div>
                    <div className="vsbs">
                      <p className="vsbl">Kto odbiera instalacje?</p>
                    </div>
                    <div className="vsbs">
                      <p className="vsbl">Ile wyszło za płytki?</p>
                    </div>
                    <div className="vsbs vsme">
                      <p className="vsbl">4 280, faktura u mnie</p>
                    </div>
                    <div className="vsbs">
                      <p className="vsbl">A która to łazienka?</p>
                    </div>
                    <div className="vsbs">
                      <p className="vsbl vsbp">
                        <u />
                        <u />
                      </p>
                    </div>
                    <div className="vsbs">
                      <p className="vsbl">Kto odbiera instalacje?</p>
                    </div>
                  </div>
                </div>
                <div className="vstyp">
                  <span>
                    <i />
                    <i />
                    <i />
                  </span>
                  Piotr pisze...
                </div>
              </div>
              <div className="vsk vsc2">
                <div className="vskh">
                  <img src="/img/brand/mark.svg" alt="" />
                  Mokotów 12/3 · Koszty
                </div>
                <div className="vskr">
                  Płytki do łazienki<b>4 280 zł</b>
                </div>
                <div className="vskr">
                  Kategoria<b>Łazienka</b>
                </div>
                <div className="vskr">
                  Faktura
                  <b>
                    <i className="vstag vsG">Dodana</i>
                  </b>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc">
          <div className="vsw">
            <h2>
              <span className="hfade">Grupa na WhatsAppie to nie system</span>
            </h2>
            <p className="vsp">Rozmowa jest szybka. Gorzej, gdy trzeba do niej wrócić.</p>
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
                    <path d="M3 20l1.3 -3.9c-2.324 -3.437 -1.426 -7.872 2.1 -10.374c3.526 -2.501 8.59 -2.296 11.845 .48c3.255 2.777 3.695 7.266 1.029 10.501c-2.666 3.235 -7.615 4.215 -11.574 2.293l-4.7 1" />
                  </svg>
                </i>
                <div>
                  <b>To tylko czat</b>
                  <span>Budżet, etapy i dokumenty i tak prowadzisz gdzie indziej.</span>
                </div>
              </div>
              <div className="vspi">
                <i>
                  <IconSearch width="22" height="22" strokeWidth="1.8" aria-hidden="true" />
                </i>
                <div>
                  <b>Ustalenia giną</b>
                  <span>Kwoty, zdjęcia i decyzje znikają pod kolejnymi wiadomościami.</span>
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
                    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
                    <path d="M12 7v5l3 3" />
                  </svg>
                </i>
                <div>
                  <b>Terminy uciekają</b>
                  <span>Żeby sprawdzić termin, przewijasz historię rozmowy.</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc">
          <div className="vsw">
            <span className="vse">Rozmowa, poznaj flipa</span>
            <h2>
              <span className="hfade">Czat do rozmów. Estats do flipów.</span>
            </h2>
            <p className="vsp">
              To, co ważne, przestaje być wiadomością i staje się częścią flipa.
            </p>
            <div className="vsfr">
              <div>
                <h3>Zdjęcia z remontu przy flipie</h3>
                <p className="vsp">
                  Wpisy i zdjęcia trafiają do Aktualności flipa. Widzi je zespół, a inwestor - jeśli
                  mu je otworzysz.
                </p>
              </div>
              <div className="vsfv vsgC" aria-hidden="true">
                <div className="vsk vskm">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Mokotów 12/3 · Aktualności<i className="vstag vsG">Remont</i>
                  </div>
                  <div className="vskr" style={{ borderTop: "0" }}>
                    Wyburzenia skończone, gruz wywieziony.
                    <b />
                  </div>
                  <div className="vsph">
                    <u />
                    <u />
                    <u />
                  </div>
                  <div className="vskr">
                    Dodał
                    <b>
                      <img
                        loading="lazy"
                        decoding="async"
                        className="vsav vsavi"
                        src="/img/avatars/piotr.jpg"
                        alt=""
                      />
                      Piotr · dziś, 16:40
                    </b>
                  </div>
                </div>
              </div>
            </div>
            <div className="vsfr vsalt">
              <div>
                <h3>Koszt to wpis, nie wiadomość</h3>
                <p className="vsp">
                  Kwota, kategoria i faktura są przy flipie, a budżet aktualizuje się sam.
                </p>
              </div>
              <div className="vsfv vsgA" aria-hidden="true">
                <div className="vsk vskm">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Mokotów 12/3 · Koszty
                  </div>
                  <div className="vskr">
                    Płytki do łazienki<b>4 280 zł</b>
                  </div>
                  <div className="vskr">
                    Kategoria<b>Łazienka</b>
                  </div>
                  <div className="vskr">
                    Wykonawca<b>Hurtownia budowlana</b>
                  </div>
                  <div className="vskr">
                    Faktura
                    <b>
                      <i className="vstag vsG">Dodana</i>
                    </b>
                  </div>
                  <div className="vsbar">
                    <u style={{ width: "75%" }} />
                  </div>
                  <div className="vskr">
                    Wydano z budżetu<b>104 780 / 140 000 zł</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="vsfr">
              <div>
                <h3>Zadanie ma osobę i termin</h3>
                <p className="vsp">
                  Zamiast pytać w grupie, kto miał to zrobić, otwierasz listę zadań flipa.
                </p>
              </div>
              <div className="vsfv vsgB" aria-hidden="true">
                <div className="vsk vskm">
                  <div className="vskh">
                    <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                    Zadania · Mokotów 12/3
                  </div>
                  <div className="vsck">
                    <i>
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Zamówić drzwi wewnętrzne
                    <small>
                      <img
                        loading="lazy"
                        decoding="async"
                        className="vsav vsavi"
                        src="/img/avatars/piotr.jpg"
                        alt=""
                      />
                      14 gru
                    </small>
                  </div>
                  <div className="vsck">
                    <i>
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Odbiór instalacji
                    <small>
                      <img
                        loading="lazy"
                        decoding="async"
                        className="vsav vsavi"
                        src="/img/avatars/karolina.jpg"
                        alt=""
                      />
                      3 gru
                    </small>
                  </div>
                  <div className="vsck">
                    <i className="vsN">
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Umówić fotografa
                    <small>
                      <img
                        loading="lazy"
                        decoding="async"
                        className="vsav vsavi"
                        src="/img/avatars/marta.jpg"
                        alt=""
                      />
                      18 gru
                    </small>
                  </div>
                  <div className="vsck">
                    <i className="vsN">
                      <IconCheck width="11" height="11" strokeWidth="3" aria-hidden="true" />
                    </i>
                    Biały montaż
                    <small>
                      <img
                        loading="lazy"
                        decoding="async"
                        className="vsav vsavi"
                        src="/img/avatars/piotr.jpg"
                        alt=""
                      />
                      20 gru
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss">
          <div className="vsw">
            <div className="vsband">
              <div>
                <h3>Nic nie ginie w rozmowie</h3>
                <p>
                  Koszty, zdjęcia, zadania i terminy mają w Estats stałe miejsce przy flipie.
                  Wracasz do nich bez przewijania czatu - także po miesiącach.
                </p>
              </div>
              <Link className="btn" to="/waitlista">
                Zacznij
              </Link>
            </div>
          </div>
        </section>
        <section className="vss vsc" id="porownanie">
          <div className="vsw">
            <span className="vse">Porównanie</span>
            <h2>
              <span className="hfade">Flip i rozmowa to dwie różne rzeczy</span>
            </h2>
            <p className="vsp">
              Estats nie zastępuje komunikatora. Zastępuje szukanie w nim informacji o flipie.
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
                        <img loading="lazy" decoding="async" src="/img/logos/whatsapp.svg" alt="" />
                        WhatsApp
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="vsg">
                    <th scope="colgroup">Rozmowa</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Wiadomości i grupy</b>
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
                      <b>Rozmowy głosowe i wideo</b>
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
                      <b>Komentarze przy zadaniach</b>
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
                  <tr className="vsg">
                    <th scope="colgroup">Remont</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Wpisy i zdjęcia z remontu przy flipie</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsP">
                        <IconCircleMinus width="18" height="18" aria-hidden="true" />
                        <em>w rozmowie</em>
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Etapy z postępem</b>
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
                      <b>Zadania z osobą i terminem</b>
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
                  <tr className="vsg">
                    <th scope="colgroup">Pieniądze</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Budżet i koszty</b>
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
                      <b>Finansowanie i rozliczenie sprzedaży</b>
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
                  <tr className="vsg">
                    <th scope="colgroup">Ludzie</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Role i uprawnienia</b>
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
                  <tr className="vsg">
                    <th scope="colgroup">Pliki</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Dokumenty w folderach flipa</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsP">
                        <IconCircleMinus width="18" height="18" aria-hidden="true" />
                        <em>pliki w rozmowie</em>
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
              <span className="hfade">Rozmowy zostaw w czacie. Flipy przenieś do Estats.</span>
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
