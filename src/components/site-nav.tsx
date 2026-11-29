import { Link, useRouter } from "@tanstack/react-router";
import { useEffect, useRef, useState, type MouseEvent as PressEvent, type ReactNode } from "react";

import { APP_LOGIN_URL, CHANGELOG_URL, CONTACT_URL, FEEDBACK_URL, HELP_URL } from "../lib/site";
import { flag } from "../lib/ui";
import {
  IconCalendarDue,
  IconCheckbox,
  IconChevronDown,
  IconFolder,
  IconLayoutList,
  IconShieldCheck,
  type IconProps,
} from "./icons";

type Menu = "" | "p" | "s" | "h";

// The pages each part of the phone sheet leads to, loaded as soon as that part is open
const AHEAD: Record<Menu, string[]> = {
  "": ["/cennik", "/bezpieczenstwo", "/waitlista"],
  p: [
    "/flipy",
    "/inwestor",
    "/agencja",
    "/funkcje/etapy",
    "/funkcje/zadania",
    "/funkcje/koszty-i-budzet",
    "/funkcje/finansowanie",
    "/funkcje/sprzedaz",
    "/funkcje/dysk",
    "/funkcje/faktury",
    "/funkcje/szablony",
  ],
  s: [],
  h: ["/regulamin", "/prywatnosc"],
};

type SiteNavProps = {
  // Agencja, Flipy and Inwestor open on a dark hero, so their bar is drawn light-on-dark
  variant?: "light" | "dark";
};

// Below this width the bar swaps its menus for the narrow-screen sheet
const NARROW = 900;

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} satisfies IconProps;

const featureIcon = (children: ReactNode) => (
  <svg width="20" height="20" strokeWidth="1.5" {...stroke}>
    {children}
  </svg>
);

// ClickUp's menu icons: a solid black glyph standing on its own, no tile, 40px. Under the pointer it turns
// Estats blue (ClickUp swaps in an "-active" picture). Drawn on a 24-unit grid: the products'
// own marks and a developer's buildings. "line" parts are strokes, "even" ones have holes cut out.
type Shape = { d: string; even?: boolean; line?: boolean };
const GLYPHS = {
  flips: [
    {
      even: true,
      d: "M10.05 2.75a3 3 0 0 1 3.9 0l7.6 6.6c1.45 1.25.6 3.6-1.25 3.75v5.4A3.5 3.5 0 0 1 16.8 22H7.2a3.5 3.5 0 0 1-3.5-3.5v-5.4c-1.85-.15-2.7-2.5-1.25-3.75z M12 10.2c.4 2.1 1.6 3.3 3.7 3.7-2.1.4-3.3 1.6-3.7 3.7-.4-2.1-1.6-3.3-3.7-3.7 2.1-.4 3.3-1.6 3.7-3.7z",
    },
  ],
  investor: [
    {
      even: true,
      d: "M9.4 8.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0z M13.25 10.3a.9.9 0 0 0 1.27 1.27l2.48-2.48V10a.9.9 0 0 0 1.8 0V6.6a.9.9 0 0 0-.9-.9h-3.4a.9.9 0 0 0 0 1.8h1.23z",
    },
    { d: "M8.51 9.78A4.6 4.6 0 1 0 14.36 15.84A7.5 7.5 0 0 1 8.51 9.78z" },
    { d: "M4.63 15.3A3 3 0 1 0 8.17 19.36A5.6 5.6 0 0 1 4.63 15.3z" },
  ],
  agency: [
    { line: true, d: "M4 21V10a8 8 0 0 1 16 0v11" },
    {
      even: true,
      d: "M8.3 6.25l7.6 2.2A1.5 1.5 0 0 1 17 9.9v11.6a1.5 1.5 0 0 1-1.9 1.45l-7.6-2.2A1.5 1.5 0 0 1 6.4 19.3V7.7a1.5 1.5 0 0 1 1.9-1.45zM14 13.6a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0v-1a1 1 0 0 0-1-1z",
    },
  ],
  developer: [
    {
      even: true,
      d: "M5.1 3h6.8a1.6 1.6 0 0 1 1.6 1.6V21.5h-10V4.6A1.6 1.6 0 0 1 5.1 3z M5.6 6h2v2h-2z M9.4 6h2v2h-2z M5.6 9.8h2v2h-2z M9.4 9.8h2v2h-2z M5.6 13.6h2v2h-2z M9.4 13.6h2v2h-2z M7.4 17.6h2.2v3.9h-2.2z M16.2 9h2.7a1.6 1.6 0 0 1 1.6 1.6V21.5h-5.9V10.6A1.6 1.6 0 0 1 16.2 9z M16.55 12h2v2h-2z M16.55 15.6h2v2h-2z",
    },
  ],
} satisfies Record<string, Shape[]>;
type Glyph = keyof typeof GLYPHS;

