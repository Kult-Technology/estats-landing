import type { ReactNode } from "react";

import { FAQ } from "./faq";
import {
  Banner,
  Closing,
  Faq,
  Grid,
  Head,
  Hero,
  Page,
  Picker,
  Platform,
  Row,
  Rows,
  Sec,
  Security,
  Wide,
} from "./kit";
import { App, Chip, Face, Fit, Ic, Pill, Thumb, type IcName, type Who } from "./ui";
import { PEOPLE } from "./data";
import { Grow, Opt, Pop, Spin, Swap, Typed, View } from "./live";
import { useFlags, useInStory, useTyped, type Step } from "./story";

// /funkcjonalnosci/aktualnosci, built on clickup.com/features/forms: the hero, a head over three rows, the dark
// card, a head over two rows (ClickUp's AI rows, here what Estats does by itself), a grid of six, pills
// over one wide picture, the links to the rest of Estats, security, the questions and the closing card.
// Checked in the app (features/updates, features/media, 2026-11-30): a post is text up to 5 000 characters
// with photos (JPG, PNG, WEBP, 5 MB each, shrunk before sending, GPS removed), a kind - Ogólne, Remont,
// Transakcja - and for Remont a stage; @mentions notify the person mentioned and nothing else notifies;
// investors read Ogólne and Remont by default, never Transakcja, and never write; the flip's tab has views
// with counts, "Filtruj posty", "Szukaj w postach", "Nowy post" and a rail of stages and photos; Główna ›
// Aktualności gathers every post; a post's link opens only for those who can read the flip. No comments,
// reactions, video, scheduled posts, e-mail digests or PDF reports - none claimed.

type Kind = "Ogólne" | "Remont" | "Transakcja";
type Post = {
  who: Who;
  date: string;
  kind: Kind;
  stage?: string;
  text: string;
  photos?: (1 | 2 | 3 | 4 | 5)[];
  place?: string;
};

const POSTS: Post[] = [
  {
    who: "karolina",
    date: "30.11.2026, 09:41",
    kind: "Remont",
    stage: "Łazienka",
    text: "Glazura w łazience skończona, fugowanie jutro rano.",
    photos: [3, 4],
    place: "Mokotów 12/3",
  },
  {
    who: "jan",
    date: "27.11.2026, 16:05",
    kind: "Remont",
    stage: "Instalacje",
    text: "Elektryka i hydraulika odebrane. Pion w łazience wymieniony.",
    photos: [2],
    place: "Mokotów 12/3",
  },
  {
    who: "piotr",
    date: "24.11.2026, 11:20",
    kind: "Ogólne",
    text: "Wspólnota zgodziła się na wymianę drzwi wejściowych. Montaż w przyszłym tygodniu.",
    place: "Mokotów 12/3",
  },
];

const SALE_POST: Post = {
  who: "marta",
  date: "02.12.2026, 14:10",
  kind: "Transakcja",
  text: "Kupujący wpłacił zaliczkę. Umowa przedwstępna w piątek u notariusza.",
  place: "Mokotów 12/3",
};

const OTHER_POSTS: Post[] = [
  {
    who: "piotr",
    date: "29.11.2026, 12:30",
    kind: "Remont",
    stage: "Rozbiórka",
    text: "Wyburzenia skończone. Ściana działowa w kuchni zgodnie z projektem.",
    photos: [1],
    place: "Żoliborz 2/5",
  },
  {
    who: "anna",
    date: "28.11.2026, 10:15",
    kind: "Remont",
    stage: "Malowanie",
    text: "Ściany pomalowane, podłogi zabezpieczone. Jutro wchodzą stolarze.",
    photos: [4],
    place: "Wola 7/12",
  },
];

// The app's glyphs for the three kinds (features/updates/kinds.ts)
const KIND_ICON: Record<Kind, IcName> = {
  Ogólne: "info",
  Remont: "paint-roller",
  Transakcja: "file-signature",
};

