import { FAQ } from "./faq";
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
import { Appear, Busy, Grow, Modal, Opt, Pop, Swap, View } from "./live";
import { useFlags, useInStory, type Step } from "./story";
import { Kind, StageTemplatePicture } from "./pictures";
import {
  App,
  Box,
  Chip,
  Face,
  Fit,
  Ic,
  Pill,
  Sw,
  Thumb,
  Tr,
  Views,
  type IcName,
  type Who,
} from "./ui";

// /funkcjonalnosci/szablony, built on clickup.com/features/whiteboards: hero, three rows, the dark card, two rows
// (ClickUp's are about its AI; here the two places a template is at hand inside a flip), the grid of six,
// the rest of Estats, security, questions, the closing card.
// Checked in the app (features/templates, 2026-11-29): four kinds - Szablon flipa (stages and budget
// categories), Szablon etapów, Szablon budżetu, Szablon nieruchomości (Agencja's); a template holds names,
// their order and a note on a podetap, never dates or amounts; visibility Przestrzeń or Tylko ja; one
// Domyślny per kind; Duplikuj, Archiwizuj; Centrum szablonów is Estats' own catalogue of 21, added with
// "Dodaj" and then the workspace's to change; "Użyj szablonu" only adds what the flip lacks; the form of a
// new flip has a Szablony chip (it lands budget categories) and the Etapy tab and the budget panel have
// "Wczytaj z szablonu". Not there, so not claimed: saving a flip as a template, task or document
// templates, import or export, a later edit of a template reaching flips that used it.

type KindKey = "flip" | "stages" | "budget";
type Template = {
  name: string;
  counts: [IcName, number][];
  by: Who;
  used: number;
  last: string;
  mark?: "default" | "lock";
};

const LIBRARY: { kind: KindKey; label: string; rows: Template[] }[] = [
  {
    kind: "flip",
    label: "Flip",
    rows: [
      {
        name: "Remont generalny",
        counts: [
          ["flag", 10],
          ["check-square", 46],
        ],
        by: "anna",
        used: 8,
        last: "12 paź",
        mark: "default",
      },
      {
        name: "Odświeżenie mieszkania",
        counts: [
          ["flag", 4],
          ["check-square", 20],
        ],
        by: "anna",
        used: 3,
        last: "2 wrz",
      },
    ],
  },
  {
    kind: "stages",
    label: "Etapy",
    rows: [
      {
        name: "Remont łazienki",
        counts: [
          ["flag", 5],
          ["check-square", 18],
        ],
        by: "piotr",
        used: 5,
        last: "6 paź",
      },
      {
        name: "Wykończenie",
        counts: [
          ["flag", 5],
          ["check-square", 16],
        ],
        by: "karolina",
        used: 2,
        last: "21 wrz",
      },
      {
        name: "Sprzedaż mieszkania",
        counts: [
          ["flag", 5],
          ["check-square", 15],
        ],
        by: "anna",
        used: 1,
        last: "30 sie",
        mark: "lock",
      },
    ],
  },
  {
    kind: "budget",
    label: "Kategorie budżetu",
    rows: [
      {
        name: "Budżet remontu",
        counts: [["layers", 14]],
        by: "anna",
        used: 8,
        last: "12 paź",
        mark: "default",
      },
      {
        name: "Koszty zakupu i sprzedaży",
        counts: [["layers", 9]],
        by: "anna",
        used: 4,
        last: "2 wrz",
      },
    ],
  },
];

const COLS = "minmax(0,1fr) 40px 40px 52px 70px";

