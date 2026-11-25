import type { ReactNode, SVGProps } from "react";

// A section's head, drawn as ClickUp's Process Miner draws its own: a mono label over a hairline, the
// headline on the left and, where there is one, a short note at the right edge or under the headline
export function SectionHead({
  label,
  title,
  note,
  split = false,
}: {
  label?: string;
  title: ReactNode;
  note?: ReactNode;
  split?: boolean;
}) {
  return (
    <div className="ag-head" data-rv="1">
      {label ? <p className="ag-eb">{label}</p> : null}
      <i className="ag-hr" />
      <div className={split ? "ag-hd ag-hd-split" : "ag-hd"}>
        <h2>{title}</h2>
        {note ? <p className="ag-note">{note}</p> : null}
      </div>
    </div>
  );
}

// The square a card's icon stands in
export function IconChip({ children }: { children: ReactNode }) {
  return <span className="ag-chip">{children}</span>;
}

// A list of short mono lines, each behind a small lit square
export function Signals({ items }: { items: { text: string; tone?: "ok" | "bad" }[] }) {
  return (
    <ul className="ag-sig">
      {items.map((item) => (
        <li key={item.text} className={item.tone === "bad" ? "bad" : undefined}>
          {item.text}
        </li>
      ))}
    </ul>
  );
}

// The four lit corners of a panel
export function Corners() {
  return (
    <>
      <i className="ag-cn at-tl" />
      <i className="ag-cn tr" />
      <i className="ag-cn bl" />
      <i className="ag-cn br" />
    </>
  );
}

// A thin 24 by 24 glyph. Its parts can be given classes, for the ones that move.
export function Glyph({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const GlyphHome = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M4 11l8 -7l8 7v9h-5v-6h-6v6h-5z" />
  </Glyph>
);
export const GlyphPeople = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M9 11a3.5 3.5 0 1 0 0 -7a3.5 3.5 0 0 0 0 7z" />
    <path d="M3 20v-1a5 5 0 0 1 5 -5h2a5 5 0 0 1 5 5v1" />
    <path d="M16 4.3a3.5 3.5 0 0 1 0 6.5" />
    <path d="M18 14.4a5 5 0 0 1 3 4.6v1" />
  </Glyph>
);
export const GlyphCalendar = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M4 6h16v14h-16z" />
    <path d="M4 10.5h16" />
    <path d="M8.5 3v4" />
    <path d="M15.5 3v4" />
    <path d="M8 14.5h3" />
  </Glyph>
);
export const GlyphDeal = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M4 6h3v3h-3z" />
    <path d="M4 15h3v3h-3z" />
    <path d="M10.5 7.5h9.5" />
    <path d="M10.5 16.5h9.5" />
  </Glyph>
);
export const GlyphPercent = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M7.5 9.5a2 2 0 1 0 0 -4a2 2 0 0 0 0 4z" />
    <path d="M16.5 18.5a2 2 0 1 0 0 -4a2 2 0 0 0 0 4z" />
    <path d="M6 18l12 -12" />
  </Glyph>
);
export const GlyphBars = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path className="b1" d="M6 19v-6" />
    <path className="b2" d="M10 19v-10" />
    <path className="b3" d="M14 19v-14" />
    <path className="b4" d="M18 19v-8" />
  </Glyph>
);
export const GlyphDoc = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M5 3.5h14v17h-14z" />
    <path className="l1" d="M8.5 8h7" />
    <path className="l2" d="M8.5 12h7" />
    <path className="l3" d="M8.5 16h4" />
  </Glyph>
);
export const GlyphTick = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M4 4h16v16h-16z" />
    <path className="tick" pathLength={1} d="M8 12.2l2.8 2.8l5.4 -5.8" />
  </Glyph>
);
export const GlyphClock = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M12 21a9 9 0 1 0 0 -18a9 9 0 0 0 0 18z" />
    <path className="hand" d="M12 12v-5" />
    <path className="hand2" d="M12 12h3.5" />
  </Glyph>
);
export const GlyphLock = (props: SVGProps<SVGSVGElement>) => (
  <Glyph {...props}>
    <path d="M5 11h14v9h-14z" />
    <path className="bow" d="M8 11v-3.5a4 4 0 0 1 8 0v3.5" />
    <path d="M12 14.5v2" />
  </Glyph>
);

// A tick and a warning as the hero's messages and the roles' feeds draw them
export function StateMark({ state }: { state: "ok" | "wait" }) {
  return state === "ok" ? (
    <svg className="ag-mark" viewBox="0 0 16 16" aria-hidden="true">
      <rect width="16" height="16" rx="4" fill="#22c55e" />
      <path
        d="M4.4 8.3l2.3 2.3 4.9-5"
        stroke="#fff"
        strokeWidth="1.9"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg className="ag-mark" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7.4" fill="#f5b83d" />
    </svg>
  );
}
