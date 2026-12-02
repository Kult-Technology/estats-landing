import { zlg } from "./data";
import { FAQ } from "./faq";
import { Compare, Page } from "./kit";
import {
  ClosingDark,
  HeroCentre,
  Points,
  Shot,
  Shots,
  Spot,
  Tiles,
  Versus,
  XFaq,
  XHead,
  XSec,
} from "./sheet-kit";
import { App, Box, Chip, Ic, Ksef, Pill, Thumb, Tr, Views, type Tone } from "./ui";

// /funkcjonalnosci/faktury, built on clickup.com/features/sheets: the centred hero, before/after, four rows with
// pictures in grey cards, one feature in a card of its own (ClickUp's is its AI reading a sheet; here the
// whole invoice as Estats reads it), the grid of six, "which one do I need", the rest of Estats, questions
// and the black closing card. The invoices are those of Mokotów 12/3's costs on the Koszty page.
// Checked in the app (features/ksef, 2026-11-29): a company is connected with a view-only token from the
// Aplikacja Podatnika KSeF; purchase invoices only, fetched every half hour and on demand, at most three
// months back; one view, Tabela, with Sprzedawca, Numer, Typ, Kwota, Koszt, Płatność, grouped by Stan (Do
// przypisania, Przypisane, Pominięte), Płatność or Firma; a proposal is the flat's photo and name in a dashed
// slot with its reasons, taken with "Przyjmij"; the invoice's own view has "Gdzie ją przypisać" with
// "Najlepsze dopasowanie", "Przypisz" and "Utwórz koszt"; a correction becomes a cost of its own; sellers
// can be skipped for good; "Przypisuj automatycznie" is a beta, off by default. Not there, so not claimed:
// issuing invoices, a PDF or XML of an invoice, VAT, OCR of paper invoices, reminders, export, bank transfers.

type Pay = "Do zapłaty" | "Po terminie" | "Zapłacone" | "Do zwrotu";
const PAY: Record<Pay, Tone> = {
  "Do zapłaty": "neutral",
  "Po terminie": "warning",
  Zapłacone: "success",
  "Do zwrotu": "neutral",
};

type Invoice = {
  seller: string;
  no: string;
  kind: "VAT" | "korekta";
  amount: number;
  pay: Pay;
  // filed on a flat, proposed for one, or with nothing to propose
  cost: "filed" | "proposed" | "none";
  photo?: 1 | 2;
  flip?: string;
};

const WAITING: Invoice[] = [
  {
    seller: "Glazur-Bud sp. z o.o.",
    no: "FV/118/10/2026",
    kind: "VAT",
    amount: 4400,
    pay: "Do zapłaty",
    cost: "proposed",
    photo: 1,
    flip: "Mokotów 12/3",
  },
  {
    seller: "Parkiet Studio",
    no: "FS-77/10/2026",
    kind: "VAT",
    amount: 8600,
    pay: "Po terminie",
    cost: "proposed",
    photo: 1,
    flip: "Mokotów 12/3",
  },
  {
    seller: "Castorama Polska",
    no: "F/88213/2026",
    kind: "VAT",
    amount: 1284.6,
    pay: "Zapłacone",
    cost: "none",
  },
];

const FILED: Invoice[] = [
  {
    seller: "Elektro-Instal",
    no: "214/10/2026",
    kind: "VAT",
    amount: 9000,
    pay: "Zapłacone",
    cost: "filed",
    photo: 1,
    flip: "Mokotów 12/3",
  },
  {
    seller: "Glazur-Bud sp. z o.o.",
    no: "FV/97/10/2026",
    kind: "VAT",
    amount: 9800,
    pay: "Zapłacone",
    cost: "filed",
    photo: 1,
    flip: "Mokotów 12/3",
  },
  {
    seller: "Elektro-Instal",
    no: "KOR/3/10/2026",
    kind: "korekta",
    amount: -450,
    pay: "Do zwrotu",
    cost: "filed",
    photo: 2,
    flip: "Żoliborz 2/5",
  },
];

const COLS = "16px minmax(0,1fr) 138px 70px 104px 236px 104px 16px";

function CostCell({ inv, take }: { inv: Invoice; take?: boolean }) {
  if (inv.cost === "none") return <span className="ft-faint">bez propozycji</span>;
  return (
    <span className="ft-c">
      <span className="ft-dash" data-s={inv.cost === "filed" ? "1" : undefined}>
        <Thumb n={inv.photo} />
        {inv.flip}
      </span>
      {take ? (
        <span className="ft-btn-a" style={{ height: 26, padding: "0 9px" }}>
          <Ic n="check" s={12} />
          Przyjmij
        </span>
      ) : null}
    </span>
  );
}