// The glyph twice: in the ink, and in Estats blue, which fades in over it on hover
function NavGlyph({ name }: { name: Glyph }) {
  const shapes: readonly Shape[] = GLYPHS[name];
  const draw = (layer: "k" | "g") => (
    <g className={layer}>
      {shapes.map((s, i) =>
        s.line ? (
          <path
            key={i}
            className="s"
            d={s.d}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ) : (
          <path key={i} d={s.d} fill="currentColor" fillRule={s.even ? "evenodd" : undefined} />
        ),
      )}
    </g>
  );
  return (
    <span className="nvgl" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="40" height="40">
        {draw("k")}
        {draw("g")}
      </svg>
    </span>
  );
}

const PRODUCTS = [
  {
    to: "/flipy",
    glyph: "flips",
    title: "Flipy",
    desc: "Zarządzanie flipami nieruchomości",
  },
  {
    to: "/inwestor",
    glyph: "investor",
    title: "Inwestor",
    desc: "Zarządzanie portfelem nieruchomości",
  },
  {
    to: "/agencja",
    glyph: "agency",
    title: "Agencja",
    desc: "Zarządzanie biurem nieruchomości",
  },
  // No page yet: listed, not linked
  {
    to: null,
    glyph: "developer",
    title: "Deweloper",
    desc: "Zarządzanie wykańczanymi lokalami",
    soon: true,
  },
] as const;

// What the product does. The features of a flip have their own pages (/funkcje/*); the rest are listed
// in the menu but not yet linked anywhere.
const FEATURES = [
  {
    title: "Flip od A do Z",
    col: "d2",
    items: [
      {
        label: "Etapy",
        to: "/funkcje/etapy",
        icon: featureIcon(
          <>
            <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9" />
            <path d="M5 21v-7" />
          </>,
        ),
      },
      {
        label: "Zadania",
        to: "/funkcje/zadania",
        icon: <IconCheckbox width="20" height="20" aria-hidden="true" />,
      },
      {
        label: "Koszty i budżet",
        to: "/funkcje/koszty-i-budzet",
        icon: featureIcon(
          <>
            <path d="M17 8v-3a1 1 0 0 0 -1 -1h-10a2 2 0 0 0 0 4h12a1 1 0 0 1 1 1v3m0 4v3a1 1 0 0 1 -1 1h-12a2 2 0 0 1 -2 -2v-12" />
            <path d="M20 12v4h-4a2 2 0 0 1 0 -4h4" />
          </>,
        ),
      },
      {
        label: "Finansowanie",
        to: "/funkcje/finansowanie",
        icon: featureIcon(
          <>
            <path d="M3 21l18 0" />
            <path d="M3 10l18 0" />
            <path d="M5 6l7 -3l7 3" />
            <path d="M4 10l0 11" />
            <path d="M20 10l0 11" />
            <path d="M8 14l0 3" />
            <path d="M12 14l0 3" />
            <path d="M16 14l0 3" />
          </>,
        ),
      },
      {
        label: "Sprzedaż",
        to: "/funkcje/sprzedaz",
        icon: featureIcon(
          <>
            <path d="M6.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
            <path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3" />
          </>,
        ),
      },
    ],
  },
  {
    title: "Dokumenty",
    col: "d3",
    items: [
      {
        label: "Dysk",
        to: "/funkcje/dysk",
        icon: <IconFolder width="20" height="20" aria-hidden="true" />,
      },
      { label: "Faktury", to: "/funkcje/faktury", icon: <i className="ksg" /> },
      {
        label: "Szablony",
        to: "/funkcje/szablony",
        icon: <IconLayoutList width="20" height="20" aria-hidden="true" />,
      },
    ],
  },
  {
    title: "Zespół",
    col: "d4",
    items: [
      {
        label: "Role i uprawnienia",
        icon: <IconShieldCheck width="20" height="20" aria-hidden="true" />,
      },
      {
        label: "Zespoły",
        icon: featureIcon(
          <>
            <path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
            <path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" />
            <path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
            <path d="M17 10h2a2 2 0 0 1 2 2v1" />
            <path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
            <path d="M3 13v-1a2 2 0 0 1 2 -2h2" />
          </>,
        ),
      },
      {
        label: "Ekipy",
        icon: featureIcon(
          <>
            <path d="M3 21h4l13 -13a1.5 1.5 0 0 0 -4 -4l-13 13v4" />
            <path d="M14.5 5.5l4 4" />
            <path d="M12 8l-5 -5l-4 4l5 5" />
            <path d="M7 8l-1.5 1.5" />
            <path d="M16 12l5 5l-4 4l-5 -5" />
            <path d="M16 17l-1.5 1.5" />
          </>,
        ),
      },
      { label: "Kalendarz", icon: <IconCalendarDue width="20" height="20" aria-hidden="true" /> },
      {
        label: "Aktualności",
        icon: featureIcon(
          <>
            <path d="M8 9h8" />
            <path d="M8 13h6" />
            <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12" />
          </>,
        ),
      },
    ],
  },
] as const;

