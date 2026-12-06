import { PEOPLE } from "./data";
import { FAQ } from "./faq";
import { Grow, Opt, Pop, Spin, Swap, View } from "./live";
import { useFlags, useInStory, type Step } from "./story";
import {
  Banner,
  Closing,
  Compare,
  Faq,
  Grid,
  Head,
  HeroStack,
  Page,
  Platform,
  Row,
  Rows,
  Sec,
  Security,
} from "./kit";
import {
  App,
  Chip,
  Face,
  FileMark,
  Fit,
  Ic,
  Pill,
  Sw,
  Tr,
  Views,
  type FileKind,
  type IcName,
  type Who,
} from "./ui";

// /funkcjonalnosci/dysk, built on clickup.com/features/docs: the stacked hero, before/after, three rows, the dark
// card, two rows (ClickUp's are about its AI; here what Estats does without being asked), the grid of six,
// the rest of Estats, security, questions, the closing card. The example is the documents of Mokotów 12/3.
// Checked in the app (features/docs and features/files, 2026-11-29): Dysk is a workspace page with the
// pages Wszystkie dokumenty, Ostatnio otwierane, Udostępnione mi, Dodane przeze mnie and Ukryte over a tree
// of places (companies, investments, flips), and a flip's Dokumenty tab shows the same files; views Lista
// and Siatka; folders nest; a file or folder is shared with people, teams or a read-only public link at
// Pełna edycja, Edycja or Tylko podgląd; deleted rows wait 30 days in Kosz; previews of PDF, Word, Excel,
// pictures and video; 25 MB a file, 500 MB a video; a zip of up to 500 documents; search by name. Not there,
// so not claimed: versions, tags, comments on files, search inside files, OCR, document templates,
// e-signature, a storage quota. Invoices are not here: they have the Faktury tab.

type Doc = {
  k: FileKind;
  name: string;
  by: Who | "ja";
  date: string;
  ch: Who;
  size?: string;
  inside?: string;
  mark?: IcName;
};

const DOCS: Doc[] = [
  {
    k: "folder",
    name: "Umowy",
    by: "ja",
    date: "12 paź",
    ch: "karolina",
    inside: "4 pliki",
    mark: "lock",
  },
  {
    k: "folder",
    name: "Projekt i rysunki",
    by: "karolina",
    date: "8 paź",
    ch: "karolina",
    inside: "2 foldery, 6 plików",
  },
  {
    k: "folder",
    name: "Protokoły odbioru",
    by: "piotr",
    date: "21 paź",
    ch: "piotr",
    inside: "3 pliki",
  },
  {
    k: "pdf",
    name: "Umowa przedwstępna.pdf",
    by: "ja",
    date: "2 wrz",
    ch: "anna",
    size: "1,2 MB",
    mark: "link",
  },
  {
    k: "pdf",
    name: "Operat szacunkowy.pdf",
    by: "ja",
    date: "28 sie",
    ch: "anna",
    size: "3,4 MB",
  },
  {
    k: "excel",
    name: "Wycena remontu.xlsx",
    by: "piotr",
    date: "5 wrz",
    ch: "piotr",
    size: "84 KB",
    mark: "users",
  },
  {
    k: "image",
    name: "Rzut mieszkania.png",
    by: "karolina",
    date: "30 sie",
    ch: "karolina",
    size: "640 KB",
  },
  {
    k: "video",
    name: "Stan przed remontem.mp4",
    by: "piotr",
    date: "1 wrz",
    ch: "piotr",
    size: "212 MB",
  },
];

const COLS = "minmax(0,1fr) 120px 110px 70px 124px";