function InvoiceRow({ inv, take }: { inv: Invoice; take?: boolean }) {
  return (
    <Tr cols={COLS}>
      <Box sq />
      <b>{inv.seller}</b>
      <span className="ft-mut ft-num">{inv.no}</span>
      <span>
        <Pill t={inv.kind === "korekta" ? "warning" : "neutral"}>{inv.kind}</Pill>
      </span>
      <span className="ft-num ft-c ft-r">{zlg(inv.amount)}</span>
      <CostCell inv={inv} take={take} />
      <span>
        <Pill t={PAY[inv.pay]}>{inv.pay}</Pill>
      </span>
      <Ic n="ellipsis" s={14} className="ft-faint" />
    </Tr>
  );
}

function Group({ name, tone, count }: { name: string; tone: Tone; count: number }) {
  return (
    <Tr cols="1fr" k="g">
      <span className="ft-c">
        <Ic n="caret" s={12} className="ft-faint" />
        <Pill t={tone}>{name}</Pill>
        <span className="ft-faint">{count}</span>
      </span>
    </Tr>
  );
}

// The workspace's Faktury page: the invoices waiting for a cost first, the filed ones under them
function InvoicesWindow() {
  return (
    <App>
      <div className="ft-bar">
        <Views items={[["view-table", "Tabela"]]} on="Tabela" />
        <span className="ft-bar-r">
          <Chip ic="layers">Grupuj: Stan</Chip>
          <Chip ic="filter" />
          <span className="ft-in" data-e="1" style={{ width: 150, minHeight: 28 }}>
            <Ic n="search" s={14} />
            Szukaj…
          </span>
          <Chip ic="refresh">Pobrano 13:07</Chip>
        </span>
      </div>
      <Tr cols={COLS} k="h">
        <span />
        <span>Sprzedawca</span>
        <span>Numer</span>
        <span>Typ</span>
        <span className="ft-c ft-r">Kwota</span>
        <span>Koszt</span>
        <span>Płatność</span>
        <span />
      </Tr>
      <Group name="Do przypisania" tone="neutral" count={WAITING.length} />
      {WAITING.map((inv, i) => (
        <InvoiceRow key={inv.no} inv={inv} take={i === 0} />
      ))}
      <Group name="Przypisane" tone="success" count={FILED.length} />
      {FILED.map((inv) => (
        <InvoiceRow key={inv.no} inv={inv} />
      ))}
    </App>
  );
}

// "Połącz {firma} z KSeF": the company's NIP, the six steps to a token and the day to fetch from
function ConnectPicture() {
  const steps = [
    "Otwórz Aplikację Podatnika KSeF i zaloguj się.",
    "W prawym górnym rogu wybierz NIP 123 456 32 18.",
    "W menu przejdź do Tokeny > Generuj token.",
    "W polu „Nazwa tokena” wpisz „Estats”.",
    "Zaznacz tylko „przeglądanie faktur” i kliknij „Generuj token”.",
    "Skopiuj token i wklej go poniżej.",
  ];
  return (
    <div className="ft-card ft-abs" style={{ left: 68, top: 22, width: 480 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 12 }}>
          <p className="ft-c ft-ttl">
            Połącz Kult Tech z
            <Ksef />
          </p>
          <p className="ft-fld" style={{ gridTemplateColumns: "92px 1fr" }}>
            <span>NIP</span>
            <span className="ft-in ft-num">123 456 32 18</span>
          </p>
          <p className="ft-mut" style={{ fontSize: 12, fontWeight: 600 }}>
            Token
          </p>
          <ol className="ft-num-l">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="ft-in" data-e="1">
            <Ic n="key" s={14} />
            Wklej token
          </p>
          <p className="ft-fld" style={{ gridTemplateColumns: "150px 1fr" }}>
            <span>Pobieraj faktury od</span>
            <span className="ft-in ft-num">
              <Ic n="calendar" s={14} className="ft-mut" />1 lis 2026
            </span>
          </p>
        </div>
        <p className="ft-foot">
          <span />
          <span className="ft-btn-a" data-k="s">
            Anuluj
          </span>
          <span className="ft-btn-a">Połącz</span>
        </p>
      </div>
    </div>
  );
}

