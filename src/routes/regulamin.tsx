import { createFileRoute, Link } from "@tanstack/react-router";

import { CompanyAddress } from "../components/company-address";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { COMPANY } from "../lib/company";
import { pageHead } from "../lib/seo";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/legal.css?url";

export const Route = createFileRoute("/regulamin")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/regulamin",
      title: "Estats | Regulamin",
      description:
        "Regulamin Estats: zasady korzystania ze strony estats.pl i aplikacji Estats, prawa i obowiązki użytkowników oraz zasady powierzenia danych.",
      crumb: "Regulamin",
      stylesheet: pageCss,
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="es legal">
      <SiteNav />
      <main className="lgw">
        <article className="lga">
          <div className="lgb">
            <h1 className="lgt">Regulamin</h1>
            <p className="lgm">Ostatnia aktualizacja: 11 listopada 2026 r.</p>
          </div>
          <div className="lgb">
            <p>Zasady korzystania z Estats: strony estats.pl i aplikacji.</p>
            <div className="lgs">
              <span className="lgse">W skrócie</span>
              <ul>
                <li>
                  Estats to narzędzie do prowadzenia flipów. Liczby, które pokazuje, to obliczenia,
                  a nie porada inwestycyjna, podatkowa, prawna ani księgowa.
                </li>
                <li>
                  Dane, które wprowadzasz, są Twoje. Ty decydujesz, kogo zapraszasz i co komu
                  udostępniasz.
                </li>
                <li>
                  Dziś korzystasz bezpłatnie. Plany płatne zapowiemy co najmniej 7 dni wcześniej i
                  nie pobierzemy żadnej opłaty bez Twojego wyraźnego wyboru.
                </li>
                <li>
                  Konto usuniesz w każdej chwili. Konsument może odstąpić od umowy w ciągu 14 dni
                  bez podania przyczyny.
                </li>
                <li>Na reklamację odpowiadamy w ciągu 14 dni.</li>
                <li>Umowę regulują przepisy prawa polskiego.</li>
              </ul>
            </div>
          </div>
          <section className="lgb" id="s1">
            <h2>§ 1. Postanowienia ogólne</h2>
            <p>
              Regulamin określa zasady korzystania z serwisu estats.pl i aplikacji Estats
              (app.estats.pl), dalej łącznie: „Estats”.
            </p>
            <p>
              Usługodawcą jest {COMPANY.legalName} z siedzibą w Białymstoku, <CompanyAddress />,
              wpisana do rejestru przedsiębiorców Krajowego Rejestru Sądowego prowadzonego przez Sąd
              Rejonowy w Białymstoku, XII Wydział Gospodarczy KRS, pod numerem KRS {COMPANY.krs},
              NIP {COMPANY.nip}, REGON {COMPANY.regon}, kapitał zakładowy {COMPANY.capital}.
            </p>
            <p>
              Kontakt z Usługodawcą: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> albo
              listownie na adres siedziby.
            </p>
          </section>
          <section className="lgb" id="s2">
            <h2>§ 2. Definicje</h2>
            <ul>
              <li>
                <b>Klient</b> - osoba lub podmiot, który rejestruje się w Estats, czyli zakłada
                Konto, i w ten sposób zawiera z Usługodawcą Umowę.
              </li>
              <li>
                <b>Konsument</b> - osoba fizyczna korzystająca z Estats w celu niezwiązanym
                bezpośrednio z jej działalnością gospodarczą lub zawodową.
              </li>
              <li>
                <b>Przedsiębiorca na prawach konsumenta</b> - osoba fizyczna zawierająca Umowę
                związaną z jej działalnością gospodarczą, gdy Umowa nie ma dla niej charakteru
                zawodowego.
              </li>
              <li>
                <b>Przedsiębiorca</b> - Klient, który nie jest Konsumentem ani Przedsiębiorcą na
                prawach konsumenta.
              </li>
              <li>
                <b>Użytkownik</b> - każda osoba korzystająca z Konta, także zaproszona do
                Przestrzeni innego Klienta.
              </li>
              <li>
                <b>Konto</b> - indywidualny dostęp Użytkownika do aplikacji.
              </li>
              <li>
                <b>Przestrzeń</b> - wydzielone miejsce w aplikacji, które Klient zakłada po
                rejestracji i w którym razem z zaproszonymi osobami prowadzi flipy.
              </li>
              <li>
                <b>Rola</b> - zakres uprawnień Użytkownika w Przestrzeni.
              </li>
              <li>
                <b>Dane Klienta</b> - wszystkie treści wprowadzone do Przestrzeni: flipy, koszty,
                dokumenty, zdjęcia i dane osób.
              </li>
              <li>
                <b>Umowa</b> - umowa o świadczenie usług drogą elektroniczną zawarta na podstawie
                Regulaminu.
              </li>
            </ul>
          </section>
          <section className="lgb" id="s3">
            <h2>§ 3. Usługi</h2>
            <p>Usługodawca świadczy drogą elektroniczną:</p>
            <ul>
              <li>prowadzenie Konta i dostęp do aplikacji,</li>
              <li>listę oczekujących, przez którą informuje o starcie i wcześniejszym dostępie.</li>
            </ul>
            <p>
              Aplikacja służy do prowadzenia flipów nieruchomości: planowania etapów, budżetu i
              kosztów, faktur, finansowania i rozliczeń z inwestorami, sprzedaży, dokumentów oraz
              pracy zespołu.
            </p>
            <p>
              Wyniki, prognozy i rozliczenia w Estats są obliczeniami na podstawie danych
              wprowadzonych przez Użytkowników. Nie stanowią porady inwestycyjnej, podatkowej,
              prawnej ani księgowej.
            </p>
          </section>
          <section className="lgb" id="s4">
            <h2>§ 4. Wymagania techniczne</h2>
            <p>
              Do korzystania z Estats potrzebujesz urządzenia z dostępem do internetu, aktualnej
              wersji popularnej przeglądarki oraz adresu e-mail.
            </p>
            <p>
              Korzystanie z usług elektronicznych wiąże się z typowymi zagrożeniami, takimi jak
              wyłudzanie danych logowania (phishing) czy złośliwe oprogramowanie. Zalecamy silne,
              unikalne hasło, logowanie dwuetapowe i aktualne oprogramowanie.
            </p>
          </section>
          <section className="lgb" id="s5">
            <h2>§ 5. Konto i zawarcie Umowy</h2>
            <p>
              Konto może założyć osoba, która ukończyła 18 lat i ma pełną zdolność do czynności
              prawnych, we własnym imieniu albo w imieniu podmiotu, który reprezentuje.
            </p>
            <p>
              Umowa zostaje zawarta z chwilą założenia Konta albo przyjęcia zaproszenia do
              Przestrzeni, po zaakceptowaniu Regulaminu. Umowa jest zawarta na czas nieokreślony.
            </p>
            <p>
              Odpowiadasz za poufność swoich danych logowania. Jeśli podejrzewasz, że ktoś uzyskał
              dostęp do Twojego Konta, zmień hasło, wyloguj wszystkie sesje i napisz do nas.
            </p>
          </section>
          <section className="lgb" id="s6">
            <h2>§ 6. Przestrzenie i Role</h2>
            <p>
              Klient samodzielnie decyduje, kogo zaprasza do Przestrzeni, jakie nadaje Role i co
              udostępnia. Odpowiada za to, że ma prawo wprowadzać do Przestrzeni dane osób trzecich.
            </p>
            <p>
              Usługodawca nie przegląda Danych Klienta i nie weryfikuje ich poprawności. Dostęp do
              nich uzyskuje wyłącznie w zakresie niezbędnym do świadczenia usług, usunięcia awarii
              albo na prośbę Klienta.
            </p>
          </section>
          <section className="lgb" id="s7">
            <h2>§ 7. Opłaty</h2>
            <p>W okresie zamkniętych testów korzystanie z Estats jest bezpłatne.</p>
            <p>
              Usługodawca może wprowadzić plany płatne. Poinformuje o tym co najmniej 7 dni
              wcześniej. Żadna opłata nie zostanie pobrana bez wyraźnego wyboru planu płatnego przez
              Klienta.
            </p>
            <p>
              Opłaty ponosi wyłącznie Klient, który sam wybrał plan płatny. Klient, który go nie
              wybierze, nie traci dostępu do swoich danych: w każdej chwili może je pobrać albo
              usunąć z Estats.
            </p>
          </section>
          <section className="lgb" id="s8">
            <h2>§ 8. Zasady korzystania</h2>
            <p>Korzystając z Estats, nie wolno:</p>
            <ul>
              <li>wprowadzać treści niezgodnych z prawem albo naruszających prawa innych osób,</li>
              <li>wprowadzać danych osobowych bez podstawy prawnej,</li>
              <li>wprowadzać złośliwego oprogramowania ani zakłócać działania Estats,</li>
              <li>pobierać danych w sposób zautomatyzowany ani obchodzić zabezpieczeń,</li>
              <li>udostępniać swojego Konta innym osobom,</li>
              <li>
                używać zaproszeń i udostępnień w Estats do rozsyłania spamu, czyli wiadomości do
                osób, które się ich nie spodziewają.
              </li>
            </ul>
          </section>
          <section className="lgb" id="s9">
            <h2>§ 9. Prawa do treści i do Estats</h2>
            <p>
              Dane Klienta należą do Klienta albo do Użytkowników, którzy je wprowadzili. Klient
              udziela Usługodawcy zgody na ich przechowywanie i przetwarzanie wyłącznie w celu
              świadczenia usług.
            </p>
            <p>
              Oprogramowanie, wygląd, nazwa i znaki Estats należą do Usługodawcy. Klient otrzymuje
              niewyłączne, nieprzenoszalne prawo do korzystania z Estats w czasie trwania Umowy.
            </p>
          </section>
          <section className="lgb" id="s10">
            <h2>§ 10. Dostępność i rozwój Estats</h2>
            <p>
              Usługodawca dokłada starań, aby Estats działał nieprzerwanie. Możliwe są przerwy
              techniczne potrzebne do konserwacji i aktualizacji, w miarę możliwości planowane poza
              godzinami największego ruchu.
            </p>
            <p>
              Estats jest stale rozwijany. O usunięciu istotnej funkcjonalności Usługodawca
              informuje z wyprzedzeniem, a Klient może wtedy rozwiązać Umowę bez kosztów.
            </p>
          </section>
          <section className="lgb" id="s11">
            <h2>§ 11. Odpowiedzialność</h2>
            <p>
              Usługodawca nie odpowiada za błędy w danych wprowadzonych przez Użytkowników, za
              skutki udostępnienia danych przez Użytkowników innym osobom ani za skutki ujawnienia
              danych logowania przez Użytkownika.
            </p>
            <p>
              Wobec Przedsiębiorców Usługodawca odpowiada wyłącznie za rzeczywistą szkodę, do
              wysokości opłat zapłaconych przez Klienta w ciągu ostatnich 12 miesięcy, a przy
              korzystaniu bezpłatnym do kwoty 500 zł.
            </p>
            <p>
              Ograniczenie to nie dotyczy szkody wyrządzonej umyślnie ani Konsumentów i
              Przedsiębiorców na prawach konsumenta.
            </p>
          </section>
          <section className="lgb" id="s12">
            <h2>§ 12. Reklamacje</h2>
            <p>
              Reklamację złóż e-mailem na <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>{" "}
              albo listownie na adres siedziby. Opisz, czego dotyczy, i podaj adres e-mail Konta.
            </p>
            <p>
              Usługodawca odpowiada w ciągu 14 dni. Brak odpowiedzi w tym terminie na reklamację
              Konsumenta albo Przedsiębiorcy na prawach konsumenta oznacza jej uznanie.
            </p>
          </section>
          <section className="lgb" id="s13">
            <h2>§ 13. Rozwiązanie Umowy i usunięcie danych</h2>
            <p>
              Konto możesz usunąć w każdej chwili, w ustawieniach albo pisząc na{" "}
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. Usunięcie Konta rozwiązuje
              Umowę.
            </p>
            <p>
              Usługodawca może wypowiedzieć Umowę z ważnych powodów z zachowaniem 30-dniowego okresu
              wypowiedzenia, a przy poważnym lub uporczywym naruszeniu Regulaminu ze skutkiem
              natychmiastowym.
            </p>
            <p>
              Elementy usunięte w aplikacji trafiają do Kosza, z którego przez 30 dni można je
              przywrócić. Po usunięciu Konta albo Przestrzeni zamykamy je od razu, a dane usuwamy
              trwale w ciągu 30 dni. Z kopii zapasowych dane znikają w ciągu kolejnych 30 dni, chyba
              że prawo wymaga dłuższego przechowywania.
            </p>
          </section>
          <section className="lgb" id="s14">
            <h2>§ 14. Dane osobowe</h2>
            <p>
              Usługodawca jest administratorem danych osobowych Użytkowników w zakresie Konta.
              Administratorem danych osobowych wprowadzonych do Przestrzeni jest Klient. Szczegóły
              opisuje Polityka prywatności.
            </p>
          </section>
          <section className="lgb" id="s15">
            <h2>§ 15. Powierzenie przetwarzania danych osobowych</h2>
            <p>
              Ten paragraf stanowi umowę powierzenia przetwarzania danych osobowych w rozumieniu
              art. 28 RODO między Klientem (administratorem) a Usługodawcą (podmiotem
              przetwarzającym).
            </p>
            <ul>
              <li>
                <b>Zakres i cel.</b> Usługodawca przetwarza dane osobowe zawarte w Danych Klienta
                wyłącznie w celu świadczenia usług, przez czas trwania Umowy i na udokumentowane
                polecenie Klienta, którym jest także korzystanie z funkcjonalności aplikacji.
              </li>
              <li>
                <b>Poufność i bezpieczeństwo.</b> Do danych mają dostęp tylko osoby upoważnione i
                zobowiązane do poufności. Usługodawca stosuje środki techniczne i organizacyjne
                odpowiednie do ryzyka.
              </li>
              <li>
                <b>Naruszenia.</b> O naruszeniu ochrony danych Usługodawca zawiadamia Klienta bez
                zbędnej zwłoki, nie później niż w ciągu 48 godzin od jego stwierdzenia.
              </li>
              <li>
                <b>Dalsze powierzenie.</b> Klient zgadza się na korzystanie przez Usługodawcę z
                dalszych podmiotów przetwarzających. Usługodawca informuje o zmianach na ich liście,
                a Klient może zgłosić sprzeciw.
              </li>
              <li>
                <b>Wsparcie.</b> Usługodawca pomaga Klientowi odpowiadać na żądania osób, których
                dane dotyczą, i wywiązywać się z obowiązków wynikających z RODO.
              </li>
              <li>
                <b>Audyt.</b> Usługodawca udostępnia informacje potrzebne do wykazania zgodności i
                umożliwia Klientowi audyt w uzgodnionym terminie i zakresie.
              </li>
              <li>
                <b>Po zakończeniu Umowy.</b> Usługodawca usuwa dane w terminach z § 13, chyba że
                prawo wymaga ich dalszego przechowywania.
              </li>
            </ul>
          </section>
          <section className="lgb" id="s16">
            <h2>§ 16. Zgłaszanie treści niezgodnych z prawem</h2>
            <p>
              Jeśli uważasz, że treść dostępna w Estats jest niezgodna z prawem, zgłoś ją na{" "}
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. Podaj, gdzie się znajduje,
              dlaczego uznajesz ją za niezgodną z prawem, oraz swoje dane kontaktowe.
            </p>
            <p>
              Usługodawca rozpatruje zgłoszenie bez zbędnej zwłoki i informuje o decyzji
              zgłaszającego oraz Użytkownika, którego treść dotyczy. Od decyzji można się odwołać w
              ciągu 14 dni, pisząc na ten sam adres.
            </p>
          </section>
          <section className="lgb" id="s17">
            <h2>§ 17. Konsumenci</h2>
            <p>
              Konsument i Przedsiębiorca na prawach konsumenta może odstąpić od Umowy w ciągu 14 dni
              od jej zawarcia, bez podania przyczyny i bez kosztów. Wystarczy wysłać oświadczenie na{" "}
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. Można skorzystać z wzoru
              zamieszczonego na końcu Regulaminu.
            </p>
            <p>
              Regulamin nie ogranicza praw, które przysługują Konsumentom na podstawie bezwzględnie
              obowiązujących przepisów.
            </p>
            <p>
              Konsument może skorzystać z pozasądowych sposobów rozpatrywania sporów, między innymi
              z pomocy miejskiego lub powiatowego rzecznika konsumentów albo stałego sądu
              polubownego przy wojewódzkim inspektorze Inspekcji Handlowej.
            </p>
          </section>
          <section className="lgb" id="s18">
            <h2>§ 18. Zmiany Regulaminu</h2>
            <p>
              Usługodawca może zmienić Regulamin z ważnych powodów: zmiany przepisów, wprowadzenia
              nowych funkcjonalności lub planów, względów bezpieczeństwa albo zmiany danych
              Usługodawcy.
            </p>
            <p>
              O zmianie informuje e-mailem albo w aplikacji co najmniej 7 dni przed jej wejściem w
              życie. Jeśli nie akceptujesz zmiany, możesz rozwiązać Umowę bez kosztów.
            </p>
          </section>
          <section className="lgb" id="s19">
            <h2>§ 19. Postanowienia końcowe</h2>
            <p>
              Umowa jest zawierana w języku polskim i podlega prawu polskiemu. Wybór prawa nie
              pozbawia Konsumenta ochrony, jaką zapewniają mu bezwzględnie obowiązujące przepisy
              państwa, w którym mieszka.
            </p>
            <p>
              Spory z Przedsiębiorcami rozstrzyga sąd właściwy dla siedziby Usługodawcy. Spory z
              Konsumentami rozstrzyga sąd właściwy według przepisów ogólnych.
            </p>
          </section>
          <section className="lgb" id="s20">
            <h2>Wzór formularza odstąpienia od umowy</h2>
            <p>Formularz wypełnij i odeślij tylko wtedy, gdy chcesz odstąpić od Umowy.</p>
            <ul>
              <li>
                <b>Adresat:</b> {COMPANY.name}, <CompanyAddress />,{" "}
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </li>
              <li>
                Niniejszym informuję o moim odstąpieniu od umowy o świadczenie usługi: Konto w
                Estats.
              </li>
              <li>Data zawarcia umowy:</li>
              <li>Imię i nazwisko:</li>
              <li>Adres e-mail Konta:</li>
              <li>Data i podpis (tylko jeżeli formularz jest przesyłany w wersji papierowej):</li>
            </ul>
          </section>
        </article>
        <aside className="lgx">
          <nav className="lgxn" aria-label="Dokumenty i spis treści">
            <Link className="lgtab on" to="/regulamin">
              Regulamin
            </Link>
            <Link className="lgtab" to="/prywatnosc">
              Polityka prywatności
            </Link>
            <Link className="lgtab" to="/bezpieczenstwo">
              Bezpieczeństwo
            </Link>
            <span className="lgxe">Na tej stronie</span>
            <a className="lgtoc" href="#s1">
              § 1. Postanowienia ogólne
            </a>
            <a className="lgtoc" href="#s2">
              § 2. Definicje
            </a>
            <a className="lgtoc" href="#s3">
              § 3. Usługi
            </a>
            <a className="lgtoc" href="#s4">
              § 4. Wymagania techniczne
            </a>
            <a className="lgtoc" href="#s5">
              § 5. Konto i zawarcie Umowy
            </a>
            <a className="lgtoc" href="#s6">
              § 6. Przestrzenie i Role
            </a>
            <a className="lgtoc" href="#s7">
              § 7. Opłaty
            </a>
            <a className="lgtoc" href="#s8">
              § 8. Zasady korzystania
            </a>
            <a className="lgtoc" href="#s9">
              § 9. Prawa do treści i do Estats
            </a>
            <a className="lgtoc" href="#s10">
              § 10. Dostępność i rozwój Estats
            </a>
            <a className="lgtoc" href="#s11">
              § 11. Odpowiedzialność
            </a>
            <a className="lgtoc" href="#s12">
              § 12. Reklamacje
            </a>
            <a className="lgtoc" href="#s13">
              § 13. Rozwiązanie Umowy i usunięcie danych
            </a>
            <a className="lgtoc" href="#s14">
              § 14. Dane osobowe
            </a>
            <a className="lgtoc" href="#s15">
              § 15. Powierzenie przetwarzania danych osobowych
            </a>
            <a className="lgtoc" href="#s16">
              § 16. Zgłaszanie treści niezgodnych z prawem
            </a>
            <a className="lgtoc" href="#s17">
              § 17. Konsumenci
            </a>
            <a className="lgtoc" href="#s18">
              § 18. Zmiany Regulaminu
            </a>
            <a className="lgtoc" href="#s19">
              § 19. Postanowienia końcowe
            </a>
            <a className="lgtoc" href="#s20">
              Wzór formularza odstąpienia od umowy
            </a>
          </nav>
        </aside>
      </main>
      <SiteFooter />
    </div>
  );
}