// The hero's story, the app's own steps (features/docs and features/files, checked 2026-12-06). Anna adds
// the bathroom's acceptance report with „Dodaj plik": the upload runs in its toast at the foot of the
// window, „Przesyłanie" and a share of the bytes, and the file comes into the list with a short tint. She
// gives Karolina full editing in the folder she shares and closes the card. She looks at Żoliborz 2/5's
// documents in Miejsca and comes back to Mokotów 12/3, then opens the sharing of „Umowy" again from the
// folder's kebab (the row's menu, files/FileBrowser/menus.ts), where the story starts over.
const STORY: Step[] = [
  { ms: 1200, at: "add-file", set: ["up", "up-1"] },
  { ms: 700, unset: ["up-1"], set: ["up-2"] },
  { ms: 700, unset: ["up-2"], set: ["up-3"] },
  { ms: 1300, unset: ["up", "up-3"], set: ["added", "tint"] },
  { ms: 1300, at: "lvl-karolina", set: ["lvl"], unset: ["tint"] },
  { ms: 1200, at: "lvl-full", unset: ["lvl"], set: ["full"] },
  { ms: 1200, at: "share-x", set: ["shut"] },
  { ms: 1500, at: "place-Żoliborz 2/5", set: ["zol"], unset: ["added", "full"] },
  { ms: 1400, at: "place-Mokotów 12/3", unset: ["zol"] },
  { ms: 1200, at: "kebab-Umowy", set: ["row-menu"] },
  { ms: 1200, at: "row-share", unset: ["row-menu", "shut"] },
];

const ADDED: Doc = {
  k: "pdf",
  name: "Protokół odbioru łazienki.pdf",
  by: "piotr",
  date: "22 paź",
  ch: "piotr",
  size: "860 KB",
};

// Żoliborz 2/5's documents, for the look Anna takes in the story
const ZOLIBORZ: Doc[] = [
  { k: "folder", name: "Umowy", by: "ja", date: "3 paź", ch: "anna", inside: "2 pliki" },
  {
    k: "folder",
    name: "Zdjęcia przed remontem",
    by: "jan",
    date: "1 paź",
    ch: "jan",
    inside: "18 plików",
  },
  {
    k: "pdf",
    name: "Akt notarialny zakupu.pdf",
    by: "ja",
    date: "1 paź",
    ch: "anna",
    size: "2,1 MB",
  },
  { k: "excel", name: "Kosztorys.xlsx", by: "piotr", date: "6 paź", ch: "piotr", size: "64 KB" },
  { k: "pdf", name: "Umowa pożyczki.pdf", by: "ja", date: "2 paź", ch: "anna", size: "980 KB" },
];

// The upload's toast (features/files TransferToast): a spinner, the file, the share sent and „Anuluj"
function Upload() {
  const flags = useFlags();
  if (!flags("up")) return null;
  const pct = flags("up-1") ? "24%" : flags("up-2") ? "68%" : "100%";
  return (
    <div className="ft-ltoast">
      <Spin s={14} />
      <span>Przesyłanie „{ADDED.name}”</span>
      <span className="ft-num ft-mut" style={{ width: 34, textAlign: "right" }}>
        <Swap v={pct} />
      </span>
      <span className="ft-btn-a" data-k="s" style={{ height: 26 }}>
        Anuluj
      </span>
    </div>
  );
}

// The kebab's menu on a folder (features/files FileBrowser/menus.ts folderItems, without „Otwórz")
function RowMenu() {
  const items: [IcName, string][] = [
    ["pencil", "Zmień nazwę"],
    ["folder-move", "Przenieś"],
    ["share", "Udostępnij"],
    ["download", "Pobierz"],
  ];
  return (
    <Pop open w={190} right={0} top="calc(100% + 6px)">
      {items.map(([icon, label]) => (
        <Opt key={label} pt={label === "Udostępnij" ? "row-share" : undefined}>
          <Ic n={icon} s={15} className="ft-mut" />
          {label}
        </Opt>
      ))}
      <span className="ft-lsep" />
      <Opt>
        <span className="ft-c" style={{ gap: 8, color: "#dc2626" }}>
          <Ic n="trash" s={15} />
          Usuń
        </span>
      </Opt>
    </Pop>
  );
}

