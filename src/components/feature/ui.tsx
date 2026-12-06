import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { WORKSPACE, WorkspaceChip } from "../workspace-chip";
import { PEOPLE, type Who } from "./data";
import { ICONS, type IcName } from "./icons";

// The pieces the feature pages draw the app with, in its light theme (colours from the app's
// variables.scss, labels as its screens word them). The glyphs are the app's own: icons.tsx holds their
// paths, copied from the app's icon set.

export type { IcName, Who };

export function Ic({ n, s = 16, className }: { n: IcName; s?: number; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={s}
      height={s}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: ICONS[n] }}
    />
  );
}

// `fresh`: put there by a hero's story, so the face pops in (live.tsx)
export function Face({ who, s = 20, fresh }: { who: Who; s?: number; fresh?: boolean }) {
  return (
    <img
      className="ft-face"
      data-new={fresh ? "1" : undefined}
      src={`/img/avatars/${who}.jpg`}
      alt=""
      width={s}
      height={s}
      loading="lazy"
      decoding="async"
    />
  );
}

export function Faces({ list, s = 20, fresh }: { list: Who[]; s?: number; fresh?: Who }) {
  return (
    <span className="ft-faces">
      {list.map((who) => (
        <Face key={who} who={who} s={s} fresh={who === fresh} />
      ))}
    </span>
  );
}

export function Person({ who, s = 20 }: { who: Who; s?: number }) {
  return (
    <span className="ft-c">
      <Face who={who} s={s} />
      {PEOPLE[who]}
    </span>
  );
}

export type Tone = "neutral" | "brand" | "warning" | "success" | "destructive" | "violet";

export function Pill({
  t = "neutral",
  ic,
  pt,
  children,
}: {
  t?: Tone;
  ic?: IcName;
  pt?: string;
  children: ReactNode;
}) {
  return (
    <span className="ft-pill" data-t={t} data-pt={pt}>
      {ic ? <Ic n={ic} s={12} /> : null}
      {children}
    </span>
  );
}

export function Prog({ v, t }: { v: number; t?: "success" | "warning" }) {
  return (
    <i className="ft-prog" data-t={t}>
      <s style={{ width: `${Math.max(0, Math.min(100, v))}%` }} />
    </i>
  );
}

// `pt`: where a hero story's pointer may click (live.tsx); Box, Tr and Sw take one too
export function Chip({
  ic,
  k,
  pt,
  children,
}: {
  ic?: IcName;
  k?: "p" | "q";
  pt?: string;
  children?: ReactNode;
}) {
  return (
    <span className="ft-chip" data-k={k} data-pt={pt}>
      {ic ? <Ic n={ic} s={14} /> : null}
      {children}
    </span>
  );
}

// A row of a list or a table: its columns come from --cols
export function Tr({
  cols,
  k,
  on,
  last,
  pt,
  children,
}: {
  cols: string;
  k?: "h" | "g" | "s";
  on?: boolean;
  last?: boolean;
  pt?: string;
  children: ReactNode;
}) {
  return (
    <div
      className="ft-tr"
      data-k={k}
      data-pt={pt}
      data-on={on ? "1" : undefined}
      data-last={last ? "1" : undefined}
      style={{ "--cols": cols } as CSSProperties}
    >
      {children}
    </div>
  );
}

// The sections of a flip, as the app names and marks them (frontend/src/features/flips/tabs.ts). Which
// of them a window shows is a seat's choice in the app; the pictures show the money sections unless a
// picture needs the team or the calendar, whose window then shows a seat's shorter row.
const FLIP_TABS: { id: string; label: string; icon: IcName }[] = [
  { id: "summary", label: "Podsumowanie", icon: "layout" },
  { id: "stages", label: "Etapy", icon: "flag" },
  { id: "tasks", label: "Zadania", icon: "check-square" },
  { id: "costs", label: "Koszty", icon: "wallet" },
  { id: "invoices", label: "Faktury", icon: "receipt" },
  { id: "financing", label: "Finansowanie", icon: "bank" },
  { id: "documents", label: "Dokumenty", icon: "file" },
  { id: "updates", label: "Aktualności", icon: "message" },
  { id: "contractors", label: "Zespół", icon: "users" },
  { id: "calendar", label: "Kalendarz", icon: "calendar" },
  { id: "sales", label: "Sprzedaż", icon: "tag" },
];
const MONEY_ROW = [
  "summary",
  "stages",
  "tasks",
  "costs",
  "invoices",
  "financing",
  "documents",
  "updates",
  "sales",
];
const TEAM_ROW = [
  "summary",
  "stages",
  "tasks",
  "documents",
  "updates",
  "contractors",
  "calendar",
  "sales",
];