// "Rozwiązania": what Estats takes the place of - each leads to its comparison page - and what partners
// need. Plain links, as ClickUp's Solutions columns are; the products have their own menu.
const SOLUTIONS = [
  {
    title: "Zamiast…",
    items: [
      { to: "/porownaj/estats-vs-arkusze-google", label: "Arkuszy Google" },
      { to: "/porownaj/estats-vs-whatsapp", label: "WhatsAppa" },
      { to: "/porownaj/estats-vs-trello", label: "Trello" },
      { to: "/porownaj/estats-vs-dysk-google", label: "Dysku Google" },
      { to: "/porownaj/estats-vs-kalendarz-google", label: "Kalendarza Google" },
    ],
  },
  {
    title: "Dla partnerów",
    items: [
      { to: "/ambasador", label: "Program ambasadorów" },
      { to: "/marka", label: "Materiały marki" },
    ],
  },
] as const;

const HELP = [
  {
    title: "Pomoc",
    items: [
      {
        href: HELP_URL,
        title: "Centrum pomocy",
      },
      {
        href: CONTACT_URL,
        title: "Kontakt",
      },
    ],
  },
  {
    title: "Rozwój Estats",
    items: [
      {
        href: CHANGELOG_URL,
        title: "Co nowego",
      },
      {
        href: FEEDBACK_URL,
        title: "Zgłoś pomysł",
      },
    ],
  },
] as const;

const chevronRight = (
  <svg width="24" height="24" strokeWidth="1.5" {...stroke}>
    <path d="M9 6l6 6l-6 6" />
  </svg>
);

const soonBadge = <span className="nvbdg">Wkrótce</span>;