// `kebab`: the row's menu button, shown while the pointer is on the row, and its menu while `menu` is on
function DocRow({
  d,
  on,
  tint,
  kebab,
  menu,
}: {
  d: Doc;
  on?: boolean;
  tint?: boolean;
  kebab?: boolean;
  menu?: boolean;
}) {
  const who = d.by === "ja" ? "anna" : d.by;
  return (
    <div className={tint ? "ft-ltint" : undefined}>
      <Tr cols={COLS} on={on}>
        <span className="ft-c" data-pt={`doc-${d.name}`}>
          <FileMark k={d.k} />
          {d.name}
          {d.mark ? <Ic n={d.mark} s={13} className="ft-faint" /> : null}
        </span>
        <span className="ft-c ft-mut">
          <Face who={who} />
          {d.by === "ja" ? "ja" : PEOPLE[who]}
        </span>
        <span className="ft-c ft-mut ft-num">
          {d.date}
          <Face who={d.ch} s={16} />
        </span>
        <span className="ft-mut ft-num">{d.size ?? ""}</span>
        {kebab ? (
          <span className="ft-c" style={{ overflow: "visible", position: "relative" }}>
            <span className="ft-mut">{d.inside ?? ""}</span>
            <span className="ft-lkebab" data-pt={`kebab-${d.name}`}>
              <Ic n="ellipsis" s={15} />
            </span>
            {menu ? <RowMenu /> : null}
          </span>
        ) : (
          <span className="ft-mut">{d.inside ?? ""}</span>
        )}
      </Tr>
    </div>
  );
}

// The tree Dysk keeps under its pages: the company, its flips, then the workspace's own folders
function Places({ on = "Mokotów 12/3" }: { on?: string }) {
  const flips = ["Mokotów 12/3", "Żoliborz 2/5", "Praga 7/21"];
  return (
    <>
      <p className="ft-menu-h">Miejsca</p>
      <p className="ft-mi">
        <Ic n="building" s={15} className="ft-mut" />
        Kult Tech
      </p>
      {flips.map((flip) => (
        <p
          key={flip}
          className="ft-mi"
          data-d="1"
          data-on={flip === on ? "1" : undefined}
          data-pt={`place-${flip}`}
        >
          <Ic n="rail-flips" s={15} className="ft-mut" />
          {flip}
        </p>
      ))}
      <p className="ft-mi">
        <Ic n="folder" s={15} className="ft-mut" />
        Wzory umów
      </p>
    </>
  );
}

// Dysk open on one flip's documents, in its Lista view
function DiskWindow({ rows = DOCS.length, side = true }: { rows?: number; side?: boolean }) {
  const story = useInStory();
  const flags = useFlags();
  const place = flags("zol") ? "Żoliborz 2/5" : "Mokotów 12/3";
  const docs = flags("zol") ? ZOLIBORZ : DOCS.slice(0, rows);
  return (
    <App>
      <div className="ft-body">
        {side ? (
          <div className="ft-side">
            <p className="ft-side-t">
              Dysk
              <Ic n="plus" s={14} className="ft-mut" />
            </p>
            <p className="ft-mi">
              <Ic n="file" s={15} className="ft-mut" />
              Wszystkie dokumenty
            </p>
            <p className="ft-mi">
              <Ic n="history" s={15} className="ft-mut" />
              Ostatnio otwierane
            </p>
            <p className="ft-mi">
              <Ic n="user-collaboration" s={15} className="ft-mut" />
              Udostępnione mi
            </p>
            <p className="ft-mi">
              <Ic n="user" s={15} className="ft-mut" />
              Dodane przeze mnie
            </p>
            <p className="ft-mi">
              <Ic n="eye-off" s={15} className="ft-mut" />
              Ukryte
            </p>
            <Places on={place} />
          </div>
        ) : null}
        <div className="ft-main">
          <div className="ft-bar">
            <Views
              items={[
                ["view-list", "Lista"],
                ["grid", "Siatka"],
              ]}
              on="Lista"
            />
            <span className="ft-bar-r">
              <span className="ft-in" data-e="1" style={{ width: 196, minHeight: 28 }}>
                <Ic n="search" s={14} />
                Szukaj w dokumentach…
              </span>
              <Chip ic="folder-plus">Nowy folder</Chip>
              <Chip ic="plus" k="p" pt="add-file">
                Dodaj plik
              </Chip>
            </span>
          </div>
          <p className="ft-crumb" style={{ paddingBottom: 10 }}>
            <span>Wszystkie dokumenty</span>
            <Ic n="chevron-right" s={12} className="ft-faint" />
            <span>Kult Tech</span>
            <Ic n="chevron-right" s={12} className="ft-faint" />
            <b>
              <Swap v={place} />
            </b>
          </p>
          <Tr cols={COLS} k="h">
            <span>Nazwa</span>
            <span>Dodane przez</span>
            <span>Data modyfikacji</span>
            <span>Rozmiar</span>
            <span>Zawartość</span>
          </Tr>
          <View k={place}>
            {docs.map((d, i) => (
              <div key={d.name}>
                <DocRow
                  d={d}
                  kebab={story && d.name === "Umowy" && !flags("zol")}
                  menu={flags("row-menu")}
                />
                {i === 2 && !flags("zol") ? (
                  <Grow on={flags("added")}>
                    <DocRow d={ADDED} tint={flags("tint")} />
                  </Grow>
                ) : null}
              </div>
            ))}
          </View>
        </div>
      </div>
      {story ? <Upload /> : null}
    </App>
  );
}