// Estats in a window: the top bar, the flip's name and its sections, one of them open
export function App({
  tab,
  flip = "Mokotów 12/3",
  status = "Aktywne",
  tone = "warning",
  who = "anna",
  top = true,
  flat,
  row,
  children,
}: {
  tab?: string;
  flip?: string;
  status?: string;
  tone?: Tone;
  who?: Who;
  top?: boolean;
  flat?: boolean;
  // "team": the row of a seat that works the flip, with Zespół and Kalendarz in it
  row?: "team";
  children: ReactNode;
}) {
  const ids = row === "team" ? TEAM_ROW : MONEY_ROW;
  return (
    <div className="ft-app" data-flat={flat ? "1" : undefined} aria-hidden="true">
      {top ? (
        <div className="ft-app-top">
          <WorkspaceChip />
          <span className="ft-find">
            <Ic n="search" s={14} />
            Szukaj w {WORKSPACE}
            <kbd>⌘K</kbd>
          </span>
          <span className="ft-top-r">
            <Chip ic="plus" k="p">
              Nowy
            </Chip>
            <Ic n="bell" />
            <Face who={who} s={24} />
          </span>
        </div>
      ) : null}
      {tab ? (
        <>
          <p className="ft-crumb">
            <span>Flipy</span>
            <span>/</span>
            <b>{flip}</b>
            <Pill t={tone}>{status}</Pill>
          </p>
          <p className="ft-atabs">
            {FLIP_TABS.filter((t) => ids.includes(t.id)).map((t) => (
              <span key={t.id} data-on={t.id === tab ? "1" : undefined}>
                <Ic n={t.icon} s={14} />
                {t.label}
              </span>
            ))}
          </p>
        </>
      ) : null}
      {children}
    </div>
  );
}

// The views a section offers, the open one lit, and how many things it lists
export function Views({
  items,
  on,
  count,
}: {
  items: [IcName, string][];
  on: string;
  count?: ReactNode;
}) {
  return (
    <span className="ft-views">
      {items.map(([icon, label]) => (
        <span key={label} data-on={label === on ? "1" : undefined} data-pt={`view-${label}`}>
          <Ic n={icon} s={14} />
          {label}
        </span>
      ))}
      {count ? <span className="ft-count">{count}</span> : null}
    </span>
  );
}

// A picture drawn at a fixed size and scaled down to the column it is in. The box keeps the picture's
// proportions by aspect-ratio, so nothing below it moves; the scale is measured here (Safari works out a
// ratio of two lengths in CSS wrongly).
export function Fit({
  w,
  h,
  className = "",
  children,
}: {
  w: number;
  h: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const fit = () => box.style.setProperty("--fit", String(Math.min(1, box.clientWidth / w)));
    fit();
    if (!("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [w]);

  return (
    <div
      className={`ft-fit ${className}`}
      ref={ref}
      style={{ "--w": w, "--h": h } as CSSProperties}
    >
      <div className="ft-fit-in">{children}</div>
    </div>
  );
}

export function Ksef() {
  return (
    <img
      className="ft-ksef"
      src="/img/logos/ksef.svg"
      alt="KSeF"
      width="44"
      height="14"
      loading="lazy"
      decoding="async"
    />
  );
}

// What a row of files leads with: the app's own mark of the file's type (its assets/file-types artwork,
// copied to public/img/file-types), or a glyph for a folder and a picture
export type FileKind = "pdf" | "word" | "excel" | "video" | "image" | "folder";

export function FileMark({ k, s = 18 }: { k: FileKind; s?: number }) {
  if (k === "image" || k === "folder") return <Ic n={k} s={s} className="ft-mut" />;
  return (
    <img
      className="ft-fm"
      src={`/img/file-types/${k}.svg`}
      alt=""
      width={s}
      height={s}
      loading="lazy"
      decoding="async"
    />
  );
}

// A flat's photo, as the app leads a flip's name with
export function Thumb({ n = 1, s = 20 }: { n?: 1 | 2 | 3 | 4 | 5; s?: number }) {
  return (
    <img
      className="ft-thumb"
      src={`/img/photos/apartment-${n}.jpg`}
      alt=""
      width={s}
      height={s}
      style={{ width: s, height: s }}
      loading="lazy"
      decoding="async"
    />
  );
}

// `busy`: saving, a spinner in its track; `held`: off and not to be turned on yet (a hero's story)
export function Sw({
  on,
  pt,
  busy,
  held,
}: {
  on?: boolean;
  pt?: string;
  busy?: boolean;
  held?: boolean;
}) {
  return (
    <i
      className="ft-sw"
      data-on={on ? "1" : undefined}
      data-pt={pt}
      data-busy={busy ? "1" : undefined}
      data-held={held ? "1" : undefined}
    />
  );
}

// A round tick box of a list: a podetap, a point, a payment. `fresh`: ticked by a hero's story, so the tick
// pops in (feature/live.tsx).
export function Box({
  on,
  sq,
  fresh,
  pt,
}: {
  on?: boolean;
  sq?: boolean;
  fresh?: boolean;
  pt?: string;
}) {
  return (
    <i
      className="ft-box"
      data-pt={pt}
      data-on={on ? "1" : undefined}
      data-sq={sq ? "1" : undefined}
      data-new={fresh ? "1" : undefined}
    >
      {on ? <Ic n="check" s={10} /> : null}
    </i>
  );
}
