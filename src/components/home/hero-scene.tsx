import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

import { nb } from "../../lib/text";
import { prefersReducedMotion } from "../../lib/ui";
import { IconCursor } from "../icons";
import { WorkspaceChip } from "../workspace-chip";
import { Glyph, type HeroGlyphName } from "./hero-glyphs";

// The hero's app window, told the way ClickUp's hero tells its own (measured on clickup.com 2026-12-01): one
// story of about forty seconds in which the people of a flip team work in the window at once, each named by
// a pointer, while Aktualności fills on the right. Values pop when they change, a new row is drawn first as
// what is being made and then wiped in, cards are lifted and carried between columns, the view slides with a
// blur, and at the end the window fades and starts again.
//
// Only what the app does (checked in estats frontend 2026-12-01): flip statuses Planowane, Aktywne,
// Wstrzymane, Zarezerwowane, Zadatkowane, Sprzedane (features/flips/flip.ts) with the app's colours; a stage's
// progress is its ticked podetapy; an invoice from KSeF waits in Do przypisania with Estats' proposal in a
// dashed slot and is taken with „Przyjmij" (features/ksef); the Sprzedaż tab shows Scenariusze before the deed
// and Akt notarialny after it, and „Kto ile dostanie" with Zwrot kapitału, Zysk, Do wypłaty and Rozliczone
// (features/sales); Aktualności posts are Ogólne, Remont (with a stage) or Transakcja, @mentions notify, and
// investors read but never write (features/updates).
//
// The scene is a pure function of the story's time: every state is read off `t` against the moments in T, so a
// tab picked by hand jumps straight to its part, and the clock only has to say when the next moment comes.

type Person = "mateusz" | "piotr" | "marta" | "karolina" | "anna" | "jan" | "pawel";

const FACE: Record<Person, string> = {
  mateusz: "/img/avatars/adam.jpg",
  piotr: "/img/avatars/piotr.jpg",
  marta: "/img/avatars/marta.jpg",
  karolina: "/img/avatars/karolina.jpg",
  anna: "/img/avatars/anna.jpg",
  jan: "/img/avatars/jan.jpg",
  pawel: "/img/avatars/pawel.jpg",
};

const NAME: Record<Person, string> = {
  mateusz: "Mateusz",
  piotr: "Piotr",
  marta: "Marta",
  karolina: "Karolina",
  anna: "Anna W.",
  jan: "Jan",
  pawel: "Paweł",
};

// ---------- the story's moments, in ms ----------

const T = {
  // Lista
  post1: 450,
  piotrIn: 1500,
  mok70: 2200,
  piotrOut: 3200,
  post2: 3500,
  martaIn: 4300,
  ursLift: 4800,
  ursMove: 5100,
  ursDrop: 5800,
  martaOut: 6200,
  mateuszIn: 6400,
  addClick: 7000,
  m45Make: 7200,
  m45Fill: 8100,
  post3: 8700,
  mateuszOut: 9300,
  toBoard: 10300,
  // Tablica
  post4: 11000,
  wolIn: 11700,
  wolLift: 12200,
  wolMove: 12500,
  wolDrop: 13200,
  mateusz2Out: 13600,
  post5: 13800,
  piotr2In: 14300,
  mok80: 14900,
  piotr2Out: 15600,
  post6: 15800,
  marta2In: 16400,
  ursLift2: 16800,
  ursMove2: 17100,
  ursDrop2: 17800,
  marta2Out: 18200,
  karoCard: 18400,
  openMok: 19000,
  toInv: 19300,
  // Mokotów 12/3 › Faktury
  ksefIn: 20400,
  ksefFill: 21200,
  karoA: 22000,
  acceptA: 22700,
  karoB: 23800,
  acceptB: 24500,
  karoOut: 25100,
  post7: 25400,
  post8: 26500,
  karoLink: 27200,
  openUrs: 27800,
  toSale: 28100,
  // Ursynów 8/12 › Sprzedaż
  marta3In: 28900,
  sold: 29600,
  deed: 29900,
  payStatus: 30400,
  marta3Out: 30700,
  karoPay: 31200,
  paid: 31900,
  karoPayOut: 32500,
  typeStart: 32800,
  typeEnd: 34200,
  post9: 34500,
  // The next day's list waits off to the right and the day's posts start to go
  outro: 36300,
};

export const LOOP = 37000;

// The window never goes blank between two loops: its frame stays, the last view slides away as any view does,
// the list comes in from the right and the old posts fade as the first new one comes. For JUMP after the wrap
// what lies inside the views goes back to its start without moving; for WRAP_IN the last view leaves left.
const JUMP = 300;
const WRAP_IN = 800;

// Where each part of the story begins, for the tabs picked by hand
const PHASES = { list: 0, board: T.toBoard, inv: T.toInv, sale: T.toSale };

// The still picture shown under reduced motion: each part at its end
const STILLS = { list: 9800, board: 18300, inv: 26900, sale: 36000 };

const TYPED = "@Anna W. wypłata za Ursynów 8/12 przelana.";
const TYPE_STEP = (T.typeEnd - T.typeStart) / TYPED.length;

// Every moment the picture changes at: the story's, the ends of the short effects, each typed letter
const BEATS = (() => {
  const set = new Set<number>([JUMP, WRAP_IN]);
  for (const v of Object.values(T)) {
    set.add(v);
    set.add(v + 650);
  }
  for (let i = 1; i <= TYPED.length; i++) set.add(Math.round(T.typeStart + i * TYPE_STEP));
  return [...set].filter((v) => v > 0 && v < LOOP).sort((a, b) => a - b);
})();

// ---------- the clock ----------

// wrap: the story came round by itself (not picked by a tab); loop: how many times it has
type Story = { t: number; wrap: boolean; loop: number };

