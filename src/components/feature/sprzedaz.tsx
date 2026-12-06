import {
  Banner,
  Closing,
  Faq,
  Grid,
  Head,
  Hero,
  Page,
  Platform,
  Row,
  Rows,
  Sec,
  Security,
} from "./kit";
import { FAQ } from "./faq";
import { zl } from "./data";
import { Pop, Spin, Swap, Typed } from "./live";
import { useFlags, useInStory, useTyped, type Step } from "./story";
import { App, Box, Chip, Face, Fit, Ic, Pill, Tr, type Tone, type Who } from "./ui";

// /funkcjonalnosci/sprzedaz, built on clickup.com/features/project-time-tracking: hero, three rows, the dark card,
// two rows (ClickUp's are about its AI; here the settlement and the seller's view), the grid of six, the
// rest of Estats, security, questions, the closing card. The figures are the /flipy example: Mokotów 12/3
// costs 553 000 zł in all (470 000 purchase + 83 000 budget), Marta W. holds 40% of the profit for
// 200 000 zł; the buyer agreed 628 000 zł, so the deed leaves 75 000 zł: 30 000 for her, 45 000 for the flipper.
// Checked in the app (features/sales, 2026-11-28): three typed prices, each costed with its own profit and
// ROI; a hold is two papers (zaliczka, zadatek) and moves the flat to Zarezerwowane / Zadatkowane; the deed
// writes price, date and Sprzedane in one step and can be undone; payouts are worked out by the server and
// marked by hand; a seller sees no costs, profit or purchase price. Not there, so not claimed: publishing to
// portals, a public listing, contract generation (Wkrótce), a price-history chart, reminders, export.

const COST = 553000;
const SCENARIOS = [
  { name: "Pesymistyczny", price: 605000 },
  { name: "Realistyczny", price: 631000 },
  { name: "Optymistyczny", price: 655000 },
];
const roi = (profit: number) => `${((profit / COST) * 100).toFixed(1).replace(".", ",")}%`;
const AREA = 52;

const COLS = "minmax(0,1fr) 104px 116px 82px 112px 96px 54px";

function ScenarioRows({
  cols,
  seller,
  prices,
}: {
  cols: string;
  seller?: boolean;
  // the prices a hero's story has typed in, scenario by scenario
  prices?: number[];
}) {
  return (
    <>
      {SCENARIOS.map((x, i) => {
        const s = prices ? { ...x, price: prices[i] } : x;
        const profit = s.price - COST;
        const diff = ((s.price / 631000 - 1) * 100).toFixed(1).replace(".", ",").replace("-", "−");
        return (
          <Tr key={s.name} cols={cols} on={i === 1} last={seller && i === 2}>
            <b>{s.name}</b>
            {prices && !seller ? (
              <PriceCell i={i} price={s.price} />
            ) : (
              <span className="ft-num ft-c ft-r">
                <Ic n="banknote" s={14} className="ft-faint" />
                {zl(s.price)}
              </span>
            )}
            {seller ? (
              <>
                <span className="ft-num ft-c ft-r">{zl(Math.round(s.price / AREA))}</span>
                <span
                  className={`ft-num ft-c ft-r ${i === 0 ? "ft-red" : i === 2 ? "ft-green" : "ft-faint"}`}
                >
                  {i === 1 ? "-" : `${i === 2 ? "+" : ""}${diff}%`}
                </span>
              </>
            ) : (
              <>
                <span className="ft-num ft-c ft-r ft-mut">{zl(COST)}</span>
                <span className="ft-num ft-c ft-r">
                  <Swap v={profit} pop>
                    {zl(profit)}
                  </Swap>
                </span>
                <span className="ft-num ft-c ft-r ft-mut">
                  <Swap v={profit} pop>
                    {zl(profit * 0.4)}
                  </Swap>
                </span>
                <span className="ft-num ft-c ft-r ft-green">
                  <Swap v={profit} pop>
                    {zl(profit * 0.6)}
                  </Swap>
                </span>
                <span className="ft-num ft-c ft-r">
                  <Swap v={profit} pop>
                    {roi(profit)}
                  </Swap>
                </span>
              </>
            )}
          </Tr>
        );
      })}
    </>
  );
}