function Photo({ n, w, h }: { n: 1 | 2 | 3 | 4 | 5; w: number; h: number }) {
  return (
    <img
      className="ft-photo"
      src={`/img/photos/apartment-${n}.jpg`}
      alt=""
      width={w}
      height={h}
      style={{ width: w, height: h }}
      loading="lazy"
      decoding="async"
    />
  );
}

function PostCard({ p, place, tag }: { p: Post; place?: boolean; tag?: boolean }) {
  return (
    <div className="ft-post">
      <p className="ft-c">
        <Face who={p.who} s={26} />
        <span style={{ display: "grid" }}>
          <b>{PEOPLE[p.who]}</b>
          <span className="ft-faint" style={{ fontSize: 11.5 }}>
            {place && p.place ? `${p.place} · ` : ""}
            {p.date}
          </span>
        </span>
        <span className="ft-c" style={{ marginLeft: "auto" }}>
          <Pill ic={KIND_ICON[p.kind]}>{p.kind}</Pill>
          {p.stage ? (
            <Pill t="brand" ic="flag">
              {p.stage}
            </Pill>
          ) : null}
          <Ic n="ellipsis" s={16} className="ft-faint" />
        </span>
      </p>
      <p className="ft-post-t">
        {p.text}
        {tag ? (
          <>
            {" "}
            <span className="ft-lmention">@Piotr Z.</span>
          </>
        ) : null}
      </p>
      {p.photos ? (
        <span className="ft-c" style={{ gap: 6 }}>
          {p.photos.map((n) => (
            <Photo
              key={n}
              n={n}
              w={p.photos!.length > 1 ? 150 : 210}
              h={p.photos!.length > 1 ? 100 : 130}
            />
          ))}
        </span>
      ) : null}
    </div>
  );
}

// `typing`: the words appear as they are typed (a hero's story, live.tsx)
function Composer({ text, typed }: { text: string; typed?: boolean }) {
  const story = useInStory();
  if (story) return <LiveComposer />;
  return (
    <div className="ft-post" data-k="c">
      <p className="ft-c">
        <Face who="anna" s={26} />
        <span className={typed ? undefined : "ft-faint"}>{text}</span>
      </p>
      <p className="ft-c" style={{ justifyContent: "space-between" }}>
        <span className="ft-c" style={{ gap: 6 }}>
          <Chip ic="mention" />
          <Chip ic="image" />
          <Chip ic="paint-roller">Remont</Chip>
          <Chip ic="flag">Łazienka</Chip>
        </span>
        <Chip ic="send" k="p" />
      </p>
    </div>
  );
}

const STAGE_DOT: [string, string][] = [
  ["Rozbiórka", "#16a34a"],
  ["Instalacje", "#16a34a"],
  ["Łazienka", "#0070f3"],
  ["Podłogi", "#a1a1aa"],
  ["Malowanie", "#a1a1aa"],
];

