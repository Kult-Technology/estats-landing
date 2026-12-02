import { useEffect, useRef, type CSSProperties, type ReactNode, type SVGProps } from "react";

import { WORKSPACE, WorkspaceChip } from "../workspace-chip";
import { AppIcon, type AppIconName } from "./app-icons";
import { PEOPLE, type Category, type PersonId, type Stage, zl } from "./data";

// Parts the /flipy page shares: the marks drawn in its app windows, the people and the window itself.
// The page shows Estats as it is in its dark theme (checked in the app 2026-11-26): the rail, the Flipy
// panel, a flip's tabs. The numbers are one example set across the whole page: Mokotów 12/3 bought for
// 470 000 zł with an 83 000 zł renovation budget, 48 300 zł spent, a realistic price of 631 000 zł and so
// +78 000 zł of profit at 14,1% ROI. Marta W. put in 200 000 zł for 40% of the profit.

type GlyphProps = SVGProps<SVGSVGElement>;

// The page's glyphs are the app's own (app-icons.tsx), each under the name the page calls it by
const glyph = (name: AppIconName) =>
  function Glyph(props: GlyphProps) {
    return <AppIcon {...props} name={name} />;
  };

export const GHome = glyph("home");
export const GFlips = glyph("rail-flips");
export const GFlipsOn = glyph("rail-flips-filled");
export const GDocs = glyph("rail-docs");
export const GTeams = glyph("rail-teams");
export const GLayout = glyph("layout");
export const GFlag = glyph("flag");
export const GCheck = glyph("check");
export const GTask = glyph("check-square");
export const GWallet = glyph("wallet");
export const GReceipt = glyph("receipt");
export const GBank = glyph("bank");
export const GFile = glyph("file");
export const GMessage = glyph("message");
export const GUsers = glyph("users");
export const GCalendar = glyph("calendar");
export const GTag = glyph("tag");
export const GFolder = glyph("folder");
export const GWrench = glyph("wrench");
export const GDots = glyph("nine-dots");
export const GInvite = glyph("invite");
export const GSearch = glyph("search");
export const GBell = glyph("bell");
export const GPlus = glyph("plus");
export const GShare = glyph("share");
export const GChevron = glyph("chevron-down");
export const GChevronLeft = glyph("chevron-left");
export const GChevronRight = glyph("chevron-right");
export const GHistory = glyph("history");
export const GTrash = glyph("trash");
export const GGlobe = glyph("website");
export const GEye = glyph("eye");
export const GEyeOff = glyph("eye-off");
export const GKey = glyph("key");
export const GHammer = glyph("hammer");
export const GCoins = glyph("coins");
export const GPercent = glyph("percent");
export const GTemplate = glyph("template");
export const GBriefcase = glyph("briefcase");
export const GClock = glyph("clock");

// Estats' mark (public/img/brand/mark.svg): a rounded tile with the E cut out of it, in the current colour
export function Mark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={Math.round((size * 1151) / 1098)}
      viewBox="348 595 1098 1151"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(0 2400) scale(.1 -.1)">
        <path d="M5365 17954 c-421 -47 -818 -223 -1132 -503 -327 -291 -558 -703 -640 -1143 l-27 -143 -4 -3810 c-2 -2685 0 -3844 8 -3925 30 -315 127 -594 302 -860 100 -153 174 -244 304 -371 328 -318 716 -504 1172 -563 111 -14 482 -16 3615 -16 3872 0 3628 -4 3896 66 350 91 646 255 900 499 308 295 513 664 593 1065 l23 115 3 3830 c2 2729 0 3861 -8 3939 -43 427 -193 791 -454 1103 -347 417 -829 670 -1375 723 -67 7 -1308 10 -3580 9 -2834 -1 -3498 -4 -3596 -15z m6369 -2696 c-77 -79 -331 -343 -564 -588 -233 -245 -475 -498 -537 -562 l-112 -118 -1536 0 c-1318 0 -1535 -2 -1528 -14 4 -8 215 -241 468 -518 253 -276 593 -648 755 -826 162 -177 297 -321 300 -320 8 4 583 607 629 661 l33 37 757 0 756 -1 -1200 -1194 -1200 -1194 881 -1 882 0 508 -532 c280 -293 584 -612 676 -708 93 -96 168 -177 168 -180 0 -3 -1307 -4 -2905 -2 l-2905 2 0 3100 0 3100 2907 0 2907 0 -140 -142z" />
      </g>
    </svg>
  );
}

