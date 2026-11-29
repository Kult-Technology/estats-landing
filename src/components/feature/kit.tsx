import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { useReveal } from "../../hooks/use-reveal";
import { flag } from "../../lib/ui";
import { SiteFooter } from "../site-footer";
import { SiteNav } from "../site-nav";
import { PLATFORM, tie } from "./data";
import type { Question } from "./faq";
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
  height = 544,
  children,
}: {
  label?: string;
  title: ReactNode;
  sub: ReactNode;
  height?: number;
  children: ReactNode;
}) {
  return (
    <section className="ft-hero" style={{ "--hh": `${height}px` } as CSSProperties}>
      <div className="ft-hero-in">
        <div className="ft-hero-c">
          {label ? <p className="ft-label">{label}</p> : null}
          <h1 className="ft-h1 ft-grad">{tie(title)}</h1>
          <p className="ft-txt">{tie(sub)}</p>
          <div className="ft-cta">
            <Start />
            <p className="ft-note">
              Zaproszenie przyjdzie <span className="ft-nw">e-mailem.</span>
            </p>
          </div>
        </div>
        <div className="ft-hero-m">
          <div className="ft-hero-win">
            <Fit w={813} h={height - 2}>
              {children}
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
  children,
}: {
  label?: string;
  title: ReactNode;
  sub: ReactNode;
  height?: number;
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
            <p className="ft-note">
              Zaproszenie przyjdzie <span className="ft-nw">e-mailem.</span>
            </p>
          </div>
        </div>
        <div className="ft-shero-m">
          <i className="ft-shero-bg" />
          <i className="ft-grain" />
          <Fit w={1080} h={height}>
            {children}
          </Fit>
        </div>
      </div>
      <Strip />
    </section>
  );
}

// A section's centred head: a mono label, the headline, a line under it
export function Head({ label, title, sub }: { label?: string; title: ReactNode; sub?: ReactNode }) {
  return (
    <div className="ft-head" data-rv="1">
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
            Bezpieczeństwo
            <span>na każdym kroku</span>
          </h2>
          <ul className="ft-secu-g">
            {SECURITY.map(([icon]) => (
              <li key={icon}>
                <Ic n={icon} s={44} />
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
            <p className="ft-note">
              Zaproszenie przyjdzie <span className="ft-nw">e-mailem.</span>
            </p>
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

export function Bento({ cards, smalls }: { cards: BentoCard[]; smalls?: Small[] }) {
  return (
    <div className="ft-bento" data-rv="1">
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