// The hero's story, the app's own steps (features/templates, checked 2026-12-06). Anna opens „Centrum
// szablonów" from the band, presses „Dodaj" on a kitchen plan and puts it in the workspace's templates: the
// button turns, the row says „Dodane" and its button „Otwórz". She closes the centre and the plan stands
// first among the stage templates, newest first, with a short tint, while the library's counts follow. She
// looks at her own templates and back at all of them, where the story starts again. (The band's button stands
// at the window's right; the pointer presses its left end, which a 1280px screen shows, and the centre opens
// in the window's left part.)
const STORY: Step[] = [
  { ms: 1400, at: "centre", x: 16, set: ["centre"] },
  { ms: 1200, at: "add-kitchen", set: ["add-menu"] },
  { ms: 1100, at: "to-space", unset: ["add-menu"], set: ["adding"] },
  { ms: 900, unset: ["adding"], set: ["in-space"] },
  { ms: 1300, at: "centre-x", unset: ["centre"], set: ["added", "tint"] },
  { ms: 1500, at: "shelf-mine", set: ["mine"], unset: ["tint"] },
  { ms: 1400, at: "shelf-all", unset: ["mine", "added", "in-space"] },
];

// Estats' own templates in „Centrum szablonów"
const CENTRE: ["flip" | "stages" | "budget", string, string][] = [
  ["stages", "Remont kuchni", "Etapy · 4 etapy · 17 podetapów"],
  ["flip", "Mieszkanie w kamienicy", "Flip · 11 etapów · 14 kategorii"],
  ["flip", "Mieszkanie z licytacji", "Flip · 6 etapów · 9 kategorii"],
  ["budget", "Budżet kawalerki", "Kategorie budżetu · 9 kategorii"],
];

// „Centrum szablonów" (TemplateCenter): the catalogue, „Dodaj" and where to add a template to
function Centre() {
  const flags = useFlags();
  return (
    <Modal open={flags("centre")} w={520} left={20} top={56}>
      <p className="ft-c" style={{ justifyContent: "space-between" }}>
        <b className="ft-c" style={{ gap: 8, fontSize: 15 }}>
          <Ic n="template" s={16} />
          Centrum szablonów
        </b>
        <span data-pt="centre-x" style={{ display: "inline-flex" }}>
          <Ic n="x" s={16} className="ft-mut" />
        </span>
      </p>
      <p className="ft-atabs" style={{ padding: "10px 0 6px" }}>
        <span data-on="1">Wszystkie szablony</span>
        <span>
          Dodane
          <span className="ft-faint">
            <Swap v={flags("in-space") ? 6 : 5} />
          </span>
        </span>
      </p>
      <span className="ft-in" data-e="1" style={{ minHeight: 30, marginBottom: 6 }}>
        <Ic n="search" s={14} />
        Szukaj szablonu
      </span>
      {CENTRE.map(([kind, name, line], i) => (
        <div
          key={name}
          className="ft-c"
          style={{ gap: 10, padding: "8px 0", borderTop: "1px solid var(--bd2)" }}
        >
          <Kind k={kind} />
          <span style={{ display: "grid", gap: 1, flex: 1 }}>
            <b>{name}</b>
            <span className="ft-mut" style={{ fontSize: 11.5, lineHeight: "15px" }}>
              {line}
            </span>
          </span>
          {i === 0 ? (
            <span style={{ position: "relative" }}>
              {flags("in-space") ? (
                <span className="ft-c" style={{ gap: 8 }}>
                  <Swap v="d">
                    <Pill t="success">Dodane</Pill>
                  </Swap>
                  <span className="ft-btn-a" data-k="s" style={{ height: 26 }}>
                    Otwórz
                  </span>
                </span>
              ) : (
                <span className="ft-btn-a" data-pt="add-kitchen" style={{ height: 26 }}>
                  <Busy on={flags("adding")} s={12}>
                    Dodaj
                  </Busy>
                </span>
              )}
              <Pop open={flags("add-menu")} w={236} right={0}>
                <Opt pt="to-space" sub="Dla wszystkich w przestrzeni">
                  <Ic n="everything" s={15} className="ft-mut" />
                  Do szablonów przestrzeni
                </Opt>
                <Opt sub="Tylko dla Ciebie">
                  <Ic n="lock" s={15} className="ft-mut" />
                  Do Twoich szablonów
                </Opt>
              </Pop>
            </span>
          ) : (
            <span className="ft-btn-a" style={{ height: 26 }}>
              Dodaj
            </span>
          )}
        </div>
      ))}
    </Modal>
  );
}

