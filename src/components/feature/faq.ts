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
      q: "Czy mogę zapisać istniejący flip jako szablon?",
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
} satisfies Record<string, Question[]>;