// "Gdzie ją przypisać" in an invoice's own view: the best match with its reasons, and a new cost
function ProposalPicture() {
  return (
    <div className="ft-card ft-abs" style={{ left: 44, top: 46, width: 528 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 4 }}>
          <p className="ft-c ft-ttl">
            Faktura FV/118/10/2026
            <Ksef />
          </p>
          <p className="ft-mut">Glazur-Bud sp. z o.o. · {zlg(4400)}</p>
        </div>
        <p className="ft-sh" style={{ borderTop: "1px solid var(--bd2)" }}>
          Gdzie ją przypisać
        </p>
        <div className="ft-pad" style={{ display: "grid", gap: 10, paddingTop: 4 }}>
          <div className="ft-opt" data-on="1" style={{ display: "grid", gap: 10 }}>
            <p className="ft-c">
              <Thumb n={1} s={24} />
              <b>Mokotów 12/3</b>
              <Ic n="chevron-right" s={12} className="ft-faint" />
              Robocizna łazienka
              <span style={{ marginLeft: "auto" }}>
                <Pill t="brand">Najlepsze dopasowanie</Pill>
              </span>
            </p>
            <ul className="ft-why">
              <li>
                <Ic n="check" s={12} />
                kwota {zlg(4400)} co do grosza
              </li>
              <li>
                <Ic n="check" s={12} />
                Glazur-Bud jest w Ekipach (NIP)
              </li>
            </ul>
            <p>
              <span className="ft-btn-a">Przypisz</span>
            </p>
          </div>
          <p className="ft-opt ft-c" style={{ alignItems: "center" }}>
            <Thumb n={1} s={24} />
            <b>Mokotów 12/3</b>
            <Ic n="chevron-right" s={12} className="ft-faint" />
            <span className="ft-mut">nowy koszt</span>
            <span className="ft-btn-a" data-k="s" style={{ marginLeft: "auto" }}>
              Utwórz koszt
            </span>
          </p>
        </div>
        <p className="ft-foot ft-mut">
          <span>Inny flip lub koszt…</span>
          <span className="ft-c">
            <Ic n="skip" s={14} />
            Pomiń fakturę
          </span>
        </p>
      </div>
    </div>
  );
}

// "Nowy koszt" opened from an invoice: the seller, the number and the amount are the invoice's
function CostSheetPicture() {
  return (
    <div className="ft-card ft-abs" style={{ left: 58, top: 40, width: 500 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 14 }}>
          <p className="ft-ttl">Nowy koszt</p>
          <p className="ft-c">
            <Ksef />
            <b>Castorama Polska</b>
            <span className="ft-mut ft-num">· F/88213/2026</span>
          </p>
          <p className="ft-c ft-mut">
            <Ic n="building" s={14} />
            Kult Tech
            <Ic n="chevron-right" s={12} className="ft-faint" />
            <span className="ft-dash" data-s="1">
              <Thumb n={1} />
              Mokotów 12/3
              <Ic n="chevron-down" s={12} className="ft-faint" />
            </span>
          </p>
          <p className="ft-in" style={{ minHeight: 38, fontSize: 14 }}>
            Farby i grunt
          </p>
          <p className="ft-in" data-e="1">
            Notatka do kosztu
          </p>
          <p className="ft-ttl ft-num" style={{ fontSize: 22, lineHeight: "28px" }}>
            {zlg(1284.6)}
          </p>
          <p className="ft-c" style={{ flexWrap: "wrap" }}>
            <Chip ic="layers">Wykończenie</Chip>
            <Chip ic="calendar">18 paź</Chip>
            <Chip ic="wrench">Ekipa</Chip>
            <span className="ft-chip">
              <Ksef />
              F/88213/2026
            </span>
          </p>
        </div>
        <p className="ft-foot">
          <span />
          <span className="ft-btn-a" data-k="s">
            Anuluj
          </span>
          <span className="ft-btn-a">Zapisz koszt</span>
        </p>
      </div>
    </div>
  );
}

// The same table grouped by Płatność, and the menu a payment pill opens
function PaymentPicture() {
  const cols = "minmax(0,1fr) 110px 104px";
  const groups: [Pay, [string, number][]][] = [
    ["Po terminie", [["Parkiet Studio", 8600]]],
    [
      "Do zapłaty",
      [
        ["Glazur-Bud sp. z o.o.", 4400],
        ["Hurtownia Elektryk", 2310.5],
      ],
    ],
  ];
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 40, top: 66, width: 470 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <div className="ft-bar">
            <Chip ic="layers">Grupuj: Płatność</Chip>
          </div>
          {groups.map(([pay, rows]) => (
            <div key={pay}>
              <Group name={pay} tone={PAY[pay]} count={rows.length} />
              {rows.map(([seller, amount]) => (
                <Tr key={seller} cols={cols}>
                  <b>{seller}</b>
                  <span className="ft-num ft-c ft-r">{zlg(amount)}</span>
                  <span>
                    <Pill t={PAY[pay]}>{pay}</Pill>
                  </span>
                </Tr>
              ))}
            </div>
          ))}
          <Tr cols="1fr" k="g" last>
            <span className="ft-c">
              <Ic n="caret" s={12} className="ft-faint" />
              <Pill t="success">Zapłacone</Pill>
              <span className="ft-faint">3</span>
            </span>
          </Tr>
        </div>
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 400, top: 322, width: 176 }}>
        <p className="ft-mi">
          <span>
            <Pill>Do zapłaty</Pill>
          </span>
        </p>
        <p className="ft-mi" data-on="1">
          <span>
            <Pill t="success">Zapłacone</Pill>
          </span>
          <Ic n="check" s={14} />
        </p>
      </div>
    </>
  );
}

