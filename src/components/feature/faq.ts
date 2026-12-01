// The questions each feature page answers. They live here, apart from the pages, because the page shows
// them and its route writes the same words into the head as FAQPage data (lib/seo pageHead), as ClickUp does
// on its feature pages. Every answer was checked in the app (2026-11-28 and 2026-11-29): nothing the app
// lacks is promised, and what is only planned is called planned.

export type Question = { q: string; a: string };

export const FAQ = {
  etapy: [
    {
      q: "Czy postęp etapu wpisuję ręcznie?",
      a: "Nie. Postęp etapu to udział odhaczonych podetapów. Etap bez podetapów oznaczasz jako Zrobione jednym kliknięciem.",
    },
    {
      q: "Czy Estats ma wykres Gantta dla etapów?",
      a: "Nie. Etapy widzisz na liście albo w tabeli z terminami i postępem. Etap po terminie pokazuje liczbę dni opóźnienia.",
    },
    {
      q: "Czy mogę przygotować własny szablon etapów?",
      a: "Tak. Układasz w nim etapy razem z podetapami. Szablon udostępniasz całej przestrzeni albo zostawiasz tylko dla siebie.",
    },
    {
      q: "Czy ekipa remontowa potrzebuje konta w Estats?",
      a: "Nie. Firmę z Ekip dodajesz do etapu na cały etap albo na wybrane dni. Zajętość ekip we wszystkich flipach pokazuje Terminarz.",
    },
    {
      q: "Czy inwestor widzi etapy remontu?",
      a: "Domyślnie tak. Niczego w nich nie zmienia. Administrator może wyłączyć mu Etapy w ustawieniach ról.",
    },
  ],
  zadania: [
    {
      q: "Czy mogę przypisać zadanie ekipie remontowej?",
      a: "Zadanie przypiszesz osobie z kontem w Estats albo zespołowi. Firma z zakładki Ekipy nie ma konta. Jej pracownika zaprosisz do przestrzeni i dasz mu dostęp do zadań.",
    },
    {
      q: "Czy Estats przypomni o terminie?",
      a: "Gdy termin minie, osoby z zadania dostają powiadomienie. Przypomnienia na wybrany dzień są w planach.",
    },
    {
      q: "Czy inwestor widzi zadania?",
      a: "Domyślnie nie. Administrator może włączyć mu Zadania w ustawieniach ról. Inwestor niczego w nich nie zmienia.",
    },
    {
      q: "Czy zadania działają bez flipa?",
      a: "Tak. Każdy ma swoją „Moją listę”, a zespół tworzy własne listy. Lista może być prywatna.",
    },
    {
      q: "Czy są zadania cykliczne?",
      a: "Jeszcze nie. Zadanie zduplikujesz jednym kliknięciem.",
    },
  ],
  koszty: [
    {
      q: "Czy muszę łączyć Estats z KSeF?",
      a: "Nie. Koszt dodasz ręcznie bez faktury. Możesz też przypiąć plik z komputera albo z Dysku Google.",
    },
    {
      q: "Czy Estats odczytuje dane z faktury?",
      a: "Faktura z KSeF przychodzi z numerem, sprzedawcą, datami i kwotą. PDF albo zdjęcie Estats tylko przechowuje przy koszcie.",
    },
    {
      q: "Czy Estats liczy VAT?",
      a: "Nie. Koszt ma jedną kwotę. Fakturę z KSeF Estats zapisuje w kwocie brutto.",
    },
    {
      q: "Skąd Estats bierze prognozę zysku?",
      a: "Do kosztów flipa bierze większą z dwóch kwot: cały budżet remontu albo sumę zapisanych kosztów. Dolicza cenę zakupu i planowane odsetki od pożyczek.",
    },
    {
      q: "Czy inwestor widzi koszty?",
      a: "Domyślnie tak. Widzi koszty flipa bez przypiętych faktur. Administrator może wyłączyć mu Koszty w ustawieniach ról.",
    },
  ],
  finansowanie: [
    {
      q: "Jak Estats liczy odsetki od pożyczki?",
      a: "To odsetki proste liczone za każdy dzień. Każda wpłata liczy się od dnia wpłacenia do dnia wypłaty.",
    },
    {
      q: "Czy inwestor potrzebuje konta w Estats?",
      a: "Nie. Do zapisania źródła wystarczy imię i e-mail. Po przyjęciu zaproszenia inwestor widzi swój wkład, swoje wpłaty i swoją wypłatę.",
    },
    {
      q: "Co to jest kwota gwarantowana?",
      a: "To minimum z zysku dla inwestora niezależnie od wyniku flipa. Gdy jego udział wyjdzie niższy, różnicę pokrywa Twoja część zysku.",
    },
    {
      q: "Czy mogę mieć kilku inwestorów w jednym flipie?",
      a: "Tak. Liczba źródeł jest dowolna. Udziały w zysku nie mogą razem przekroczyć 100%.",
    },
    {
      q: "Czy Estats wykonuje przelewy?",
      a: "Nie. Estats wylicza kwoty i terminy. Wpłatę i wypłatę oznaczasz po przelewie w swoim banku.",
    },
  ],
  dysk: [
    {
      q: "Jakie pliki mogę dodać do Dysku?",
      a: "PDF, zdjęcia, pliki Word i Excel, CSV, tekst oraz wideo MP4 i MOV. Plik może mieć do 25 MB, a wideo do 500 MB.",
    },
    {
      q: "Czy faktury też są w Dysku?",
      a: "Nie. Faktury mają własną zakładkę przy flipie i własną stronę z KSeF. Dysk trzyma pozostałe dokumenty.",
    },
    {
      q: "Czy mogę wysłać plik osobie bez konta?",
      a: "Tak. Włączasz link publiczny do pliku albo folderu. Link jest tylko do odczytu i wyłączasz go w każdej chwili.",
    },
    {
      q: "Co widzi inwestor?",
      a: "Domyślnie tylko swoje dokumenty i może dodawać własne. Administrator może otworzyć mu Dokumenty flipa w trybie Tylko podgląd.",
    },
    {
      q: "Czy Estats łączy się z Dyskiem Google?",
      a: "Tak. Plik z Dysku Google przypinasz jako link i otwierasz w Google. Integrację włączamy stopniowo, bo czeka na weryfikację Google.",
    },
  ],
  faktury: [
    {
      q: "Czy Estats wystawia faktury?",
      a: "Nie. Estats tylko czyta faktury zakupowe z KSeF. Niczego do KSeF nie wysyła.",
    },
    {
      q: "Jak często Estats pobiera faktury?",
      a: "Co pół godziny. Możesz też pobrać je od razu jednym kliknięciem.",
    },
    {
      q: "Jak daleko wstecz sięga pobieranie?",
      a: "Datę startu wybierasz przy łączeniu firmy. Estats sięga najwyżej trzy miesiące wstecz.",
    },
    {
      q: "Co z fakturami papierowymi i PDF?",
      a: "PDF albo zdjęcie dodajesz do kosztu albo do zakładki Faktury flipa. Danych z takiego pliku Estats nie odczytuje.",
    },
    {
      q: "Kto widzi faktury?",
      a: "Administrator i role z uprawnieniem Faktury z KSeF. Inwestor widzi koszty flipa, ale faktur nie.",
    },
  ],
  szablony: [
    {
      q: "Czy mogę zapisać istniejącego flipa jako szablon?",
      a: "Nie. Szablon układasz ręcznie albo dodajesz gotowy z Centrum szablonów.",
    },
    {
      q: "Czy zmiana szablonu zmieni flipy, które już go użyły?",
      a: "Nie. Wczytane etapy i kategorie należą do flipa. Późniejsze zmiany szablonu ich nie ruszą.",
    },
    {
      q: "Czy szablon zawiera kwoty i terminy?",
      a: "Nie. Szablon trzyma nazwy, kolejność i opisy podetapów. Kwoty i terminy ustalasz osobno w każdym flipie.",
    },
    {
      q: "Kto może tworzyć szablony?",
      a: "Role z prawem zarządzania Szablonami. Szablony z budżetem wymagają też zarządzania Kosztami.",
    },
    {
      q: "Czy szablon mogę mieć tylko dla siebie?",
      a: "Tak. Szablon z widocznością Tylko ja widzisz tylko Ty w każdej swojej przestrzeni.",
    },
  ],
  sprzedaz: [
    {
      q: "Czy Estats publikuje ogłoszenia na Otodom albo OLX?",
      a: "Nie. Estats prowadzi sprzedaż od wyceny do aktu. Portal zapiszesz jako źródło kontaktu przy kliencie.",
    },
    {
      q: "Czy status flipa zmienia się sam?",
      a: "Zarezerwowane i Zadatkowane ustawiają się po wpłacie zaliczki albo zadatku. Sprzedane zapisujesz sam razem z ceną i datą aktu.",
    },
    {
      q: "Co widzi inwestor w Sprzedaży?",
      a: "Cenę sprzedaży, koszt flipa, zysk flipa i swoją wypłatę. Rezerwacji i wypłat innych osób nie widzi.",
    },
    {
      q: "Czy Estats generuje umowy?",
      a: "Jeszcze nie. Generator umów jest w planach.",
    },
    {
      q: "Czy mogę poprawić sprzedaż po zapisaniu aktu?",
      a: "Tak. Datę aktu zmienisz od ręki. Całą sprzedaż możesz cofnąć i zapisać jeszcze raz.",
    },
  ],
  role: [
    {
      q: "Ile ról mogę utworzyć?",
      a: "Estats ma sześć gotowych ról. Do tego dodasz pięć własnych. Własną rolę zaczynasz od Flippera, Koordynatora, Sprzedawcy albo Gościa.",
    },
    {
      q: "Czy mogę ukryć ceny i zysk przed częścią zespołu?",
      a: "Tak. Koordynator widzi flipy bez cen i zysku. We własnej roli Ceny i Zysk wyłączasz osobno.",
    },
    {
      q: "Czy ktoś może mieć inną rolę w jednym flipie?",
      a: "Nie. Rola obowiązuje w całej przestrzeni. Wybranego flipa udostępnisz za to osobie albo zespołowi.",
    },
    {
      q: "Co widzi inwestor?",
      a: "Tylko flipy, które finansuje, i własne pieniądze. W zakładce Inwestorzy administrator włącza mu albo wyłącza Etapy, Koszty, Aktualności i inne sekcje. Ustawienie dotyczy wszystkich inwestorów przestrzeni.",
    },
    {
      q: "Kto może zmieniać role i uprawnienia?",
      a: "Ustawienia ról zmienia tylko administrator. Rolę konkretnej osoby zmieni każdy z uprawnieniem Zarządzanie użytkownikami.",
    },
  ],
  zespoly: [
    {
      q: "Czy zespół na flipie dostaje do niego dostęp?",
      a: "Nie. Zespół na flipie pokazuje, kto przy nim pracuje. Dostęp wynika z roli każdej osoby. Flipa udostępnisz zespołowi osobno w oknie Udostępnij.",
    },
    {
      q: "Czy jedna osoba może być w kilku zespołach?",
      a: "Tak. Osoba może należeć do wielu zespołów jednocześnie. Jej zespoły widzisz na liście współpracowników.",
    },
    {
      q: "Kto tworzy zespoły?",
      a: "Domyślnie administrator przestrzeni. Uprawnienie Zarządzanie zespołami możesz też dać własnej roli.",
    },
    {
      q: "Czy członkowie zespołu dostają powiadomienia?",
      a: "Tak. Gdy zadanie trafi do zespołu albo coś zostanie mu udostępnione, powiadomienie dostaje każdy członek.",
    },
    {
      q: "Czy mogę oznaczyć zespół przez @ w aktualności?",
      a: "Nie. Wzmianka przez @ dotyczy jednej osoby. Całemu zespołowi przypiszesz za to zadanie.",
    },
  ],
  ekipy: [
    {
      q: "Czy ekipa potrzebuje konta w Estats?",
      a: "Nie. Ekipa to firma w Twojej bazie, bez konta i logowania. Estats niczego do niej nie wysyła.",
    },
    {
      q: "Czy mogę przypisać zadanie ekipie?",
      a: "Nie. Zadanie trafia do osoby z kontem albo do zespołu. Ekipę dodajesz do etapu remontu.",
    },
    {
      q: "Skąd Estats wie, że ekipa jest wolna?",
      a: "Z jej rezerwacji na etapach wszystkich flipów. Gdy praca nie ma dat, przy firmie zobaczysz „nie wiadomo” zamiast „Wolna”.",
    },
    {
      q: "Czy Estats ostrzeże mnie przed podwójną rezerwacją?",
      a: "Nie. Nakładające się terminy jednej firmy widzisz za to w Terminarzu na osobnych liniach.",
    },
    {
      q: "Czy dane firmy pobiorę z GUS?",
      a: "Jeszcze nie. Uzupełnianie danych z GUS jest w planach. Na razie nazwę, NIP i kontakt wpisujesz ręcznie.",
    },
    {
      q: "Kto widzi, ile zapłacono ekipie?",
      a: "Tylko osoby, których rola widzi pieniądze. Pozostali widzą listę firm bez kwot.",
    },
  ],
  kalendarz: [
    {
      q: "Czy Estats synchronizuje się z Kalendarzem Google?",
      a: "Jeszcze nie. Synchronizacja z Kalendarzem Google i z Outlookiem jest w planach.",
    },
    {
      q: "Jak przesunąć wydarzenie?",
      a: "Nową datę wpisujesz w karcie wydarzenia. Przeciągania po kalendarzu nie ma. Osoby z wydarzenia dostają powiadomienie o zmianie terminu.",
    },
    {
      q: "Czy etapy remontu są w kalendarzu?",
      a: "Nie. Etapy mają własną listę i tabelę z terminami. W kalendarzu są wydarzenia i zadania z terminem.",
    },
    {
      q: "Co inwestor widzi w kalendarzu?",
      a: "Wydarzenia flipów i inwestycji, które finansuje, oraz swoje wpłaty i wypłaty. Kalendarza całej przestrzeni nie widzi.",
    },
    {
      q: "Czy wydarzenie może się powtarzać?",
      a: "Tak. Codziennie, w dni robocze, co tydzień albo co miesiąc. Przy zmianie wybierasz to wydarzenie, to i kolejne albo wszystkie.",
    },
    {
      q: "Czy Estats przypomni mi o wydarzeniu?",
      a: "Nie przed jego początkiem. Powiadomienie przychodzi, gdy ktoś doda Cię do wydarzenia, zmieni jego termin albo je usunie.",
    },
  ],
  aktualnosci: [
    {
      q: "Czy inwestor widzi aktualności?",
      a: "Tak, ogólne i z remontu. Aktualności o transakcji inwestor nie widzi. Administrator może mu je wyłączyć w ustawieniach ról.",
    },
    {
      q: "Czy inwestor może dodawać aktualności?",
      a: "Nie. Inwestor tylko czyta. Piszą je osoby, których rola zarządza Aktualnościami.",
    },
    {
      q: "Jakie zdjęcia mogę dodać?",
      a: "JPG, PNG i WEBP do 5 MB każde. Duże zdjęcia Estats zmniejsza przed wysłaniem. Z każdego usuwa też dane o lokalizacji.",
    },
    {
      q: "Kto dostaje powiadomienie o nowej aktualności?",
      a: "Tylko osoba, o której wspomnisz przez @. Sama nowa aktualność nikogo nie powiadamia.",
    },
    {
      q: "Czy aktualność można skomentować?",
      a: "Nie. Aktualność to krótka relacja z remontu. Rozmowę o konkretnej pracy prowadzisz w komentarzach do zadania.",
    },
  ],
} satisfies Record<string, Question[]>;