type Payout = { who?: Who; name: string; terms: string; capital: number; share: number };
const PARTIES: Payout[] = [
  { who: "anna", name: "Ty", terms: "reszta zysku 60%", capital: 353000, share: 0.6 },
  { who: "marta", name: "Marta W.", terms: "40% zysku", capital: 200000, share: 0.4 },
];

function Group({ name, count, tone }: { name: string; count?: number; tone?: Tone }) {
  return (
    <Tr cols="1fr" k="g">
      <span className="ft-c">
        <Ic n="caret" s={12} className="ft-faint" />
        {tone ? <Pill t={tone}>{name}</Pill> : <b>{name}</b>}
        {count ? <span className="ft-faint">{count}</span> : null}
      </span>
    </Tr>
  );
}

// The hero's story, the app's own steps (features/sales ScenariosGrid, checked 2026-12-06): a scenario's price
// is a figure with a pencil, a click hangs a small field off it, Enter saves, a spinner turns while it does
// and then the profit, the shares, the ROI and - for the realistic price - the payouts follow. Anna puts
// in the price a buyer offered after a viewing and a lower one for the pessimistic case; then she sets both
// back to their valuation, as scenarios are tried and taken back, and the story starts again. (The pointer
// keeps to the window's left 470px, which every screen that shows the window beside the words shows.)
const edit = (i: number, to: string, flag: string, on: boolean): Step[] => [
  { ms: 1200, at: `price-${i}`, set: [`edit-${i}`] },
  { ms: 1000, type: [`p${i}`, to] },
  { ms: 600, unset: [`edit-${i}`], set: [`saving-${i}`], clear: [`p${i}`] },
  {
    ms: 1200,
    unset: [`saving-${i}`],
    ...(on ? { set: [flag] } : { unset: [`saving-${i}`, flag] }),
  },
];
const STORY: Step[] = [
  ...edit(1, "640 000", "r640", true),
  ...edit(0, "598 000", "p598", true),
  ...edit(1, "631 000", "r640", false),
  ...edit(0, "605 000", "p598", false),
];

// A scenario's price: the figure and its pencil, and the small field a click opens on it
function PriceCell({ i, price }: { i: number; price: number }) {
  const flags = useFlags();
  const typed = useTyped(`p${i}`);
  const open = flags(`edit-${i}`);
  return (
    <span
      className="ft-num ft-c ft-r"
      data-pt={`price-${i}`}
      style={{ position: "relative", overflow: "visible" }}
    >
      {flags(`saving-${i}`) ? <Spin s={14} /> : <Ic n="banknote" s={14} className="ft-faint" />}
      <Swap v={price}>{zl(price)}</Swap>
      <Ic n="pencil" s={12} className="ft-faint" />
      <Pop open={open} w={176} right={-6}>
        <span className="ft-in ft-ledit" style={{ minHeight: 32, justifyContent: "space-between" }}>
          <span className="ft-num">
            {typed ? (
              <Typed text={typed} />
            ) : (
              <span style={{ background: "rgba(0,112,243,.18)", borderRadius: 2 }}>
                {zl(price).replace(/\u00a0zł$/, "")}
              </span>
            )}
          </span>
          <span className="ft-faint">zł</span>
        </span>
      </Pop>
    </span>
  );
}

function SalesWindow() {
  const story = useInStory();
  const flags = useFlags();
  const prices = [flags("p598") ? 598000 : 605000, flags("r640") ? 640000 : 631000, 655000];
  const profit = prices[1] - COST;
  const cols = "minmax(0,1fr) 140px 112px 132px 104px";
  return (
    <App tab="sales">
      <div className="ft-bar">
        <span className="ft-mut">Sprzedaż flipa</span>
        <span className="ft-bar-r">
          <Chip ic="key">Zarezerwuj</Chip>
          <Chip ic="tag" k="p">
            Oznacz jako sprzedane
          </Chip>
        </span>
      </div>
      <Group name="Scenariusze" count={3} />
      <Tr cols={COLS} k="h">
        <span>Nazwa</span>
        <span className="ft-c ft-r">Cena sprzedaży</span>
        <span className="ft-c ft-r">Łączny koszt flipa</span>
        <span className="ft-c ft-r">Zysk</span>
        <span className="ft-c ft-r">Udział inwestorów</span>
        <span className="ft-c ft-r">Zostaje Tobie</span>
        <span className="ft-c ft-r">ROI</span>
      </Tr>
      <ScenarioRows cols={COLS} prices={story ? prices : undefined} />
      <Group name="Kto ile dostanie" count={2} />
      <Tr cols={cols} k="h">
        <span>Komu</span>
        <span>Warunki</span>
        <span className="ft-c ft-r">Zwrot kapitału</span>
        <span className="ft-c ft-r">Zysk · Realistyczny</span>
        <span className="ft-c ft-r">Do wypłaty</span>
      </Tr>
      {PARTIES.map((p, i) => (
        <Tr key={p.name} cols={cols} last={i === 1}>
          <span className="ft-c">
            {p.who ? <Face who={p.who} /> : null}
            <b>{p.name}</b>
          </span>
          <span className="ft-mut">{p.terms}</span>
          <span className="ft-num ft-c ft-r">{zl(p.capital)}</span>
          <span className="ft-num ft-c ft-r ft-green">
            <Swap v={profit} pop>
              {zl(profit * p.share)}
            </Swap>
          </span>
          <b className="ft-num ft-c ft-r">
            <Swap v={profit} pop>
              {zl(p.capital + profit * p.share)}
            </Swap>
          </b>
        </Tr>
      ))}
    </App>
  );
}

