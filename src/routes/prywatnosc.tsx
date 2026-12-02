import { createFileRoute, Link } from "@tanstack/react-router";

import { CompanyAddress } from "../components/company-address";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { COMPANY } from "../lib/company";
import { pageHead } from "../lib/seo";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/legal.css?url";

export const Route = createFileRoute("/prywatnosc")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/prywatnosc",
      title: "Estats | Polityka prywatności",
      description:
        "Jakie dane osobowe przetwarza Estats, w jakim celu i jak długo je przechowujemy, komu je powierzamy oraz jakie prawa Ci przysługują.",
      crumb: "Polityka prywatności",
      stylesheet: pageCss,
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="es legal">
      <SiteNav />
      <main className="lgw">
        <article className="lga">
          <div className="lgb">
            <h1 className="lgt">Polityka prywatności</h1>
            <p className="lgm">Ostatnia aktualizacja: 24 listopada 2026 r.</p>
          </div>
          <div className="lgb">
            <p>
              W Estats Twoje dane służą jednemu: działaniu Twojej przestrzeni. Poniżej opisujemy,
              jakie dane zbieramy, po co i jak długo je przechowujemy oraz jakie masz prawa.
            </p>
            <div className="lgs">
              <span className="lgse">W skrócie</span>
              <ul>
                <li>
                  Nie sprzedajemy danych, nie wyświetlamy reklam i nie trenujemy na Twoich danych
                  modeli AI.
                </li>
                <li>
                  Dane, które wprowadzasz do przestrzeni, należą do Ciebie. Przetwarzamy je
                  wyłącznie w Twoim imieniu.
                </li>
                <li>
                  Założyciele i twórcy Estats nie wykorzystują danych użytkowników do własnych
                  celów.
                </li>
                <li>
                  Aplikacja i baza danych działają na serwerach w Polsce, a pliki przechowujemy w
                  Unii Europejskiej.
                </li>
                <li>Nie używamy reklamowych ani śledzących plików cookies.</li>
                <li>Konto i wszystkie dane usuniesz w każdej chwili.</li>
                <li>
                  Na pytania odpowiadamy pod adresem{" "}
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
                </li>
              </ul>
            </div>
          </div>
          <section className="lgb" id="s1">
            <h2>1. Kto odpowiada za Twoje dane</h2>
            <p>
              Administratorem danych osobowych jest {COMPANY.legalName} z siedzibą w Białymstoku,{" "}
              <CompanyAddress />, wpisana do rejestru przedsiębiorców KRS pod numerem {COMPANY.krs},
              NIP {COMPANY.nip} (dalej: „my”).
            </p>
            <p>
              W sprawach danych osobowych napisz na{" "}
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> albo na adres siedziby. Nie
              wyznaczyliśmy inspektora ochrony danych.
            </p>
          </section>
          <section className="lgb" id="s2">
            <h2>2. Kogo dotyczy polityka</h2>
            <ul>
              <li>
                <b>Odwiedzających estats.pl</b> i osób zapisanych na listę oczekujących.
              </li>
              <li>
                <b>Użytkowników aplikacji</b> (app.estats.pl), także zaproszonych do cudzej
                przestrzeni.
              </li>
              <li>
                <b>Osób, które się z nami kontaktują.</b>
              </li>
            </ul>
          </section>
          <section className="lgb" id="s3">
            <h2>3. Dane w Twojej przestrzeni</h2>
            <p>
              Dane, które Ty i Twój zespół wpisujecie do przestrzeni - flipy, koszty, dane
              kupujących, inwestorów i wykonawców, dokumenty i zdjęcia - należą do osoby lub firmy,
              która założyła przestrzeń. To ona jest ich administratorem. My przetwarzamy je w jej
              imieniu, na podstawie umowy powierzenia zawartej w § 15 Regulaminu.
            </p>
            <p>
              Jeśli Twoje dane znalazły się w czyjejś przestrzeni, z żądaniem zwróć się do
              właściciela tej przestrzeni. Żądanie, które trafi do nas, przekażemy mu.
            </p>
            <p>
              Założyciele i twórcy Estats nie wykorzystują danych użytkowników do własnych celów.
              Twoje nieruchomości, ceny, koszty, kontakty i dokumenty przetwarzamy wyłącznie po to,
              żeby aplikacja działała dla Ciebie. Nie analizujemy ich na własny użytek i nie używamy
              ich we własnej działalności.
            </p>
            <p>
              Tych danych nie sprzedajemy, nie używamy do reklam i nie trenujemy na nich modeli AI.
            </p>
          </section>
          <section className="lgb" id="s4">
            <h2>4. Jakie dane zbieramy, po co i jak długo</h2>
            <ul>
              <li>
                <b>Lista oczekujących.</b> Adres e-mail, aby poinformować Cię o starcie i
                wcześniejszym dostępie. Podstawa: Twoja zgoda. Przechowujemy go do wycofania zgody
                albo zamknięcia listy. Po wypisaniu adres zostaje na liście wykluczeń, żebyśmy
                więcej do Ciebie nie pisali.
              </li>
              <li>
                <b>Konto.</b> Adres e-mail, imię i nazwisko, hasło w postaci skrótu
                kryptograficznego, opcjonalnie numer telefonu i zdjęcie profilowe, a także
                ustawienia konta i role. Podstawa: umowa. Przechowujemy je do usunięcia konta, a
                potem tylko tyle, ile wymaga obrona przed roszczeniami.
              </li>
              <li>
                <b>Logowanie przez Google.</b> Jeśli z niego korzystasz, otrzymujemy od Google Twój
                adres e-mail, imię i nazwisko oraz identyfikator konta Google. Identyfikator
                zapisujemy, żeby rozpoznać Cię przy kolejnym logowaniu, a gdy zakładasz konto przez
                Google - także adres oraz imię i nazwisko. Zdjęcia profilowego z Google nie
                zapisujemy. Nie otrzymujemy Twojego hasła do Google, a logowanie nie daje nam
                dostępu do poczty, plików ani kalendarza. Tych danych używamy tylko do założenia
                konta, zalogowania Cię i potwierdzenia, że to Ty. Podstawa: umowa. Identyfikator
                przechowujemy do zmiany adresu e-mail albo usunięcia konta, pozostałe dane - do
                usunięcia konta.
              </li>
              <li>
                <b>Google Drive.</b> Jeśli go połączysz, otrzymujemy od Google adres e-mail i
                identyfikator połączonego konta oraz klucz dostępu, który przechowujemy w postaci
                zaszyfrowanej. Dostęp pozwala odczytać pliki na Twoim Dysku Google, ale nie pozwala
                ich zmieniać ani usuwać. Korzystamy z niego tylko wtedy, gdy szukasz plików w Estats
                albo je wybierasz: pytamy wtedy Google o ich nazwy, typy, foldery, daty zmian i
                adresy i pokazujemy je tylko Tobie. Jeśli jako administrator połączysz go dla całej
                przestrzeni, jej użytkownicy zobaczą adres e-mail połączonego konta i znajdą w
                wyszukiwarce tylko te jego pliki, które w Google są dostępne dla każdego, kto ma
                link, albo dla całej organizacji - bez folderów, w których są. Tej listy nie
                zapisujemy, a zawartości plików nie pobieramy. Plik, który dodasz, zapisujemy jako
                link: identyfikator, nazwę, typ i adres. Widzą go osoby, które widzą dokument albo
                zadanie, a kto może otworzyć sam plik, decyduje jego udostępnienie w Google.
                Podstawa: umowa. Klucz przechowujemy do odłączenia konta w Aplikacjach albo
                usunięcia konta, a klucz połączenia przestrzeni najdłużej do odejścia z niej osoby,
                która je utworzyła, a link - tak długo jak dokument albo zadanie, do którego go
                dodano. Danych z Google Drive nie sprzedajemy, nie używamy do reklam ani do
                trenowania modeli AI. Korzystanie przez Estats z informacji otrzymanych z API Google
                jest zgodne z{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  rel="noreferrer"
                >
                  zasadami dotyczącymi danych użytkowników usług API Google
                </a>
                , w tym z wymaganiami ograniczonego użycia (Limited Use).
              </li>
              <li>
                <b>Zaproszenia.</b> Adres e-mail zaproszonej osoby, rola i imię zapraszającego.
                Podstawa: przetwarzanie w imieniu klienta, a po przyjęciu zaproszenia umowa. Link
                działa 7 dni. Zaproszenie pozostaje w przestrzeni do przyjęcia albo usunięcia.
              </li>
              <li>
                <b>Bezpieczeństwo i działanie usługi.</b> Adres IP, dane przeglądarki, logi serwera,
                nieudane próby logowania i raporty błędów. Podstawa: nasz prawnie uzasadniony
                interes. Logi i raporty błędów przechowujemy do 90 dni, a zapisy nieudanych logowań
                do udanego logowania, nie dłużej niż 30 dni.
              </li>
              <li>
                <b>Kontakt i reklamacje.</b> Adres e-mail, imię i nazwisko oraz treść wiadomości.
                Podstawa: prawnie uzasadniony interes, a przy reklamacjach obowiązek prawny.
                Przechowujemy je do zamknięcia sprawy, a potem do przedawnienia roszczeń.
              </li>
              <li>
                <b>Statystyki strony.</b> Odwiedzona podstrona, źródło wejścia, kraj, urządzenie,
                system i przeglądarka - bez plików cookies i bez łączenia z Twoją tożsamością.
                Podstawa: prawnie uzasadniony interes. Dostawca statystyk przechowuje je jako dane
                zbiorcze.
              </li>
            </ul>
            <p>
              Dane możemy też przetwarzać, gdy wymaga tego prawo, na przykład na żądanie
              uprawnionego organu.
            </p>
          </section>
          <section className="lgb" id="s5">
            <h2>5. Skąd mamy dane</h2>
            <p>
              Większość danych podajesz samodzielnie. Adres e-mail w zaproszeniu podaje osoba, która
              Cię zaprasza, a dane w przestrzeni wpisują jej użytkownicy. Jeśli logujesz się przez
              Google, adres e-mail oraz imię i nazwisko przekazuje nam Google, a jeśli połączysz
              Google Drive - także dane plików, których szukasz albo które wybierzesz. Podanie
              danych jest dobrowolne, ale bez adresu e-mail nie założysz konta ani nie zapiszesz się
              na listę oczekujących.
            </p>
          </section>
          <section className="lgb" id="s6">
            <h2>6. Komu przekazujemy dane</h2>
            <p>
              Aplikacja i jej baza danych działają na serwerach w Polsce. Korzystamy z dostawców,
              którzy przetwarzają dane w naszym imieniu:
            </p>
            <ul>
              <li>przechowywanie plików (dokumentów i zdjęć) w Unii Europejskiej,</li>
              <li>wysyłka wiadomości e-mail,</li>
              <li>monitorowanie błędów,</li>
              <li>hosting strony i statystyk,</li>
              <li>obsługa listy oczekujących i poczty.</li>
            </ul>
            <p>
              Dane mogą też otrzymać doradcy prawni i księgowi oraz organy publiczne, gdy wymaga
              tego prawo.
            </p>
            <p>
              Inni członkowie przestrzeni widzą Twoje imię i nazwisko, adres e-mail i zdjęcie w
              zakresie, na jaki pozwala ich rola. Numer telefonu widzą tylko Flipperzy danej
              przestrzeni.
            </p>
          </section>
          <section className="lgb" id="s7">
            <h2>7. Przekazywanie danych poza EOG</h2>
            <p>
              Część dostawców ma siedzibę w USA. Dane przekazujemy im na podstawie Ram ochrony
              danych UE-USA (Data Privacy Framework), jeśli dostawca do nich przystąpił, a w
              pozostałych przypadkach na podstawie standardowych klauzul umownych Komisji
              Europejskiej. Kopię zabezpieczeń udostępnimy na prośbę.
            </p>
          </section>
          <section className="lgb" id="s8">
            <h2>8. Usługi zewnętrzne w przeglądarce</h2>
            <ul>
              <li>
                <b>Czcionki</b> na stronie ładują się od zewnętrznego dostawcy, który otrzymuje Twój
                adres IP i dane przeglądarki.
              </li>
              <li>
                <b>Podpowiedź kodu pocztowego</b> w aplikacji wysyła wpisaną ulicę i miejscowość do
                zewnętrznej wyszukiwarki adresów, która otrzymuje też Twój adres IP.
              </li>
              <li>
                <b>Logowanie przez Google</b> otwiera stronę Google dopiero po kliknięciu przycisku.
                Google otrzymuje wtedy Twój adres IP i dane przeglądarki oraz informację, że
                logujesz się do Estats, a przy zaproszeniu i potwierdzaniu zmian na koncie - także
                adres e-mail, którego dotyczą. Google przetwarza te dane jako osobny administrator,
                na zasadach{" "}
                <a href="https://policies.google.com/privacy?hl=pl" rel="noreferrer">
                  swojej polityki prywatności
                </a>
                .
              </li>
              <li>
                <b>Google Drive</b> otwiera się w karcie przeglądarki, gdy łączysz konto i gdy
                otwierasz plik. Google otrzymuje wtedy Twój adres IP i dane przeglądarki oraz
                informację, że korzystasz z Estats. Gdy szukasz plików albo je wybierasz, o pliki
                pyta Google nasz serwer, a Google otrzymuje to, czego szukasz. Zasady są te same co
                przy logowaniu.
              </li>
            </ul>
            <p>Żadnych innych danych z aplikacji nie udostępniamy w ten sposób.</p>
          </section>
          <section className="lgb" id="s9">
            <h2>9. Pliki cookies i pamięć przeglądarki</h2>
            <p>
              Nie używamy reklamowych ani śledzących plików cookies, a statystyki działają bez nich.
            </p>
            <ul>
              <li>
                <b>Plik cookie na estats.pl</b> jest ważny do 30 dni i wskazuje tylko, że masz
                aktywną sesję w aplikacji.
              </li>
              <li>
                <b>Pamięć przeglądarki w aplikacji</b> przechowuje sesję do 30 dni, ustawienia
                widoków i wersje robocze formularzy. Wylogowanie usuwa dane sesji.
              </li>
            </ul>
            <p>
              To pliki niezbędne do działania, dlatego nie prosimy o zgodę. Jeśli je zablokujesz,
              aplikacja nie będzie działać.
            </p>
          </section>
          <section className="lgb" id="s10">
            <h2>10. Twoje prawa</h2>
            <p>Masz prawo do:</p>
            <ul>
              <li>dostępu do danych i otrzymania ich kopii,</li>
              <li>sprostowania danych,</li>
              <li>usunięcia danych,</li>
              <li>ograniczenia przetwarzania,</li>
              <li>przeniesienia danych przetwarzanych na podstawie zgody albo umowy,</li>
              <li>sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie,</li>
              <li>wycofania zgody w dowolnym momencie.</li>
            </ul>
            <p>
              Napisz na <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. Odpowiadamy w ciągu
              72 godzin. Możesz też wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych, ul.
              Stawki 2, 00-193 Warszawa.
            </p>
          </section>
          <section className="lgb" id="s11">
            <h2>11. Zautomatyzowane decyzje</h2>
            <p>
              Nie podejmujemy wobec Ciebie decyzji opartych wyłącznie na zautomatyzowanym
              przetwarzaniu, w tym profilowaniu, które wywoływałyby skutki prawne albo podobnie
              istotnie na Ciebie wpływały.
            </p>
          </section>
          <section className="lgb" id="s12">
            <h2>12. Bezpieczeństwo</h2>
            <ul>
              <li>Połączenia z Estats są szyfrowane.</li>
              <li>Hasła przechowujemy wyłącznie w postaci skrótu kryptograficznego.</li>
              <li>
                Dostęp do danych przestrzeni zależy od roli i jest sprawdzany przy każdym żądaniu.
              </li>
              <li>Po serii nieudanych prób logowanie jest czasowo blokowane.</li>
              <li>Możesz włączyć logowanie dwuetapowe i wylogować wszystkie sesje.</li>
              <li>Ze zdjęć usuwamy dane o lokalizacji. Zostaje tylko data wykonania.</li>
              <li>Linki do plików wygasają po określonym czasie.</li>
            </ul>
          </section>
          <section className="lgb" id="s13">
            <h2>13. Usuwanie danych</h2>
            <ul>
              <li>
                <b>Kosz.</b> Usunięty flip, dokument lub koszt trafia do Kosza i przez 30 dni można
                go przywrócić. Potem usuwamy go trwale, razem z plikami.
              </li>
              <li>
                <b>Konto i przestrzeń.</b> Usuniesz je w każdej chwili w ustawieniach. Zamykamy je
                od razu, a dane usuwamy trwale w ciągu 30 dni. Z kopii zapasowych dane znikają w
                ciągu kolejnych 30 dni, chyba że prawo wymaga dłuższego przechowywania.
              </li>
            </ul>
          </section>
          <section className="lgb" id="s14">
            <h2>14. Zmiany polityki</h2>
            <p>
              Politykę aktualizujemy, gdy zmieniają się funkcjonalności, dostawcy albo przepisy. O
              istotnych zmianach informujemy e-mailem albo w aplikacji. Aktualna wersja jest zawsze
              dostępna pod adresem estats.pl/prywatnosc.
            </p>
          </section>
          <section className="lgb" id="s15">
            <h2>15. Kontakt</h2>
            <p>
              {COMPANY.name}, <CompanyAddress />. E-mail:{" "}
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
            </p>
          </section>
        </article>
        <aside className="lgx">
          <nav className="lgxn" aria-label="Dokumenty i spis treści">
            <Link className="lgtab" to="/regulamin">
              Regulamin
            </Link>
            <Link className="lgtab on" to="/prywatnosc">
              Polityka prywatności
            </Link>
            <Link className="lgtab" to="/bezpieczenstwo">
              Bezpieczeństwo
            </Link>
            <span className="lgxe">Na tej stronie</span>
            <a className="lgtoc" href="#s1">
              1. Kto odpowiada za Twoje dane
            </a>
            <a className="lgtoc" href="#s2">
              2. Kogo dotyczy polityka
            </a>
            <a className="lgtoc" href="#s3">
              3. Dane w Twojej przestrzeni
            </a>
            <a className="lgtoc" href="#s4">
              4. Jakie dane zbieramy, po co i jak długo
            </a>
            <a className="lgtoc" href="#s5">
              5. Skąd mamy dane
            </a>
            <a className="lgtoc" href="#s6">
              6. Komu przekazujemy dane
            </a>
            <a className="lgtoc" href="#s7">
              7. Przekazywanie danych poza EOG
            </a>
            <a className="lgtoc" href="#s8">
              8. Usługi zewnętrzne w przeglądarce
            </a>
            <a className="lgtoc" href="#s9">
              9. Pliki cookies i pamięć przeglądarki
            </a>
            <a className="lgtoc" href="#s10">
              10. Twoje prawa
            </a>
            <a className="lgtoc" href="#s11">
              11. Zautomatyzowane decyzje
            </a>
            <a className="lgtoc" href="#s12">
              12. Bezpieczeństwo
            </a>
            <a className="lgtoc" href="#s13">
              13. Usuwanie danych
            </a>
            <a className="lgtoc" href="#s14">
              14. Zmiany polityki
            </a>
            <a className="lgtoc" href="#s15">
              15. Kontakt
            </a>
          </nav>
        </aside>
      </main>
      <SiteFooter />
    </div>
  );
}
