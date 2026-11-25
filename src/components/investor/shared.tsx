import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { IconProductInvestor } from "../icons";

// A section's head, drawn as ClickUp's Brain page draws its own: a mono label over a hairline, the headline
// on the left and, where there is one, a short note with the small white button at the right
export function SectionHead({
  label,
  title,
  note,
  join = false,
}: {
  label: string;
  title: ReactNode;
  note?: ReactNode;
  join?: boolean;
}) {
  return (
    <div className="iw-head" data-rv="1">
      <p className="iw-eb">{label}</p>
      <i className="iw-hr" />
      <div className="iw-hd">
        <h2>{title}</h2>
        {note || join ? (
          <div className={note ? "iw-hn" : "iw-hn only"}>
            {note ? <p>{note}</p> : null}
            {join ? <JoinSmall /> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function JoinSmall() {
  return (
    <Link className="iw-sm" to="/waitlista">
      Dołącz do listy
    </Link>
  );
}

// The product's growing coins on their own tile. The tile and the coins are both odd or both even, so the
// coins lie on whole pixels.
export function Coins({ size = 13 }: { size?: number }) {
  return (
    <i className="iw-mk">
      <IconProductInvestor width={size} height={size} aria-hidden="true" />
    </i>
  );
}

// The companies whose flips the example investor funds, and the investor's own account, each by a photograph of
// its sign
const LOGOS = {
  f: "flip-invest",
  k: "kamienica",
  d: "dom-i-klucz",
  me: "fundusz-rodzinny",
} as const;

export type FirmId = keyof typeof LOGOS;

export function Firm({ id }: { id: FirmId }) {
  return (
    <img
      className="iw-firm"
      src={`/img/inwestor/firms/${LOGOS[id]}.webp`}
      alt=""
      width="192"
      height="192"
      loading="lazy"
      decoding="async"
    />
  );
}

// The same companies by their full logos, the mark with the name set in its own letters
const FULL = {
  f: { name: "Flip Invest", width: 377 },
  k: { name: "Kamienica", width: 352 },
  d: { name: "Dom i Klucz", width: 435 },
} as const;

export function FirmLogo({ id }: { id: keyof typeof FULL }) {
  return (
    <img
      className={`iw-flogo ${id}`}
      src={`/img/inwestor/firms/${LOGOS[id]}-logo.webp`}
      alt={FULL[id].name}
      width={FULL[id].width}
      height="84"
      loading="lazy"
      decoding="async"
    />
  );
}

// The white arrow that presses something in a dark window, as ClickUp draws it
export function Cursor() {
  return (
    <svg className="iw-cur" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path
        d="M5.2 3.6c-.5-.2-1 .3-.8.8l5.6 15.2c.2.6 1 .6 1.3 0l2.5-5.6 5.6-2.5c.6-.3.6-1.1 0-1.3z"
        fill="#fff"
      />
    </svg>
  );
}

export const Tick = ({ size = 12 }: { size?: number }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" aria-hidden="true">
    <path
      d="M3.2 8.4l3.1 3.1 6.5-7"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