// The three prices on their own: the price typed in, the profit and ROI it gives
function ScenariosPicture() {
  const cols = "minmax(0,1fr) 108px 86px 62px";
  return (
    <div className="ft-card ft-abs" style={{ left: 34, top: 84, width: 472 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
          Scenariusze
        </p>
        <Tr cols={cols} k="h">
          <span>Nazwa</span>
          <span className="ft-c ft-r">Cena sprzedaży</span>
          <span className="ft-c ft-r">Zysk</span>
          <span className="ft-c ft-r">ROI</span>
        </Tr>
        {SCENARIOS.map((s, i) => (
          <Tr key={s.name} cols={cols} on={i === 1} last={i === 2}>
            <b style={{ padding: "13px 0" }}>{s.name}</b>
            <span className="ft-num ft-c ft-r">{zl(s.price)}</span>
            <span className="ft-num ft-c ft-r ft-green">{zl(s.price - COST)}</span>
            <span className="ft-c ft-r">
              <Pill t={i === 0 ? "neutral" : "success"}>{roi(s.price - COST)}</Pill>
            </span>
          </Tr>
        ))}
      </div>
    </div>
  );
}

// A hold on the flat: the agreed price and its two papers, each with its day and whether it is paid
function HoldPicture() {
  const cols = "minmax(0,1fr) 88px 66px 96px";
  const rows: [string, string, number, string, boolean][] = [
    ["Zaliczka", "Umowa rezerwacyjna", 10000, "02 gru", true],
    ["Zadatek", "Umowa przedwstępna", 60000, "16 gru", false],
  ];
  return (
    <div className="ft-card ft-abs" style={{ left: 30, top: 44, width: 480 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 12, paddingBottom: 12 }}>
          <p className="ft-c">
            <span className="ft-ttl">Rezerwacja</span>
            <Pill t="violet">Zarezerwowane</Pill>
            <span className="ft-c ft-mut" style={{ marginLeft: "auto" }}>
              <Ic n="clients" s={14} />
              Tomasz L.
            </span>
          </p>
          <p className="ft-c" style={{ flexWrap: "wrap" }}>
            <Chip ic="banknote">Ustalona cena {zl(628000)}</Chip>
            <Chip ic="bank">Kredyt</Chip>
            <Chip ic="calendar">Sprzedaż do 14 sty</Chip>
          </p>
        </div>
        <Tr cols={cols} k="h">
          <span>Nazwa</span>
          <span className="ft-c ft-r">Kwota</span>
          <span>Termin</span>
          <span>Status</span>
        </Tr>
        {rows.map(([name, paper, amount, due, paid], i) => (
          <Tr key={name} cols={cols} last={i === 1}>
            <span className="ft-c" style={{ padding: "9px 0" }}>
              <Box on={paid} />
              <span style={{ display: "grid", gap: 2 }}>
                <b>{name}</b>
                <span className="ft-mut" style={{ fontSize: 12 }}>
                  {paper}
                </span>
              </span>
            </span>
            <span className="ft-num ft-c ft-r">{zl(amount)}</span>
            <span className="ft-mut ft-num">{due}</span>
            <span>
              <Pill t={paid ? "success" : "neutral"}>{paid ? "Wpłacone" : "Do wpłaty"}</Pill>
            </span>
          </Tr>
        ))}
      </div>
    </div>
  );
}

// "Oznacz jako sprzedane": the deed's price and day, written in one step
function DeedPicture() {
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 56, top: 44, width: 428 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <div className="ft-pad" style={{ display: "grid", gap: 12 }}>
            <p className="ft-ttl">Oznacz jako sprzedane</p>
            <p className="ft-mut">kupujący: Tomasz L. · cena ustalona w rezerwacji</p>
            <p className="ft-c" style={{ flexWrap: "wrap" }}>
              <Chip ic="banknote" k="q">
                Cena z aktu {zl(628000)}
              </Chip>
              <Chip ic="calendar" k="q">
                Data aktu 14 sty
              </Chip>
            </p>
            <p className="ft-mut" style={{ fontSize: 12 }}>
              Zapisze sprzedaż za {zl(628000)} z aktem 14 sty
            </p>
            <p className="ft-c" style={{ justifyContent: "flex-end" }}>
              <span className="ft-btn-a" data-k="s">
                Anuluj
              </span>
              <span className="ft-btn-a">Zapisz sprzedaż</span>
            </p>
          </div>
        </div>
      </div>
      <div
        className="ft-card ft-toast ft-abs"
        style={{ left: 196, top: 286, width: 300, alignItems: "center" }}
      >
        <Ic n="key" s={18} className="ft-green" />
        <p>
          <b>Mokotów 12/3</b>
          <small>Akt notarialny 14 sty</small>
        </p>
        <span style={{ marginLeft: "auto" }}>
          <Pill t="success">Sprzedane</Pill>
        </span>
      </div>
    </>
  );
}

// After the deed: what is still to pay out and what is settled, and the notice the investor gets
function PayoutsPicture() {
  const cols = "minmax(0,1fr) 92px 96px 86px";
  const profit = 628000 - COST;
  const row = (p: Payout, settled: boolean) => (
    <Tr cols={cols}>
      <span className="ft-c">
        {p.who ? <Face who={p.who} /> : null}
        <b>{p.name}</b>
      </span>
      <b className="ft-num ft-c ft-r">{zl(p.capital + profit * p.share)}</b>
      <span>
        <Pill t={settled ? "success" : "warning"} ic={settled ? "check" : undefined}>
          {settled ? "Rozliczone" : "Niewypłacone"}
        </Pill>
      </span>
      <span className="ft-mut ft-num">{settled ? "14 sty" : "-"}</span>
    </Tr>
  );
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 28, top: 30, width: 484 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <Tr cols={cols} k="h">
            <span>Komu</span>
            <span className="ft-c ft-r">Do wypłaty</span>
            <span>Status</span>
            <span>Wypłacono</span>
          </Tr>
          <Group name="Do wypłaty" count={1} />
          {row(PARTIES[0], false)}
          <Group name="Rozliczone" count={1} />
          {row(PARTIES[1], true)}
        </div>
      </div>
      <div className="ft-card ft-toast ft-abs" style={{ left: 204, top: 282, width: 300 }}>
        <Face who="marta" s={28} />
        <p>
          <b>Wypłata rozliczona</b>
          <small>Mokotów 12/3 · {zl(230000)}</small>
        </p>
      </div>
    </>
  );
}