export function SiteNav({ variant = "light" }: SiteNavProps) {
  const router = useRouter();
  const navRef = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState<Menu>("");
  // The last menu opened, so the sheet keeps its height while it closes
  const [lastMenu, setLastMenu] = useState<Menu>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sub, setSub] = useState<Menu>("");

  // The document listeners below outlive renders, so they read the state through refs
  const menuRef = useRef(menu);
  const mobileRef = useRef(mobileOpen);
  menuRef.current = menu;
  mobileRef.current = mobileOpen;

  const isNarrow = () => document.documentElement.clientWidth < NARROW;

  // A menu opens on hover, press or keyboard focus of its button
  const openMenu = (m: Menu) => {
    if (isNarrow()) return;
    setMenu(m);
    setLastMenu(m);
  };
  const closeMenu = () => setMenu("");

  const toggleMobile = () => {
    const nav = navRef.current;
    if (!mobileOpen && nav) {
      // The sheet fills the window below the bar
      const room = (window.innerHeight || 700) - nav.getBoundingClientRect().bottom;
      nav.style.setProperty("--nvh", `${Math.max(240, Math.round(room))}px`);
    }
    setMobileOpen(!mobileOpen);
    setSub("");
    setMenu("");
  };
  const closeMobile = () => {
    setMobileOpen(false);
    setSub("");
  };

  // A link pressed in the phone sheet leaves the sheet open, its row lit, until the next page is drawn: the
  // new page comes with its own bar and the sheet shut, so both change in the same frame. Closing the sheet
  // first showed the old page for a moment before the new one.
  const markGoing = (e: PressEvent<HTMLElement>) => {
    const link = (e.target as Element).closest("a[href]");
    if (link) link.setAttribute("data-go", "1");
  };

  // The pages the open part of the sheet leads to are fetched ahead, so a press shows the next page at once
  useEffect(() => {
    if (!mobileOpen) return;
    const ahead = sub === "s" ? SOLUTIONS.flatMap((g) => g.items.map((i) => i.to)) : AHEAD[sub];
    for (const to of ahead) router.preloadRoute({ to }).catch(() => {});
  }, [mobileOpen, sub, router]);

  // A menu shuts when the pointer leaves the bar and its sheet, on Escape, or on a press outside
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    let escapedAt = 0;

    const onPointerDown = (e: MouseEvent) => {
      if (!nav.contains(e.target as Node)) setMenu("");
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const open = menuRef.current;
      if (!open && !mobileRef.current) return;
      if (open && nav.contains(document.activeElement)) {
        // Focus goes back to the menu's button, which must not reopen the menu it just closed
        const button = nav.querySelector<HTMLElement>(`[data-nv="${open}"]`);
        if (button && button !== document.activeElement) button.focus();
        escapedAt = Date.now();
      }
      setMenu("");
      setMobileOpen(false);
      setSub("");
    };
    const onFocusIn = (e: FocusEvent) => {
      const button = (e.target as Element | null)?.closest?.("[data-nv]");
      if (!button || isNarrow()) return;
      if (!button.matches(":focus-visible")) return;
      if (Date.now() - escapedAt < 200) return;
      const m = button.getAttribute("data-nv") as Menu;
      setMenu(m);
      setLastMenu(m);
    };
    const onFocusOut = (e: FocusEvent) => {
      const next = e.relatedTarget as Node | null;
      if (!menuRef.current || !next || nav.contains(next)) return;
      setMenu("");
    };
    const onResize = () => {
      if (isNarrow()) setMenu("");
      else if (mobileRef.current) {
        setMobileOpen(false);
        setSub("");
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    nav.addEventListener("focusin", onFocusIn);
    nav.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      nav.removeEventListener("focusin", onFocusIn);
      nav.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const solution = (item: (typeof SOLUTIONS)[number]["items"][number], mobile: boolean) => (
    <Link key={item.to} className={mobile ? "nvmf" : "nvfi"} to={item.to}>
      {item.label}
    </Link>
  );

  const product = (item: (typeof PRODUCTS)[number], mobile: boolean) => {
    const className = mobile ? "nvmp" : "nvpi";
    const body = (
      <>
        <NavGlyph name={item.glyph} />
        <span className="nvpc">
          <span className={mobile ? "nvmt" : "nvpt"}>
            {item.title}
            {"soon" in item && soonBadge}
          </span>
          <span className="nvpd">{item.desc}</span>
        </span>
      </>
    );
    return item.to ? (
      <Link key={item.title} className={className} to={item.to}>
        {body}
      </Link>
    ) : (
      <span key={item.title} className={`${className} dis`}>
        {body}
      </span>
    );
  };

  // Help is a list of plain links, as ClickUp's Learn menu is
  const helpItem = (item: (typeof HELP)[number]["items"][number], mobile: boolean) => (
    <a key={item.href} className={mobile ? "nvmf" : "nvfi"} href={item.href}>
      {item.title}
    </a>
  );

  const feature = (item: (typeof FEATURES)[number]["items"][number], mobile: boolean) =>
    "to" in item ? (
      <Link key={item.label} className={mobile ? "nvmf" : "nvfi"} to={item.to}>
        <span className="nvic">{item.icon}</span>
        {item.label}
      </Link>
    ) : (
      <span key={item.label} className={mobile ? "nvmf dis" : "nvfi dis"}>
        <span className="nvic">{item.icon}</span>
        {item.label}
      </span>
    );

  const menuButton = (m: Exclude<Menu, "">, label: string) => (
    <button
      type="button"
      className="nvb"
      data-nv={m}
      data-on={flag(menu === m)}
      aria-haspopup="true"
      aria-expanded={menu === m}
      aria-controls={`nv-${m}`}
      onClick={() => openMenu(m)}
      onMouseEnter={() => openMenu(m)}
    >
      <span>{label}</span>
      <IconChevronDown width="14" height="14" aria-hidden="true" />
    </button>
  );

  const logo = (
    <img
      src={variant === "dark" ? "/img/brand/logo-white.svg" : "/img/brand/logo.svg"}
      alt="Estats"
    />
  );

  return (
    <header
      className={variant === "dark" ? "nav dk" : "nav"}
      data-es-nav="1"
      data-open={flag(menu !== "")}
      data-menu={menu || "x"}
      data-last={lastMenu || "x"}
      data-mob={flag(mobileOpen)}
      ref={navRef}
      onMouseLeave={closeMenu}
    >
      <div className="nvbk" aria-hidden="true" />
      <div className="nvc">
        <div className="nvl">
          {/* On the home page too: a link to the page already open opens it again from the top (__root.tsx) */}
          <Link
            className="nvlogo"
            to="/"
            aria-label="Estats - początek strony"
            onMouseEnter={closeMenu}
          >
            {logo}
          </Link>
          <nav className="nvlinks" aria-label="Główna">
            {menuButton("p", "Produkt")}
            {menuButton("s", "Rozwiązania")}
            {menuButton("h", "Pomoc")}
            <Link className="nvk" to="/cennik" onMouseEnter={closeMenu}>
              Cennik
            </Link>
            <Link className="nvk nvk2" to="/bezpieczenstwo" onMouseEnter={closeMenu}>
              Bezpieczeństwo
            </Link>
          </nav>
        </div>
        <div className="nvr" onMouseEnter={closeMenu}>
          <a className="nvk nvq" href={CONTACT_URL}>
            Kontakt
          </a>
          <a className="nvlog" href={APP_LOGIN_URL}>
            Zaloguj się
          </a>
          <Link className="nvsign" to="/waitlista" onClick={markGoing}>
            Dołącz do listy
          </Link>
          <button
            type="button"
            className="nvham"
            aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={mobileOpen}
            aria-controls="nv-m"
            onClick={toggleMobile}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </div>

      <div className="nvo" onClick={closeMenu}>
        <div className="nvp nvp-p" id="nv-p" data-on={flag(menu === "p")}>
          <div className="nvcol nvcol-w d1">
            <p className="nvcap">Produkty</p>
            <div className="nvlist nvlist-w">{PRODUCTS.map((item) => product(item, false))}</div>
          </div>
          <div className="nvstack">
            <div className="nvcols">
              {FEATURES.map((group) => (
                <div key={group.title} className={`nvcol ${group.col}`}>
                  <p className="nvcap">{group.title}</p>
                  <div className="nvlist">{group.items.map((item) => feature(item, false))}</div>
                </div>
              ))}
            </div>
            <div className="nvnew d5">
              <p className="nvcap">Co nowego</p>
              <div className="nvlist">
                <a className="nvwn" href={CHANGELOG_URL}>
                  <span className="nvwt">Strona sprzedawcy</span>
                  <span className="nvwd">Wyniki, cele i ranking w Agencji</span>
                  <span className="nvwc">Zobacz zmiany →</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="nvp nvp-s" id="nv-s" data-on={flag(menu === "s")}>
          {SOLUTIONS.map((group, i) => (
            <div key={group.title} className={`nvcol nvcol-n d${i + 1}`}>
              <p className="nvcap">{group.title}</p>
              <div className="nvlist">{group.items.map((item) => solution(item, false))}</div>
            </div>
          ))}
          <div className="nvcol nvcol-c d3">
            <p className="nvcap">Lista oczekujących</p>
            <Link className="nvcard" to="/waitlista">
              <span className="nvct">Rejestracja rusza wkrótce</span>
              <span className="nvcd">
                Dołącz do listy oczekujących - zaproszenie przyjdzie e-mailem.
              </span>
              <span className="nvcc">Dołącz do listy →</span>
            </Link>
          </div>
        </div>

        <div className="nvp nvp-h" id="nv-h" data-on={flag(menu === "h")}>
          {HELP.map((group, i) => (
            <div key={group.title} className={`nvcol nvcol-n d${i + 1}`}>
              <p className="nvcap">{group.title}</p>
              <div className="nvlist">{group.items.map((item) => helpItem(item, false))}</div>
            </div>
          ))}
          <div className="nvcol nvcol-n d3">
            <p className="nvcap">Informacje prawne</p>
            <div className="nvlist">
              <Link className="nvfi" to="/regulamin">
                Regulamin
              </Link>
              <Link className="nvfi" to="/prywatnosc">
                Polityka prywatności
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="nvmbk" onClick={closeMobile} />
      <div className="nvm" id="nv-m" role="dialog" aria-label="Menu" onClick={markGoing}>
        {mobileOpen && sub === "" && (
          <>
            <div className="nvmi">
              <button type="button" className="nvmb" onClick={() => setSub("p")}>
                <span>Produkt</span>
                {chevronRight}
              </button>
              <button type="button" className="nvmb" onClick={() => setSub("s")}>
                <span>Rozwiązania</span>
                {chevronRight}
              </button>
              <button type="button" className="nvmb" onClick={() => setSub("h")}>
                <span>Pomoc</span>
                {chevronRight}
              </button>
              <Link className="nvmb" to="/cennik">
                <span>Cennik</span>
              </Link>
              <Link className="nvmb" to="/bezpieczenstwo">
                <span>Bezpieczeństwo</span>
              </Link>
              <a className="nvmb" href={CONTACT_URL}>
                <span>Kontakt</span>
              </a>
            </div>
            <div className="nvmc">
              <a className="nvml" href={APP_LOGIN_URL}>
                Zaloguj się
              </a>
            </div>
          </>
        )}

        {mobileOpen && sub === "p" && (
          <>
            <div className="nvms">
              <div className="nvmsec">
                <p className="nvcap">Produkty</p>
                <div className="nvmlist">{PRODUCTS.map((item) => product(item, true))}</div>
              </div>
              {FEATURES.map((group) => (
                <div key={group.title} className="nvmsec">
                  <p className="nvcap">{group.title}</p>
                  <div className="nvmlist nvmlist-t">
                    {group.items.map((item) => feature(item, true))}
                  </div>
                </div>
              ))}
            </div>
            <div className="nvmc">
              <button type="button" className="nvml" onClick={() => setSub("")}>
                Wstecz
              </button>
            </div>
          </>
        )}

        {mobileOpen && sub === "s" && (
          <>
            <div className="nvms">
              {SOLUTIONS.map((group) => (
                <div key={group.title} className="nvmsec">
                  <p className="nvcap">{group.title}</p>
                  <div className="nvmlist nvmlist-t">
                    {group.items.map((item) => solution(item, true))}
                  </div>
                </div>
              ))}
            </div>
            <div className="nvmc">
              <button type="button" className="nvml" onClick={() => setSub("")}>
                Wstecz
              </button>
            </div>
          </>
        )}

        {mobileOpen && sub === "h" && (
          <>
            <div className="nvms">
              {HELP.map((group) => (
                <div key={group.title} className="nvmsec">
                  <p className="nvcap">{group.title}</p>
                  <div className="nvmlist nvmlist-t">
                    {group.items.map((item) => helpItem(item, true))}
                  </div>
                </div>
              ))}
              <div className="nvmsec">
                <p className="nvcap">Informacje prawne</p>
                <div className="nvmlist nvmlist-t">
                  <Link className="nvmf" to="/regulamin">
                    Regulamin
                  </Link>
                  <Link className="nvmf" to="/prywatnosc">
                    Polityka prywatności
                  </Link>
                </div>
              </div>
            </div>
            <div className="nvmc">
              <button type="button" className="nvml" onClick={() => setSub("")}>
                Wstecz
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
