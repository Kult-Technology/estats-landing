import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

import { prefersReducedMotion, TOUCH } from "../../lib/ui";
import { IconCursor } from "../icons";
import { PEOPLE, type Who } from "./data";
import { StoryContext, useInStory, useScroll, type Step, type StoryState } from "./story";

// A hero window that plays a story, as the heroes of ClickUp's newer feature pages do (measured on
// clickup.com/features/views and /features/sheets 2026-12-06). In Views a pointer creates a task, sets its
// priority and owner and carries it to another group, the list scrolling after it; in Sheets a colleague's
// named selection walks from cell to cell. Here one person of a flip team, Anna, works in the app as the
// app works: her pointer goes to a control, the control lights up under it, a press opens a menu or a field,
// the pointer picks an option or types, and the list answers - a row wipes in, a value rises into place, a
// bar fills. The steps follow one another with no rest, and a story ends where it began, so the loop has no
// seam (story.ts). There is one pointer in every hero, so nothing on the page moves by itself.
//
// The window is the page's picture as it was: a copy with no story around it (every other copy on the page)
// keeps still, and so does the hero under reduced motion. On a phone the story runs from the start, as
// nothing on this site starts on scroll there; elsewhere it rests while the window is out of view.
//
// A phone shows the whole window at about 0.4 of its size, where a menu, a typed word or the pointer's name
// is a few pixels high. There a camera follows the work, as screen-recorded product demos zoom in on each
// click: the window's frame stays whole while its inside moves in on the part Anna works on, together with
// the menu, dialog or tooltip it opens and the row that changes, to about 0.7 of the window's size, and
// draws back as far as a dialog needs. The pointer keeps a phone's readable size.

// The pointer's glide takes .75s (.ft-lptr in the stylesheet); its press and the step's change come after
const ACT = 800;
// One typed letter
const LETTER = 55;

// The one person who works in every hero
const WHO: Who = "anna";
const COLOR = "#2563eb";

type Play = StoryState & { i: number; on: boolean };

// The camera comes in where the window is drawn at less than this share of its size (phones)
const CAM_BELOW = 0.62;
// How large it draws the part in work: the share of the window's own size. Modest, so the window around
// the work stays in view and most dialogs fit without the camera drawing back.
const CAM_SIZE = 0.56;
// How long the camera takes to move: a slow, calm glide
const CAM_GLIDE = 1100;
// How large the pointer looks under the camera, and how much it may grow to look so
const CAM_POINTER = 0.75;
const CAM_POINTER_MAX = 1.35;
// What the camera keeps in view, first found first: an open dialog, card or upload toast with any menu over
// it and the pointer where it works inside; else the part pressed with the menu or tooltip it opens; else
// the part pressed with what was typed or changed
const DIALOG = ".ft-lmodal-c,.ft-lcard,.ft-ltoast";
const MENU = ".ft-lpop-m,.ft-ltip";
const CHANGE = ".ft-ltyped,.ft-ltint";

const EMPTY: Play = { flags: new Set(), typed: {}, scroll: 0, i: 0, on: false };