// The composer as the app has it (features/updates UpdateComposer): the placeholder of the kind, „@" opening
// the people, the kind and the stage chips, the send button lit once there is text
function LiveComposer() {
  const flags = useFlags();
  const text = useTyped("post");
  const at = useTyped("at");
  const general = flags("general");
  const lit = Boolean(text);
  return (
    <div className="ft-post" data-k="c">
      <p className="ft-c" data-pt="composer" style={{ position: "relative", flexWrap: "wrap" }}>
        <Face who="anna" s={26} />
        {text ? null : (
          <span className="ft-faint">
            {general ? "Napisz, co nowego przy flipie…" : "Napisz, co się dziś zrobiło…"}
          </span>
        )}
        <span>
          <Typed text={text} />
          {flags("tag") ? (
            <>
              {" "}
              <Swap v="t">
                <span className="ft-lmention">@Piotr Z.</span>
              </Swap>
            </>
          ) : null}
          {at ? ` ${at}` : null}
        </span>
        <Pop open={flags("mention")} w={200} top="calc(100% + 2px)" left={34}>
          {(["piotr", "karolina", "jan"] as Who[]).map((who) => (
            <Opt key={who} pt={`m-${who}`}>
              <Face who={who} />
              {PEOPLE[who]}
            </Opt>
          ))}
        </Pop>
      </p>
      <p className="ft-c" style={{ justifyContent: "space-between" }}>
        <span className="ft-c" style={{ gap: 6 }}>
          <Chip ic="mention" />
          <Chip ic="image" />
          <i style={{ width: 1, height: 18, background: "var(--bd)" }} />
          <Chip ic={general ? "info" : "paint-roller"}>{general ? "Ogólne" : "Remont"}</Chip>
          {general ? null : (
            <span style={{ position: "relative" }}>
              <Chip ic="flag" pt="stage">
                {flags("bath") ? (
                  <Swap v="b">
                    <span className="ft-c" style={{ gap: 6, color: "#0a0a0a" }}>
                      <i className="ft-ldot" style={{ background: "#0070f3" }} />
                      Łazienka
                    </span>
                  </Swap>
                ) : (
                  "Etap"
                )}
              </Chip>
              <Pop open={flags("stages")} w={180} up>
                <Opt>Bez etapu</Opt>
                {STAGE_DOT.map(([name, dot]) => (
                  <Opt key={name} pt={`stage-${name}`}>
                    <i className="ft-ldot" style={{ background: dot }} />
                    {name}
                  </Opt>
                ))}
              </Pop>
            </span>
          )}
        </span>
        <span
          className="ft-chip"
          data-pt="send"
          style={
            lit
              ? { borderColor: "var(--blue)", background: "var(--blue)", color: "#fff" }
              : { opacity: 0.45 }
          }
        >
          {flags("sending") ? <Spin s={13} /> : <Ic n="send" s={14} />}
        </span>
      </p>
    </div>
  );
}

// The hero's story, the app's own steps (features/updates, checked 2026-12-06). Anna writes that the grout is
// done; „@" opens the people and she tags Piotr; she picks the bathroom from „Etap" and sends, the send
// button lit since there is text. The post comes at the top of the feed with a short tint and the box
// clears. She looks at the general posts and back at all of them, where the story starts again. (The
// pointer keeps to the window's left 470px, which every screen that shows the window beside the words
// shows.)
const STORY: Step[] = [
  // the box is clicked past where the post will end
  { ms: 1100, at: "composer", x: 330 },
  { ms: 1700, type: ["post", "Fuga gotowa. Jutro silikon."] },
  { ms: 700, type: ["at", "@"], set: ["mention"] },
  { ms: 1100, at: "m-piotr", unset: ["mention"], set: ["tag"], clear: ["at"] },
  { ms: 1100, at: "stage", set: ["stages"] },
  { ms: 1000, at: "stage-Łazienka", unset: ["stages"], set: ["bath"] },
  { ms: 900, at: "send", set: ["sending"] },
  {
    ms: 1300,
    unset: ["tag", "bath", "sending"],
    clear: ["post"],
    set: ["posted", "tint"],
  },
  { ms: 1500, at: "view-Ogólne", set: ["general"], unset: ["tint"] },
  { ms: 1400, at: "view-Wszystkie", unset: ["general", "posted"] },
];

const WRITTEN: Post = {
  who: "anna",
  date: "01.12.2026, 10:12",
  kind: "Remont",
  stage: "Łazienka",
  text: "Fuga gotowa. Jutro silikon.",
  place: "Mokotów 12/3",
};

// The views of the flip's Aktualności, each with its count
function FeedViews({ on = "Wszystkie", sale }: { on?: string; sale?: boolean }) {
  const posted = useFlags()("posted");
  const views: [string, IcName, number][] = sale
    ? [
        ["Wszystkie", "message", 12],
        ["Transakcja", "file-signature", 1],
      ]
    : [
        ["Wszystkie", "message", 12],
        ["Ogólne", "info", 3],
        ["Remont", "paint-roller", 8],
        ["Transakcja", "file-signature", 1],
      ];
  return (
    <span className="ft-views">
      {views.map(([name, icon, count]) => (
        <span key={name} data-on={name === on ? "1" : undefined} data-pt={`view-${name}`}>
          <Ic n={icon} s={14} />
          {name}
          <span className="ft-faint">
            <Swap v={count + (posted && (name === "Wszystkie" || name === "Remont") ? 1 : 0)} />
          </span>
        </span>
      ))}
    </span>
  );
}