// "Udostępnij folder": who has access, at what level, and the public link
function ShareCard({ width = 340 }: { width?: number }) {
  const story = useInStory();
  const flags = useFlags();
  const full = flags("full");
  return (
    <div className="ft-card ft-menu" style={{ width }}>
      <p
        className="ft-sh ft-c"
        style={{ padding: "8px 8px 2px", fontSize: 14, justifyContent: "space-between" }}
      >
        Udostępnij folder
        {story ? (
          <span data-pt="share-x" style={{ display: "inline-flex" }}>
            <Ic n="x" s={15} className="ft-mut" />
          </span>
        ) : null}
      </p>
      <p className="ft-mi ft-mut">
        Udostępniasz
        <FileMark k="folder" s={16} />
        <b style={{ color: "#0a0a0a", fontWeight: 600 }}>Umowy</b>
      </p>
      <p className="ft-menu-h">Ma dostęp</p>
      <p className="ft-mi">
        <Face who="anna" />
        Anna N.
        <Pill>Pełna edycja</Pill>
      </p>
      <p className="ft-mi">
        <Face who="karolina" />
        Karolina M.
        {/* the pill and its menu stand together at the row's end, so the pill stays put as the menu opens */}
        <span style={{ position: "relative", display: "inline-flex", marginLeft: "auto" }}>
          <Pill pt="lvl-karolina">
            <Swap v={full ? "Pełna edycja" : "Edycja"} />
          </Pill>
          <Pop open={flags("lvl")} w={172} right={0} up>
            <Opt pt="lvl-full">Pełna edycja</Opt>
            <Opt on>
              Edycja
              <Ic n="check" s={14} className="ft-lchk" />
            </Opt>
            <Opt>Tylko podgląd</Opt>
            <span className="ft-lsep" />
            <Opt>
              <span style={{ color: "#dc2626" }}>Usuń dostęp</span>
            </Opt>
          </Pop>
        </span>
      </p>
      <p className="ft-mi">
        <Face who="marta" />
        Marta W.
        <Pill>Tylko podgląd</Pill>
      </p>
      <p className="ft-mi" style={{ marginTop: 6, borderTop: "1px solid var(--bd2)" }}>
        <Ic n="users" s={15} className="ft-mut" />
        Dostęp według ról
        <Sw />
      </p>
      <p className="ft-mi">
        <Ic n="link" s={15} className="ft-mut" />
        Link publiczny
        <Sw on />
      </p>
    </div>
  );
}

function HeroPicture() {
  return (
    <>
      <div className="ft-abs" style={{ left: 50, top: 44, width: 980 }}>
        <DiskWindow />
      </div>
      <Card />
    </>
  );
}