const ADDED: Template = {
  name: "Remont kuchni",
  counts: [
    ["flag", 4],
    ["check-square", 17],
  ],
  by: "anna",
  used: 0,
  last: "-",
};

function TemplateRow({ row, tint }: { row: Template; tint?: boolean }) {
  return (
    <div className={tint ? "ft-ltint" : undefined}>
      <Tr cols={COLS}>
        <span className="ft-c" data-pt={`t-${row.name}`}>
          <b>{row.name}</b>
          {row.mark === "lock" ? <Ic n="lock" s={13} className="ft-faint" /> : null}
          <Appear on={row.mark === "default"}>
            <Pill>Domyślny</Pill>
          </Appear>
          {row.counts.map(([icon, n]) => (
            <span key={icon} className="ft-c ft-faint ft-num" style={{ gap: 3 }}>
              <Ic n={icon} s={12} />
              {n}
            </span>
          ))}
        </span>
        <Face who={row.by} />
        <span className="ft-mut ft-num">{row.used}×</span>
        <span className="ft-mut ft-num">{row.last}</span>
        <span className="ft-btn-a" data-k="s" style={{ height: 26 }}>
          Użyj
        </span>
      </Tr>
    </div>
  );
}

// The Szablony page: the library's shelves on the left, the templates grouped by kind
function TemplatesWindow({ side = true }: { side?: boolean }) {
  const story = useInStory();
  const flags = useFlags();
  const added = flags("added");
  const mine = flags("mine");
  const count = (kind: KindKey) =>
    (LIBRARY.find((g) => g.kind === kind)?.rows.length ?? 0) + (kind === "stages" && added ? 1 : 0);
  // „Twoje szablony" keeps the templates only their author sees
  const library = mine
    ? LIBRARY.map((g) => ({ ...g, rows: g.rows.filter((row) => row.mark === "lock") })).filter(
        (g) => g.rows.length,
      )
    : LIBRARY;
  return (
    <App>
      <div className="ft-body">
        {side ? (
          <div className="ft-side">
            <p className="ft-side-t">Biblioteka szablonów</p>
            <p className="ft-menu-h">Biblioteka</p>
            <p className="ft-mi" data-on={mine ? undefined : "1"} data-pt="shelf-all">
              Wszystkie szablony
              <span className="ft-faint">
                <Swap v={added ? 8 : 7} />
              </span>
            </p>
            <p className="ft-mi">
              Szablony przestrzeni
              <span className="ft-faint">
                <Swap v={added ? 7 : 6} />
              </span>
            </p>
            <p className="ft-mi" data-on={mine ? "1" : undefined} data-pt="shelf-mine">
              Twoje szablony
              <span className="ft-faint">1</span>
            </p>
            <p className="ft-mi">Archiwum</p>
            <p className="ft-menu-h">Typ</p>
            {LIBRARY.map((group) => (
              <p key={group.kind} className="ft-mi">
                <Kind k={group.kind} />
                {group.label}
                <span className="ft-faint">
                  <Swap v={count(group.kind)} />
                </span>
              </p>
            ))}
          </div>
        ) : null}
        <div className="ft-main">
          <div className="ft-bar">
            <Views items={[["view-list", "Lista"]]} on="Lista" />
            <span className="ft-bar-r">
              <Chip ic="layers">Typ</Chip>
              <Chip ic="search" />
              <Chip ic="template" pt="centre">
                Centrum szablonów
              </Chip>
              <Chip ic="plus" k="p">
                Nowy szablon
              </Chip>
            </span>
          </div>
          <Tr cols={COLS} k="h">
            <span>Szablon</span>
            <span>Autor</span>
            <span>Użyty</span>
            <span>Ostatnio</span>
            <span />
          </Tr>
          <View k={mine ? "mine" : "all"}>
            {library.map((group) => (
              <div key={group.kind}>
                <Tr cols="1fr" k="g">
                  <span className="ft-c">
                    <Ic n="caret" s={12} className="ft-faint" />
                    <Kind k={group.kind} />
                    {group.label}
                    <span className="ft-faint">
                      <Swap v={mine ? group.rows.length : count(group.kind)} />
                    </span>
                  </span>
                </Tr>
                {group.kind === "stages" && story && !mine ? (
                  <Grow on={added}>
                    <TemplateRow row={ADDED} tint={flags("tint")} />
                  </Grow>
                ) : null}
                {group.rows.map((row) => (
                  <TemplateRow key={row.name} row={row} />
                ))}
              </div>
            ))}
          </View>
        </div>
      </div>
      {story ? <Centre /> : null}
    </App>
  );
}