// Moves the story from moment to moment while the window is on screen and the page is shown; it stands
// still otherwise and under reduced motion, where the tabs alone move it
function useStory(stageRef: RefObject<HTMLElement | null>) {
  const [story, setStory] = useState<Story>({ t: 0, wrap: false, loop: 0 });
  const clock = useRef({
    t: 0,
    anchor: 0,
    timer: 0 as ReturnType<typeof setTimeout> | 0,
    running: false,
    onScreen: false,
    reduced: false,
  });

  const schedule = useCallback(() => {
    const c = clock.current;
    if (c.timer) clearTimeout(c.timer);
    if (!c.running) return;
    const now = performance.now() - c.anchor;
    const next = BEATS.find((b) => b > now + 1) ?? LOOP;
    c.timer = setTimeout(
      () => {
        let t = next;
        const round = t >= LOOP;
        if (round) {
          t = 0;
          c.anchor = performance.now();
        }
        c.t = t;
        setStory((s) =>
          round ? { t, wrap: true, loop: s.loop + 1 } : { t, wrap: s.wrap, loop: s.loop },
        );
        schedule();
      },
      Math.max(0, next - now),
    );
  }, []);

  const sync = useCallback(() => {
    const c = clock.current;
    const go = c.onScreen && document.visibilityState === "visible" && !c.reduced;
    if (go && !c.running) {
      c.running = true;
      c.anchor = performance.now() - c.t;
      schedule();
    } else if (!go && c.running) {
      c.running = false;
      c.t = performance.now() - c.anchor;
      if (c.timer) clearTimeout(c.timer);
    }
  }, [schedule]);

  useEffect(() => {
    const c = clock.current;
    c.reduced = prefersReducedMotion();
    if (c.reduced) {
      c.t = STILLS.list;
      setStory({ t: STILLS.list, wrap: false, loop: 0 });
      return;
    }
    const stage = stageRef.current;
    let observer: IntersectionObserver | undefined;
    if (stage && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        c.onScreen = entries.some((e) => e.isIntersecting);
        sync();
      });
      observer.observe(stage);
    } else {
      c.onScreen = true;
      sync();
    }
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      c.running = false;
      if (c.timer) clearTimeout(c.timer);
    };
  }, [stageRef, sync]);

  const seek = useCallback(
    (part: keyof typeof PHASES) => {
      const c = clock.current;
      const t = c.reduced ? STILLS[part] : PHASES[part];
      c.t = t;
      c.anchor = performance.now() - t;
      setStory((s) => ({ t, wrap: false, loop: s.loop }));
      if (c.running) schedule();
    },
    [schedule],
  );

  return [story, seek] as const;
}

// ---------- the flips ----------

type FlipId = "mok" | "urs" | "zol" | "wol" | "m45" | "sro";
type Status = "ACTIVE" | "RESERVED" | "DEPOSIT" | "PLANNED" | "ON_HOLD" | "SOLD";
type StageName = "Zakup" | "Remont" | "Sprzedaż";

const STATUS: Record<Status, { label: string; color: string }> = {
  ACTIVE: { label: "Aktywne", color: "#b45309" },
  RESERVED: { label: "Zarezerwowane", color: "#7c3aed" },
  DEPOSIT: { label: "Zadatkowane", color: "#5b21b6" },
  PLANNED: { label: "Planowane", color: "#71717a" },
  ON_HOLD: { label: "Wstrzymane", color: "#dc2626" },
  SOLD: { label: "Sprzedane", color: "#16a34a" },
};

const STAGE_COLOR: Record<StageName, string> = {
  Zakup: "#3b82f6",
  Remont: "#14b8a6",
  Sprzedaż: "#0a3fb0",
};

const FLIP: Record<
  FlipId,
  { name: string; area: string; who: Person; stage: StageName; spent: string; budget: string }
> = {
  mok: {
    name: "Mokotów 12/3",
    area: "48,5 m²",
    who: "piotr",
    stage: "Remont",
    spent: "100 500",
    budget: "140 000",
  },
  urs: {
    name: "Ursynów 8/12",
    area: "62 m²",
    who: "marta",
    stage: "Sprzedaż",
    spent: "96 650",
    budget: "91 500",
  },
  zol: {
    name: "Żoliborz 2/5",
    area: "54 m²",
    who: "jan",
    stage: "Remont",
    spent: "58 700",
    budget: "142 000",
  },
  wol: {
    name: "Wola 3/21",
    area: "66 m²",
    who: "mateusz",
    stage: "Zakup",
    spent: "0",
    budget: "117 000",
  },
  m45: {
    name: "Mokotów 45/8",
    area: "37 m²",
    who: "mateusz",
    stage: "Zakup",
    spent: "0",
    budget: "105 000",
  },
  sro: {
    name: "Śródmieście 27/6",
    area: "41 m²",
    who: "pawel",
    stage: "Remont",
    spent: "31 200",
    budget: "126 000",
  },
};

// ---------- geometry of the 1080 by 680 frame ----------

// The main card's body (under its two header rows) and the side card, in the frame's own pixels
const BODY = { x: 69, y: 139, w: 633 };
const SIDE = { x: 712, y: 61, w: 359, h: 610 };

const LIST = { top: 36, head: 36, row: 44, gap: 10 };
const BOARD = { pad: 12, col: 146, step: 153, top: 48, card: 84, cardStep: 92 };
const INV = { top: 84, head: 36, row: 48, gap: 10 };

type Group<Id extends string> = { key: Status | "WAIT" | "FILED"; ids: Id[] };

// Rows under their group heads, top to bottom; an empty group draws no head
function stack<Id extends string>(
  groups: Group<Id>[],
  m: { top: number; head: number; row: number; gap: number },
) {
  const rows = {} as Record<Id, number>;
  const heads: Partial<Record<Group<Id>["key"], number>> = {};
  let y = m.top;
  let first = true;
  for (const g of groups) {
    if (!g.ids.length) continue;
    if (!first) y += m.gap;
    first = false;
    heads[g.key] = y;
    y += m.head;
    for (const id of g.ids) {
      rows[id] = y;
      y += m.row;
    }
  }
  return { rows, heads, end: y };
}

// ---------- the pointers of the people at work ----------

type Actor = "mateusz" | "piotr" | "marta" | "karolina";

const ACTOR_COLOR: Record<Actor, string> = {
  mateusz: "#2563eb",
  piotr: "#0d9488",
  marta: "#c026d3",
  karolina: "#ea580c",
};

type Point = { x: number; y: number } | null;

// ---------- the scene ----------

type Part = "list" | "board" | "inv" | "sale";