function FeedBar({ on, sale }: { on?: string; sale?: boolean }) {
  return (
    <div className="ft-bar">
      <FeedViews on={on} sale={sale} />
      <span className="ft-bar-r">
        <Chip ic="filter" />
        <Chip ic="search" />
        <Chip ic="plus" k="p">
          Nowy post
        </Chip>
      </span>
    </div>
  );
}

const STAGES: [string, number, boolean?][] = [
  ["Wszystkie", 8],
  ["Rozbiórka", 2],
  ["Instalacje", 2],
  ["Łazienka", 3, true],
  ["Bez etapu", 1],
];

function StageRail({ on = "Wszystkie" }: { on?: string }) {
  return (
    <div className="ft-rail">
      <p className="ft-menu-h">Filtruj po etapie</p>
      {STAGES.map(([name, count, now]) => (
        <p key={name} className="ft-mi" data-on={name === on ? "1" : undefined}>
          {name === "Wszystkie" || name === "Bez etapu" ? (
            <Ic n={name === "Wszystkie" ? "everything" : "flag"} s={14} className="ft-faint" />
          ) : (
            <Ic n="flag" s={14} />
          )}
          {name}
          {now ? <Pill t="brand">w toku</Pill> : null}
          <span className="ft-faint">{count}</span>
        </p>
      ))}
    </div>
  );
}

function Photos({ size = 62 }: { size?: number }) {
  const list: (1 | 2 | 3 | 4 | 5)[] = [3, 4, 2, 1, 3, 2, 4, 1, 2];
  return (
    <div className="ft-rail" style={{ borderTop: "1px solid var(--bd2)" }}>
      <p className="ft-menu-h">Zdjęcia z flipa</p>
      <div className="ft-photos">
        {list.map((n, i) => (
          <span key={i} style={{ position: "relative" }}>
            <Photo n={n} w={size} h={size} />
            {i === 8 ? <b className="ft-more">+7</b> : null}
          </span>
        ))}
      </div>
    </div>
  );
}

// The flip's Aktualności: views, the composer, the posts and the rail of stages and photos
function FeedWindow({ top = true }: { top?: boolean }) {
  const flags = useFlags();
  const general = flags("general");
  return (
    <App tab="updates" top={top}>
      <FeedBar on={general ? "Ogólne" : "Wszystkie"} />
      <div className="ft-body">
        <div className="ft-main ft-feed">
          <Composer text="Napisz, co się dziś zrobiło…" />
          {general ? (
            <View k="general">
              <PostCard p={POSTS[2]} />
            </View>
          ) : (
            <>
              {/* the new post shares the first post's place in the feed's grid, so while it is closed
                  the feed's gaps stay as they are */}
              <div style={{ display: "grid" }}>
                <Grow on={flags("posted")}>
                  <div
                    style={{ paddingBottom: 10 }}
                    className={flags("tint") ? "ft-ltint" : undefined}
                  >
                    <PostCard p={WRITTEN} tag />
                  </div>
                </Grow>
                <PostCard p={POSTS[0]} />
              </div>
              <PostCard p={POSTS[1]} />
            </>
          )}
        </div>
        <div style={{ flex: "none", width: 236, borderLeft: "1px solid var(--bd2)" }}>
          <StageRail />
          <Photos />
        </div>
      </div>
    </App>
  );
}