// One invoice as Estats reads it from KSeF: the facts, the seller and the lines
function InvoicePicture() {
  const lines: [string, string, number][] = [
    ["Układanie płytek - łazienka", "18 m²", 3600],
    ["Fugowanie i silikon", "1", 800],
  ];
  const cols = "18px minmax(0,1fr) 52px 92px";
  return (
    <div className="ft-app" data-flat="1" style={{ border: 0, borderRadius: 0, minHeight: 500 }}>
      <p className="ft-crumb" style={{ fontSize: 12.5 }}>
        <Ic n="receipt" s={14} className="ft-mut" />
        <span>Faktury · Do przypisania</span>
        <span style={{ marginLeft: "auto" }}>Pobrano dziś, 08:40</span>
      </p>
      <div className="ft-pad" style={{ display: "grid", gap: 14, paddingTop: 10 }}>
        <p className="ft-c ft-ttl">
          Faktura FV/118/10/2026
          <Ksef />
        </p>
        <div className="ft-kv">
          <span>Wystawione</span>
          <span className="ft-num">21 paź 2026</span>
          <span>Termin płatności</span>
          <span className="ft-num">4 lis 2026</span>
          <span>Płatność</span>
          <span>
            <Pill>Do zapłaty</Pill>
          </span>
          <span>Kwota</span>
          <b className="ft-num">{zlg(4400)}</b>
          <span>Typ</span>
          <span>
            <Pill>VAT</Pill>
          </span>
        </div>
      </div>
      <p className="ft-sh" style={{ borderTop: "1px solid var(--bd2)" }}>
        Sprzedawca
      </p>
      <div className="ft-pad" style={{ paddingTop: 2 }}>
        <div className="ft-kv">
          <span>Nazwa</span>
          <span>Glazur-Bud sp. z o.o.</span>
          <span>Adres</span>
          <span>ul. Ceramiczna 4, Warszawa</span>
          <span>Rachunek</span>
          <span className="ft-c ft-num">
            •• 1140 •••• •••• 0042
            <Ic n="copy" s={13} className="ft-faint" />
          </span>
        </div>
      </div>
      <p className="ft-sh" style={{ borderTop: "1px solid var(--bd2)" }}>
        Pozycje
        <span className="ft-faint">{lines.length}</span>
      </p>
      <Tr cols={cols} k="h">
        <span>#</span>
        <span>Nazwa</span>
        <span>Ilość</span>
        <span className="ft-c ft-r">Kwota</span>
      </Tr>
      {lines.map(([name, qty, amount], i) => (
        <Tr key={name} cols={cols} last={i === lines.length - 1}>
          <span className="ft-faint ft-num">{i + 1}</span>
          <span>{name}</span>
          <span className="ft-mut ft-num">{qty}</span>
          <span className="ft-num ft-c ft-r">{zlg(amount)}</span>
        </Tr>
      ))}
    </div>
  );
}