// The same prices as a seller sees them: per square metre and against the realistic one, no costs or profit
function SellerPicture() {
  const cols = "minmax(0,1fr) 104px 76px 132px";
  return (
    <div className="ft-card ft-abs" style={{ left: 10, top: 78, width: 520 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
          <Face who="pawel" s={22} />
          Widzi Paweł K.
          <span className="ft-mut" style={{ marginLeft: "auto", fontWeight: 500 }}>
            Sprzedawca
          </span>
        </p>
        <Tr cols={cols} k="h">
          <span>Nazwa</span>
          <span className="ft-c ft-r">Cena sprzedaży</span>
          <span className="ft-c ft-r">Za m²</span>
          <span className="ft-c ft-r">Wobec realistycznego</span>
        </Tr>
        <ScenarioRows cols={cols} seller />
      </div>
    </div>
  );
}

export function SalesPage() {
  return (
    <Page>
      <Hero
        label="Sprzedaż flipa"
        height={540}
        title="Sprzedaż flipa od wyceny do aktu."
        sub="Wpisujesz trzy scenariusze ceny i od razu widzisz zysk oraz ROI każdego z nich. Zapisujesz rezerwację, zadatek i akt. Estats wylicza wypłaty."
        story={STORY}
      >
        <SalesWindow />
      </Hero>

      <Sec>
        <Head
          title="Od pierwszej wyceny do pieniędzy na koncie"
          sub="Wycena. Rezerwacja. Akt. Wypłaty."
        />
      </Sec>
      <Rows>
        <Row
          label="Scenariusze"
          title={
            <>
              Trzy ceny.
              <br />
              Trzy wyniki flipa.
            </>
          }
          text="Wpisujesz cenę pesymistyczną, realistyczną i optymistyczną. Przy każdej widzisz koszt flipa, zysk, udział inwestorów i ROI."
        >
          <ScenariosPicture />
        </Row>
        <Row
          flip
          label="Rezerwacja"
          title="Zaliczka i zadatek z terminami"
          text="Zapisujesz umowę rezerwacyjną i przedwstępną. Po wpłacie zaliczki flip dostaje status Zarezerwowane. Po zadatku Zadatkowane."
        >
          <HoldPicture />
        </Row>
        <Row
          label="Akt notarialny"
          title="Sprzedaż zapisana jednym krokiem"
          text="Wpisujesz cenę i datę z aktu. Flip dostaje status Sprzedane, a wypłaty przeliczają się według ceny z aktu."
        >
          <DeedPicture />
        </Row>
      </Rows>

      <Sec>
        <Banner
          title="Znasz zysk flipa jeszcze przed sprzedażą."
          text="Scenariusze, koszty i udziały liczone w jednym miejscu."
        >
          <Fit w={813} h={440}>
            <SalesWindow />
          </Fit>
        </Banner>
      </Sec>

      <Sec>
        <Head label="Rozliczenie" title="Po akcie każdy zna swoją wypłatę" />
      </Sec>
      <Rows>
        <Row
          label="Wypłaty"
          title="Kto ile dostanie"
          text="Estats wylicza zwrot kapitału i zysk każdej osoby. Wypłatę oznaczasz jako rozliczoną, a inwestor dostaje powiadomienie."
        >
          <PayoutsPicture />
        </Row>
        <Row
          flip
          label="Zespół sprzedaży"
          title="Sprzedawca widzi ceny bez kosztów"
          text="Sprzedawca wpisuje ceny, rezerwację i akt. Kosztów, zysku i ceny zakupu nie widzi."
        >
          <SellerPicture />
        </Row>
      </Rows>

      <Sec>
        <Head label="Od wyceny do wypłaty" title="Cała sprzedaż krok po kroku" />
        <Grid
          items={[
            {
              icon: "banknote",
              title: "Cena ustalona z kupującym",
              text: "Rezerwacja niesie ustaloną cenę. Estats liczy według niej zysk.",
            },
            {
              icon: "plus",
              title: "Dopłaty",
              text: "Zmiany w remoncie na życzenie kupującego jako dopłaty do ceny.",
            },
            {
              icon: "clients",
              title: "Kupujący z listy klientów",
              text: "Kupującego wybierasz z Klientów albo dodajesz nowego.",
            },
            {
              icon: "key",
              title: "Integracja z Agencją",
              text: "Flipy integrują się od razu z Agencją.",
            },
            {
              icon: "undo",
              title: "Cofnięcie sprzedaży",
              text: "Pomyłkę cofniesz. Status wraca na Aktywne, a cena i data aktu znikają.",
            },
            {
              icon: "coins",
              title: "Transza przy sprzedaży",
              text: "Część ceny zakupu płatna przy sprzedaży rozlicza się w dniu aktu.",
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head
          label="Cały Estats"
          title="Sprzedaż to dopiero początek"
          sub="Sprzedaż korzysta z kosztów, finansowania i etapów tego samego flipa. Zobacz resztę Estats."
        />
        <Platform self="/funkcjonalnosci/sprzedaz" />
      </Sec>

      <Security />
      <Faq label="FAQ" title="Pytania o sprzedaż w Estats" items={FAQ.sprzedaz} />
      <Closing title="Zysk policzony przed podpisaniem aktu.">
        <SalesWindow />
      </Closing>
    </Page>
  );
}