export function HeroScene({ stageRef }: { stageRef: RefObject<HTMLDivElement | null> }) {
  const [{ t, wrap, loop }, seek] = useStory(stageRef);
  const at = (k: keyof typeof T) => t >= T[k];
  const within = (from: keyof typeof T, to: keyof typeof T) => t >= T[from] && t < T[to];

  const part: Part = at("toSale") ? "sale" : at("toInv") ? "inv" : at("toBoard") ? "board" : "list";
  const order: Part[] = ["list", "board", "inv", "sale"];
  const outro = at("outro");
  const rewinding = wrap && t < WRAP_IN;
  const layer = (p: Part) => {
    if (p === "list" && outro) return "next";
    if (p === "sale" && rewinding) return "past";
    const d = order.indexOf(p) - order.indexOf(part);
    return d === 0 ? "on" : d < 0 ? "past" : "next";
  };
  const flipsHead = part === "list" || part === "board" ? "on" : outro ? "next" : "past";
  const jump = wrap && t < JUMP;
  // While the sale view leaves after the story comes round, it keeps showing how the day ended
  const ts = rewinding ? LOOP - 1 : t;
  const atS = (k: keyof typeof T) => ts >= T[k];
  const withinS = (from: keyof typeof T, to: keyof typeof T) => ts >= T[from] && ts < T[to];

  // ----- the flips over time -----
  const statusOf = (id: FlipId): Status => {
    if (id === "urs")
      return at("sold")
        ? "SOLD"
        : at("ursMove2")
          ? "DEPOSIT"
          : at("ursMove")
            ? "RESERVED"
            : "ACTIVE";
    if (id === "wol") return at("wolMove") ? "ACTIVE" : "PLANNED";
    if (id === "m45") return "PLANNED";
    if (id === "sro") return "ON_HOLD";
    return "ACTIVE";
  };
  const pct: Record<FlipId, number> = {
    mok: at("mok80") ? 80 : at("mok70") ? 70 : 60,
    urs: 80,
    zol: 20,
    wol: 90,
    m45: 0,
    sro: 30,
  };
  const hasM45 = at("m45Make");

  // List: Aktywne, then the sale's two holds, Planowane and Wstrzymane, in the order the flips joined
  const listIds: FlipId[] = [
    "mok",
    "urs",
    "zol",
    "wol",
    ...(hasM45 ? (["m45"] as FlipId[]) : []),
    "sro",
  ];
  const listGroups: Group<FlipId>[] = (
    ["ACTIVE", "RESERVED", "DEPOSIT", "PLANNED", "ON_HOLD"] as Status[]
  ).map((key) => ({ key, ids: listIds.filter((id) => statusOf(id) === key) }));
  const list = stack(listGroups, LIST);

  // Board: four columns; a card carried over joins the end of its new column
  const boardCols: Status[] = ["PLANNED", "ACTIVE", "RESERVED", "DEPOSIT"];
  const boardOrder: FlipId[] = ["m45", "wol", "mok", "zol", "urs"];
  const columnOf = (s: Status) => {
    const ids = boardOrder.filter((id) => statusOf(id) === s);
    // Wola was planned before Mokotów 45/8 was added and goes to the end of Aktywne once bought
    if (s === "PLANNED") return ids.sort((a) => (a === "wol" ? -1 : 1));
    if (s === "ACTIVE") return ids.sort((a, b) => (a === "wol" ? 1 : b === "wol" ? -1 : 0));
    return ids;
  };
  const board = boardCols.map((s) => ({ s, ids: columnOf(s) }));
  const cardAt = (id: FlipId) => {
    const c = board.findIndex((col) => col.ids.includes(id));
    const j = c < 0 ? 0 : board[c].ids.indexOf(id);
    return { x: BOARD.pad + Math.max(c, 0) * BOARD.step + 6, y: BOARD.top + j * BOARD.cardStep };
  };

  // Faktury of Mokotów 12/3: what waits, and what is filed, the newest on top
  type InvId = "a" | "b" | "e" | "h" | "c";
  const waiting: InvId[] = [
    ...(at("acceptA") ? [] : (["a"] as InvId[])),
    ...(at("ksefIn") && !at("acceptB") ? (["b"] as InvId[]) : []),
  ];
  const filed: InvId[] = [
    ...(at("acceptB") ? (["b"] as InvId[]) : []),
    ...(at("acceptA") ? (["a"] as InvId[]) : []),
    "e",
    "h",
    "c",
  ];
  const inv = stack<InvId>(
    [
      { key: "WAIT", ids: waiting },
      { key: "FILED", ids: filed },
    ],
    INV,
  );
  const proposals = waiting.length;

  // ----- the pointers -----
  const listRow = (id: FlipId) => BODY.y + (list.rows[id] ?? 0);
  const card = (id: FlipId) => {
    const p = cardAt(id);
    return { x: BODY.x + p.x, y: BODY.y + p.y };
  };
  const pointer: Record<Actor, Point> = {
    piotr: within("piotrIn", "piotrOut")
      ? { x: BODY.x + 430, y: listRow("mok") + 30 }
      : within("piotr2In", "piotr2Out")
        ? { x: card("mok").x + 112, y: card("mok").y + 62 }
        : null,
    marta: within("martaIn", "martaOut")
      ? { x: BODY.x + 150, y: listRow("urs") + 28 }
      : within("marta2In", "marta2Out")
        ? { x: card("urs").x + 90, y: card("urs").y + 30 }
        : within("marta3In", "marta3Out")
          ? { x: BODY.x + 560, y: BODY.y + 30 }
          : null,
    mateusz: within("mateuszIn", "m45Make")
      ? { x: BODY.x + 596, y: 82 }
      : within("m45Make", "mateuszOut")
        ? { x: BODY.x + 168, y: BODY.y + (list.rows.m45 ?? 0) + 30 }
        : within("wolIn", "mateusz2Out")
          ? { x: card("wol").x + 90, y: card("wol").y + 30 }
          : within("typeStart", "post9")
            ? { x: SIDE.x + 250, y: SIDE.y + SIDE.h - 62 }
            : null,
    karolina: within("karoCard", "toInv")
      ? { x: card("mok").x + 70, y: card("mok").y + 24 }
      : within("karoA", "acceptA")
        ? { x: BODY.x + 486, y: BODY.y + (inv.rows.a ?? 0) + 30 }
        : within("acceptA", "karoB")
          ? { x: BODY.x + 486, y: BODY.y + INV.top + INV.head + 30 }
          : within("karoB", "karoOut")
            ? { x: BODY.x + 486, y: BODY.y + (inv.rows.b ?? 0) + 30 }
            : within("karoLink", "toSale")
              ? { x: SIDE.x + 168, y: SIDE.y + SIDE.h - 128 }
              : within("karoPay", "karoPayOut")
                ? { x: BODY.x + 568, y: BODY.y + 222 }
                : null,
  };
  const clicks: { at: keyof typeof T; x: number; y: number }[] = [
    { at: "addClick", x: BODY.x + 596, y: 82 },
    { at: "openMok", x: card("mok").x + 70, y: card("mok").y + 24 },
    { at: "acceptA", x: BODY.x + 486, y: BODY.y + INV.top + INV.head + 30 },
    { at: "acceptB", x: BODY.x + 486, y: BODY.y + INV.top + INV.head + 30 },
    { at: "openUrs", x: SIDE.x + 168, y: SIDE.y + SIDE.h - 128 },
    { at: "sold", x: BODY.x + 560, y: BODY.y + 30 },
    { at: "paid", x: BODY.x + 568, y: BODY.y + 222 },
  ];

  // ----- Aktualności -----
  const posts = POSTS.filter((p) => t >= T[p.at]);
  // Right after the story comes round, the last round's posts are still there, fading
  const leaving = wrap && t < T.post1 ? POSTS : [];
  const typing = within("typeStart", "post9");
  const typed = typing
    ? TYPED.slice(0, Math.max(0, Math.min(TYPED.length, Math.round((t - T.typeStart) / TYPE_STEP))))
    : "";

  return (
    <div className="scn hx" data-jump={jump ? "1" : undefined}>
      <div className="hx-fade">
        <TopBar />
        <Rail />
        <div className="smain hx-main">
          {/* Flipy: the page's head, the same over the list and the board */}
          <div className="hx-layer hx-headl" data-s={flipsHead}>
            <FlipsHead part={part} onPick={seek} />
          </div>
          <div className="hx-layer hx-headl" data-s={layer("inv")}>
            <FlipHead flip="mok" status="ACTIVE" tab="Faktury" onBack={() => seek("list")} />
          </div>
          <div className="hx-layer hx-headl" data-s={layer("sale")}>
            <FlipHead
              flip="urs"
              status={atS("sold") ? "SOLD" : "DEPOSIT"}
              tab="Sprzedaż"
              onBack={() => seek("list")}
              pop={atS("sold")}
            />
          </div>

          {/* Lista */}
          <div className="hx-layer hx-body" data-s={layer("list")} aria-hidden="true">
            <div className="hx-lgrid hx-lhd">
              <span>Flip</span>
              <span />
              <span>Etap</span>
              <span>Postęp</span>
              <span>Budżet remontu</span>
            </div>
            {listGroups.map((g) => (
              <GroupHead
                key={g.key}
                status={g.key as Status}
                count={g.ids.length}
                first={g.key === "ACTIVE" ? 3 : g.key === "RESERVED" ? 0 : 1}
                y={list.heads[g.key]}
                place={g.key === "RESERVED" ? 170 : 0}
                fresh={g.key === "RESERVED"}
              />
            ))}
            {listIds.map((id) => {
              const making = id === "m45" && !at("m45Fill");
              const editing =
                (id === "mok" && within("piotrIn", "piotrOut")) ||
                (id === "urs" && within("martaIn", "martaOut")) ||
                (id === "m45" && within("m45Make", "mateuszOut"));
              const lifted = id === "urs" && within("ursLift", "ursDrop");
              return (
                <div
                  key={id}
                  className="hx-lrow hx-lgrid"
                  data-edit={editing ? "1" : undefined}
                  data-lift={lifted ? "1" : undefined}
                  data-new={id === "m45" ? "1" : undefined}
                  style={{ transform: `translate3d(0,${list.rows[id] ?? 0}px,0)` }}
                >
                  <span className="hx-name">
                    <FlipMark id={id} />
                    {making ? (
                      <span className="hx-making">Dodawanie flipa…</span>
                    ) : (
                      <span className={id === "m45" ? "hx-wipe" : undefined}>
                        {FLIP[id].name}
                        <small>{FLIP[id].area}</small>
                      </span>
                    )}
                  </span>
                  {making ? (
                    <i className="hx-dashf" />
                  ) : (
                    <Face who={FLIP[id].who} s={22} wipe={id === "m45"} />
                  )}
                  {making ? (
                    <i className="hx-dash" />
                  ) : (
                    <span className={"hx-stage" + (id === "m45" ? " hx-wipe" : "")}>
                      <i style={{ background: STAGE_COLOR[FLIP[id].stage] }} />
                      {FLIP[id].stage}
                    </span>
                  )}
                  {making ? (
                    <i className="hx-dash" />
                  ) : (
                    <Progress
                      value={pct[id]}
                      color="#202020"
                      initial={id === "mok" ? 60 : pct[id]}
                      wipe={id === "m45"}
                    />
                  )}
                  {making ? (
                    <i className="hx-dash" />
                  ) : (
                    <span
                      className={
                        "hx-num" +
                        (id === "urs" ? " hx-over" : "") +
                        (id === "m45" ? " hx-wipe" : "")
                      }
                    >
                      {FLIP[id].spent} / {FLIP[id].budget} zł
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Tablica */}
          <div className="hx-layer hx-body hx-board" data-s={layer("board")} aria-hidden="true">
            {board.map((col, c) => (
              <div
                key={col.s}
                className="hx-col"
                style={{
                  left: BOARD.pad + c * BOARD.step,
                  height: BOARD.top - BOARD.pad + Math.max(col.ids.length, 0) * BOARD.cardStep + 34,
                }}
              >
                <span className="hx-colh">
                  <span className="hx-pill" style={{ background: STATUS[col.s].color }}>
                    {STATUS[col.s].label}
                  </span>
                  <Count n={col.ids.length} first={c === 3 ? 0 : c === 2 ? 1 : 2} />
                </span>
                <span
                  className="hx-addf"
                  style={{ top: BOARD.top - BOARD.pad + col.ids.length * BOARD.cardStep }}
                >
                  <Glyph n="plus" s={12} />
                  Dodaj flipa
                </span>
              </div>
            ))}
            {boardOrder.map((id) => {
              const p = cardAt(id);
              const lifted =
                (id === "wol" && within("wolLift", "wolDrop")) ||
                (id === "urs" && within("ursLift2", "ursDrop2"));
              const pressed = id === "mok" && within("openMok", "toInv");
              return (
                <div
                  key={id}
                  className="hx-card"
                  data-lift={lifted ? "1" : undefined}
                  data-press={pressed ? "1" : undefined}
                  style={{
                    transform: `translate3d(${p.x}px,${p.y}px,0)${lifted ? " rotate(2.5deg) scale(1.04)" : ""}`,
                  }}
                >
                  <span className="hx-ct">
                    <b>{FLIP[id].name}</b>
                    <Face who={FLIP[id].who} s={20} />
                  </span>
                  <small>{FLIP[id].area}</small>
                  <span className="hx-cs">
                    <span className="hx-stage">
                      <i style={{ background: STAGE_COLOR[FLIP[id].stage] }} />
                      {FLIP[id].stage}
                    </span>
                    <Pop k={pct[id]} first={id === "mok" ? 70 : pct[id]} className="hx-num">
                      {pct[id]}%
                    </Pop>
                  </span>
                  <span className="hx-bar">
                    <i style={{ width: `${pct[id]}%`, background: STAGE_COLOR[FLIP[id].stage] }} />
                  </span>
                </div>
              );
            })}
          </div>

          {/* Mokotów 12/3 › Faktury */}
          <div className="hx-layer hx-body" data-s={layer("inv")} aria-hidden="true">
            <div className="hx-band">
              <span className="hx-chip" data-gone={proposals ? undefined : "1"}>
                <img src="/img/logos/ksef.svg" alt="" width={26} height={10} />
                <Pop k={proposals} first={1}>
                  {proposals === 1 ? "1 propozycja" : `${proposals} propozycje`}
                </Pop>
              </span>
              <span className="hx-fetch">
                <Glyph n="check-circle" s={13} />
                Pobrano dziś, {at("ksefIn") ? "14:26" : "14:20"}
              </span>
            </div>
            <div className="hx-igrid hx-lhd hx-ihd">
              <span>Sprzedawca</span>
              <span>Kwota</span>
              <span>Koszt</span>
              <span>Płatność</span>
            </div>
            <InvHead
              label="Do przypisania"
              color="#6d28d9"
              count={waiting.length}
              first={1}
              y={inv.heads.WAIT}
            />
            <InvHead
              label="Przypisane"
              color="#107937"
              count={filed.length}
              first={3}
              y={inv.heads.FILED}
            />
            {(Object.keys(INVOICES) as InvId[]).map((id) => {
              const d = INVOICES[id];
              const shown = id !== "b" || at("ksefIn");
              const making = id === "b" && !at("ksefFill");
              const isFiled = filed.includes(id);
              const hover =
                (id === "a" && within("karoA", "acceptA")) ||
                (id === "b" && within("karoB", "acceptB"));
              // Taken, the row is lifted over the others on its way down to Przypisane, then lands tinted
              const taken = id === "a" ? T.acceptA : T.acceptB;
              const moving = (id === "a" || id === "b") && t >= taken && t < taken + 650;
              const landed =
                (id === "a" && t >= taken + 650 && t < T.karoB + 650) ||
                (id === "b" && t >= taken + 650 && t < T.post7 + 650);
              return (
                <div
                  key={id}
                  className="hx-irow hx-igrid"
                  data-gone={shown ? undefined : "1"}
                  data-new={id === "b" ? "1" : undefined}
                  data-hover={hover ? "1" : undefined}
                  data-move={moving ? "1" : undefined}
                  data-landed={landed ? "1" : undefined}
                  style={{
                    transform: `translate3d(0,${inv.rows[id] ?? INV.top + INV.head + INV.row}px,0)`,
                  }}
                >
                  {making ? (
                    <span className="hx-making">Pobieranie z KSeF…</span>
                  ) : (
                    <span className={"hx-seller" + (id === "b" ? " hx-wipe" : "")}>
                      <b>{d.seller}</b>
                      <small>{d.no}</small>
                    </span>
                  )}
                  {making ? (
                    <i className="hx-dash" />
                  ) : (
                    <span className={"hx-num" + (id === "b" ? " hx-wipe" : "")}>{d.amount}</span>
                  )}
                  {making ? (
                    <i className="hx-dash" />
                  ) : (
                    <span className="hx-kc">
                      <span
                        className={
                          "hx-slot" + (isFiled ? " hx-filed" : "") + (id === "b" ? " hx-wipe" : "")
                        }
                      >
                        <img
                          src={`/img/photos/apartment-${d.photo}.jpg`}
                          alt=""
                          width={18}
                          height={18}
                        />
                        <span>Mokotów 12/3</span>
                      </span>
                      {/* The act at the Koszt cell's end, beside the proposal, as the app draws it */}
                      {isFiled ? null : (
                        <span className="hx-take" data-on={hover ? "1" : undefined}>
                          <Glyph n="check" s={12} />
                          Przyjmij
                        </span>
                      )}
                    </span>
                  )}
                  {making ? (
                    <i className="hx-dash" />
                  ) : (
                    <span
                      className={
                        "hx-pay" + (d.paid ? " hx-paid" : "") + (id === "b" ? " hx-wipe" : "")
                      }
                    >
                      {d.paid ? "Zapłacone" : "Do zapłaty"}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Ursynów 8/12 › Sprzedaż */}
          <div className="hx-layer hx-body hx-sale" data-s={layer("sale")} aria-hidden="true">
            <div className="hx-band">
              <span className="hx-buyer">
                Kupujący<b>Jan Nowak</b>
              </span>
              {atS("sold") ? (
                <span className="hx-soldp">
                  <Glyph n="key" s={13} />
                  Sprzedane 22.12.2026
                </span>
              ) : (
                <span className="hx-btn" data-press={withinS("sold", "deed") ? "1" : undefined}>
                  Oznacz jako sprzedane
                </span>
              )}
            </div>
            <div className="hx-sec" style={{ top: 62 }}>
              <span>{atS("deed") ? "Akt notarialny" : "Scenariusze"}</span>
              <span>{atS("deed") ? "Cena sprzedaży" : "Cena"}</span>
              <span>Zysk</span>
            </div>
            {SCENARIOS.map((s, i) => (
              <div
                key={s.name}
                className="hx-scen"
                data-gone={atS("deed") ? "1" : undefined}
                data-pick={s.pick ? "1" : undefined}
                style={{ top: 88 + i * 36 }}
              >
                <span>
                  <i />
                  {s.name}
                </span>
                <span className="hx-num">{s.price}</span>
                <span className="hx-num">{s.profit}</span>
              </div>
            ))}
            <div
              className="hx-scen hx-deed"
              data-gone={atS("deed") ? undefined : "1"}
              style={{ top: 88 }}
            >
              <span>
                <Glyph n="file-signature" s={14} />
                22.12.2026 · Jan Nowak
              </span>
              <span className="hx-num">745 000 zł</span>
              <span className="hx-num hx-plus">+128 000 zł</span>
            </div>
            <div
              className="hx-who"
              style={{ transform: `translate3d(0,${atS("deed") ? 140 : 212}px,0)` }}
            >
              <div className="hx-sec2">Kto ile dostanie</div>
              <div className="hx-wgrid hx-lhd">
                <span>Komu</span>
                <span>Zwrot kapitału</span>
                <span>{atS("deed") ? "Zysk" : "Zysk · Realistyczny"}</span>
                <span>Do wypłaty</span>
                <span>Status</span>
              </div>
              {PAYOUTS.map((p) => {
                const isAnna = p.who === "anna";
                const done = isAnna && atS("paid");
                return (
                  <div
                    key={p.who}
                    className="hx-wrow hx-wgrid"
                    data-hover={isAnna && withinS("karoPay", "paid") ? "1" : undefined}
                  >
                    <span className="hx-party">
                      {p.who === "firm" ? (
                        <img
                          className="hx-firm"
                          src="/img/logos/kult-technology.png"
                          alt=""
                          width={26}
                          height={26}
                        />
                      ) : (
                        <Face who="anna" s={26} />
                      )}
                      <span>
                        <b>{p.name}</b>
                        <small>{p.terms}</small>
                      </span>
                    </span>
                    <span className="hx-num">{p.capital}</span>
                    <span className="hx-num">{p.profit}</span>
                    <span className="hx-num hx-strong">{p.payout}</span>
                    <span className="hx-stat" data-on={atS("payStatus") ? "1" : undefined}>
                      <Pop
                        k={done ? 1 : 0}
                        first={0}
                        className={"hx-pay" + (done ? " hx-paid" : "")}
                      >
                        {done ? "Rozliczone" : "Do wypłaty"}
                      </Pop>
                      {done ? <small className="hx-wipe">22 gru</small> : null}
                    </span>
                  </div>
                );
              })}
              <div className="hx-wsum hx-wgrid">
                <span>Razem</span>
                <span className="hx-num">617 000 zł</span>
                <span className="hx-num">128 000 zł</span>
                <span className="hx-num">745 000 zł</span>
                <span />
              </div>
            </div>
          </div>
        </div>

        <aside className="sside hx-side" aria-label="Aktualności">
          <div className="sshd">
            <span>
              <i>
                <Glyph n="message" s={12} />
              </i>
              Aktualności
            </span>
            <Glyph n="ellipsis" s={16} />
          </div>
          <div className="hx-feed" aria-hidden="true">
            {leaving.map((p) => (
              <Post key={`${loop - 1}-${p.at}`} p={p} leave />
            ))}
            {posts.map((p) => (
              <Post key={`${loop}-${p.at}`} p={p} />
            ))}
          </div>
          <div className="hx-comp" aria-hidden="true" data-on={typing ? "1" : undefined}>
            <span className={typed ? "hx-typed" : "hx-hold"}>
              {typed ? (
                <>
                  {typed.startsWith("@") ? (
                    <em>{typed.slice(0, Math.min(typed.length, 8))}</em>
                  ) : null}
                  {typed.length > 8 ? typed.slice(8) : null}
                  <i className="hx-caret" />
                </>
              ) : (
                "Napisz aktualność…"
              )}
            </span>
            <span className="hx-tools">
              <span>
                <Glyph n="plus" s={15} />
                <Glyph n="mention" s={15} />
                <Glyph n="image" s={15} />
              </span>
              <Glyph n="send" s={15} />
            </span>
          </div>
        </aside>

        <div className="hx-actors" aria-hidden="true">
          {(Object.keys(ACTOR_COLOR) as Actor[]).map((a) => (
            <ActorPointer key={a} who={a} at={pointer[a]} />
          ))}
          {clicks.map((c) =>
            t >= T[c.at] && t < T[c.at] + 650 ? (
              <i key={c.at} className="hx-ripple" style={{ left: c.x, top: c.y }} />
            ) : null,
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- data shown in the window ----------

type PostData = {
  at: keyof typeof T;
  who: Person;
  time: string;
  kind: "Ogólne" | "Remont" | "Transakcja";
  stage?: string;
  text: [string, string, string];
  photos?: number[];
  more?: number;
};

// Each post names its flip; the flip's name is the link the app draws in blue
const POSTS: PostData[] = [
  {
    at: "post1",
    who: "piotr",
    time: "09:02",
    kind: "Remont",
    stage: "Instalacje",
    text: ["Elektryka na ", "Mokotów 12/3", " gotowa do odbioru."],
    photos: [2, 1],
    more: 2,
  },
  {
    at: "post2",
    who: "marta",
    time: "09:40",
    kind: "Transakcja",
    text: ["Jest rezerwacja na ", "Ursynów 8/12", ". Klient wpłacił zaliczkę."],
  },
  {
    at: "post3",
    who: "mateusz",
    time: "10:05",
    kind: "Ogólne",
    text: ["Dodałem ", "Mokotów 45/8", ". Budżet remontu 105 000 zł."],
  },
  {
    at: "post4",
    who: "mateusz",
    time: "11:20",
    kind: "Transakcja",
    text: ["Akt zakupu ", "Wola 3/21", " podpisany. Ekipa wchodzi w poniedziałek."],
  },
  {
    at: "post5",
    who: "piotr",
    time: "12:10",
    kind: "Remont",
    stage: "Wykończenia",
    text: ["Gładzie na ", "Mokotów 12/3", " skończone. Zostały podłogi."],
    photos: [4],
  },
  {
    at: "post6",
    who: "marta",
    time: "13:00",
    kind: "Transakcja",
    text: ["Zadatek za ", "Ursynów 8/12", " na koncie. Akt 22 grudnia."],
  },
  {
    at: "post7",
    who: "karolina",
    time: "14:30",
    kind: "Ogólne",
    text: ["Faktury z KSeF przypisane. ", "Mokotów 12/3", " mieści się w budżecie."],
  },
  {
    at: "post8",
    who: "marta",
    time: "15:10",
    kind: "Transakcja",
    text: ["Akt sprzedaży ", "Ursynów 8/12", " podpisany. Kupujący zapłacił 745 000 zł."],
  },
  {
    at: "post9",
    who: "mateusz",
    time: "15:32",
    kind: "Ogólne",
    text: ["", "@Anna W.", " wypłata za Ursynów 8/12 przelana."],
  },
];

const KIND_GLYPH: Record<PostData["kind"], HeroGlyphName> = {
  Ogólne: "info",
  Remont: "paint-roller",
  Transakcja: "file-signature",
};

const INVOICES = {
  a: {
    seller: "Budmax Sp. z o.o.",
    no: "FV/1123/2026",
    amount: "6 300,00 zł",
    photo: 3,
    paid: false,
  },
  b: {
    seller: "Remont-Pol Piotr Zieliński",
    no: "FV 48/11/2026",
    amount: "4 200,00 zł",
    photo: 4,
    paid: false,
  },
  e: {
    seller: "Elektro-Mont s.c.",
    no: "FV 22/10/2026",
    amount: "12 800,00 zł",
    photo: 2,
    paid: true,
  },
  h: {
    seller: "Hydro-Serwis",
    no: "47/2026",
    amount: "8 900,00 zł",
    photo: 1,
    paid: true,
  },
  c: {
    seller: "Castorama Polska",
    no: "F/0912/26",
    amount: "2 140,50 zł",
    photo: 3,
    paid: true,
  },
};

const SCENARIOS = [
  { name: "Pesymistyczny", price: "720 000 zł", profit: "+103 000 zł", pick: false },
  { name: "Realistyczny", price: "745 000 zł", profit: "+128 000 zł", pick: true },
  { name: "Optymistyczny", price: "760 000 zł", profit: "+143 000 zł", pick: false },
];

const PAYOUTS = [
  {
    who: "anna",
    name: "Anna W.",
    terms: "Inwestor · 40% zysku",
    capital: "300 000 zł",
    profit: "51 200 zł",
    payout: "351 200 zł",
  },
  {
    who: "firm",
    name: "Kult Tech",
    terms: "Flipper · 60% zysku",
    capital: "317 000 zł",
    profit: "76 800 zł",
    payout: "393 800 zł",
  },
];

// ---------- parts ----------

function Face({ who, s, wipe }: { who: Person; s: number; wipe?: boolean }) {
  return (
    <img
      className={"hx-face" + (wipe ? " hx-wipe" : "")}
      src={FACE[who]}
      alt=""
      width={s}
      height={s}
      style={{ width: s, height: s }}
      loading="lazy"
      decoding="async"
    />
  );
}

// A value that changed takes a short pop as it lands; a value as the story starts does not
function Pop({
  k,
  first,
  className,
  children,
}: {
  k: number | string;
  first: number | string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      key={String(k)}
      className={[className, k !== first ? "hx-pop" : ""].filter(Boolean).join(" ") || undefined}
    >
      {children}
    </span>
  );
}

function Count({ n, first }: { n: number; first: number }) {
  return (
    <span className="hx-count">
      <Pop k={n} first={first}>
        {n}
      </Pop>
    </span>
  );
}

// Where a part last stood, so one that leaves and comes back does so in place rather than sliding in from
// the top; `place` is where one never shown yet will appear
function useLastY(y: number | undefined, place = 0) {
  const last = useRef(y ?? place);
  if (y !== undefined) last.current = y;
  return last.current;
}

function Progress({
  value,
  color,
  initial,
  wipe,
}: {
  value: number;
  color: string;
  initial: number;
  wipe?: boolean;
}) {
  return (
    <span className={"hx-prog" + (wipe ? " hx-wipe" : "")}>
      <Pop k={value} first={initial} className="hx-num">
        {value}%
      </Pop>
      <span className="hx-bar">
        <i style={{ width: `${value}%`, background: color }} />
      </span>
    </span>
  );
}

function FlipMark({ id }: { id: FlipId }) {
  return <i className="hx-mark" data-k={id === "m45" || id === "wol" ? "p" : undefined} />;
}

function GroupHead({
  status,
  count,
  first,
  y,
  place,
  fresh,
}: {
  status: Status;
  count: number;
  first: number;
  y?: number;
  place?: number;
  fresh?: boolean;
}) {
  const top = useLastY(y, place);
  return (
    <div
      className="hx-gh"
      data-gone={y === undefined ? "1" : undefined}
      data-fresh={fresh ? "1" : undefined}
      style={{ transform: `translate3d(0,${top}px,0)` }}
    >
      <Glyph n="chevron-down" s={12} />
      <span className="hx-pill" style={{ background: STATUS[status].color }}>
        {STATUS[status].label}
      </span>
      <Count n={count} first={first} />
    </div>
  );
}

function InvHead({
  label,
  color,
  count,
  first,
  y,
}: {
  label: string;
  color: string;
  count: number;
  first: number;
  y?: number;
}) {
  const top = useLastY(y, INV.top);
  return (
    <div
      className="hx-gh"
      data-gone={y === undefined ? "1" : undefined}
      style={{ transform: `translate3d(0,${top}px,0)` }}
    >
      <Glyph n="chevron-down" s={12} />
      <span className="hx-tint" style={{ color, background: `${color}17` }}>
        {label}
      </span>
      <Count n={count} first={first} />
    </div>
  );
}

function Post({ p, leave }: { p: PostData; leave?: boolean }) {
  return (
    <div className="hx-post" data-leave={leave ? "1" : undefined}>
      <Face who={p.who} s={28} />
      <div>
        <p className="hx-ph">
          <b>{NAME[p.who]}</b>
          <small>{p.time}</small>
          <span className="hx-kind">
            <Glyph n={KIND_GLYPH[p.kind]} s={12} />
            {p.kind}
            {p.stage ? ` · ${p.stage}` : ""}
          </span>
        </p>
        <p className="hx-pt">
          {nb(p.text[0])}
          <em>{p.text[1]}</em>
          {nb(p.text[2])}
        </p>
        {p.photos ? (
          <span className="hx-photos">
            {p.photos.map((n) => (
              <img
                key={n}
                src={`/img/photos/apartment-${n}.jpg`}
                alt=""
                width={84}
                height={58}
                loading="lazy"
                decoding="async"
              />
            ))}
            {p.more ? <b>+{p.more}</b> : null}
          </span>
        ) : null}
      </div>
    </div>
  );
}

// A person's pointer with their name, ClickUp's: the arrow's tip is the point, the pill hangs below it
function ActorPointer({ who, at }: { who: Actor; at: Point }) {
  const last = useRef<{ x: number; y: number }>(at ?? { x: 540, y: 700 });
  if (at) last.current = at;
  const p = last.current;
  return (
    <span
      className="hx-actor"
      data-on={at ? "1" : undefined}
      style={
        { transform: `translate3d(${p.x}px,${p.y}px,0)`, "--c": ACTOR_COLOR[who] } as CSSProperties
      }
    >
      <IconCursor width="20" height="20" />
      <span>{NAME[who]}</span>
    </span>
  );
}

export function TopBar() {
  return (
    <div className="sbar" aria-hidden="true">
      <WorkspaceChip />
      <span className="ssrch">
        <Glyph n="search" s={14} />
        Szukaj<kbd>⌘K</kbd>
      </span>
      <span className="srt">
        <Glyph n="check-circle" s={17} />
        <Glyph n="bell" s={17} />
        <img className="hx-face" src={FACE.mateusz} alt="" width={26} height={26} />
      </span>
    </div>
  );
}

// The app's rail (estats features/workspace/productRail.ts): no logo, Główna first, Flipy lit with its filled
// mark, Więcej for the rest, Zaproś and Pomoc at its foot. The AI mark is left out: it is not built yet.
export function Rail() {
  const items: [HeroGlyphName, string, boolean?][] = [
    ["home", "Główna"],
    ["rail-flips-filled", "Flipy", true],
    ["door", "Agencja"],
    ["rail-docs", "Dysk"],
    ["wrench", "Ekipy"],
    ["rail-teams", "Zespoły"],
    ["nine-dots", "Więcej"],
  ];
  return (
    <div className="srail hx-rail" aria-hidden="true">
      {items.map(([n, label, on]) => (
        <span key={label} className={"sri" + (on ? " on" : "")}>
          <span className="sic">
            <Glyph n={n} s={19} />
          </span>
          {label}
        </span>
      ))}
      <span className="sri" style={{ marginTop: "auto" }}>
        <span className="sic">
          <Glyph n="invite" s={19} />
        </span>
        Zaproś
      </span>
      <span className="sri">
        <span className="sic">
          <Glyph n="help" s={19} />
        </span>
        Pomoc
      </span>
    </div>
  );
}

// Flipy's head: the page, its acts and its views, the picked view underlined by a bar that slides to it
function FlipsHead({ part, onPick }: { part: Part; onPick: (p: "list" | "board") => void }) {
  const tabs = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState<{ list: number[]; board: number[] } | null>(null);
  useEffect(() => {
    const el = tabs.current;
    if (!el) return;
    const measure = () => {
      const l = el.querySelector<HTMLElement>("[data-v='list']");
      const b = el.querySelector<HTMLElement>("[data-v='board']");
      if (l && b)
        setBar({ list: [l.offsetLeft, l.offsetWidth], board: [b.offsetLeft, b.offsetWidth] });
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
  }, []);
  const on = part === "board" ? "board" : "list";
  const pos = bar?.[on];
  return (
    <>
      <div className="shead">
        <i>
          <Glyph n="rail-flips" s={13} />
        </i>
        Flipy
        <Glyph n="chevron-down" s={12} />
        <span className="tbr" aria-hidden="true">
          <span className="tbx">
            <Glyph n="layers" s={13} />
            Grupuj: Status
          </span>
          <span className="tbx">
            <Glyph n="filter" s={13} />
            Filtr
          </span>
          <span className="tbn">
            <Glyph n="plus" s={12} />
            Flip
          </span>
        </span>
      </div>
      <div className="stabs hx-tabs" ref={tabs}>
        <button
          type="button"
          className="vt"
          data-v="list"
          data-on={on === "list" ? "1" : "0"}
          aria-pressed={on === "list"}
          onClick={() => onPick("list")}
        >
          <Glyph n="view-list" s={14} />
          Lista
        </button>
        <button
          type="button"
          className="vt"
          data-v="board"
          data-on={on === "board" ? "1" : "0"}
          aria-pressed={on === "board"}
          onClick={() => onPick("board")}
        >
          <Glyph n="view-board" s={14} />
          Tablica
        </button>
        <span className="vt hx-vt" aria-hidden="true">
          <Glyph n="view-timeline" s={14} />
          Oś czasu
        </span>
        <span className="vadd" aria-hidden="true">
          <Glyph n="plus" s={13} />
          Widok
        </span>
        <i
          className="hx-ind"
          style={
            pos ? { transform: `translateX(${pos[0] + 8}px)`, width: pos[1] - 16 } : { opacity: 0 }
          }
        />
      </div>
    </>
  );
}

const FLIP_TABS = [
  "Podsumowanie",
  "Etapy",
  "Zadania",
  "Koszty",
  "Faktury",
  "Finansowanie",
  "Dokumenty",
  "Aktualności",
  "Zespół",
  "Klienci",
  "Kalendarz",
  "Sprzedaż",
  "Prowizja",
];

// One flip's head: the trail back to Flipy, its status, its people and its tabs, scrolled so the open one
// is in sight as the app's tab bar does when it runs past the card
function FlipHead({
  flip,
  status,
  tab,
  onBack,
  pop,
}: {
  flip: FlipId;
  status: Status;
  tab: string;
  onBack: () => void;
  pop?: boolean;
}) {
  const shift = tab === "Sprzedaż" ? 330 : 0;
  const team: Person[] =
    flip === "mok" ? ["piotr", "mateusz", "karolina"] : ["marta", "mateusz", "anna"];
  return (
    <>
      <div className="shead">
        <i>
          <Glyph n="rail-flips" s={13} />
        </i>
        <button type="button" className="bcb" onClick={onBack}>
          Flipy
        </button>
        <span className="hx-sl">/</span>
        {FLIP[flip].name}
        <span
          key={status}
          className={"hx-pill" + (pop ? " hx-pop" : "")}
          style={{ background: STATUS[status].color }}
        >
          {STATUS[status].label}
        </span>
        <span className="tbr" aria-hidden="true">
          <span className="hx-faces">
            {team.map((w) => (
              <Face key={w} who={w} s={22} />
            ))}
          </span>
        </span>
      </div>
      <div className="stabs hx-ftabs" aria-hidden="true">
        <span className="hx-fstrip" style={{ transform: `translateX(-${shift}px)` }}>
          {FLIP_TABS.map((name) => (
            <span key={name} className={"ftab" + (name === tab ? " on" : "")}>
              {name}
            </span>
          ))}
        </span>
      </div>
    </>
  );
}
