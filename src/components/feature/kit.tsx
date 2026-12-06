import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { useReveal } from "../../hooks/use-reveal";
import { flag } from "../../lib/ui";
import { HoverRing } from "../hover-ring";
import { SiteFooter } from "../site-footer";
import { SiteNav } from "../site-nav";
import { PLATFORM, tie } from "./data";
import type { Question } from "./faq";
import { Live } from "./live";
import type { Step as StoryStep } from "./story";
import { Fit, Ic, type IcName } from "./ui";

// The parts ClickUp builds its feature pages from (clickup.com/features/*, measured 2026-11-28), each
// under the name of what it shows. A page picks the ones its ClickUp page has, in that page's order.

const Arrow = () => (
  <svg
    className="ft-arrow"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// The pages' one button, worded as ClickUp's "Get started. It's FREE". A page shows it where it opens and
// where it closes, never beside every row: a button under each picture read as too many. Registration is
// by waiting list, so it leads there.
export function Start({ tone }: { tone?: "g" | "w" }) {
  return (
    <Link className={`btn${tone ? ` btn-${tone}` : ""}`} to="/waitlista">
      {/* The blue hover ring, on the dark button only */}
      {tone ? null : <HoverRing />}
      Zacznij. ZA DARMO
      <Arrow />
    </Link>
  );
}

export function Page({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);
  return (
    <div className="es ft" ref={rootRef}>
      <SiteNav />
      <main className="ft-m">{children}</main>
      <SiteFooter />
    </div>
  );
}

// What Estats takes the place of: each mark leads to its comparison page (ClickUp shows its customers here)
const MARKS = [
  { to: "/porownaj/estats-vs-arkusze-google", src: "google-sheets", name: "Arkusze Google" },
  { to: "/porownaj/estats-vs-whatsapp", src: "whatsapp", name: "WhatsApp" },
  { to: "/porownaj/estats-vs-trello", src: "trello", name: "Trello" },
  { to: "/porownaj/estats-vs-dysk-google", src: "google-drive", name: "Dysk Google" },
  { to: "/porownaj/estats-vs-kalendarz-google", src: "google-calendar", name: "Kalendarz Google" },
] as const;

export function Strip() {
  return (
    <div className="ft-strip">
      <p>Zamiast</p>
      <ul>
        {MARKS.map((m) => (
          <li key={m.src}>
            <Link to={m.to}>
              <img src={`/img/logos/${m.src}.svg`} alt="" width="20" height="20" />
              {m.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The words on the left, the app on the right and running off the edge of the page
export function Hero({
  label,
  title,
  sub,
  more,
  height = 544,
  story,
  children,
}: {
  label?: string;
  title: ReactNode;
  sub: ReactNode;
  // A second paragraph, as Notepad's hero has
  more?: ReactNode;
  height?: number;
  // The beats the window plays, as ClickUp's Views and Sheets heroes do (live.tsx)
  story?: StoryStep[];
  children: ReactNode;
}) {
  return (
    <section className="ft-hero" style={{ "--hh": `${height}px` } as CSSProperties}>
      <div className="ft-hero-in">
        <div className="ft-hero-c">
          {label ? <p className="ft-label">{label}</p> : null}
          <h1 className="ft-h1 ft-grad">{tie(title)}</h1>
          <p className="ft-txt">{tie(sub)}</p>
          {more ? <p className="ft-txt">{tie(more)}</p> : null}
          <div className="ft-cta">
            <Start />
          </div>
        </div>
        <div className="ft-hero-m">
          <div className="ft-hero-win">
            <Fit w={813} h={height - 2}>
              {story ? <Live script={story}>{children}</Live> : children}
            </Fit>
          </div>
        </div>
      </div>
      <Strip />
    </section>
  );
}

// ClickUp's Docs hero: the words above, then one wide card with the app lying on a wash of colour
export function HeroStack({
  label,
  title,
  sub,
  height = 590,
  story,
  children,
}: {
  label?: string;
  title: ReactNode;
  sub: ReactNode;
  height?: number;
  story?: StoryStep[];
  children: ReactNode;
}) {
  return (
    <section className="ft-shero">
      <div className="ft-shero-in">
        <div className="ft-shero-c">
          {label ? <p className="ft-label">{label}</p> : null}
          <h1 className="ft-h1 ft-grad">{tie(title)}</h1>
          <p className="ft-txt">{tie(sub)}</p>
          <div className="ft-cta">
            <Start />
          </div>
        </div>
        <div className="ft-shero-m">
          <i className="ft-shero-bg" />
          <i className="ft-grain" />
          <Fit w={1080} h={height}>
            {story ? <Live script={story}>{children}</Live> : children}
          </Fit>
        </div>
      </div>
      <Strip />
    </section>
  );
}

// A section's centred head: a mono label, the headline, a line under it. `left` sets it flush with the
// card under it, as Notepad's "How to Use" head is.
export function Head({
  label,
  title,
  sub,
  left,
}: {
  label?: string;
  title: ReactNode;
  sub?: ReactNode;
  left?: boolean;
}) {
  return (
    <div className="ft-head" data-a={left ? "l" : undefined} data-rv="1">
      {label ? <p className="ft-label">{label}</p> : null}
      <h2 className="ft-h2 ft-grad">{tie(title)}</h2>
      {sub ? <p className="ft-txt">{tie(sub)}</p> : null}
    </div>
  );
}

export function Sec({ children }: { children: ReactNode }) {
  return (
    <section className="ft-sec">
      <div className="ft-w">{children}</div>
    </section>
  );
}

const Spark = ({ at }: { at: "t" | "b" }) => (
  <svg className="ft-spark" data-at={at} viewBox="0 0 11 11" aria-hidden="true">
    <path
      fill="currentColor"
      d="M5.5 0C5.5 3.6 7.4 5.5 11 5.5 7.4 5.5 5.5 7.4 5.5 11 5.5 7.4 3.6 5.5 0 5.5 3.6 5.5 5.5 3.6 5.5 0Z"
    />
  </svg>
);

// Words beside a picture. `flip` puts the picture first.
export function Row({
  flip,
  label,
  title,
  text,
  height = 424,
  children,
}: {
  flip?: boolean;
  label?: string;
  title: ReactNode;
  text: ReactNode;
  height?: number;
  children: ReactNode;
}) {
  return (
    <div className="ft-row" data-flip={flip ? "1" : undefined} data-rv="1">
      <i className="ft-row-line" />
      <Spark at="t" />
      <Spark at="b" />
      <div className="ft-row-c">
        {label ? <p className="ft-label">{label}</p> : null}
        <h3 className="ft-h3">{tie(title)}</h3>
        <p className="ft-txt">{tie(text)}</p>
      </div>
      <div className="ft-row-m">
        <Fit w={540} h={height}>
          {children}
        </Fit>
      </div>
    </div>
  );
}

export function Rows({ children }: { children: ReactNode }) {
  return <div className="ft-rows">{children}</div>;
}

// Two cards side by side: how it goes without the feature and with it
export function Compare({
  before,
  after,
  k,
}: {
  before: { title: string; items: string[] };
  after: { title: string; items: string[] };
  // "x" is the Sheets page's cut of it: full width, larger type
  k?: "x";
}) {
  return (
    <div className="ft-cmp" data-k={k} data-rv="1">
      <div className="ft-cmp-card" data-k="b">
        <h3>{tie(before.title)}</h3>
        <ul>
          {before.items.map((item) => (
            <li key={item}>
              <Ic n="x" s={14} />
              {tie(item)}
            </li>
          ))}
        </ul>
      </div>
      <div className="ft-cmp-card" data-k="a">
        <h3>{tie(after.title)}</h3>
        <ul>
          {after.items.map((item) => (
            <li key={item}>
              <Ic n="check" s={14} />
              {tie(item)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ClickUp's dark card: the logo, a line and the app lit from behind (its glow in blues)
export function Banner({
  title,
  text,
  cta,
  children,
}: {
  title: ReactNode;
  text: ReactNode;
  cta?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="ft-ban" data-rv="1">
      <i className="ft-glow" />
      <i className="ft-grain" />
      <div className="ft-ban-c">
        <img src="/img/brand/logo-white.svg" alt="Estats" width="124" height="39" loading="lazy" />
        <h3>{tie(title)}</h3>
        <p>{tie(text)}</p>
        {cta ? <Start tone="w" /> : null}
      </div>
      <div className="ft-ban-m">{children}</div>
    </div>
  );
}

export type GridItem = { icon: IcName; title: string; text: string };

export function Grid({ items }: { items: GridItem[] }) {
  return (
    <ul className="ft-grid" data-rv="1">
      {items.map((item) => (
        <li key={item.title} className="ft-gi">
          <span className="ft-gi-ic">
            <Ic n={item.icon} s={28} />
          </span>
          <div>
            <h3>{tie(item.title)}</h3>
            <p>{tie(item.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Platform({ self }: { self: string }) {
  return (
    <ul className="ft-grid" data-k="p" data-rv="1">
      {PLATFORM.filter((item) => item.to !== self).map((item) => (
        <li key={item.to}>
          <Link className="ft-gi" to={item.to}>
            <span className="ft-gi-ic" style={{ "--tile": item.tile } as CSSProperties}>
              <Ic n={item.icon} s={20} />
            </span>
            <div>
              <h3>{tie(item.title)}</h3>
              <p>{tie(item.text)}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// What /bezpieczenstwo says, in four marks
const SECURITY: [IcName, string][] = [
  ["shield", "RODO"],
  ["lock", "Szyfrowanie"],
  ["key", "2FA"],
  ["website", "Polska i UE"],
];

export function Security() {
  return (
    <section className="ft-sec">
      <div className="ft-w">
        <div className="ft-secu" data-rv="1">
          <h2>
            <span className="hfade">
              Bezpieczeństwo
              <span>na każdym kroku</span>
            </span>
          </h2>
          <ul className="ft-secu-g">
            {/* the names stand under the tiles on a wide screen and inside them on a narrow one */}
            {SECURITY.map(([icon, name]) => (
              <li key={icon}>
                <Ic n={icon} s={44} />
                <span>{name}</span>
              </li>
            ))}
          </ul>
          <div className="ft-secu-f">
            <Link to="/bezpieczenstwo">
              <Ic n="shield" s={16} />
              Zobacz zabezpieczenia
            </Link>
            <ul>
              {SECURITY.map(([icon, name]) => (
                <li key={icon}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({
  label,
  title,
  items,
}: {
  label?: string;
  title: ReactNode;
  items: Question[];
}) {
  return (
    <Sec>
      <Head label={label} title={title} />
      <FaqList items={items} />
    </Sec>
  );
}

export function FaqList({ items }: { items: Question[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="ft-qs" data-rv="1">
      {items.map((item, i) => (
        <div key={item.q} className="ft-qa" data-on={flag(open === i)}>
          <button
            type="button"
            aria-expanded={open === i}
            aria-controls={`ft-a-${i}`}
            onClick={() => setOpen((was) => (was === i ? -1 : i))}
          >
            <span>{tie(item.q)}</span>
            <Ic n="chevron-down" s={18} />
          </button>
          <div className="ft-an" id={`ft-a-${i}`}>
            <p>{tie(item.a)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ClickUp's last card: the line, the button and the app rising from the card's foot
export function Closing({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className="ft-end">
      <div className="ft-end-in" data-rv="1">
        <i className="ft-end-bg" />
        <i className="ft-grain" />
        <div className="ft-end-c">
          <h2>{tie(title)}</h2>
          <div className="ft-end-r">
            <Start tone="g" />
          </div>
        </div>
        <div className="ft-end-m">
          <div className="ft-end-d">
            <Fit w={1172} h={470}>
              {children}
            </Fit>
          </div>
          {/* a phone gets the app at the hero's width: narrower than the desktop card's, so it stays
              readable, and the width every window's columns were laid out for */}
          <div className="ft-end-p">
            <Fit w={813} h={474}>
              {children}
            </Fit>
          </div>
        </div>
      </div>
    </section>
  );
}

export type BentoCard = {
  title: string;
  lead: string;
  text?: string;
  wide?: boolean;
  size: [number, number];
  media: ReactNode;
};
export type Small = { icon: IcName; title: string; text: string };

export function Bento({
  cards,
  smalls,
  k,
}: {
  cards: BentoCard[];
  smalls?: Small[];
  // "c" is Calendar's cut: two cards a row, the wide one three fifths of it
  k?: "c";
}) {
  return (
    <div className="ft-bento" data-k={k} data-rv="1">
      {cards.map((card) => (
        <div key={card.title} className="ft-bc" data-w={card.wide ? "1" : undefined}>
          <div className="ft-bc-t">
            <h3>{tie(card.title)}</h3>
            <p>{tie(card.lead)}</p>
            {card.text ? <p>{tie(card.text)}</p> : null}
          </div>
          <div className="ft-bc-m">
            <Fit w={card.size[0]} h={card.size[1]}>
              {card.media}
            </Fit>
          </div>
        </div>
      ))}
      {smalls ? (
        <ul className="ft-smalls">
          {smalls.map((item) => (
            <li key={item.title}>
              <h3>
                <Ic n={item.icon} s={18} />
                {tie(item.title)}
              </h3>
              <p>{tie(item.text)}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export type Tab = { name: string; text: string; media: ReactNode };

// A picture with tabs beside it: the tab picks the picture and the line under the tabs
export function Tabs({ label, title, tabs }: { label: string; title: ReactNode; tabs: Tab[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="ft-tabs" data-rv="1">
      <div className="ft-tabs-m">
        <div className="ft-tabs-st">
          {tabs.map((tab, i) => (
            <div key={tab.name} data-on={flag(on === i)}>
              <Fit w={459} h={329}>
                {tab.media}
              </Fit>
            </div>
          ))}
        </div>
      </div>
      <div className="ft-tabs-c">
        <p className="ft-label">{label}</p>
        <h3>{tie(title)}</h3>
        <div className="ft-tablist" role="tablist">
          {tabs.map((tab, i) => (
            <button
              key={tab.name}
              type="button"
              role="tab"
              aria-selected={on === i}
              data-on={flag(on === i)}
              onClick={() => setOn(i)}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <div className="ft-tabs-tx">
          {tabs.map((tab, i) => (
            <p key={tab.name} className="ft-txt" data-on={flag(on === i)}>
              {tie(tab.text)}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export type Article = {
  name: string;
  points: [string, string][];
  height?: number;
  media: ReactNode;
};

// Articles one under another, a list of them pinned beside: the list lights the article on screen and a
// press scrolls to it
export function SideNav({
  label,
  title,
  items,
}: {
  label: string;
  title: ReactNode;
  items: Article[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const articles = [...root.querySelectorAll("article")];
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = 0;
      articles.forEach((article, i) => {
        if (article.getBoundingClientRect().top <= line) current = i;
      });
      setOn(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    ref.current
      ?.querySelectorAll("article")
      [i]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="ft-sn" ref={ref}>
      <div className="ft-sn-a">
        {items.map((item, i) => (
          <article key={item.name} data-rv="1">
            {i === 0 ? <p className="ft-label">{label}</p> : null}
            <h2 className="ft-h2 ft-grad">{i === 0 ? title : item.name}</h2>
            <dl>
              {item.points.map(([lead, text]) => (
                <div key={lead}>
                  <dt>{tie(lead)}</dt>
                  <dd>{tie(text)}</dd>
                </div>
              ))}
            </dl>
            <div className="ft-sn-pic">
              <Fit w={795} h={item.height ?? 500}>
                {item.media}
              </Fit>
            </div>
          </article>
        ))}
      </div>
      <aside className="ft-sn-n" aria-label="Sekcje">
        <ul>
          {items.map((item, i) => (
            <li key={item.name}>
              <button type="button" data-on={flag(on === i)} onClick={() => go(i)}>
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

export type Step = { title: string; text: string; media: ReactNode };

export function Steps({ items }: { items: Step[] }) {
  return (
    <div className="ft-steps" data-rv="1">
      {items.map((item, i) => (
        <div key={item.title} className="ft-step">
          <div className="ft-step-m">{item.media}</div>
          <h3>
            <span>0{i + 1}.</span>
            {tie(item.title)}
          </h3>
          <p>{tie(item.text)}</p>
        </div>
      ))}
    </div>
  );
}

// A wide picture under a centred head
export function Wide({ height = 405, children }: { height?: number; children: ReactNode }) {
  return (
    <div className="ft-wide" data-rv="1">
      <Fit w={1080} h={height}>
        {children}
      </Fit>
    </div>
  );
}

// ---------- parts of ClickUp's Notepad, Calendar and Forms pages (measured 2026-11-30) ----------

export type Tool = { name: string; mark?: boolean };
export type TableRow = { title: string; text: string; has: boolean[] };

// Notepad's comparison table: what each tool does, Estats' column lit. A tick in another tool's column
// is grey, as ClickUp draws it.
export function Table({ tools, rows }: { tools: Tool[]; rows: TableRow[] }) {
  return (
    <div className="ft-tbl" data-rv="1">
      <table>
        <colgroup>
          <col />
          {tools.map((tool) => (
            <col key={tool.name} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th>
              <span className="ft-sr">Funkcjonalność</span>
            </th>
            {tools.map((tool, i) => (
              <th key={tool.name} data-on={flag(i === 0)}>
                {tool.mark ? (
                  <span className="ft-tbl-us">
                    <img src="/img/brand/mark.svg" alt="" width="20" height="20" loading="lazy" />
                    {tool.name}
                  </span>
                ) : (
                  tool.name
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.title}>
              <td>
                <b>{tie(row.title)}</b>
                <span>{tie(row.text)}</span>
              </td>
              {row.has.map((has, i) => (
                <td key={tools[i].name} data-on={flag(i === 0)}>
                  <i className="ft-tbl-m" data-has={flag(has)}>
                    <Ic n={has ? "check" : "x"} s={i === 0 ? 16 : 13} />
                    <span className="ft-sr">{has ? "Tak" : "Nie"}</span>
                  </i>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type HowStep = { title: string; text: string; media: ReactNode };

// Notepad's how-to card: the steps on the left, one open at a time, and the open step's picture
export function HowTo({ steps }: { steps: HowStep[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="ft-how" data-rv="1">
      <ol className="ft-how-l">
        {steps.map((step, i) => (
          <li key={step.title} data-on={flag(on === i)}>
            <h3>
              <button type="button" aria-expanded={on === i} onClick={() => setOn(i)}>
                {tie(step.title)}
              </button>
            </h3>
            <p>{tie(step.text)}</p>
          </li>
        ))}
      </ol>
      <div className="ft-how-m">
        {steps.map((step, i) => (
          <div key={step.title} data-on={flag(on === i)}>
            <Fit w={466} h={289}>
              {step.media}
            </Fit>
          </div>
        ))}
      </div>
    </div>
  );
}

export type Link = { icon: IcName; title: string; text: string; tint: string };

// Notepad's "connected by design": a column of linked cards on the left, the words on the right
export function Flow({
  items,
  label,
  title,
  lead,
  text,
  note,
}: {
  items: Link[];
  label: string;
  title: ReactNode;
  lead: ReactNode;
  text: ReactNode;
  note: string;
}) {
  return (
    <div className="ft-flow" data-rv="1">
      <ol className="ft-flow-l">
        {items.map((item) => (
          <li key={item.title}>
            <span className="ft-flow-ic" style={{ "--tint": item.tint } as CSSProperties}>
              <Ic n={item.icon} s={20} />
            </span>
            <span>
              <b>{tie(item.title)}</b>
              <small>{tie(item.text)}</small>
            </span>
          </li>
        ))}
      </ol>
      <div className="ft-flow-c">
        <p className="ft-label">{label}</p>
        <h2 className="ft-h3">{tie(title)}</h2>
        <p className="ft-flow-lead">{tie(lead)}</p>
        <p className="ft-flow-tx">{tie(text)}</p>
        <p className="ft-flow-note">
          <Ic n="check-circle" s={18} />
          {tie(note)}
        </p>
      </div>
    </div>
  );
}

// Notepad's use cases: four grey cards, one for each kind of reader
export function Cases({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="ft-cases" data-rv="1">
      {items.map((item) => (
        <li key={item.title}>
          <h3>{tie(item.title)}</h3>
          <p>{tie(item.text)}</p>
        </li>
      ))}
    </ul>
  );
}

// Notepad's black card with no picture: the logo, a line and one light button to somewhere else
export function Dark({
  title,
  text,
  href,
  button,
}: {
  title: ReactNode;
  text: ReactNode;
  href: string;
  button: string;
}) {
  return (
    <div className="ft-dark" data-rv="1">
      <img src="/img/brand/logo-white.svg" alt="Estats" width="124" height="39" loading="lazy" />
      <h3>{tie(title)}</h3>
      <p>{tie(text)}</p>
      <a className="ft-dark-b" href={href}>
        {button}
      </a>
    </div>
  );
}

export type Pick = { name: string; icon: IcName; media: ReactNode };

// Calendar's and Forms' row of pills over one wide picture: a pill picks the picture
export function Picker({ tabs, height = 472 }: { tabs: Pick[]; height?: number }) {
  const [on, setOn] = useState(0);
  return (
    <div className="ft-pick" data-rv="1">
      <div className="ft-pick-t" role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={tab.name}
            type="button"
            role="tab"
            aria-selected={on === i}
            data-on={flag(on === i)}
            onClick={() => setOn(i)}
          >
            <Ic n={tab.icon} s={16} />
            {tab.name}
          </button>
        ))}
      </div>
      <div className="ft-pick-c">
        <div className="ft-pick-w">
          <i className="ft-pick-bg" />
          <div className="ft-pick-st">
            {tabs.map((tab, i) => (
              <div key={tab.name} data-on={flag(on === i)}>
                <Fit w={890} h={height}>
                  {tab.media}
                </Fit>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export type Thing = { title: string; media?: ReactNode };

// Calendar's "everything you'd expect": nine grey cards, a picture over each name
export function Nine({ items }: { items: Thing[] }) {
  return (
    <ul className="ft-nine" data-rv="1">
      {items.map((item) => (
        <li key={item.title}>
          <div className="ft-nine-m">
            {item.media ? (
              <Fit w={317} h={205}>
                {item.media}
              </Fit>
            ) : null}
          </div>
          <h3>{tie(item.title)}</h3>
        </li>
      ))}
    </ul>
  );
}