// The share card over the hero's window, which the story closes and opens again
function Card() {
  const flags = useFlags();
  if (flags("shut")) return null;
  return (
    <div className="ft-abs" style={{ left: 706, top: 316 }}>
      <View k="card">
        <ShareCard width={330} />
      </View>
    </div>
  );
}

// Dysk's tree of places, and the same folders in the flip's own Dokumenty tab
function PlacesPicture() {
  return (
    <>
      <div className="ft-card ft-menu ft-abs" style={{ left: 28, top: 34, width: 232 }}>
        <Places />
      </div>
      <div className="ft-card ft-abs" style={{ left: 184, top: 172, width: 332 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <p className="ft-crumb">
            <span>Flipy</span>
            <span>/</span>
            <b>Mokotów 12/3</b>
          </p>
          <p className="ft-atabs">
            <span>
              <Ic n="receipt" s={14} />
              Faktury
            </span>
            <span data-on="1">
              <Ic n="file" s={14} />
              Dokumenty
            </span>
            <span>
              <Ic n="message" s={14} />
              Aktualności
            </span>
          </p>
          {DOCS.slice(0, 4).map((d, i) => (
            <Tr key={d.name} cols="minmax(0,1fr) 64px" last={i === 3}>
              <span className="ft-c">
                <FileMark k={d.k} />
                {d.name}
              </span>
              <span className="ft-mut ft-num">{d.size ?? ""}</span>
            </Tr>
          ))}
        </div>
      </div>
    </>
  );
}

function SharePicture() {
  const levels: [string, string, boolean][] = [
    ["Pełna edycja", "Zmienia, udostępnia i usuwa", false],
    ["Edycja", "Dodaje i zmienia pliki", true],
    ["Tylko podgląd", "Otwiera i pobiera", false],
  ];
  return (
    <>
      <div className="ft-abs" style={{ left: 16, top: 40 }}>
        <ShareCard width={292} />
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 318, top: 158, width: 206 }}>
        {levels.map(([name, text, on]) => (
          <p
            key={name}
            className="ft-mi"
            data-on={on ? "1" : undefined}
            style={{ alignItems: "flex-start", minHeight: 0, padding: "7px 8px" }}
          >
            <span style={{ display: "grid", gap: 1 }}>
              {name}
              <span className="ft-mut" style={{ fontSize: 11.5, lineHeight: "15px" }}>
                {text}
              </span>
            </span>
            {on ? <Ic n="check" s={14} /> : null}
          </p>
        ))}
      </div>
    </>
  );
}

// The details panel of one file, and a deleted file waiting in Kosz
function DetailsPicture() {
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 36, top: 30, width: 312 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <p className="ft-atabs" style={{ paddingTop: 8 }}>
            <span data-on="1">Szczegóły</span>
            <span>Aktywność</span>
          </p>
          <div className="ft-pad" style={{ display: "grid", gap: 14 }}>
            <p className="ft-c">
              <FileMark k="pdf" s={22} />
              <b>Umowa przedwstępna.pdf</b>
            </p>
            <div className="ft-kv">
              <span>Typ</span>
              <span>PDF</span>
              <span>Rozmiar</span>
              <span className="ft-num">1,2 MB</span>
              <span>Lokalizacja</span>
              <span>Mokotów 12/3 / Umowy</span>
              <span>Otwarto</span>
              <span>dziś</span>
              <span>Utworzył</span>
              <span className="ft-c">
                <Face who="anna" s={16} />
                Anna N. · 2 wrz
              </span>
              <span>Ostatnia zmiana</span>
              <span className="ft-c">
                <Face who="karolina" s={16} />
                Karolina M. · 12 paź
              </span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="ft-card ft-toast ft-abs"
        style={{ left: 236, top: 316, width: 276, alignItems: "center" }}
      >
        <Ic n="trash" s={18} className="ft-mut" />
        <p style={{ flex: 1, minWidth: 0 }}>
          <b>Stara wycena.xlsx</b>
          <small>W Koszu przez 30 dni</small>
        </p>
        <span className="ft-btn-a" data-k="s">
          Przywróć
        </span>
      </div>
    </>
  );
}