// A new template: its name and the four kinds it can be
function KindsPicture() {
  const kinds: ["flip" | "stages" | "budget" | "property", string, string][] = [
    ["flip", "Szablon flipa", "Etapy i kategorie budżetu razem"],
    ["stages", "Szablon etapów", "Etapy z podetapami, bez dat"],
    ["budget", "Szablon budżetu", "Nazwy kategorii, bez kwot"],
    ["property", "Szablon nieruchomości", "Etapy pozyskania i sprzedaży"],
  ];
  return (
    <div className="ft-card ft-abs" style={{ left: 50, top: 22, width: 440 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 10 }}>
          <p className="ft-in" style={{ minHeight: 38, fontSize: 14 }}>
            Remont kawalerki
          </p>
          <p className="ft-mut" style={{ fontSize: 12, fontWeight: 600 }}>
            Typ szablonu
          </p>
          {kinds.map(([kind, name, text], i) => (
            <p key={kind} className="ft-opt" data-on={i === 0 ? "1" : undefined}>
              <Kind k={kind} />
              <span>
                <b>{name}</b>
                <small>{text}</small>
              </span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

// Centrum szablonów: Estats' own sets, each added to the workspace's shelf or to one's own
function CenterPicture() {
  const sets: ["flip" | "stages" | "budget", string, string, boolean][] = [
    ["flip", "Remont generalny", "Flip · 10 etapów · 14 kategorii", true],
    ["flip", "Mieszkanie w kamienicy", "Flip · 11 etapów · 14 kategorii", false],
    ["flip", "Mieszkanie z licytacji", "Flip · 6 etapów · 9 kategorii", false],
    ["stages", "Remont łazienki", "Etapy · 5 etapów", false],
    ["budget", "Budżet remontu", "Kategorie budżetu · 14 kategorii", true],
  ];
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 26, top: 24, width: 448 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <p className="ft-sh" style={{ paddingTop: 16, fontSize: 14 }}>
            <Ic n="template" s={16} />
            Centrum szablonów
          </p>
          <p className="ft-atabs">
            <span data-on="1">Wszystkie szablony</span>
            <span>
              Dodane
              <span className="ft-faint">5</span>
            </span>
          </p>
          {sets.map(([kind, name, line, added], i) => (
            <Tr key={name} cols="minmax(0,1fr) 74px" last={i === sets.length - 1}>
              <span className="ft-c" style={{ padding: "7px 0" }}>
                <Kind k={kind} />
                <span style={{ display: "grid", gap: 1 }}>
                  <b>{name}</b>
                  <span className="ft-mut" style={{ fontSize: 11.5, lineHeight: "15px" }}>
                    {line}
                  </span>
                </span>
              </span>
              <span className="ft-btn-a" data-k={added ? "s" : undefined} style={{ height: 26 }}>
                {added ? "Otwórz" : "Dodaj"}
              </span>
            </Tr>
          ))}
        </div>
      </div>
      <div
        className="ft-card ft-menu ft-abs"
        style={{ left: 306, top: 215, width: 216, padding: 4 }}
      >
        <p className="ft-mi" data-on="1" style={{ minHeight: 28 }}>
          <Ic n="everything" s={15} className="ft-mut" />
          Do szablonów przestrzeni
        </p>
        <p className="ft-mi" style={{ minHeight: 28 }}>
          <Ic n="lock" s={15} className="ft-mut" />
          Do Twoich szablonów
        </p>
      </div>
    </>
  );
}

// "Użyj szablonu": the flip, what the template adds to it and what it leaves alone
function UsePicture() {
  return (
    <div className="ft-card ft-abs" style={{ left: 46, top: 18, width: 448 }}>
      <div className="ft-app" data-flat="1" style={{ border: 0 }}>
        <div className="ft-pad" style={{ display: "grid", gap: 9, paddingBottom: 12 }}>
          <p className="ft-ttl">Użyj szablonu</p>
          <p className="ft-c">
            <Kind k="flip" />
            <b>Remont generalny</b>
            <Pill>Flip</Pill>
          </p>
          <p className="ft-mut" style={{ fontSize: 12, fontWeight: 600 }}>
            Dopisz do flipa
          </p>
          <p className="ft-in">
            <Thumb n={1} />
            Mokotów 12/3
            <Ic n="chevron-down" s={12} className="ft-faint" />
          </p>
          <p className="ft-mut" style={{ fontSize: 12, fontWeight: 600 }}>
            Co dopisać
          </p>
          <p className="ft-opt" style={{ alignItems: "center" }}>
            <Sw on />
            <span style={{ flex: 1 }}>
              <b>Etapy</b>
              <small>5 etapów z szablonu już jest na flipie - zostaną pominięte.</small>
            </span>
            <Pill t="success">+5</Pill>
          </p>
          <p className="ft-opt" style={{ alignItems: "center" }}>
            <Sw on />
            <span style={{ flex: 1 }}>
              <b>Kategorie budżetu</b>
            </span>
            <Pill t="success">+14</Pill>
          </p>
          <p className="ft-c">
            <Box sq on />
            Otwórz flipa po dopisaniu
          </p>
          <p className="ft-mut" style={{ fontSize: 12, whiteSpace: "normal" }}>
            Szablon tylko dopisuje - nic nie nadpisze i nic nie usunie.
          </p>
        </div>
        <p className="ft-foot">
          <span />
          <span className="ft-btn-a" data-k="s">
            Anuluj
          </span>
          <span className="ft-btn-a">Dopisz do flipa</span>
        </p>
      </div>
    </div>
  );
}

// The foot of a new flip's form: the Szablony chip and its menu, the workspace's default picked
function CreatePicture() {
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 30, top: 44, width: 400 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <p className="ft-atabs" style={{ paddingTop: 8 }}>
            <span data-on="1">
              <Ic n="rail-flips" s={14} />
              Flip
            </span>
            <span>
              <Ic n="template" s={14} />
              Szablon
            </span>
          </p>
          <div className="ft-pad" style={{ display: "grid", gap: 12 }}>
            <p className="ft-in" style={{ minHeight: 38, fontSize: 14 }}>
              Praga 7/21
            </p>
            <p className="ft-c">
              <Chip ic="template" k="q">
                Szablony
              </Chip>
              <Chip ic="wallet">Budżet</Chip>
            </p>
          </div>
        </div>
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 50, top: 216, width: 320 }}>
        <p className="ft-mi ft-mut">Bez szablonu</p>
        <p className="ft-mi" data-on="1">
          <Kind k="flip" />
          Remont generalny
          <Pill>Domyślny</Pill>
        </p>
        <p className="ft-mi">
          <Kind k="flip" />
          Odświeżenie mieszkania
        </p>
        <p className="ft-mi">
          <Kind k="budget" />
          Budżet remontu
        </p>
      </div>
    </>
  );
}

export function TemplatesPage() {
  return (
    <Page>
      <Hero
        label="Szablony w Estats"
        height={548}
        title="Kolejnego flipa zaczynasz od gotowego planu."
        sub="Etapy remontu i kategorie budżetu zapisujesz raz jako szablon. W kolejnym flipie wczytujesz je jednym kliknięciem."
        story={STORY}
      >
        <TemplatesWindow />
      </Hero>

      <Sec>
        <Head
          title="Plan, który już raz się sprawdził"
          sub="Układasz go raz. Potem każdy flip zaczyna z gotowymi etapami i budżetem."
        />
      </Sec>
      <Rows>
        <Row
          height={452}
          title="Cztery rodzaje szablonów"
          text="Szablon flipa łączy etapy i kategorie budżetu. Osobno zapisujesz same etapy, sam budżet albo etapy nieruchomości w Agencji."
        >
          <KindsPicture />
        </Row>
        <Row
          flip
          title="21 gotowych szablonów od Estats"
          text="W Centrum szablonów znajdziesz remont generalny, mieszkanie w kamienicy i mieszkanie z licytacji. Dodajesz szablon do swoich i zmieniasz go po swojemu."
        >
          <CenterPicture />
        </Row>
        <Row
          height={468}
          title="Wczytanie niczego nie nadpisuje"
          text="Szablon tylko dopisuje brakujące etapy i kategorie. Tego, co flip już ma, nie zmienia i nie usuwa."
        >
          <UsePicture />
        </Row>
      </Rows>

      <Sec>
        <Banner title="Zaplanuj flipa raz." text="Kolejne zaczynasz od tego samego planu.">
          <Fit w={813} h={440}>
            <TemplatesWindow />
          </Fit>
        </Banner>
      </Sec>

      <Sec>
        <Head
          label="Tam, gdzie pracujesz"
          title="Szablon jest pod ręką w każdym flipie"
          sub="Nie wracasz do biblioteki. Szablon wybierasz przy zakładaniu flipa albo w jego zakładkach."
        />
      </Sec>
      <Rows>
        <Row
          flip
          title="Przy zakładaniu flipa"
          text="W formularzu nowego flipa wybierasz szablon. Kategorie budżetu masz gotowe od pierwszego dnia. Domyślny szablon jest już zaznaczony."
        >
          <CreatePicture />
        </Row>
        <Row
          title="W Etapach i w budżecie"
          text="„Wczytaj z szablonu” znajdziesz w zakładce Etapy i w panelu budżetu. Lista od razu pokazuje, które etapy flip już ma."
        >
          <StageTemplatePicture />
        </Row>
      </Rows>

      <Sec>
        <Head title="I wszystko, czego trzeba do własnej biblioteki" />
        <Grid
          items={[
            {
              icon: "details",
              title: "Podetapy z opisem",
              text: "Każdy podetap może mieć opis dla wykonawcy.",
            },
            {
              icon: "lock",
              title: "Widoczność",
              text: "Dla całej przestrzeni albo tylko dla Ciebie.",
            },
            {
              icon: "star",
              title: "Szablon domyślny",
              text: "Jeden dla każdego rodzaju w przestrzeni.",
            },
            {
              icon: "duplicate",
              title: "Duplikuj i archiwizuj",
              text: "Kopia jednym kliknięciem. Stare szablony w Archiwum.",
            },
            {
              icon: "grip",
              title: "Kolejność przeciąganiem",
              text: "Etapy i kategorie układasz myszką.",
            },
            {
              icon: "history",
              title: "Licznik użyć",
              text: "Lista pokazuje liczbę użyć i datę ostatniego.",
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head title="Szablony to dopiero początek" />
        <Platform self="/funkcjonalnosci/szablony" />
      </Sec>

      <Security />
      <Faq label="FAQ" title="Pytania o Szablony w Estats" items={FAQ.szablony} />
      <Closing title="Zacznij kolejnego flipa od gotowego planu.">
        <TemplatesWindow />
      </Closing>
    </Page>
  );
}