// Estats Inwestor › Aktualności: the general and renovation posts of the flips it funds, no composer
function InvestorWindow() {
  return (
    <App top={false}>
      <div className="ft-bar" style={{ paddingTop: 14, paddingBottom: 12 }}>
        <b className="ft-ph">Aktualności</b>
        <span className="ft-views">
          <span data-on="1">
            <Ic n="message" s={14} />
            Wszystkie
          </span>
          <span>
            <Ic n="info" s={14} />
            Ogólne
          </span>
          <span>
            <Ic n="paint-roller" s={14} />
            Remont
          </span>
        </span>
        <span className="ft-bar-r">
          <Chip ic="filter">Miejsce</Chip>
        </span>
      </div>
      <div className="ft-feed">
        {POSTS.slice(0, 2).map((p) => (
          <PostCard key={p.date} p={p} place />
        ))}
      </div>
    </App>
  );
}

// The Transakcja view: the sale's posts and the rail of the reservation
function SaleWindow() {
  const facts: [string, ReactNode][] = [
    ["Kupujący", "Tomasz K."],
    ["Rezerwacja od", "2 gru"],
    ["Najbliższy termin", <Pill t="warning">Umowa przedwstępna · 4 gru</Pill>],
    ["Akt notarialny", "18 gru"],
  ];
  return (
    <App tab="updates" top={false}>
      <FeedBar on="Transakcja" />
      <div className="ft-body">
        <div className="ft-main ft-feed">
          <Composer text="Napisz, co nowego w transakcji…" />
          <PostCard p={SALE_POST} />
        </div>
        <div
          className="ft-rail"
          style={{ flex: "none", width: 236, borderLeft: "1px solid var(--bd2)" }}
        >
          <p className="ft-menu-h">Rezerwacja</p>
          {facts.map(([k, v]) => (
            <div key={k} style={{ display: "grid", gap: 3, padding: "6px 8px" }}>
              <span className="ft-faint" style={{ fontSize: 11.5 }}>
                {k}
              </span>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </App>
  );
}

// Główna › Aktualności as the app draws it (features/updates PostsPage, FeedPosts): Główna's pages on
// the left; the composer open on its strip, „Miejsce" first; the band's Miejsce, Autor, Typ and Sortuj;
// then every post the reader may read, the newest first, each naming its flip, kind and stage
const HOME_FEED: (Post & { when: string })[] = [
  { ...POSTS[0], when: "dziś, 09:41" },
  { ...OTHER_POSTS[0], when: "wczoraj, 12:30" },
  { ...OTHER_POSTS[1], when: "28 lis, 10:15" },
];

const THUMB: Record<string, 1 | 2 | 3 | 4 | 5> = {
  "Mokotów 12/3": 5,
  "Żoliborz 2/5": 2,
  "Wola 7/12": 1,
};

function HomeRow({ p }: { p: Post & { when: string } }) {
  return (
    <article className="ft-hf">
      <Face who={p.who} s={32} />
      <div style={{ display: "grid", gap: 6, minWidth: 0 }}>
        <p className="ft-c ft-hf-h">
          <b>{PEOPLE[p.who]}</b>
          <span className="ft-c" style={{ gap: 5 }}>
            <Thumb n={THUMB[p.place ?? ""] ?? 5} s={16} />
            {p.place}
          </span>
          <span className="ft-c ft-mut" style={{ gap: 4 }}>
            <Ic n={KIND_ICON[p.kind]} s={13} />
            {p.kind}
          </span>
          {p.stage ? <span className="ft-mut">{p.stage}</span> : null}
          <span className="ft-faint">{p.when}</span>
        </p>
        <p className="ft-post-t">{p.text}</p>
        {p.photos ? (
          <span className="ft-c" style={{ gap: 6 }}>
            {p.photos.map((n) => (
              <Photo key={n} n={n} w={124} h={84} />
            ))}
          </span>
        ) : null}
      </div>
    </article>
  );
}

function HomeWindow() {
  const pages: [IcName, string, string?, boolean?][] = [
    ["inbox", "Powiadomienia", "3"],
    ["message", "Aktualności", undefined, true],
    ["my-tasks", "Moje zadania"],
    ["user", "Przypisane do mnie"],
    ["date-due", "Dziś i po terminie"],
    ["everything", "Wszystkie zadania"],
  ];
  return (
    <App>
      <div className="ft-body">
        <div className="ft-side">
          <p className="ft-side-t">Główna</p>
          {pages.map(([icon, name, count, on], i) => (
            <p
              key={name}
              className="ft-mi"
              data-on={on ? "1" : undefined}
              data-d={i > 2 ? "1" : undefined}
            >
              <Ic n={icon} s={15} />
              {name}
              {count ? <span className="ft-faint">{count}</span> : null}
            </p>
          ))}
        </div>
        <div className="ft-main">
          <div className="ft-bar" style={{ paddingTop: 14, paddingBottom: 12 }}>
            <b className="ft-ph">Aktualności</b>
          </div>
          <div className="ft-hp">
            <div className="ft-post" data-k="c">
              <p className="ft-c">
                <span className="ft-mut">Miejsce:</span>
                <Chip ic="rail-flips">Wybierz miejsce</Chip>
              </p>
              <p className="ft-c">
                <Face who="anna" s={26} />
                <span className="ft-faint">Napisz, co się dziś zrobiło…</span>
              </p>
              <p className="ft-c" style={{ justifyContent: "space-between" }}>
                <span className="ft-c" style={{ gap: 6 }}>
                  <Chip ic="mention" />
                  <Chip ic="image" />
                  <Chip ic="paint-roller">Remont</Chip>
                </span>
                <Chip ic="send" k="p" />
              </p>
            </div>
            <div className="ft-c" style={{ gap: 6, padding: "14px 0 6px" }}>
              <Chip ic="rail-flips">Miejsce</Chip>
              <Chip ic="mention">Autor</Chip>
              <Chip ic="layers">Typ</Chip>
              <span className="ft-c" style={{ marginLeft: "auto", gap: 4 }}>
                <span className="ft-faint">Sortuj:</span>
                <b style={{ fontWeight: 500 }}>Najnowsze</b>
                <Ic n="chevron-down" s={14} className="ft-faint" />
              </span>
            </div>
            {HOME_FEED.map((p) => (
              <HomeRow key={p.date} p={p} />
            ))}
          </div>
        </div>
      </div>
    </App>
  );
}

// ---------- the rows ----------

function ComposerPicture() {
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 40, top: 46, width: 460, padding: 4 }}>
        <div className="ft-post" data-k="c" style={{ border: 0 }}>
          <p className="ft-c">
            <Face who="karolina" s={26} />
            <span>Glazura w łazience skończona, fugowanie jutro rano.</span>
          </p>
          <span className="ft-c" style={{ gap: 6 }}>
            <Photo n={3} w={92} h={70} />
            <Photo n={4} w={92} h={70} />
            <span className="ft-drop">
              <Ic n="image" s={18} />
            </span>
          </span>
          <p className="ft-c" style={{ justifyContent: "space-between" }}>
            <span className="ft-c" style={{ gap: 6 }}>
              <Chip ic="mention" />
              <Chip ic="image" />
              <Chip ic="paint-roller">Remont</Chip>
              <Chip ic="flag">Łazienka</Chip>
            </span>
            <Chip ic="send" k="p" />
          </p>
        </div>
      </div>
      <div className="ft-card ft-abs ft-dropzone" style={{ left: 40, top: 262, width: 460 }}>
        <Ic n="upload" s={18} />
        Upuść zdjęcia tutaj, aby je dodać
      </div>
    </>
  );
}