// The search: a file found by its name, with the place and the folder it is in
function SearchPicture() {
  const found: [FileKind, string, string][] = [
    ["pdf", "Umowa przedwstępna.pdf", "Kult Tech / Mokotów 12/3 / Umowy"],
    ["pdf", "Umowa pożyczki.pdf", "Kult Tech / Żoliborz 2/5 / Finansowanie"],
    ["word", "Umowa z ekipą - wzór.docx", "Przestrzeń / Wzory umów"],
    ["folder", "Umowy", "Kult Tech / Mokotów 12/3"],
  ];
  return (
    <div className="ft-card ft-menu ft-abs" style={{ left: 44, top: 52, width: 452 }}>
      <p className="ft-mi" style={{ minHeight: 40, fontSize: 14 }}>
        <Ic n="search" s={16} className="ft-mut" />
        umowa
        <span className="ft-faint">⌘K</span>
      </p>
      <p className="ft-menu-h" style={{ borderTop: "1px solid var(--bd2)", marginTop: 4 }}>
        Dokumenty
      </p>
      {found.map(([k, name, where], i) => (
        <p
          key={name}
          className="ft-mi"
          data-on={i === 0 ? "1" : undefined}
          style={{ minHeight: 0, padding: "8px" }}
        >
          <FileMark k={k} s={20} />
          <span style={{ display: "grid", gap: 1 }}>
            {name}
            <span className="ft-mut" style={{ fontSize: 11.5, lineHeight: "15px" }}>
              {where}
            </span>
          </span>
        </p>
      ))}
    </div>
  );
}

// An agreement attached to a source of money, and the same file in the flip's documents
function AgreementPicture() {
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 28, top: 34, width: 318 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <div className="ft-pad" style={{ display: "grid", gap: 12 }}>
            <p className="ft-c">
              <Face who="adam" s={24} />
              <b>Adam N.</b>
              <Pill t="brand" ic="trending-up">
                Udział w zysku
              </Pill>
            </p>
            <p className="ft-c ft-mut" style={{ fontSize: 12, fontWeight: 600 }}>
              Umowy
            </p>
            <p className="ft-in">
              <FileMark k="pdf" />
              Umowa inwestycyjna.pdf
            </p>
            <p>
              <Chip ic="upload">Załącz umowę</Chip>
            </p>
          </div>
        </div>
      </div>
      <div className="ft-card ft-abs" style={{ left: 190, top: 246, width: 322 }}>
        <div className="ft-app" data-flat="1" style={{ border: 0 }}>
          <p className="ft-atabs" style={{ paddingTop: 8 }}>
            <span data-on="1">
              <Ic n="file" s={14} />
              Dokumenty
            </span>
          </p>
          <Tr cols="minmax(0,1fr) 64px" on>
            <span className="ft-c">
              <FileMark k="pdf" />
              Umowa inwestycyjna.pdf
            </span>
            <span className="ft-mut ft-num">860 KB</span>
          </Tr>
          <Tr cols="minmax(0,1fr) 64px" last>
            <span className="ft-c">
              <FileMark k="folder" />
              Protokoły odbioru
            </span>
            <span />
          </Tr>
        </div>
      </div>
    </>
  );
}