export function Live({ script, children }: { script: Step[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const cam = useRef<HTMLDivElement>(null);
  const lastAim = useRef<Step | undefined>(undefined);
  // where the phone's camera looks: the window's point at its top left, in the window's own px, and its zoom
  const view = useRef({ x: 0, y: 0, z: 1 });
  // where it is on its way, frame by frame, and the frame it waits for
  const shown = useRef({ x: 0, y: 0, z: 1 });
  const frame = useRef(0);
  const [play, setPlay] = useState<Play>(EMPTY);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // The phone's camera, framed again after every change the story makes (a menu opening, a row coming in)
  useLayoutEffect(() => {
    const box = root.current;
    const c = cam.current;
    if (!box || !c) return;
    const fit = box.getBoundingClientRect().width / box.offsetWidth || 1;
    if (!play.on || fit >= CAM_BELOW) {
      if (box.dataset.cam) {
        delete box.dataset.cam;
        cancelAnimationFrame(frame.current);
        c.style.transform = "";
        c.style.removeProperty("--ps");
      }
      view.current = { x: 0, y: 0, z: 1 };
      shown.current = { x: 0, y: 0, z: 1 };
      return;
    }
    box.dataset.cam = "1";
    const W = box.offsetWidth;
    const H = box.offsetHeight;
    const C = c.getBoundingClientRect();
    const k = C.width / c.offsetWidth || 1;
    // the step the pointer last went to, which this one may only answer (a typed word, an upload ending)
    const aim = script[play.i].at ? script[play.i] : lastAim.current;
    lastAim.current = aim;
    const target = aim?.at ? c.querySelector(`[data-pt="${aim.at}"]`) : null;
    type Box = { l: number; t: number; r: number; b: number };
    const box2 = (els: Iterable<Element>): Box | null => {
      let u: Box | null = null;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) continue;
        const l = (r.left - C.left) / k;
        const t = (r.top - C.top) / k;
        const q = { l, t, r: l + r.width / k, b: t + r.height / k };
        u = u
          ? {
              l: Math.min(u.l, q.l),
              t: Math.min(u.t, q.t),
              r: Math.max(u.r, q.r),
              b: Math.max(u.b, q.b),
            }
          : q;
      }
      return u;
    };
    // Over the window's fading foot the camera looks a little higher
    const seen = 0.82;
    const pad = 28;
    const most = Math.max(1, CAM_SIZE / fit);
    const dialogs = [...c.querySelectorAll(DIALOG)];
    const menus = [...c.querySelectorAll(MENU)];
    const prev = view.current;
    // a dialog, or a menu with its control, is framed whole, the camera drawing back as far as it needs
    const t = target ? box2([target]) : null;
    const tip = t
      ? {
          x: t.l + (aim?.x ?? Math.min((t.r - t.l) / 2, 40)),
          y: t.t + (aim?.y ?? (t.b - t.t) / 2),
        }
      : null;
    const framed = dialogs.length ? box2([...dialogs, ...menus]) : null;
    // the pointer with its name, which hangs below it on the right
    const hand = tip ? { l: tip.x - 30, t: tip.y - 30, r: tip.x + 100, b: tip.y + 45 } : null;
    const inside =
      framed &&
      hand &&
      hand.l < framed.r + 40 &&
      hand.r > framed.l - 40 &&
      hand.t < framed.b + 40 &&
      hand.b > framed.t - 40;
    const whole = framed
      ? inside && hand
        ? {
            l: Math.min(framed.l, hand.l),
            t: Math.min(framed.t, hand.t),
            r: Math.max(framed.r, hand.r),
            b: Math.max(framed.b, hand.b),
          }
        : framed
      : menus.length
        ? box2([...(target ? [target] : []), ...menus])
        : null;
    // What has to be in view, and how close the camera would like to be
    let want: { l: number; t: number; r: number; b: number } | null = null;
    let wantZ = most;
    if (whole) {
      want = whole;
      wantZ = Math.max(
        1,
        Math.min(
          most,
          W / (whole.r - whole.l + pad * 2),
          (H * seen) / (whole.b - whole.t + pad * 2),
        ),
      );
    } else {
      // otherwise where the pointer presses, with what was typed there, the name a table row starts with
      // and a row that changed, as far as they fit together
      const typed = box2(c.querySelectorAll(".ft-ltyped"));
      const rows = box2(c.querySelectorAll(".ft-ltint"));
      if (tip || typed || rows) {
        const vw = W / most;
        const vh = (H * seen) / most;
        let l = hand?.l ?? typed?.l ?? NaN;
        let r = hand?.r ?? typed?.r ?? NaN;
        // a step that only answers (a file uploaded, a task saved) is about the row that came in: its name
        // leads, with the pointer if both fit
        const news =
          !script[play.i].at && rows
            ? box2(c.querySelectorAll(".ft-ltint .ft-tr>:first-child"))
            : null;
        if (news) {
          const both =
            !Number.isNaN(l) && Math.max(r, news.r) - Math.min(l, news.l) + pad * 2 <= vw;
          l = both ? Math.min(l, news.l) : news.l;
          r = both ? Math.max(r, news.r) : news.r;
        }
        if (typed && hand && Math.max(r, typed.r) - Math.min(l, typed.l) + pad * 2 <= vw) {
          l = Math.min(l, typed.l);
          r = Math.max(r, typed.r);
        }
        const label = target?.closest(".ft-tr")?.firstElementChild;
        const named = label && label !== target && !label.contains(target) ? box2([label]) : null;
        if (named && Math.max(r, named.r) - Math.min(l, named.l) + pad * 2 <= vw) {
          l = Math.min(l, named.l);
          r = Math.max(r, named.r);
        }
        let top = hand?.t ?? Infinity;
        let bottom = hand?.b ?? -Infinity;
        for (const b of [typed, rows]) {
          if (!b) continue;
          if (hand && Math.max(bottom, b.b) - Math.min(top, b.t) + pad * 2 > vh) continue;
          top = Math.min(top, b.t);
          bottom = Math.max(bottom, b.b);
        }
        // a row that changed has no say across: it runs the window's width
        if (Number.isNaN(l)) {
          l = prev.x + W / prev.z / 2;
          r = l;
        }
        want = { l, t: top, r, b: bottom };
      }
    }
    // The camera stays put while what has to be seen is already in view and it is close enough, so it
    // moves only when the work leaves its frame
    const m = 10;
    const held =
      !want ||
      (want.l >= prev.x + m &&
        want.r <= prev.x + W / prev.z - m &&
        want.t >= prev.y + m &&
        want.b <= prev.y + (H * seen) / prev.z - m &&
        prev.z >= wantZ * 0.8);
    const z = held ? prev.z : wantZ;
    const cx = held || !want ? prev.x + W / prev.z / 2 : (want.l + want.r) / 2;
    const cy = held || !want ? prev.y + (H * seen) / prev.z / 2 : (want.t + want.b) / 2;
    const x = Math.min(Math.max(cx - W / z / 2, 0), W - W / z);
    const y = Math.min(Math.max(cy - (H * seen) / z / 2, 0), H - H / z);
    const to = { x, y, z };
    const was = view.current;
    view.current = to;
    // The camera glides as a camera does: the middle of what it sees moves straight to the new middle while
    // the zoom eases in steps of equal ratio, so it never swings through a corner of the window on its way
    if (
      Math.abs(to.x - was.x) > 0.5 ||
      Math.abs(to.y - was.y) > 0.5 ||
      Math.abs(to.z - was.z) > 0.005
    ) {
      cancelAnimationFrame(frame.current);
      const from = shown.current;
      const mid = (v: { x: number; y: number; z: number }) => [
        v.x + W / v.z / 2,
        v.y + (H * seen) / v.z / 2,
      ];
      const [fx, fy] = mid(from);
      const [tx, ty] = mid(to);
      const start = performance.now();
      const glide = (now: number) => {
        const p = Math.min(1, (now - start) / CAM_GLIDE);
        const e = p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
        const zz = from.z * (to.z / from.z) ** e;
        const xx = Math.min(Math.max(fx + (tx - fx) * e - W / zz / 2, 0), W - W / zz);
        const yy = Math.min(Math.max(fy + (ty - fy) * e - (H * seen) / zz / 2, 0), H - H / zz);
        shown.current = { x: xx, y: yy, z: zz };
        c.style.transform = `translate(${-xx * zz}px,${-yy * zz}px) scale(${zz})`;
        if (p < 1) frame.current = requestAnimationFrame(glide);
      };
      frame.current = requestAnimationFrame(glide);
    }
    c.style.setProperty(
      "--ps",
      String(Math.min(CAM_POINTER_MAX, Math.max(1, CAM_POINTER / (fit * z)))),
    );
  });

  useEffect(() => {
    const box = root.current;
    if (!box || prefersReducedMotion()) return;
    const touch = window.matchMedia(TOUCH).matches;
    let onScreen = touch;
    let running = false;
    let i = 0;
    let flags = new Set<string>();
    let typed: Record<string, string> = {};
    let scroll = 0;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    const clear = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
    const show = () => setPlay({ flags: new Set(flags), typed: { ...typed }, scroll, i, on: true });

    const act = (step: Step) => {
      step.unset?.forEach((f) => flags.delete(f));
      step.set?.forEach((f) => flags.add(f));
      step.clear?.forEach((f) => delete typed[f]);
      if (step.scroll !== undefined) scroll = step.scroll;
      show();
      if (step.type) {
        const [field, text] = step.type;
        let n = 0;
        const letter = () => {
          n += 1;
          typed = { ...typed, [field]: text.slice(0, n) };
          show();
          if (n < text.length) later(letter, LETTER);
        };
        letter();
      }
    };

    // A step starts over from its beginning after a pause, so its pointer always arrives before it acts
    const run = () => {
      clear();
      const step = script[i];
      step.leave?.forEach((f) => flags.delete(f));
      show();
      if (step.at) later(() => act(step), ACT);
      else act(step);
      later(() => {
        i = (i + 1) % script.length;
        // A story ends where it began; going round starts from a clean slate all the same
        if (i === 0) {
          flags = new Set();
          typed = {};
          scroll = 0;
        }
        run();
      }, step.ms);
    };

    const sync = () => {
      const go = onScreen && document.visibilityState === "visible";
      if (go && !running) {
        running = true;
        run();
      } else if (!go && running) {
        running = false;
        clear();
      }
    };
    let observer: IntersectionObserver | undefined;
    if (!touch && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        onScreen = entries.some((e) => e.isIntersecting);
        sync();
      });
      observer.observe(box);
    } else {
      onScreen = true;
      sync();
    }
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      clear();
    };
  }, [script]);

  const step = script[play.i];
  return (
    <StoryContext.Provider value={play}>
      <div className="ft-live" ref={root} data-step={play.on ? play.i : undefined}>
        <div className="ft-lcam" ref={cam}>
          {children}
          {play.on ? (
            <div className="ft-lptrs" aria-hidden="true">
              <Pointer step={step} i={play.i} root={cam} />
            </div>
          ) : null}
        </div>
      </div>
    </StoryContext.Provider>
  );
}

