import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import {
  IconArrowUpRight,
  IconBan,
  IconCheck,
  IconEyeOff,
  IconFileText,
  IconPlus,
  IconShieldCheck,
} from "../components/icons";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { COMPANY } from "../lib/company";
import { pageHead } from "../lib/seo";
import { CHANGELOG_URL } from "../lib/site";
import { flag } from "../lib/ui";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/bezpieczenstwo.css?url";

export const Route = createFileRoute("/bezpieczenstwo")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/bezpieczenstwo",
      title: "Estats | Bezpieczeństwo danych",
      description:
        "Bezpieczeństwo danych klientów to dla Estats absolutny priorytet. Sprawdź, jak chronimy Twoje dane, gdzie są przechowywane i kto ma do nich dostęp.",
      crumb: "Bezpieczeństwo",
      stylesheet: pageCss,
    }),
  component: SecurityPage,
});

function SecurityPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  // The contents list follows the section being read: the last one whose top has passed 180 px
  const [section, setSection] = useState(0);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const sections = root.querySelectorAll("[data-sx]");
    const spy = () => {
      let at = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= 180) at = i;
      });
      setSection(at);
    };
    window.addEventListener("scroll", spy, { capture: true, passive: true });
    window.addEventListener("resize", spy);
    spy();
    return () => {
      window.removeEventListener("scroll", spy, { capture: true });
      window.removeEventListener("resize", spy);
    };
  }, []);

  return (
    <div className="es sx" ref={rootRef}>
      <SiteNav />
      <section className="sxh">
        <div className="w sxhi">
          <div className="sxhl">
            <h1>Bezpieczeństwo</h1>
            <p>
              Bezpieczeństwo danych naszych klientów to dla Estats absolutny priorytet. Dbamy o
              bezpieczne środowisko pracy, nie zapominając o szybkości aplikacji i wygodzie
              korzystania z niej.
            </p>
            <p>Aby zgłosić lukę lub inny problem związany z bezpieczeństwem, napisz do nas.</p>{" "}
            <a className="btn" href={`mailto:${COMPANY.email}`}>
              Zgłoś problem
            </a>
          </div>
          <div className="sxill" aria-hidden="true">
            <svg
              className="sxln"
              viewBox="0 0 440 400"
              fill="none"
              stroke="#7fb6ff"
              strokeWidth="1.5"
            >
              <path d="M176 150 96 196" />
              <path d="M264 150l80 46" />
              <path d="M220 204v72" />
            </svg>
            <div className="sxsh">
              <svg viewBox="0 0 172 200">
                <defs>
                  <linearGradient id="sxg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#17233f" />
                    <stop offset="1" stopColor="#0a0f1c" />
                  </linearGradient>
                </defs>
                <path
                  d="M86 5c25 16 50 23 78 25v66c0 48-31 82-78 100C39 178 8 144 8 96V30c28-2 53-9 78-25z"
                  fill="url(#sxg)"
                  stroke="#4d9dff"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>
              <img src="/img/brand/mark-white.svg" alt="" />
            </div>
            <span className="sxsat s1">
              <IconShieldCheck width="30" height="30" strokeWidth="1.6" aria-hidden="true" />
              RODO
            </span>
            <span className="sxsat s2">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18.9 7a8 8 0 0 1 1.1 5v1a6 6 0 0 0 .8 3" />
                <path d="M8 11a4 4 0 0 1 8 0v1a10 10 0 0 0 2 6" />
                <path d="M12 11v2a14 14 0 0 0 2.5 8" />
                <path d="M8 15a18 18 0 0 0 1.8 6" />
                <path d="M4.9 19a22 22 0 0 1 -.9 -7v-1a8 8 0 0 1 12 -6.95" />
              </svg>
              2FA
            </span>
            <span className="sxsat s3">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />
              </svg>
              Polska i UE
            </span>
          </div>
        </div>
      </section>
      <div className="w sxw">
        <div className="sxa">
          <section className="sxs" id="zgodnosc" data-sx="0">
            <h2>Zgodność</h2>
            <div className="sxcmp">
              <div className="sxcc">
                <i>
                  <IconShieldCheck width="76" height="76" strokeWidth="1" aria-hidden="true" />
                </i>
                <span>RODO</span>
              </div>
              <div className="sxcc">
                <i>
                  <svg
                    width="76"
                    height="76"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 7a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-2" />
                    <path d="M3 15a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -2" />
                    <path d="M7 8l0 .01" />
                    <path d="M7 16l0 .01" />
                  </svg>
                </i>
                <span>Serwery w Polsce</span>
              </div>
              <div className="sxcc">
                <i>
                  <svg
                    width="76"
                    height="76"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878" />
                  </svg>
                </i>
                <span>Pliki w UE</span>
              </div>
              <div className="sxcc">
                <i>
                  <svg
                    width="76"
                    height="76"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14.8 9a2 2 0 0 0 -1.8 -1h-1m-2.82 1.171a2 2 0 0 0 1.82 2.829h1m2.824 2.822a2 2 0 0 1 -1.824 1.178h-2a2 2 0 0 1 -1.8 -1" />
                    <path d="M20.042 16.045a9 9 0 0 0 -12.087 -12.087m-2.318 1.677a9 9 0 1 0 12.725 12.73" />
                    <path d="M12 6v2m0 8v2" />
                    <path d="M3 3l18 18" />
                  </svg>
                </i>
                <span>Nie sprzedajemy danych</span>
              </div>
            </div>
            <p>
              Estats tworzy i utrzymuje <b>Kult Technology sp. z o.o.</b> z siedzibą w Białymstoku.
              Działamy zgodnie z RODO: dla danych Twojego konta jesteśmy administratorem, a dane,
              które wprowadzasz do swojej przestrzeni, przetwarzamy na Twoje zlecenie - na zasadach
              opisanych w <Link to="/regulamin">Regulaminie</Link>.
            </p>
            <p>
              Aplikacja i baza danych działają na serwerach w Polsce, a pliki przechowujemy w Unii
              Europejskiej. Jeśli któryś z dostawców przetwarza dane poza Europejskim Obszarem
              Gospodarczym, robi to na podstawie ram ochrony danych UE-USA albo standardowych
              klauzul umownych.
            </p>
            <p>
              Nie sprzedajemy danych i nie używamy plików cookie do reklam ani śledzenia. Na prośby
              dotyczące Twoich danych odpowiadamy w ciągu 72 godzin, a o naruszeniu ochrony danych,
              które nam powierzasz, informujemy w ciągu 48 godzin od jego stwierdzenia.
            </p>
          </section>
          <section className="sxs" id="twoje-dane" data-sx="1">
            <h2>Twoje dane należą do Ciebie</h2>
            <div className="sxown">
              <h3>Twórcy Estats nie korzystają z Twoich danych do własnych celów</h3>
              <p>
                Założyciele i twórcy Estats nie wykorzystują danych użytkowników do własnych celów.
                Twoje nieruchomości, ceny, koszty, kontakty i dokumenty przetwarzamy wyłącznie po
                to, żeby aplikacja działała dla Ciebie. Nie analizujemy ich na własny użytek, nie
                używamy ich we własnej działalności i nikomu ich nie sprzedajemy.
              </p>
              <div className="sxownr">
                <span>
                  <IconBan width="18" height="18" strokeWidth="1.8" aria-hidden="true" />
                  Bez wykorzystania do własnych celów
                </span>
                <span>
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
                    <path d="M14.8 9a2 2 0 0 0 -1.8 -1h-1m-2.82 1.171a2 2 0 0 0 1.82 2.829h1m2.824 2.822a2 2 0 0 1 -1.824 1.178h-2a2 2 0 0 1 -1.8 -1" />
                    <path d="M20.042 16.045a9 9 0 0 0 -12.087 -12.087m-2.318 1.677a9 9 0 1 0 12.725 12.73" />
                    <path d="M12 6v2m0 8v2" />
                    <path d="M3 3l18 18" />
                  </svg>
                  Nie sprzedajemy danych
                </span>
                <span>
                  <IconEyeOff width="18" height="18" strokeWidth="1.8" aria-hidden="true" />
                  Bez reklam i śledzenia
                </span>
              </div>
            </div>
            <p>
              Dane, które wprowadzasz do Estats, należą do osoby lub firmy, która założyła
              przestrzeń. W każdej chwili możesz je pobrać albo usunąć.
            </p>
            <span className="sxk">Co dzieje się po usunięciu</span>
            <div className="sxtl">
              <div className="sxtp on">
                <i>Dzień 0</i>
                <b>Usuwasz</b>
                <span>Flip, dokument, koszt lub zadanie znika z widoków.</span>
              </div>
              <div className="sxtp on">
                <i>Do 30. dnia</i>
                <b>Kosz</b>
                <span>Wszystko możesz przywrócić jednym kliknięciem.</span>
              </div>
              <div className="sxtp ">
                <i>30. dzień</i>
                <b>Trwałe usunięcie</b>
                <span>Rekord znika z bazy razem ze swoimi plikami.</span>
              </div>
              <div className="sxtp end">
                <i>Do 60. dnia</i>
                <b>Kopie zapasowe</b>
                <span>Dane znikają także z kopii zapasowych.</span>
              </div>
            </div>
            <p>
              Nie chcesz czekać? „Usuń na zawsze” w Koszu usuwa rekord od razu. Zamknięte konto lub
              przestrzeń przestają być dostępne natychmiast, a ich dane usuwamy w ciągu 30 dni.
            </p>
          </section>
          <section className="sxs" id="aplikacja" data-sx="2">
            <h2>Bezpieczeństwo aplikacji</h2>
            <p>
              Cała komunikacja z Estats odbywa się przez <b>szyfrowane połączenie</b>. Hasła
              przechowujemy wyłącznie w postaci skrótu kryptograficznego - nikt w Estats nie zna
              Twojego hasła i nie może go odczytać.
            </p>
            <p>
              Logowanie chronimy przed zgadywaniem. Po pięciu błędnych hasłach logowanie na dany
              adres e-mail zostaje wstrzymane na pięć minut - niezależnie od tego, czy takie konto
              istnieje. Strony logowania, rejestracji i resetu hasła nie zdradzają, czy dany adres
              ma konto w Estats.
            </p>
            <p>
              Sesja odnawia się w tle co kilkanaście minut. Jeśli ktoś skopiuje dane sesji i
              spróbuje ich użyć, Estats kończy <b>wszystkie sesje konta</b>. Zmiana wrażliwych
              ustawień wymaga ponownego podania hasła, zalogowania się przez Google albo wpisania
              kodu z e-maila, a w ustawieniach konta jednym kliknięciem wylogujesz się ze wszystkich
              urządzeń.
            </p>
            <h3>Uwierzytelnianie dwuskładnikowe</h3>
            <p>
              Każde konto może włączyć drugi składnik logowania: jednorazowy kod z aplikacji
              uwierzytelniającej. Administrator może wymagać go od wszystkich osób w przestrzeni -
              od razu albo najpóźniej przy trzecim logowaniu. Klucz aplikacji uwierzytelniającej
              przechowujemy wyłącznie w postaci zaszyfrowanej.
            </p>
            <span className="sxk">Limity i terminy</span>
            <div className="sxspec">
              <div className="sxsr">
                <b>Hasło</b>
                <span>
                  Co najmniej 8 znaków, wielka i mała litera oraz cyfra lub znak specjalny
                </span>
              </div>
              <div className="sxsr">
                <b>Błędne hasło</b>
                <span>Po 5 próbach logowanie na ten adres jest wstrzymane na 5 minut</span>
              </div>
              <div className="sxsr">
                <b>Błędny kod z aplikacji</b>
                <span>Po 5 próbach drugi krok logowania jest wstrzymany na 15 minut</span>
              </div>
              <div className="sxsr">
                <b>Kod przy rejestracji</b>
                <span>6 cyfr wysyłanych e-mailem, ważny 15 minut</span>
              </div>
              <div className="sxsr">
                <b>Link do zmiany hasła</b>
                <span>Ważny 60 minut</span>
              </div>
              <div className="sxsr">
                <b>Zaproszenie do przestrzeni</b>
                <span>Ważne 7 dni</span>
              </div>
              <div className="sxsr">
                <b>Sesja</b>
                <span>Odnawiana co 15 minut, wygasa po 30 dniach bez aktywności</span>
              </div>
            </div>
            <div className="sxchk">
              <div className="sxci">
                <i>
                  <IconCheck width="24" height="24" strokeWidth="2.2" aria-hidden="true" />
                </i>
                Uwierzytelnianie dwuskładnikowe
              </div>
              <div className="sxci">
                <i>
                  <IconCheck width="24" height="24" strokeWidth="2.2" aria-hidden="true" />
                </i>
                Hasła w postaci skrótu kryptograficznego
              </div>
              <div className="sxci">
                <i>
                  <IconCheck width="24" height="24" strokeWidth="2.2" aria-hidden="true" />
                </i>
                Wylogowanie ze wszystkich sesji
              </div>
            </div>
          </section>
          <section className="sxs" id="dostep" data-sx="3">
            <h2>Kontrola dostępu</h2>
            <p>
              W Estats każda osoba ma w przestrzeni <b>jedną rolę</b>, a rola decyduje o tym, co
              widzi i co może zmienić. Dostęp sprawdzamy przy każdym żądaniu - to, czego dana osoba
              nie może zobaczyć, zachowuje się dla niej tak, jakby nie istniało.
            </p>
            <p>
              Pieniądze są osobnym uprawnieniem. Zysk, cena zakupu i finansowanie nie są widoczne
              tylko dlatego, że ktoś pracuje przy flipie: koordynator prowadzi remont i koszty, ale
              domyślnie nie widzi zysku ani warunków finansowania.
            </p>
            <span className="sxk">Domyślne uprawnienia ról</span>
            <div className="sxmx">
              <table className="sxmt">
                <caption className="sxvh">Domyślne uprawnienia ról</caption>
                <thead>
                  <tr>
                    <th scope="col">Obszar</th>
                    <th scope="col">Administrator</th>
                    <th scope="col">Flipper</th>
                    <th scope="col">Koordynator</th>
                    <th scope="col">Sprzedawca</th>
                    <th scope="col">Gość</th>
                    <th scope="col">Inwestor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Etapy i aktualności</th>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot h" />
                      <span className="sxvh">Częściowy: </span>odczyt
                    </td>
                    <td>
                      <i className="sxdot h" />
                      <span className="sxvh">Częściowy: </span>odczyt
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Zadania</th>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Dokumenty</th>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot h" />
                      <span className="sxvh">Częściowy: </span>dodaje
                    </td>
                    <td>
                      <i className="sxdot h" />
                      <span className="sxvh">Częściowy: </span>własne
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Koszty i faktury</th>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot h" />
                      <span className="sxvh">Częściowy: </span>odczyt
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Zysk i cena zakupu</th>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot h" />
                      <span className="sxvh">Częściowy: </span>własny udział
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Finansowanie</th>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot h" />
                      <span className="sxvh">Częściowy: </span>tylko swoje
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Role i zabezpieczenia</th>
                    <td>
                      <i className="sxdot" />
                      <span className="sxvh">Pełny dostęp</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                    <td>
                      <i className="sxdot n" />
                      <span className="sxvh">Brak dostępu</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="sxleg">
              <span>
                <i className="sxdot" />
                Pełny dostęp
              </span>
              <span>
                <i className="sxdot h" />
                Częściowy
              </span>
              <span>
                <i className="sxdot n" />
                Brak dostępu
              </span>
            </div>
            <p>
              To ustawienia domyślne. Administrator może zmienić uprawnienia każdej roli i dodać do
              pięciu własnych ról.
            </p>
            <h3>Zasady, które nie zależą od roli</h3>
            <div className="sxdl">
              <div className="sxdr">
                <b>Inwestor poza zespołem</b>
                <span>
                  Inwestor nie ma roli w przestrzeni. Widzi wyłącznie flipy, w które zainwestował, a
                  z kwot - tylko własny wkład, zysk i wypłaty.
                </span>
              </div>
              <div className="sxdr">
                <b>Prywatne firmy</b>
                <span>
                  Firma oznaczona jako prywatna istnieje tylko dla osób, którym ją udostępniono.
                  Pozostali nie znajdą jej na listach, w wyszukiwarce ani w licznikach.
                </span>
              </div>
              <div className="sxdr">
                <b>Tylko osoby z listy</b>
                <span>
                  Folder lub plik udostępniony wybranym osobom albo zespołom przestaje być widoczny
                  dla pozostałych, nawet jeśli ich rola otwiera dokumenty.
                </span>
              </div>
              <div className="sxdr">
                <b>Goście</b>
                <span>
                  Gość widzi tylko flipa lub inwestycję, którą mu udostępniono. Całej firmy nie da
                  się udostępnić gościowi.
                </span>
              </div>
              <div className="sxdr">
                <b>Zawieszenie dostępu</b>
                <span>
                  Zawieszona osoba od razu traci dostęp do wszystkiego w przestrzeni, a jej linki
                  publiczne przestają działać.
                </span>
              </div>
              <div className="sxdr">
                <b>Linki publiczne</b>
                <span>
                  Udostępnianie plików linkiem to osobne uprawnienie. Administrator może je wyłączyć
                  dla każdej roli.
                </span>
              </div>
            </div>
          </section>
          <section className="sxs" id="dane" data-sx="4">
            <h2>Bezpieczeństwo danych</h2>
            <p>
              Aplikacja i baza danych działają na serwerach w Polsce. Pliki - dokumenty, faktury i
              zdjęcia - przechowujemy w magazynie plików w Unii Europejskiej.
            </p>
            <span className="sxk">Którędy płyną dane</span>
            <div className="sxfl">
              <div className="sxlane">
                <span className="sxlt">Dane</span>
                <div className="sxnodes">
                  <span className="sxnode">
                    <i>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 19l18 0" />
                        <path d="M5 7a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -8" />
                      </svg>
                    </i>
                    <span>Twoja przeglądarka</span>
                  </span>
                  <span className="sxarr">
                    <em>szyfrowane</em>
                  </span>
                  <span className="sxnode">
                    <i>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 7a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-2" />
                        <path d="M3 15a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -2" />
                        <path d="M7 8l0 .01" />
                        <path d="M7 16l0 .01" />
                      </svg>
                    </i>
                    <span>
                      Aplikacja Estats<small>Polska</small>
                    </span>
                  </span>
                  <span className="sxarr" />
                  <span className="sxnode">
                    <i>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0" />
                        <path d="M4 6v6a8 3 0 0 0 16 0v-6" />
                        <path d="M4 12v6a8 3 0 0 0 16 0v-6" />
                      </svg>
                    </i>
                    <span>
                      Baza danych<small>Polska</small>
                    </span>
                  </span>
                </div>
              </div>
              <div className="sxlane">
                <span className="sxlt">Pliki</span>
                <div className="sxnodes">
                  <span className="sxnode">
                    <i>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 19l18 0" />
                        <path d="M5 7a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -8" />
                      </svg>
                    </i>
                    <span>Twoja przeglądarka</span>
                  </span>
                  <span className="sxarr">
                    <em>adres ważny 5 minut</em>
                  </span>
                  <span className="sxnode">
                    <i>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878" />
                      </svg>
                    </i>
                    <span>
                      Magazyn plików<small>Unia Europejska</small>
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <p>
              Pliki nie przechodzą przez serwer aplikacji. Estats najpierw sprawdza, czy masz
              dostęp, a potem wydaje przeglądarce <b>tymczasowy adres</b> do wysłania lub pobrania
              pliku. Adres do wysyłki działa pięć minut, adres do odczytu - najwyżej dwie godziny.
            </p>
            <p>
              Zdjęcia z remontu zapisujemy bez metadanych, więc nie zawierają informacji o miejscu,
              w którym je zrobiono. Rodzaj i rozmiar każdego pliku sprawdzamy, zanim go przyjmiemy.
            </p>
            <p>
              Klucze i tokeny, które przechowujemy za Ciebie - token KSeF, linki udostępniania i
              klucz aplikacji uwierzytelniającej - zapisujemy wyłącznie w postaci zaszyfrowanej. Sam
              odczyt bazy danych, bez klucza aplikacji, nie pozwala ich użyć.
            </p>
            <div className="sxchk">
              <div className="sxci">
                <i>
                  <IconCheck width="24" height="24" strokeWidth="2.2" aria-hidden="true" />
                </i>
                Szyfrowane połączenia
              </div>
              <div className="sxci">
                <i>
                  <IconCheck width="24" height="24" strokeWidth="2.2" aria-hidden="true" />
                </i>
                Zaszyfrowane klucze i tokeny
              </div>
              <div className="sxci">
                <i>
                  <IconCheck width="24" height="24" strokeWidth="2.2" aria-hidden="true" />
                </i>
                Zdjęcia bez danych o lokalizacji
              </div>
            </div>
          </section>
          <section className="sxs" id="infrastruktura" data-sx="5">
            <h2>Bezpieczeństwo infrastruktury</h2>
            <p>
              Aplikacja działa w odizolowanym środowisku, na koncie bez uprawnień administratora
              systemu. Liczbę żądań z jednego adresu ograniczamy, a dla logowania obowiązuje osobny,
              niższy limit. Każde żądanie ma też limit rozmiaru i czasu wykonania.
            </p>
            <p>
              Błędy aplikacji trafiają do systemu monitoringu bez danych osobowych. Logi nie
              zawierają treści żądań ani danych z formularzy. Przechowujemy je do 90 dni, a zapisy
              nieudanych logowań - do 30 dni.
            </p>
            <div className="sxchk">
              <div className="sxci">
                <i>
                  <IconCheck width="24" height="24" strokeWidth="2.2" aria-hidden="true" />
                </i>
                Serwery w Polsce
              </div>
              <div className="sxci">
                <i>
                  <IconCheck width="24" height="24" strokeWidth="2.2" aria-hidden="true" />
                </i>
                Ograniczanie liczby żądań
              </div>
              <div className="sxci">
                <i>
                  <IconCheck width="24" height="24" strokeWidth="2.2" aria-hidden="true" />
                </i>
                Logi bez danych osobowych
              </div>
            </div>
          </section>
          <section className="sxs" id="rozwoj" data-sx="6">
            <h2>Bezpieczny rozwój</h2>
            <p>
              Bezpieczeństwo jest częścią każdej zmiany w Estats, a nie osobnym etapem na końcu.
            </p>
            <div className="sxnum">
              <div className="sxnr">
                <i>01</i>
                <div>
                  <b>Uprawnienia powstają razem z funkcjonalnością</b>
                  <span>
                    Każdy nowy widok, lista i licznik od pierwszej wersji pokazuje dane tylko
                    osobom, które mają do nich dostęp.
                  </span>
                </div>
              </div>
              <div className="sxnr">
                <i>02</i>
                <div>
                  <b>Testy izolacji przy każdej zmianie</b>
                  <span>
                    Osobny zestaw testów sprawdza, czy dane jednej przestrzeni, firmy, roli i
                    inwestora nie trafiają do innych. Zmiana, która ich nie przejdzie, nie zostanie
                    wdrożona.
                  </span>
                </div>
              </div>
              <div className="sxnr">
                <i>03</i>
                <div>
                  <b>Automatyczna kontrola jakości</b>
                  <span>
                    Każda zmiana przechodzi zestaw automatycznych kontroli jakości i bezpieczeństwa,
                    zanim trafi do wdrożenia. Korzystamy wyłącznie ze sprawdzonych, ściśle
                    określonych wersji bibliotek.
                  </span>
                </div>
              </div>
              <div className="sxnr">
                <i>04</i>
                <div>
                  <b>Kontrolowane wdrożenia</b>
                  <span>
                    Zmiany trafiają na produkcję wyłącznie w zautomatyzowanym procesie wdrożenia, po
                    zaliczeniu wszystkich testów. Każde wdrożenie jest powiązane z konkretną wersją
                    kodu, więc zawsze wiemy, co działa na produkcji.
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section className="sxs" id="przejrzystosc" data-sx="7">
            <h2>Pełna przejrzystość</h2>
            <p>Zasady, na których działa Estats, są spisane i dostępne dla każdego.</p>
            <div className="sxdocs">
              <Link className="sxdoc" to="/regulamin">
                <i>
                  <IconFileText width="22" height="22" strokeWidth="1.6" aria-hidden="true" />
                </i>
                <span>
                  <b>Regulamin</b>Zasady korzystania z Estats i powierzenia danych
                </span>
                <IconArrowUpRight width="20" height="20" aria-hidden="true" />
              </Link>
              <Link className="sxdoc" to="/prywatnosc">
                <i>
                  <IconEyeOff width="22" height="22" aria-hidden="true" />
                </i>
                <span>
                  <b>Polityka prywatności</b>Jakie dane przetwarzamy, po co i jak długo
                </span>
                <IconArrowUpRight width="20" height="20" aria-hidden="true" />
              </Link>
              <a className="sxdoc" href={CHANGELOG_URL}>
                <i>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 8a3 3 0 0 1 0 6" />
                    <path d="M10 8v11a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1v-5" />
                    <path d="M12 8l4.524 -3.77a.9 .9 0 0 1 1.476 .692v12.156a.9 .9 0 0 1 -1.476 .692l-4.524 -3.77h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h8" />
                  </svg>
                </i>
                <span>
                  <b>Co nowego</b>Ważne zmiany, które trafiają do Estats
                </span>
                <IconArrowUpRight width="20" height="20" aria-hidden="true" />
              </a>
              <a className="sxdoc" href={`mailto:${COMPANY.email}`}>
                <i>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" />
                    <path d="M3 7l9 6l9 -6" />
                  </svg>
                </i>
                <span>
                  <b>{COMPANY.email}</b>Pytania i zgłoszenia dotyczące bezpieczeństwa
                </span>
                <IconArrowUpRight width="20" height="20" aria-hidden="true" />
              </a>
            </div>
          </section>
          <section className="sxs" id="pytania" data-sx="8">
            <h2>Pytania</h2>
            <div className="sxfaq">
              <details className="sxq">
                <summary>
                  Czy twórcy Estats korzystają z moich danych?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Nie. Założyciele i twórcy Estats nie wykorzystują danych użytkowników do własnych
                  celów. Przetwarzamy je wyłącznie po to, żeby aplikacja działała dla Ciebie - nie
                  analizujemy ich na własny użytek, nie używamy ich we własnej działalności i nikomu
                  ich nie sprzedajemy.
                </p>
              </details>
              <details className="sxq">
                <summary>
                  Gdzie są przechowywane moje dane?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Aplikacja i baza danych działają na serwerach w Polsce. Pliki - dokumenty, faktury
                  i zdjęcia - przechowujemy w magazynie plików w Unii Europejskiej.
                </p>
              </details>
              <details className="sxq">
                <summary>
                  Kto widzi moje flipy?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Tylko osoby, które zaprosisz do przestrzeni, i tylko w zakresie swojej roli. To,
                  czego ktoś nie może zobaczyć, nie pojawia się dla niego na listach, w wyszukiwarce
                  ani w licznikach.
                </p>
              </details>
              <details className="sxq">
                <summary>
                  Co widzi inwestor?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Wyłącznie flipy, w które zainwestował, a z kwot - tylko własny wkład, zysk i
                  wypłaty. Które zakładki flipa otwierają się inwestorom, ustawia administrator.
                </p>
              </details>
              <details className="sxq">
                <summary>
                  Jak przechowujecie hasła?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Wyłącznie w postaci skrótu kryptograficznego. Nie znamy Twojego hasła i nie możemy
                  go odczytać - możemy tylko wysłać link do ustawienia nowego, ważny 60 minut.
                </p>
              </details>
              <details className="sxq">
                <summary>
                  Co się stanie, gdy ktoś będzie zgadywał moje hasło?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Po pięciu błędnych próbach logowanie na Twój adres zostanie wstrzymane na pięć
                  minut. Jeśli włączysz uwierzytelnianie dwuskładnikowe, samo hasło nie wystarczy do
                  zalogowania.
                </p>
              </details>
              <details className="sxq">
                <summary>
                  Czy mogę wymagać uwierzytelniania dwuskładnikowego od całego zespołu?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Tak. Administrator przestrzeni może wymagać drugiego składnika od wszystkich osób
                  - od razu albo najpóźniej przy trzecim logowaniu.
                </p>
              </details>
              <details className="sxq">
                <summary>
                  Jak usunąć konto i dane?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Konto zamkniesz w ustawieniach. Przestaje działać od razu, a dane usuwamy w ciągu
                  30 dni. Z kopii zapasowych znikają w ciągu kolejnych 30 dni.
                </p>
              </details>
              <details className="sxq">
                <summary>
                  Jak zgłosić problem z bezpieczeństwem?
                  <IconPlus width="22" height="22" aria-hidden="true" />
                </summary>
                <p>
                  Napisz na <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. Opisz, co i
                  gdzie zauważyłeś - odpowiemy i damy znać, co zrobiliśmy.
                </p>
              </details>
            </div>
          </section>
        </div>
        <aside className="sxx">
          <nav className="sxnav" aria-label="Na tej stronie">
            <a className="sxnl" href="#zgodnosc" data-on={flag(section === 0)}>
              Zgodność
            </a>
            <a className="sxnl" href="#twoje-dane" data-on={flag(section === 1)}>
              Twoje dane
            </a>
            <a className="sxnl" href="#aplikacja" data-on={flag(section === 2)}>
              Aplikacja
            </a>
            <a className="sxnl" href="#dostep" data-on={flag(section === 3)}>
              Kontrola dostępu
            </a>
            <a className="sxnl" href="#dane" data-on={flag(section === 4)}>
              Bezpieczeństwo danych
            </a>
            <a className="sxnl" href="#infrastruktura" data-on={flag(section === 5)}>
              Infrastruktura
            </a>
            <a className="sxnl" href="#rozwoj" data-on={flag(section === 6)}>
              Bezpieczny rozwój
            </a>
            <a className="sxnl" href="#przejrzystosc" data-on={flag(section === 7)}>
              Przejrzystość
            </a>
            <a className="sxnl" href="#pytania" data-on={flag(section === 8)}>
              Pytania
            </a>
          </nav>
        </aside>
      </div>
      <section className="sxcta">
        <div className="w">
          <h2>
            <span className="hfade">Masz pytania o bezpieczeństwo lub zgodność?</span>
          </h2>
          <p>
            Bezpieczeństwo danych naszych klientów to dla Estats absolutny priorytet. Jeśli chcesz
            zgłosić lukę albo zapytać, jak chronimy dane - napisz do nas.
          </p>
          <div className="sxcb">
            <a className="btn" href={`mailto:${COMPANY.email}`}>
              Zgłoś problem
            </a>
            <a className="btn btn-g" href="https://help.estats.pl/kontakt/">
              Skontaktuj się z nami
            </a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