export function DiskPage() {
  return (
    <Page>
      <HeroStack
        label="Dysk w Estats"
        title="Dokumenty każdego flipa w jednym Dysku."
        sub="Umowy, protokoły i rysunki trzymasz przy flipie, inwestycji i firmie. Plik otwierasz w przeglądarce i udostępniasz jednym kliknięciem."
        story={STORY}
      >
        <HeroPicture />
      </HeroStack>

      <Sec>
        <Head title="Co się zmienia, gdy dokumenty są przy flipie" />
        <Compare
          before={{
            title: "Bez Dysku w Estats",
            items: [
              "Umowy w mailach i na WhatsAppie",
              "Każdy ma własny układ folderów",
              "Inwestor prosi o każdy plik osobno",
              "Po roku nikt nie pamięta, gdzie jest protokół",
            ],
          }}
          after={{
            title: "Z Dyskiem w Estats",
            items: [
              "Dokumenty przy flipie, inwestycji i firmie",
              "Jeden układ folderów dla całego zespołu",
              "Inwestor sam widzi swoje dokumenty",
              "Wyszukiwarka znajduje plik po nazwie",
            ],
          }}
        />
      </Sec>

      <Sec>
        <Head
          title="Dysk ułożony tak jak Twoje flipy"
          sub="Nie budujesz drzewa folderów od zera. Dysk zna Twoje firmy, inwestycje i flipy."
        />
      </Sec>
      <Rows>
        <Row
          title="Miejsca zamiast luźnych folderów"
          text="Dysk układa dokumenty według firm, inwestycji i flipów. Te same pliki widzisz w zakładce Dokumenty flipa."
        >
          <PlacesPicture />
        </Row>
        <Row
          flip
          title="Udostępniasz komu trzeba"
          text="Plik albo folder udostępniasz osobie, zespołowi albo publicznym linkiem. Wybierasz poziom: pełna edycja, edycja albo tylko podgląd."
        >
          <SharePicture />
        </Row>
        <Row
          title="Nic nie ginie"
          text="Usunięty plik czeka w Koszu 30 dni. Przy każdym pliku widzisz autora, ostatnią zmianę i całą aktywność."
        >
          <DetailsPicture />
        </Row>
      </Rows>

      <Sec>
        <Banner
          title="Dokumenty powinny być tam, gdzie flip."
          text="Koniec z szukaniem umów w skrzynce mailowej."
        >
          <Fit w={813} h={440}>
            <DiskWindow side={false} />
          </Fit>
        </Banner>
      </Sec>

      <Sec>
        <Head
          label="Bez przekładania plików"
          title="Estats pilnuje porządku razem z Tobą"
          sub="Plik znajdujesz po nazwie. Umowa dodana w Finansowaniu sama pojawia się w Dokumentach."
        />
      </Sec>
      <Rows>
        <Row
          flip
          title="Szukasz po nazwie w całej firmie"
          text="Wyszukiwarka znajduje pliki i foldery po nazwie albo po osobie, która je dodała. Przy wyniku widzisz flipa i folder."
        >
          <SearchPicture />
        </Row>
        <Row
          title="Umowy z Finansowania są w Dokumentach"
          text="Umowę załączasz do źródła finansowania i od razu masz ją w Dokumentach flipa. Inwestor dodaje swoje dokumenty sam."
        >
          <AgreementPicture />
        </Row>
      </Rows>

      <Sec>
        <Head title="I wszystko, czego trzeba do porządku w dokumentach" />
        <Grid
          items={[
            {
              icon: "folder",
              title: "Foldery w folderach",
              text: "Zagnieżdżasz bez limitu poziomów.",
            },
            {
              icon: "eye",
              title: "Podgląd w przeglądarce",
              text: "PDF, Word, Excel, zdjęcia i wideo.",
            },
            {
              icon: "grid",
              title: "Lista i siatka",
              text: "Dwa widoki tych samych plików.",
            },
            {
              icon: "download",
              title: "Pobieranie paczką",
              text: "Do 500 dokumentów naraz w archiwum zip.",
            },
            {
              icon: "lock",
              title: "Uprawnienia",
              text: "Dostęp według ról albo tylko osoby z listy.",
            },
            {
              icon: "upload",
              title: "Przeciągnij i upuść",
              text: "Pliki i całe foldery. Do 25 MB na plik.",
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head title="Dysk to dopiero początek" />
        <Platform self="/funkcjonalnosci/dysk" />
      </Sec>

      <Security />
      <Faq label="FAQ" title="Pytania o Dysk w Estats" items={FAQ.dysk} />
      <Closing title="Koniec z szukaniem umów.">
        <DiskWindow side={false} />
      </Closing>
    </Page>
  );
}