export function Face({ who, size = 18 }: { who: PersonId; size?: number }) {
  return (
    <img
      className="fy-face"
      src={PEOPLE[who].face}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
    />
  );
}

export function Who({ who }: { who: PersonId }) {
  return (
    <span className="fy-who">
      <Face who={who} />
      {PEOPLE[who].name}
    </span>
  );
}

export function KsefMark({ className = "fy-ksef" }: { className?: string }) {
  return (
    <img
      className={className}
      src="/img/logos/ksef.svg"
      alt="KSeF"
      width="52"
      height="16"
      loading="lazy"
      decoding="async"
    />
  );
}

// A progress bar, its fill in azure (orange once a category is over its plan)
export function Bar({ value }: { value: number }) {
  return (
    <i className="fy-bar">
      <s style={{ width: `${Math.min(100, value)}%` }} />
    </i>
  );
}

export function StageRow({ stage, n, value }: { stage: Stage; n: number; value?: number }) {
  const done = value ?? stage.done;
  return (
    <div className="fy-st">
      <i className="fy-n" data-st={done >= 100 ? "done" : done > 0 ? "now" : "next"}>
        {done >= 100 ? <GCheck width="12" /> : n}
      </i>
      <span>{stage.name}</span>
      <em>{stage.end}</em>
      <Bar value={done} />
      <small>{done}%</small>
    </div>
  );
}

export function BudgetRow({ c, short = false }: { c: Category; short?: boolean }) {
  const over = c.spent > c.plan;
  return (
    <div className="fy-bd" data-over={over ? "1" : undefined}>
      <span>{c.name}</span>
      <Bar value={(c.spent / c.plan) * 100} />
      <em>
        {short
          ? over
            ? `+${zl(c.spent - c.plan)} ponad`
            : zl(c.spent)
          : `${zl(c.spent)} / ${zl(c.plan)}`}
      </em>
    </div>
  );
}

// The tabs of a flip, as the app names and marks them (frontend/src/features/flips/tabs.ts)
export type TabId =
  "summary" | "stages" | "tasks" | "costs" | "invoices" | "financing" | "docs" | "updates";
const FLIP_TABS: { id: TabId; label: string; Icon: (p: GlyphProps) => ReactNode }[] = [
  { id: "summary", label: "Podsumowanie", Icon: GLayout },
  { id: "stages", label: "Etapy", Icon: GFlag },
  { id: "tasks", label: "Zadania", Icon: GTask },
  { id: "costs", label: "Koszty", Icon: GWallet },
  { id: "invoices", label: "Faktury", Icon: GReceipt },
  { id: "financing", label: "Finansowanie", Icon: GBank },
  { id: "docs", label: "Dokumenty", Icon: GFile },
  { id: "updates", label: "Aktualności", Icon: GMessage },
];

