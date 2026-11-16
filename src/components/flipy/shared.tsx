import type { ReactNode, SVGProps } from "react";

// A section's head, drawn as ClickUp's Super Agents page draws its own: a bracketed mono label over a
// hairline, the headline on the left and a short note or a quote on the right
export function SectionHead({
  label,
  title,
  aside,
}: {
  label: string;
  title: ReactNode;
  aside: ReactNode;
}) {
  return (
    <div data-rv="1">
      <p className="fyeb">[ {label} ]</p>
      <div className="fyhr" />
      <div className="fyhd">
        <h2>{title}</h2>
        <div className="fyas">{aside}</div>
      </div>
    </div>
  );
}

// A quote the site already publishes (the home page's testimonials), set as ClickUp sets its quotes
export function SectionQuote({ text, who }: { text: string; who: string }) {
  return (
    <figure className="fyqt">
      <blockquote>„{text}”</blockquote>
      <figcaption>- {who}</figcaption>
    </figure>
  );
}

type GlyphProps = SVGProps<SVGSVGElement>;

const glyph = (d: string) =>
  function Glyph(props: GlyphProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <path d={d} />
      </svg>
    );
  };

// The roles' marks, as the app draws them beside a person's role
export const GlyphFlipper = glyph("M4 11.5L12 5l8 6.5 M6.5 9.8V20h11V9.8 M10 20v-5h4v5");
export const GlyphHelmet = glyph("M3 18h18 M5 18v-2a7 7 0 0 1 14 0v2 M10 9.5V5.5h4v4");
export const GlyphWrench = glyph(
  "M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5v3h3l5.8-5.8a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z",
);
export const GlyphTag = glyph("M20.5 12.5l-8 8-9-9V3.5h8z M7.5 7.5h.01");
export const GlyphTrend = glyph("M3 17l6-6 4 4 8-8 M15 7h6v6");
export const GlyphLayers = glyph("M12 3l9 5-9 5-9-5z M3 13l9 5 9-5");
export const GlyphReceipt = glyph("M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6");
export const GlyphCamera = glyph("M4 8h3l2-3h6l2 3h3v11H4z M12 16.5a3 3 0 1 0 0-6a3 3 0 0 0 0 6z");
export const GlyphTask = glyph("M4 4h16v16H4z M8 12l3 3 5-6");
export const GlyphCalendar = glyph("M4 6h16v14H4z M4 10h16 M9 3v5 M15 3v5");
export const GlyphFile = glyph("M7 3h7l5 5v13H7z M14 3v5h5");
export const GlyphFolder = glyph("M3 7h7l2 2h9v10H3z");
export const GlyphList = glyph("M4 5h4v4H4z M11 7h9 M4 14h4v4H4z M11 16h9");
export const GlyphBuilding = glyph(
  "M3 21h18 M5 21V7l7-4v18 M12 21V9l7 3v9 M8 9h1 M8 13h1 M8 17h1 M15 14h1 M15 17h1",
);