function StagesPicture() {
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 40, top: 40, width: 236, overflow: "hidden" }}>
        <StageRail on="Łazienka" />
      </div>
      <div
        className="ft-card ft-abs"
        style={{ left: 200, top: 120, width: 300, overflow: "hidden" }}
      >
        <div className="ft-feed" style={{ padding: 10 }}>
          <div className="ft-post">
            <p className="ft-c">
              <Face who="karolina" s={22} />
              <b>Karolina M.</b>
              <span style={{ marginLeft: "auto" }}>
                <Pill t="brand" ic="flag">
                  Łazienka
                </Pill>
              </span>
            </p>
            <p className="ft-post-t">Płytki na ścianach położone.</p>
            <Photo n={3} w={180} h={110} />
          </div>
        </div>
      </div>
    </>
  );
}

function KindsPicture() {
  const kinds: Kind[] = ["Ogólne", "Remont", "Transakcja"];
  return (
    <>
      <div className="ft-app ft-abs" style={{ left: 16, top: 40, width: 508 }}>
        <div className="ft-bar">
          <FeedViews on="Remont" />
        </div>
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 170, top: 120, width: 220 }}>
        <p className="ft-menu-h">Typ posta</p>
        {kinds.map((k) => (
          <p key={k} className="ft-mi" data-on={k === "Remont" ? "1" : undefined}>
            <Ic n={KIND_ICON[k]} s={15} />
            {k}
            {k === "Remont" ? <Ic n="check" s={14} /> : null}
          </p>
        ))}
      </div>
    </>
  );
}