// Estats in a window: the top bar, the rail, the Flipy panel and one flip open on a tab. It is drawn at a
// fixed size (--w by --h) and scaled down to its column on narrower screens. The box keeps the window's
// proportions by aspect-ratio, so nothing below moves; the scale itself is measured here, as Safari works
// out atan2() of a container's width wrongly, and the stylesheet's per-width guess holds until then. The
// stylesheet may draw a window narrower than `width` (the hero leaves out its Flipy panel on a phone), so
// the scale follows the width the window is drawn at.
export function AppWindow({
  tab,
  hint,
  face,
  width,
  height,
  children,
}: {
  tab: TabId;
  hint: ReactNode;
  face: PersonId;
  width: number;
  height: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const app = box?.firstElementChild as HTMLElement | null;
    if (!box || !app) return;
    const fit = () =>
      box.style.setProperty(
        "--fit",
        String(Math.min(1, box.clientWidth / (app.offsetWidth || width))),
      );
    fit();
    if (!("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div className="fy-fit" ref={ref} style={{ "--w": width, "--h": height } as CSSProperties}>
      <div className="fy-app" aria-hidden="true">
        <div className="fy-app-top">
          <WorkspaceChip dark />
          <span className="fy-app-hint">
            <GCalendar width="14" />
            {hint}
          </span>
          <span className="fy-app-search">
            <GSearch width="14" />
            Szukaj w {WORKSPACE}
            <kbd>⌘K</kbd>
          </span>
          <span className="fy-app-r">
            <b className="fy-app-new">
              <GPlus width="13" />
              Nowy
            </b>
            <GBell width="16" />
            <Face who={face} size={26} />
          </span>
        </div>
        <div className="fy-app-body">
          <nav className="fy-rail">
            <span>
              <i>
                <GHome />
              </i>
              Główna
            </span>
            <span data-on="1">
              <i>
                <GFlipsOn />
              </i>
              Flipy
            </span>
            <span>
              <i>
                <GDocs />
              </i>
              Dysk
            </span>
            <span>
              <i>
                <GWrench />
              </i>
              Ekipy
            </span>
            <span>
              <i>
                <GTeams />
              </i>
              Zespoły
            </span>
            <span>
              <i>
                <GDots />
              </i>
              Więcej
            </span>
            <span className="fy-rail-foot">
              <i>
                <GInvite />
              </i>
              Zaproś
            </span>
          </nav>
          <div className="fy-panel">
            <p className="fy-panel-h">
              Flipy
              <GPlus width="14" />
            </p>
            <p className="fy-tree">
              <span>
                <GFlips width="15" />
                Wszystkie flipy
              </span>
              <span>
                <GBriefcase width="15" />
                Inwestycje
              </span>
              <span>
                <GCalendar width="15" />
                Kalendarz
              </span>
              <span>
                <GTemplate width="15" />
                Szablony
              </span>
            </p>
            <p className="fy-grp">
              Aktywne <em>2</em>
            </p>
            <p className="fy-flips">
              <span data-on="1">
                <i className="fy-dot" data-c="amber" />
                Mokotów 12/3
              </span>
              <span>
                <i className="fy-dot" data-c="amber" />
                Żoliborz 2/5
              </span>
            </p>
            <p className="fy-grp">
              Zarezerwowane <em>1</em>
            </p>
            <p className="fy-flips">
              <span>
                <i className="fy-dot" data-c="blue" />
                Ursynów 8/12
              </span>
            </p>
            <p className="fy-grp">
              Sprzedane <em>1</em>
            </p>
            <p className="fy-flips">
              <span>
                <i className="fy-dot" data-c="grey" />
                Wola 3/21
              </span>
            </p>
          </div>
          <div className="fy-main">
            <p className="fy-crumb">
              <span>Flipy</span>/<b>Mokotów 12/3</b>
              <i className="fy-pill" data-c="amber">
                Aktywne
              </i>
              <span className="fy-crumb-r">
                <GShare width="14" />
                Udostępnij
              </span>
            </p>
            <p className="fy-atabs">
              {FLIP_TABS.map(({ id, label, Icon }) => (
                <span key={id} data-on={id === tab ? "1" : undefined}>
                  <Icon width="14" />
                  {label}
                </span>
              ))}
            </p>
            <div className="fy-content">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// A section's head as ClickUp's Artifacts page draws it: a mono label in blue over a big headline, the
// second half of the headline in grey
export function Head({
  label,
  title,
  sub,
  className = "",
}: {
  label?: string;
  title: ReactNode;
  sub?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`fy-head ${className}`} data-rv="1">
      {label ? <p className="fy-label">{label}</p> : null}
      <h2 className="fy-h2">{title}</h2>
      {sub ? <p className="fy-sub">{sub}</p> : null}
    </div>
  );
}
