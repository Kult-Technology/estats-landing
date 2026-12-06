import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

import type { Question } from "./faq";
import { PLATFORM, tie } from "./data";
import { FaqList, Start, Strip } from "./kit";
import { Live } from "./live";
import type { Step } from "./story";
import { Fit, Ic, type IcName } from "./ui";

// The parts of ClickUp's Sheets page (clickup.com/features/sheets, measured 2026-11-29). It is a template
// of its own, apart from the one kit.tsx holds: a centred hero over one wide picture, rows whose pictures
// lie in grey cards, one feature in a grey card, a grid of six, two cards that answer "which one", link
// tiles and a black closing card. The frame is 1120px and every section keeps 120px above and below.

export function XSec({ children }: { children: ReactNode }) {
  return (
    <section className="ft-xs">
      <div className="ft-xw">{children}</div>
    </section>
  );
}

// A centred head: the mono label, the headline (60px, or 48px with `small`) and a line under it
export function XHead({
  label,
  title,
  sub,
  small,
}: {
  label?: string;
  title: ReactNode;
  sub?: ReactNode;
  small?: boolean;
}) {
  return (
    <div className="ft-xhead" data-rv="1">
      {label ? <p className="ft-label">{label}</p> : null}
      <h2 className="ft-xh2 ft-grad" data-s={small ? "m" : undefined}>
        {tie(title)}
      </h2>
      {sub ? <p className="ft-xp">{tie(sub)}</p> : null}
    </div>
  );
}

// The words in the middle, the button under them, then the app in one wide window
export function HeroCentre({
  label,
  pill,
  title,
  sub,
  height = 425,
  story,
  children,
}: {
  label: string;
  pill?: ReactNode;
  title: ReactNode;
  sub: ReactNode;
  height?: number;
  // The beats the window plays, as ClickUp's Sheets hero does (live.tsx)
  story?: Step[];
  children: ReactNode;
}) {
  return (
    <section className="ft-xhero">
      <div className="ft-xw">
        <div className="ft-xhero-l">
          <p className="ft-label">{label}</p>
          {pill ? <span className="ft-xnew">{pill}</span> : null}
        </div>
        <h1 className="ft-xh1 ft-grad">{tie(title)}</h1>
        <p className="ft-xsub">{tie(sub)}</p>
        <div className="ft-xcta">
          <Start />
        </div>
        <div className="ft-xhero-m">
          <Fit w={1024} h={height}>
            {story ? <Live script={story}>{children}</Live> : children}
          </Fit>
        </div>
      </div>
      <Strip />
    </section>
  );
}

export function Shots({ children }: { children: ReactNode }) {
  return <div className="ft-shots">{children}</div>;
}

// Words beside a picture that lies in a grey card. `flip` puts the picture first.
export function Shot({
  flip,
  label,
  title,
  text,
  children,
}: {
  flip?: boolean;
  label: string;
  title: ReactNode;
  text: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="ft-shot" data-flip={flip ? "1" : undefined} data-rv="1">
      <div className="ft-shot-c">
        <p className="ft-label">{label}</p>
        <h3>{tie(title)}</h3>
        <p className="ft-xp">{tie(text)}</p>
      </div>
      <div className="ft-shot-m">
        <Fit w={616} h={462}>
          {children}
        </Fit>
      </div>
    </div>
  );
}

// One feature in a grey card of its own: the words on the left, a window on the right
export function Spot({
  label,
  title,
  text,
  children,
}: {
  label: string;
  title: ReactNode;
  text: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="ft-spot" data-rv="1">
      <div>
        <p className="ft-label">{label}</p>
        <h2 className="ft-xh2 ft-grad" data-s="m">
          {tie(title)}
        </h2>
        <p className="ft-xp">{tie(text)}</p>
      </div>
      <div className="ft-spot-m">
        <Fit w={500} h={500}>
          {children}
        </Fit>
      </div>
    </div>
  );
}

export type Point = { icon: IcName; title: string; text: string };

export function Points({ items }: { items: Point[] }) {
  return (
    <ul className="ft-pts" data-rv="1">
      {items.map((item) => (
        <li key={item.title}>
          <span>
            <Ic n={item.icon} s={20} />
          </span>
          <h3>{tie(item.title)}</h3>
          <p>{tie(item.text)}</p>
        </li>
      ))}
    </ul>
  );
}

export type Side = { title: string; icon?: IcName; text: string; foot: string; on?: boolean };

// Two cards side by side for two things that are easy to mix up; the page's own is lit
export function Versus({ cards }: { cards: [Side, Side] }) {
  return (
    <div className="ft-vs" data-rv="1">
      {cards.map((card) => (
        <div key={card.title} className="ft-vs-c" data-on={card.on ? "1" : undefined}>
          <h3>
            {card.icon ? <Ic n={card.icon} s={22} /> : null}
            {tie(card.title)}
          </h3>
          <p className="ft-xp">{tie(card.text)}</p>
          <p className="ft-vs-f">{tie(card.foot)}</p>
        </div>
      ))}
    </div>
  );
}

const Out = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M7 17 17 7M9 7h8v8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// The rest of Estats as link tiles, under a head that reads from the left
export function Tiles({
  label,
  title,
  text,
  self,
}: {
  label: string;
  title: ReactNode;
  text: ReactNode;
  self: string;
}) {
  return (
    <div data-rv="1">
      <div className="ft-tiles-h">
        <p className="ft-label">{label}</p>
        <h2 className="ft-xh2 ft-grad" data-s="m">
          {tie(title)}
        </h2>
        <p className="ft-xp">{tie(text)}</p>
      </div>
      <ul className="ft-tiles">
        {PLATFORM.filter((item) => item.to !== self).map((item) => (
          <li key={item.to}>
            <Link to={item.to}>
              <span style={{ "--tile": item.tile } as CSSProperties}>
                <Ic n={item.icon} s={20} />
              </span>
              {tie(item.title)}
              <Out />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function XFaq({ label, title, items }: { label: string; title: string; items: Question[] }) {
  return (
    <XSec>
      <XHead label={label} title={title} small />
      <FaqList items={items} />
    </XSec>
  );
}

// The page's last card: black, the line in the middle and a glow rising from its foot
export function ClosingDark({ title, text }: { title: ReactNode; text: ReactNode }) {
  return (
    <XSec>
      <div className="ft-xend" data-rv="1">
        <h2>{tie(title)}</h2>
        <p>{tie(text)}</p>
        <Start tone="w" />
      </div>
    </XSec>
  );
}