function PhotosPicture() {
  return (
    <div className="ft-card ft-abs" style={{ left: 70, top: 40, width: 400, overflow: "hidden" }}>
      <Photos size={100} />
    </div>
  );
}

function MentionPicture() {
  return (
    <>
      <div className="ft-card ft-abs" style={{ left: 40, top: 40, width: 440, padding: 4 }}>
        <div className="ft-post" data-k="c" style={{ border: 0 }}>
          <p className="ft-c" style={{ flexWrap: "wrap" }}>
            <Face who="karolina" s={26} />
            <span>
              Fugi do wyboru na jutro. <b className="ft-at">@Piotr</b>
            </span>
          </p>
        </div>
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 190, top: 110, width: 220 }}>
        <p className="ft-menu-h">Wspomnij osobę</p>
        <p className="ft-mi" data-on="1">
          <Face who="piotr" />
          Piotr Z.
        </p>
        <p className="ft-mi">
          <Face who="pawel" />
          Paweł K.
        </p>
      </div>
      <div className="ft-card ft-toast ft-abs" style={{ left: 120, top: 262, width: 340 }}>
        <Face who="karolina" s={28} />
        <p>
          <b>Karolina M.</b> wspomniała o Tobie w poście
          <small>Mokotów 12/3 · teraz</small>
        </p>
      </div>
    </>
  );
}

// The closing card's picture: the feed as Główna shows it
function ClosingPicture() {
  return (
    <App tab="updates">
      <FeedBar />
      <div className="ft-body">
        <div className="ft-main ft-feed">
          <Composer text="Napisz, co się dziś zrobiło…" />
          <PostCard p={POSTS[0]} />
        </div>
        <div style={{ flex: "none", width: 236, borderLeft: "1px solid var(--bd2)" }}>
          <StageRail />
        </div>
      </div>
    </App>
  );
}