// Anna's pointer with her name, ClickUp's: the arrow's tip is the point, the pill hangs below it. It comes in
// from below on the right, glides from part to part, lights up what it rests on, presses and leaves a ring
// where it clicked, and stays where it last worked while the window answers.
function Pointer({
  step,
  i,
  root,
}: {
  step: Step;
  i: number;
  root: RefObject<HTMLDivElement | null>;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const over = useRef<Element | null>(null);
  const tip = useRef<[number, number] | null>(null);
  const { at, x: dx, y: dy } = step;
  const press = !!at && !step.hover;

  // The name hangs below the arrow, as ClickUp's does, and goes above it while it would cover a menu or
  // tooltip that is open or a field being typed into, so what the step opens or writes stays in view
  useLayoutEffect(() => {
    const el = ref.current;
    const box = root.current;
    const name = el?.querySelector<HTMLElement>(".ft-lptr-in>span");
    if (!el || !box || !name || !tip.current) return;
    const R = box.getBoundingClientRect();
    const k = R.width / box.offsetWidth || 1;
    const [x, y] = tip.current;
    // the pointer's own size under a phone's camera
    const ps = parseFloat(getComputedStyle(el).getPropertyValue("--ps")) || 1;
    const w = name.offsetWidth * ps;
    const below = { l: x + 12 * ps, t: y + 15 * ps, r: x + 12 * ps + w, b: y + 37 * ps };
    const above = { l: x + 12 * ps, t: y - 30 * ps, r: x + 12 * ps + w, b: y - 8 * ps };
    const parts = [...box.querySelectorAll(".ft-lpop-m,.ft-ltip,.ft-ltyped")];
    const hits = (a: typeof below) =>
      parts.some((part) => {
        const r = part.getBoundingClientRect();
        const l = (r.left - R.left) / k;
        const t = (r.top - R.top) / k;
        return l < a.r && l + r.width / k > a.l && t < a.b && t + r.height / k > a.t;
      });
    const up = hits(below) && !hits(above);
    if (up !== (el.dataset.up === "1")) {
      if (up) el.dataset.up = "1";
      else delete el.dataset.up;
    }
  });

  useLayoutEffect(() => {
    const el = ref.current;
    const box = root.current;
    if (!el || !box || !at) return;
    const target = box.querySelector(`[data-pt="${at}"]`);
    if (!target) return;
    const R = box.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    const k = R.width / box.offsetWidth || 1;
    const x = Math.round((r.left - R.left) / k + (dx ?? Math.min(r.width / k / 2, 40)));
    const y = Math.round((r.top - R.top) / k + (dy ?? r.height / k / 2));
    tip.current = [x, y];
    if (!el.dataset.on) {
      el.style.transition = "none";
      el.style.transform = `translate3d(${x + 90}px,${y + 70}px,0)`;
      void el.offsetWidth;
      el.style.transition = "";
    }
    el.dataset.on = "1";
    el.style.transform = `translate3d(${x}px,${y}px,0)`;
    // What the pointer rests on lights up as it arrives, and goes back as it leaves
    over.current?.removeAttribute("data-hover");
    over.current = null;
    const t = setTimeout(() => {
      target.setAttribute("data-hover", "1");
      over.current = target;
    }, 560);
    return () => clearTimeout(t);
  }, [at, dx, dy, i, root]);

  return (
    <span className="ft-lptr" ref={ref} style={{ "--c": COLOR } as CSSProperties}>
      <span className="ft-lptr-in">
        {press ? <i className="ft-lring" key={i} /> : null}
        <IconCursor key={press ? `a${i}` : "a"} width="20" height="20" />
        <span>{PEOPLE[WHO].split(" ")[0]}</span>
      </span>
    </span>
  );
}

// A value that changes rises into place, as a cell does in ClickUp's Sheets hero; it does not as the page
// opens. `pop` gives it a short glow as well, for a figure that follows from another. Outside a story it is
// the plain value.
// `room`: every value it takes in the story, so it keeps the widest one's width and nothing next to it moves
// as it changes
export function Swap({
  v,
  pop,
  room,
  end,
  children,
}: {
  v: string | number;
  pop?: boolean;
  room?: (string | number)[];
  // stands at the end of its room, for a figure aligned right
  end?: boolean;
  children?: ReactNode;
}) {
  const story = useInStory();
  const first = useRef(v);
  const moved = useRef(false);
  if (v !== first.current) moved.current = true;
  if (!story) return <>{children ?? v}</>;
  const value = (
    <span
      key={String(v)}
      className={!moved.current ? "ft-lsw" : pop ? "ft-lsw ft-lpop" : "ft-lsw ft-lup"}
    >
      {children ?? v}
    </span>
  );
  if (!room) return value;
  return (
    <span className="ft-lroom" data-end={end ? "1" : undefined}>
      {room.map((r) => (
        <span key={`room-${r}`} aria-hidden="true">
          {r}
        </span>
      ))}
      {value}
    </span>
  );
}

// A row the story adds or takes away: it opens room for itself and wipes in from the left, or closes. A row
// shown as the page opens is simply there, and outside a story the row is there or not.
export function Grow({ on, pt, children }: { on: boolean; pt?: string; children: ReactNode }) {
  const story = useInStory();
  const first = useRef(on);
  const moved = useRef(false);
  if (on !== first.current) moved.current = true;
  if (!story) return on ? <>{children}</> : null;
  return (
    <div
      className="ft-lgrow"
      data-on={on ? "1" : undefined}
      data-moved={moved.current ? "1" : undefined}
      data-pt={pt}
    >
      <div>{children}</div>
    </div>
  );
}

// A mark the story puts on or takes off (a pill, a badge): it rises in when it comes, and is simply there or
// not as the page opens
export function Appear({ on, children }: { on: boolean; children: ReactNode }) {
  const first = useRef(on);
  const moved = useRef(false);
  if (on !== first.current) moved.current = true;
  if (!on) return null;
  if (!moved.current) return <>{children}</>;
  return <span className="ft-lsw ft-lup">{children}</span>;
}

// A menu, picker or small form the story opens next to the control that opens it, as the app's popovers
// open: it fades and grows in from its corner. Its parent is the anchor (position: relative). It and its
// options are spans, as a menu often hangs from a control inside a paragraph (a composer, a card's row).
export function Pop({
  open,
  w,
  top = "calc(100% + 4px)",
  left = 0,
  right,
  up,
  children,
}: {
  open: boolean;
  w: number;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  // opens above its control, for a control near the window's foot
  up?: boolean;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <span
      className="ft-lpop-m"
      style={{
        width: w,
        top: up ? "auto" : top,
        bottom: up ? "calc(100% + 4px)" : undefined,
        left: right === undefined ? left : undefined,
        right,
        transformOrigin: up ? "0 100%" : undefined,
      }}
    >
      {children}
    </span>
  );
}

// What a person is typing: the letters so far. There is no caret: a blinking bar reads as a flaw at a
// hero's size.
export function Typed({ text }: { text?: string }) {
  return text ? <span className="ft-ltyped">{text}</span> : null;
}

// The part of a window that scrolls in a story, as ClickUp's list follows the task it moves
export function Scroll({ children }: { children: ReactNode }) {
  const y = useScroll();
  return (
    <div className="ft-lscroll">
      <div style={y ? { transform: `translateY(${-y}px)` } : undefined}>{children}</div>
    </div>
  );
}

// A dialog the story opens over the window, as the app's create dialogs open: the window dims and the
// card grows in at its middle
// `left` and `top`: where the card stands, for a window a screen shows only the left part of, and whose
// foot fades
export function Modal({
  open,
  w,
  left,
  top,
  children,
}: {
  open: boolean;
  w: number;
  left?: number;
  top?: number;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="ft-lmodal"
      style={{
        justifyContent: left === undefined ? undefined : "flex-start",
        alignItems: top === undefined ? undefined : "flex-start",
      }}
    >
      <div className="ft-lmodal-c" style={{ width: w, marginLeft: left, marginTop: top }}>
        {children}
      </div>
    </div>
  );
}

// The small round spinner the app shows while a change saves
export function Spin({ s = 14 }: { s?: number }) {
  return <i className="ft-lspin" style={{ width: s, height: s }} aria-hidden="true" />;
}

// A button's content that gives way to the spinner while the button saves: the button keeps its width, so
// the buttons beside it stay where they are
export function Busy({ on, s = 13, children }: { on: boolean; s?: number; children: ReactNode }) {
  return (
    <span className="ft-lbusy" data-on={on ? "1" : undefined}>
      <span>{children}</span>
      {on ? <Spin s={s} /> : null}
    </span>
  );
}

// A dark tooltip over a control, as the app names an icon button on hover
// `end`: it ends at the control's right edge instead of standing centred over it
export function Tip({
  open,
  end,
  children,
}: {
  open: boolean;
  end?: boolean;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <span className="ft-ltip" data-end={end ? "1" : undefined}>
      {children}
    </span>
  );
}

// One view of a window that another takes the place of (a grouping, a tab, a week): the new one fades in
export function View({ k, children }: { k: string; children: ReactNode }) {
  const first = useRef(k);
  const moved = useRef(false);
  if (k !== first.current) moved.current = true;
  return (
    <div key={k} className={moved.current ? "ft-lview" : undefined}>
      {children}
    </div>
  );
}

// An option of a story's menu: the pointer rests on it (its data-pt), it lights up, a press picks it
export function Opt({
  pt,
  on,
  sub,
  children,
}: {
  pt?: string;
  on?: boolean;
  sub?: ReactNode;
  children: ReactNode;
}) {
  return (
    <span className="ft-lopt" data-pt={pt} data-on={on ? "1" : undefined}>
      {sub ? (
        <span style={{ display: "grid", gap: 1, padding: "4px 0" }}>
          <span className="ft-c" style={{ gap: 8 }}>
            {children}
          </span>
          <span className="ft-mut" style={{ fontSize: 11.5 }}>
            {sub}
          </span>
        </span>
      ) : (
        children
      )}
    </span>
  );
}
