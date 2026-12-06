import { createFileRoute, Link } from "@tanstack/react-router";

import {
  IconCheck,
  IconCircleMinus,
  IconFileText,
  IconFolder,
  IconPlus,
  IconX,
} from "../../components/icons";
import { HoverRing } from "../../components/hover-ring";
import { SiteFooter } from "../../components/site-footer";
import { SiteNav } from "../../components/site-nav";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/porownaj.css?url";

export const Route = createFileRoute("/porownaj/estats-vs-dysk-google")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/porownaj/estats-vs-dysk-google",
      title: "Estats vs. Dysk Google | Porównanie dla flipperów",
      description:
        "Umowy, faktury i zdjęcia z remontu trafiają do flipa, w którym powstały - z dostępem według ról. Porównaj Estats z Dyskiem Google przy flipach.",
      crumb: "Estats vs. Dysk Google",
      stylesheet: pageCss,
    }),
  component: VsDrivePage,
});

function VsDrivePage() {
  return (
    <div className="es vs">
      <SiteNav />
      <main className="vsm">
        <section className="vsh">
          <div className="vsw vshi">
            <div>
              <span className="vse">Estats vs. Dysk Google</span>
              <h1>
                <span className="hfade">
                  Dysk przechowuje pliki. Estats wie, do którego flipa należą.
                </span>
              </h1>
              <p className="vsp">
                Umowy, faktury i zdjęcia z remontu trafiają do flipa, w którym powstały - z dostępem
                ustawionym według ról.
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
                <img src="/img/logos/google-drive.svg" alt="" />
                <b>Dysk Google</b>
              </p>
            </div>
            <div className="vsv vsgD" aria-hidden="true">
              <div className="vsk vsd1">
                <div className="vskh">
                  <img src="/img/logos/google-drive.svg" alt="" />
                  Mój dysk
                </div>
                <div className="vsf">
                  <IconFileText width="14" height="14" aria-hidden="true" />
                  umowa_final_v3.pdf
                </div>
                <div className="vsf">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 8h.01" />
                    <path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12" />
                    <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" />
                    <path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3" />
                  </svg>
                  IMG_2041.jpg
                </div>
                <div className="vsf">
                  <IconFileText width="14" height="14" aria-hidden="true" />
                  faktura (1).pdf
                </div>
                <div className="vsf">
                  <IconFolder width="14" height="14" strokeWidth="1.8" aria-hidden="true" />
                  Nowy folder (2)
                </div>
              </div>
              <div className="vsk vsd2 vsflt">
                <div className="vskh">
                  <img src="/img/brand/mark.svg" alt="" />
                  Dysk<small>Flip Invest</small>
                </div>
                <div className="vstr">
                  <IconFolder width="14" height="14" strokeWidth="1.8" aria-hidden="true" />
                  Mokotów 12/3
                </div>
                <div className="vstr vsin1 vshot vsxdl-0s">
                  <IconFolder width="14" height="14" strokeWidth="1.8" aria-hidden="true" />
                  Umowy
                  <em>
                    <s>+1</s>3
                  </em>
                  <span className="vsfly vsxsx-262px vsxsy-204px">
                    <IconFileText width="14" height="14" aria-hidden="true" />
                    umowa_final_v3.pdf
                  </span>
                </div>
                <div className="vstr vsin1 vshot vsxdl-3s">
                  <IconFolder width="14" height="14" strokeWidth="1.8" aria-hidden="true" />
                  Faktury
                  <em>
                    <s>+1</s>12
                  </em>
                  <span className="vsfly vsxsx-262px vsxsy-174px">
                    <IconFileText width="14" height="14" aria-hidden="true" />
                    faktura (1).pdf
                  </span>
                </div>
                <div className="vstr vsin1 vshot vsxdl-6s">
                  <IconFolder width="14" height="14" strokeWidth="1.8" aria-hidden="true" />
                  Zdjęcia z remontu
                  <em>
                    <s>+1</s>48
                  </em>
                  <span className="vsfly vsxsx-262px vsxsy-234px">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M15 8h.01" />
                      <path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12" />
                      <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" />
                      <path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3" />
                    </svg>
                    IMG_2041.jpg
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="vss vsc">
          <div className="vsw">
            <span className="vse">Dokumenty bez szukania</span>
            <h2>Estats vs Dysk Google</h2>
            <p className="vsp">
              Dysk przechowa każdy plik. Estats wie, którego flipa, kosztu i etapu ten plik dotyczy.
            </p>
            <div className="vs2">
              <div>
                <h3>
                  <img loading="lazy" decoding="async" src="/img/logos/google-drive.svg" alt="" />
                  Dysk Google
                </h3>
                <ul className="vsul vsN vsX">
                  <li>
                    <IconX width="16" height="16" strokeWidth="2.2" aria-hidden="true" />
                    Foldery układasz i nazywasz sam.
                  </li>
                  <li>
                    <IconX width="16" height="16" strokeWidth="2.2" aria-hidden="true" />
                    Plik nie wie, którego flipa, etapu ani kosztu dotyczy.
                  </li>
                  <li>
                    <IconX width="16" height="16" strokeWidth="2.2" aria-hidden="true" />
                    Dostęp ustawiasz osobno dla folderów i plików.
                  </li>
                  <li>
                    <IconX width="16" height="16" strokeWidth="2.2" aria-hidden="true" />
                    Faktura to tylko plik - koszt wpisujesz gdzie indziej.
                  </li>
                  <li>
                    <IconX width="16" height="16" strokeWidth="2.2" aria-hidden="true" />
                    Inwestorowi udostępniasz folder albo wysyłasz pliki.
                  </li>
                </ul>
              </div>
              <div>
                <h3>
                  <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                  Estats
                </h3>
                <ul className="vsul">
                  <li>
                    <IconCheck width="16" height="16" aria-hidden="true" />
                    Każda firma, inwestycja i flip ma własne miejsce na dokumenty.
                  </li>
                  <li>
                    <IconCheck width="16" height="16" aria-hidden="true" />
                    Faktura jest podpięta do kosztu, a zdjęcia do wpisu z remontu.
                  </li>
                  <li>
                    <IconCheck width="16" height="16" aria-hidden="true" />
                    Dostęp wynika z ról; pliki udostępniasz też osobom i zespołom.
                  </li>
                  <li>
                    <IconCheck width="16" height="16" aria-hidden="true" />
                    Inwestor ma własny Dysk i dokumenty flipów, które mu otworzysz.
                  </li>
                  <li>
                    <IconCheck width="16" height="16" aria-hidden="true" />
                    Usunięte pliki czekają 30 dni w Koszu.
                  </li>
                </ul>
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
                  Czy muszę przenosić pliki z Dysku Google?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>
                  Nie. Nowe dokumenty dodajesz od razu do flipa, a starsze możesz zostawić tam,
                  gdzie są. Dodawanie plików prosto z Google Drive jest w planach.
                </p>
              </details>
              <details className="vsqa">
                <summary>
                  Jakie pliki mogę dodać?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>
                  Dokumenty, zdjęcia i filmy. Możesz też przesłać cały folder z jego zawartością.
                </p>
              </details>
              <details className="vsqa">
                <summary>
                  Kto widzi dokumenty flipa?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>
                  Osoby, którym pozwala na to rola. Folder lub plik możesz dodatkowo udostępnić
                  wybranym osobom i zespołom.
                </p>
              </details>
              <details className="vsqa">
                <summary>
                  Czy mogę udostępnić plik komuś spoza zespołu?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>Tak, linkiem publicznym - jeśli Twoja rola na to pozwala.</p>
              </details>
              <details className="vsqa">
                <summary>
                  Co się dzieje z usuniętymi plikami?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>Trafiają do Kosza, z którego można je przywrócić przez 30 dni.</p>
              </details>
              <details className="vsqa">
                <summary>
                  Gdzie są przechowywane pliki?
                  <IconPlus width="20" height="20" strokeWidth="1.5" aria-hidden="true" />
                </summary>
                <p>W magazynie plików w Unii Europejskiej.</p>
              </details>
            </div>
          </div>
        </section>
        <section className="vss vsc" id="porownanie">
          <div className="vsw">
            <span className="vse">Porównanie</span>
            <h2>
              <span className="hfade">Co potrafi Estats, czego nie zrobi sam dysk</span>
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
                          src="/img/logos/google-drive.svg"
                          alt=""
                        />
                        Dysk Google
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="vsg">
                    <th scope="colgroup">Pliki</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Foldery i podfoldery</b>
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
                      <b>Przesyłanie całych folderów</b>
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
                      <b>Podgląd dokumentów, zdjęć i filmów</b>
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
                      <b>Edycja dokumentów online</b>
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
                  <tr className="vsg">
                    <th scope="colgroup">Dostęp</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Udostępnianie osobom</b>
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
                      <b>Linki publiczne</b>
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
                      <b>Dostęp według ról we flipie</b>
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
                      <b>Kosz na 30 dni</b>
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
                  <tr className="vsg">
                    <th scope="colgroup">Kontekst flipa</th>
                    <td className="vsE" />
                    <td />
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Miejsce na dokumenty każdego flipa</b>
                    </th>
                    <td className="vsE">
                      <span className="vsmk">
                        <IconCheck width="18" height="18" aria-hidden="true" />
                      </span>
                    </td>
                    <td>
                      <span className="vsmk vsP">
                        <IconCircleMinus width="18" height="18" aria-hidden="true" />
                        <em>własne foldery</em>
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <b>Faktura podpięta do kosztu</b>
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
                      <b>Zdjęcia przy wpisach z remontu</b>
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
                      <b>Dokumenty w widoku inwestora</b>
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
              <span className="hfade">Dokumenty flipa tam, gdzie reszta flipa.</span>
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