export function UpdatesPage() {
  return (
    <Page>
      <Hero
        label="Aktualności w Estats"
        height={560}
        title="Remont widać, nawet gdy Cię tam nie ma."
        sub="Krótką aktualność z remontu przypinasz do etapu. Zespół i inwestor widzą postęp bez dzwonienia do Ciebie."
        story={STORY}
      >
        <FeedWindow />
      </Hero>

      <Sec>
        <Head title="Relacja z remontu, zanim ktoś o nią zapyta" />
      </Sec>
      <Rows>
        <Row
          title="Zdjęcia prosto z remontu"
          text="Piszesz, co się dziś zrobiło. Zdjęcia przeciągasz prosto do aktualności albo wybierasz z komputera."
        >
          <ComposerPicture />
        </Row>
        <Row
          flip
          title="Każda aktualność przy swoim etapie"
          text="Aktualność z remontu przypinasz do etapu. Potem jednym kliknięciem widzisz całą historię łazienki albo kuchni."
        >
          <StagesPicture />
        </Row>
        <Row
          title="Trzy rodzaje aktualności"
          text="Rodzaje to Ogólne, Remont i Transakcja. O transakcji czyta tylko zespół, nigdy inwestor."
        >
          <KindsPicture />
        </Row>
      </Rows>

      <Sec>
        <Head
          label="Strona główna"
          title="Aktualności ze wszystkich flipów na jednej stronie"
          sub="Na stronie głównej widzisz, co się dzieje na każdym remoncie. Nową aktualność dodajesz stąd i wybierasz, do którego flipa trafi."
        />
        <Wide height={610}>
          <div className="ft-abs" style={{ left: 40, top: 40, width: 1000 }}>
            <HomeWindow />
          </div>
        </Wide>
      </Sec>

      <Sec>
        <Banner
          title="Inwestor widzi postęp bez jednego telefonu."
          text="Aktualności ogólne i z remontu czyta w Estats Inwestor razem ze zdjęciami."
        >
          <Fit w={813} h={440}>
            <InvestorWindow />
          </Fit>
        </Banner>
      </Sec>

      <Sec>
        <Head title="Estats dba o resztę" />
      </Sec>
      <Rows>
        <Row
          title="Zdjęcia bez danych o lokalizacji"
          text="Estats usuwa z każdego zdjęcia dane GPS. Nikt nie odczyta z nich adresu mieszkania. Duże zdjęcia zmniejszają się przed wysłaniem."
        >
          <PhotosPicture />
        </Row>
        <Row
          flip
          title="Wzmianka trafia do właściwej osoby"
          text="Wpisujesz @ i wybierasz osobę z zespołu. Ona dostaje powiadomienie o wzmiance. Nikogo innego nowa aktualność nie powiadamia."
        >
          <MentionPicture />
        </Row>
      </Rows>

      <Sec>
        <Head title="Wszystko, czego trzeba do relacji z remontu" />
        <Grid
          items={[
            {
              icon: "filter",
              title: "Filtry",
              text: "Filtrujesz po typie, etapie, autorze i dacie albo zostawiasz tylko aktualności ze zdjęciami.",
            },
            {
              icon: "search",
              title: "Wyszukiwarka",
              text: "Aktualność znajdziesz po słowie z jej treści.",
            },
            {
              icon: "pin",
              title: "Domyślny widok",
              text: "Wybierasz, na którym widoku otwierają się Twoje Aktualności.",
            },
            {
              icon: "link",
              title: "Link do aktualności",
              text: "Otworzy ją każdy, kto ma dostęp do flipa.",
            },
            {
              icon: "pencil",
              title: "Edycja i przenoszenie",
              text: "Treść poprawisz w miejscu. Całość przeniesiesz do innego typu.",
            },
            {
              icon: "image",
              title: "Zdjęcia z flipa",
              text: "Zdjęcia ze wszystkich aktualności flipa masz obok listy.",
            },
          ]}
        />
      </Sec>

      <Sec>
        <Head
          label="Dla każdego w zespole"
          title="Każdy czyta to, czego potrzebuje"
          sub="Te same Aktualności wyglądają inaczej dla zespołu, inwestora i sprzedaży."
        />
        <Picker
          tabs={[
            { name: "Zespół", icon: "users", media: <FeedWindow top={false} /> },
            { name: "Inwestor", icon: "investor", media: <InvestorWindow /> },
            { name: "Sprzedaż", icon: "tag", media: <SaleWindow /> },
          ]}
        />
      </Sec>

      <Sec>
        <Head title="Aktualności to dopiero początek" />
        <Platform self="/funkcjonalnosci/aktualnosci" />
      </Sec>

      <Security />
      <Faq label="FAQ" title="Pytania o aktualności w Estats" items={FAQ.aktualnosci} />
      <Closing title="Każda aktualność z remontu na swoim miejscu.">
        <ClosingPicture />
      </Closing>
    </Page>
  );
}
