import { Link } from "@tanstack/react-router";
import type { Ref } from "react";

import { spotlight, spotlightOut } from "../../lib/ui";
import {
  IconArrowRight,
  IconBan,
  IconCheck,
  IconCircleCheck,
  IconDeviceMobile,
  IconEyeOff,
  IconKey,
  IconLock,
  IconShieldCheck,
  IconUser,
  IconWorld,
  IconX,
} from "../icons";

export function Security({ bleedRef }: { bleedRef: Ref<HTMLDivElement> }) {
  return (
    <div className="dkw" data-es-bleed="1" ref={bleedRef}>
      <section
        id="bezpieczenstwo"
        className="dkz"
        style={{ padding: "112px 0 112px", scrollMarginTop: "40px" }}
      >
        <div className="dgl" aria-hidden="true" />
        <div className="w" style={{ position: "relative" }}>
          <div className="bh" data-rv="1">
            <span className="bhl">[ Bezpieczeństwo ]</span>
            <h2>Twoje dane są Twoje</h2>
            <p>
              Estats nie sprzedaje danych, nie wyświetla reklam i nie trenuje na nich AI. Służą
              wyłącznie do działania Twojej przestrzeni.
            </p>
          </div>
          <div className="dgr dg3 dg3s" data-rv="2" style={{ marginTop: "56px" }}>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <div className="dll">
                <span className="deb" style={{ paddingBottom: "14px" }}>
                  Co chroni Twoje dane
                </span>
                <span className="dl">
                  <i>01</i>Prywatność danych
                </span>
                <span className="dl">
                  <i>02</i>Role i uprawnienia
                </span>
                <span className="dl">
                  <i>03</i>Widok inwestora
                </span>
                <span className="dl">
                  <i>04</i>Logowanie dwuetapowe
                </span>
                <span className="dl">
                  <i>05</i>Historia zmian
                </span>
                <span className="dl" style={{ borderBottom: "0" }}>
                  <i>06</i>RODO i dane w UE
                </span>
              </div>
            </div>
            <div className="dcl shw">
              <span className="orb" aria-hidden="true" />
              <img
                loading="lazy"
                decoding="async"
                src="/img/home/glass-shield.webp"
                alt="Szklana tarcza z domem i dziurką od klucza"
              />
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dnum" aria-hidden="true">
                01
              </span>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px", margin: "auto 0" }}
              >
                <span className="no">
                  <IconBan width="16" height="16" aria-hidden="true" />
                  <s>Sprzedaż danych</s>
                </span>
                <span className="no">
                  <IconBan width="16" height="16" aria-hidden="true" />
                  <s>Reklamy</s>
                </span>
                <span className="no">
                  <IconBan width="16" height="16" aria-hidden="true" />
                  <s>Trenowanie AI</s>
                </span>
              </div>
              <h3>Zero trenowania AI. Zero sprzedaży danych.</h3>
              <p>Twoje flipy, koszty i umowy nie trafiają do nikogo innego.</p>
              <div style={{ marginTop: "4px" }}>
                <Link className="btn btn-sm btn-w" to="/prywatnosc">
                  Polityka prywatności
                </Link>
              </div>
            </div>
          </div>
          <div className="dgr dg3 dg3s" data-rv="2" style={{ marginTop: "-1px" }}>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <h3>Każda zmiana ma autora</h3>
              <p>Aktywność zapisuje, kto, co i kiedy zmienił.</p>
              <div className="figb" aria-hidden="true">
                <span className="figl">Aktywność</span>
                <div className="tickw">
                  <div className="tick">
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Piotr dodał fakturę do kosztu<small>14 lis, 09:42 · Mokotów 12/3</small>
                      </span>
                    </div>
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Mateusz zmienił budżet remontu<small>14 lis, 10:05 · Żoliborz 2/5</small>
                      </span>
                    </div>
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Marta dodała rezerwację<small>14 lis, 11:31 · Ursynów 8/12</small>
                      </span>
                    </div>
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Anna wpłaciła transzę<small>14 lis, 12:10 · Mokotów 12/3</small>
                      </span>
                    </div>
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Piotr zamknął etap Remont<small>14 lis, 13:27 · Ochota 14/2</small>
                      </span>
                    </div>
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Piotr dodał fakturę do kosztu<small>14 lis, 09:42 · Mokotów 12/3</small>
                      </span>
                    </div>
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Mateusz zmienił budżet remontu<small>14 lis, 10:05 · Żoliborz 2/5</small>
                      </span>
                    </div>
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Marta dodała rezerwację<small>14 lis, 11:31 · Ursynów 8/12</small>
                      </span>
                    </div>
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Anna wpłaciła transzę<small>14 lis, 12:10 · Mokotów 12/3</small>
                      </span>
                    </div>
                    <div className="al">
                      <IconCircleCheck width="16" height="16" aria-hidden="true" />
                      <span>
                        Piotr zamknął etap Remont<small>14 lis, 13:27 · Ochota 14/2</small>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <h3>Inwestor widzi tylko swoje</h3>
              <p>
                Każdy inwestor czyta wyłącznie swoje pieniądze. Cudze liczby dla niego nie istnieją.
              </p>
              <div className="figb" aria-hidden="true">
                <span className="figl">Flipper widzi wszystkich</span>
                <span className="drow" style={{ marginTop: "16px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                    <span className="av" style={{ background: "#3f3f46", borderColor: "#151515" }}>
                      <IconUser width="11" height="11" aria-hidden="true" />
                    </span>
                    Inwestor 1
                  </span>
                  <span className="num">300 000 zł</span>
                </span>
                <span className="drow">
                  <span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                    <span className="av" style={{ background: "#3f3f46", borderColor: "#151515" }}>
                      <IconUser width="11" height="11" aria-hidden="true" />
                    </span>
                    Inwestor 2
                  </span>
                  <span className="num">200 000 zł</span>
                </span>
                <span className="figl2">Inwestor 1 widzi tylko siebie</span>
                <span className="drow me">
                  <span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                    <span className="av a" style={{ borderColor: "#0b1830" }}>
                      <IconUser width="12" height="12" aria-hidden="true" />
                    </span>
                    Twój wkład
                  </span>
                  <span className="num">300 000 zł</span>
                </span>
              </div>
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <h3>Logowanie dwuetapowe</h3>
              <p>
                Kod z aplikacji przy każdym logowaniu. Wszystkie sesje wylogujesz jednym
                kliknięciem.
              </p>
              <div
                className="figb"
                aria-hidden="true"
                style={{ alignItems: "center", gap: "12px" }}
              >
                <span className="figl">Kod z aplikacji</span>
                <div className="code" style={{ marginTop: "14px" }}>
                  <span className="caret" />
                  <i>
                    <b>4</b>
                  </i>
                  <i>
                    <b>1</b>
                  </i>
                  <i>
                    <b>7</b>
                  </i>
                  <i>
                    <b>9</b>
                  </i>
                  <i>
                    <b>0</b>
                  </i>
                  <i>
                    <b>3</b>
                  </i>
                </div>
                <span className="okl">
                  <IconCircleCheck width="15" height="15" aria-hidden="true" />
                  Kod poprawny. Zalogowano
                </span>
                <span className="wtl">
                  <IconKey width="13" height="13" strokeWidth="1.75" aria-hidden="true" />
                  Wpisz 6 cyfr z aplikacji
                </span>
              </div>
            </div>
          </div>
          <div className="dgr dg3" data-rv="2" style={{ marginTop: "-1px" }}>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dic">
                <IconShieldCheck strokeWidth="1.6" aria-hidden="true" />
              </span>
              <h4>Zgodnie z RODO</h4>
              <p className="sm">Dane osobowe przetwarzane zgodnie z RODO.</p>
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dic">
                <IconWorld strokeWidth="1.6" aria-hidden="true" />
              </span>
              <h4>Dane w UE</h4>
              <p className="sm">Dane Twojej przestrzeni są przechowywane w Unii Europejskiej.</p>
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dic">
                <IconLock strokeWidth="1.6" aria-hidden="true" />
              </span>
              <h4>Szyfrowane połączenie</h4>
              <p className="sm">Każde połączenie z Estats jest szyfrowane.</p>
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dic">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3.06 13a9 9 0 1 0 .49 -4.087" />
                  <path d="M3 4.001v5h5" />
                  <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                </svg>
              </span>
              <h4>Kosz na 30 dni</h4>
              <p className="sm">Usunięty flip, dokument lub koszt przywrócisz przez 30 dni.</p>
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dic">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16" />
                  <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                  <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                  <path d="M10 12l4 4m0 -4l-4 4" />
                </svg>
              </span>
              <h4>Usuniesz wszystkie dane</h4>
              <p className="sm">
                W każdej chwili usuniesz przestrzeń i konto razem ze wszystkimi danymi.
              </p>
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dic">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 14v-3a8 8 0 1 1 16 0v3" />
                  <path d="M18 19c0 1.657 -2.686 3 -6 3" />
                  <path d="M4 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3" />
                  <path d="M15 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3" />
                </svg>
              </span>
              <h4>Wsparcie 24/7</h4>
              <p className="sm">Zespół Estats pomaga o każdej porze, każdego dnia.</p>
            </div>
          </div>
          <div className="dsh" data-rv="1">
            <span className="deb">Kontrola dostępu</span>
            <h3>Dostęp sprawdzany za każdym razem</h3>
            <p>
              Nie tylko przy logowaniu. Każde otwarcie flipa, dokumentu i kwoty przechodzi kontrolę
              uprawnień.
            </p>
          </div>
          <div className="dgr dg3" data-rv="2">
            <div className="dcl dax" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="deb">Twoje konto</span>
              <h4>Logujesz się jako Ty</h4>
              <p className="sm">
                Hasłem, a po włączeniu także kodem z aplikacji. Sesje wylogujesz jednym kliknięciem.
              </p>
              <span className="dch ok">
                <IconCheck width="13" height="13" strokeWidth="2.6" aria-hidden="true" />
                Zalogowano
              </span>
            </div>
            <div className="dcl dax on" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="deb">Twoja przestrzeń</span>
              <h4>Widzisz to, na co pozwala rola</h4>
              <p className="sm">
                Uprawnienia są sprawdzane przy każdym żądaniu, osobno dla flipów, pieniędzy i
                dokumentów.
              </p>
              <span className="dch ok">
                <IconCheck width="13" height="13" strokeWidth="2.6" aria-hidden="true" />
                Dostęp według roli
              </span>
            </div>
            <div className="dcl dax" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="deb">Inne konto</span>
              <h4>Cudze dane nie istnieją</h4>
              <p className="sm">
                Czego ktoś nie ma prawa zobaczyć, tego Estats mu nie pokaże ani nie potwierdzi.
              </p>
              <span className="dch no">
                <IconX width="13" height="13" strokeWidth="2.6" aria-hidden="true" />
                Brak dostępu
              </span>
            </div>
          </div>
          <div className="dsh" data-rv="1">
            <span className="deb">Twoje dane</span>
            <h3>Jeden cel: Twoja praca w Estats</h3>
            <p>
              Przetwarzamy je wyłącznie po to, żeby Estats działał dla Ciebie. Do niczego innego.
            </p>
          </div>
          <div className="dgr dg3" data-rv="2">
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dic">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 4h8a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2m-4 0h-4a2 2 0 0 1 -2 -2v-4" />
                  <path d="M12 2v2" />
                  <path d="M9 12v9" />
                  <path d="M15 15v6" />
                  <path d="M5 16l4 -2" />
                  <path d="M9 18h6" />
                  <path d="M14 8v.01" />
                  <path d="M3 3l18 18" />
                </svg>
              </span>
              <h4>Bez trenowania AI</h4>
              <p className="sm">Na danych z Twojej przestrzeni nikt nie trenuje modeli AI.</p>
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dic">
                <IconEyeOff aria-hidden="true" />
              </span>
              <h4>Nie korzystamy z Twoich danych</h4>
              <p className="sm">
                Założyciele i twórcy Estats nie wykorzystują danych użytkowników do własnych celów.
              </p>
            </div>
            <div className="dcl" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
              <span className="dic">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14.8 9a2 2 0 0 0 -1.8 -1h-1m-2.82 1.171a2 2 0 0 0 1.82 2.829h1m2.824 2.822a2 2 0 0 1 -1.824 1.178h-2a2 2 0 0 1 -1.8 -1" />
                  <path d="M20.042 16.045a9 9 0 0 0 -12.087 -12.087m-2.318 1.677a9 9 0 1 0 12.725 12.73" />
                  <path d="M12 6v2m0 8v2" />
                  <path d="M3 3l18 18" />
                </svg>
              </span>
              <h4>Nie sprzedajemy danych</h4>
              <p className="sm">Nikomu nie sprzedajemy danych i nie wyświetlamy reklam.</p>
            </div>
          </div>
          <div
            data-rv="2"
            style={{
              marginTop: "72px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "20px",
              textAlign: "center",
            }}
          >
            <span className="deb">Dostępne wszędzie</span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px 32px",
              }}
            >
              <span className="plat">
                <IconWorld width="16" height="16" aria-hidden="true" />
                Przeglądarka
              </span>
              <span className="plat">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 19l18 0" />
                  <path d="M5 7a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -8" />
                </svg>
                Komputer
              </span>
              <span className="plat">
                <IconDeviceMobile width="16" height="16" strokeWidth="1.75" aria-hidden="true" />
                Telefon
              </span>
              <span className="plat">
                <IconDeviceMobile width="16" height="16" strokeWidth="1.75" aria-hidden="true" />
                Aplikacja mobilna<span className="tag tag-d">Wkrótce</span>
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px 24px",
                marginTop: "12px",
              }}
            >
              <Link className="btn btn-w" to="/waitlista">
                Zacznij
              </Link>
              <Link className="dlink" to="/bezpieczenstwo">
                Więcej o bezpieczeństwie
                <IconArrowRight width="16" height="16" aria-hidden="true" />
              </Link>
              <Link className="dlink" to="/prywatnosc">
                Polityka prywatności
                <IconArrowRight width="16" height="16" aria-hidden="true" />
              </Link>
              <Link className="dlink" to="/regulamin">
                Regulamin
                <IconArrowRight width="16" height="16" aria-hidden="true" />
              </Link>
              <a className="dlink" href="https://help.estats.pl/kontakt/">
                Zgłoś problem
                <IconArrowRight width="16" height="16" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