export function InvoicesPage() {
  return (
    <Page>
      <HeroCentre
        label="Faktury w Estats"
        pill="KSeF"
        title={
          <>
            Faktury z KSeF.
            <br />
            Bez przepisywania.
          </>
        }
        sub="Łączysz firmę z KSeF i faktury zakupowe pobierają się same. Estats podpowiada flipa i koszt każdej z nich."
        height={452}
      >
        <InvoicesWindow />
      </HeroCentre>

      <XSec>
        <XHead
          label="Po co Faktury w Estats"
          title="Koniec z przepisywaniem faktur do kosztów"
          sub="Faktury są w tej samej przestrzeni co flipy, koszty i budżet."
        />
        <Compare
          k="x"
          before={{
            title: "Bez Faktur w Estats",
            items: [
              "Każdą fakturę przepisujesz do kosztów ręcznie",
              "PDF-y giną w skrzynce mailowej",
              "Nie wiesz, która faktura czeka na przelew",
              "Brak faktury wychodzi dopiero przy rozliczeniu",
            ],
          }}
          after={{
            title: "Z Fakturami w Estats",
            items: [
              "Faktury z KSeF pobierają się same",
              "Estats podpowiada flipa i koszt",
              "Termin płatności przychodzi z faktury",
              "Lista pokazuje faktury po terminie",
            ],
          }}
        />
      </XSec>

      <XSec>
        <XHead
          label="Faktury"
          title="Więcej niż lista faktur"
          sub="Pobieranie, propozycje, przypisanie i płatności w jednym miejscu."
        />
        <Shots>
          <Shot
            label="Połączenie z KSeF"
            title="Łączysz firmę tokenem z KSeF"
            text="Token tworzysz w Aplikacji Podatnika KSeF z samym prawem przeglądania faktur. Estats tylko czyta faktury i niczego do KSeF nie wysyła."
          >
            <ConnectPicture />
          </Shot>
          <Shot
            flip
            label="Propozycje"
            title="Estats podpowiada flipa i koszt"
            text="Estats dopasowuje fakturę po ekipie, adresie, numerze zamówienia albo kwocie. Przy propozycji widzisz powody. Jedno kliknięcie ją przyjmuje."
          >
            <ProposalPicture />
          </Shot>
          <Shot
            label="Nowy koszt"
            title="Koszt prosto z faktury"
            text="Gdy kosztu jeszcze nie ma, zakładasz go z faktury. Sprzedawca, numer i kwota są już wpisane. Ty dopisujesz, na co poszły pieniądze."
          >
            <CostSheetPicture />
          </Shot>
          <Shot
            flip
            label="Płatności"
            title="Wiesz, co czeka na przelew"
            text="Termin płatności przychodzi z faktury. Oznaczasz zapłatę, a po terminie faktura sama zmienia znacznik."
          >
            <PaymentPicture />
          </Shot>
        </Shots>
      </XSec>

      <XSec>
        <Spot
          label="Faktura w Estats"
          title="Cała faktura na jednym ekranie"
          text="Sprzedawca, rachunek, pozycje i termin płatności. Estats czyta je prosto z KSeF, więc niczego nie skanujesz."
        >
          <InvoicePicture />
        </Spot>
      </XSec>

      <XSec>
        <XHead title="Wszystko, czego trzeba do porządku w fakturach" small />
        <Points
          items={[
            {
              icon: "receipt",
              title: "Korekty",
              text: "Korekta trafia do flipa swojej faktury jako osobny koszt.",
            },
            {
              icon: "hide-always",
              title: "Pomijani sprzedawcy",
              text: "Sprzedawcę wskazujesz raz. Jego faktury od razu trafiają do Pominiętych.",
            },
            {
              icon: "building",
              title: "Kilka firm",
              text: "Każda firma ma własne połączenie z KSeF i własną listę.",
            },
            {
              icon: "filter",
              title: "Grupowanie i filtry",
              text: "Grupujesz po stanie, płatności albo firmie. Filtrujesz po rodzaju i kwocie.",
            },
            {
              icon: "search",
              title: "Wyszukiwarka",
              text: "Szukasz po sprzedawcy, NIP-ie albo numerze faktury.",
            },
            {
              icon: "zap",
              title: "Automat w wersji beta",
              text: "Po włączeniu sam przypisuje faktury, które jednoznacznie wskazują flipa.",
            },
          ]}
        />
      </XSec>

      <XSec>
        <XHead label="Czego potrzebuję?" title="Koszty czy Faktury?" small />
        <Versus
          cards={[
            {
              title: "Koszty",
              text: "Wydatki flipa w kategoriach budżetu. Z fakturą albo bez niej.",
              foot: "Do pilnowania budżetu",
            },
            {
              title: "Faktury",
              icon: "receipt",
              text: "Dokumenty z KSeF ze sprzedawcą, terminem i płatnością. Każda trafia do swojego kosztu.",
              foot: "Do pilnowania faktur i płatności",
              on: true,
            },
          ]}
        />
      </XSec>

      <XSec>
        <Tiles
          label="Część Estats"
          title="Faktury to dopiero początek"
          text="Faktura trafia do kosztu, koszt do budżetu, a budżet do prognozy zysku flipa. Wszystko poniżej działa razem z Fakturami."
          self="/funkcjonalnosci/faktury"
        />
      </XSec>

      <XFaq label="FAQ" title="Pytania o Faktury w Estats" items={FAQ.faktury} />

      <ClosingDark
        title="Zostaw przepisywanie faktur Estats."
        text="Estats tylko czyta faktury. Token ma samo prawo przeglądania."
      />
    </Page>
  );
}
