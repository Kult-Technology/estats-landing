import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { APP_LOGIN_URL, CHANGELOG_URL, CONTACT_URL, FEEDBACK_URL, HELP_URL } from "../lib/site";
import { flag } from "../lib/ui";
import {
  IconCalendarDue,
  IconCheckbox,
  IconChevronDown,
  IconFolder,
  IconLayoutList,
  IconProductAgency,
  IconProductFlips,
  IconProductInvestor,
  IconShieldCheck,
  type IconProps,
} from "./icons";

type Menu = "" | "p" | "s" | "h";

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

const tileIcon = (children: ReactNode) => (
  <svg width="22" height="22" strokeWidth="1.5" {...stroke}>
    {children}
  </svg>
);

const PRODUCTS = [
  {
    to: "/flipy",
    tile: "t-f",
    icon: <IconProductFlips width="22" height="22" aria-hidden="true" />,
    title: "Flipy",
    desc: "Mieszkania od zakupu po sprzedaż",
  },
  {
    to: "/inwestor",
    tile: "t-i",
    icon: <IconProductInvestor width="22" height="22" aria-hidden="true" />,
    title: "Inwestor",
    desc: "Twoje inwestycje, zysk i kapitał",
  },
  {
    to: "/agencja",
    tile: "t-a",
    icon: <IconProductAgency width="22" height="22" aria-hidden="true" />,
    title: "Agencja",
    desc: "Klienci, kalendarz i prowizje",
    soon: true,
  },
] as const;

// What the product does, listed in the menu but not yet linked anywhere
const FEATURES = [
  {
    title: "Flip od A do Z",
    col: "d2",
    items: [
      {
        label: "Etapy",
        icon: featureIcon(
          <>
            <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9" />
            <path d="M5 21v-7" />
          </>,
        ),
      },
      { label: "Zadania", icon: <IconCheckbox width="20" height="20" aria-hidden="true" /> },
      {
        label: "Koszty i budżet",
        icon: featureIcon(
          <>
            <path d="M17 8v-3a1 1 0 0 0 -1 -1h-10a2 2 0 0 0 0 4h12a1 1 0 0 1 1 1v3m0 4v3a1 1 0 0 1 -1 1h-12a2 2 0 0 1 -2 -2v-12" />
            <path d="M20 12v4h-4a2 2 0 0 1 0 -4h4" />
          </>,
        ),
      },
      {
        label: "Finansowanie",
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
      { label: "Dysk", icon: <IconFolder width="20" height="20" aria-hidden="true" /> },
      { label: "Faktury", icon: <i className="ksg" /> },
      { label: "Szablony", icon: <IconLayoutList width="20" height="20" aria-hidden="true" /> },
      {
        label: "Zdjęcia z remontu",
        icon: featureIcon(
          <>
            <path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" />
            <path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
          </>,
        ),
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

// "Rozwiązania": who Estats is for. Each audience leads to the page of its product; developers have
// no page yet.
const AUDIENCES = [
  {
    title: "Dla kogo",
    items: [
      {
        to: "/flipy",
        tile: "t-f",
        icon: <IconProductFlips width="22" height="22" aria-hidden="true" />,
        title: "Dla flipperów",
        desc: "Więcej flipów naraz, bez chaosu",
      },
      {
        to: "/inwestor",
        tile: "t-i",
        icon: <IconProductInvestor width="22" height="22" aria-hidden="true" />,
        title: "Dla inwestorów",
        desc: "Wkład i zysk bez dopytywania flippera",
      },
    ],
  },
  {
    title: "Już niedługo",
    items: [
      {
        to: "/agencja",
        tile: "t-a",
        icon: <IconProductAgency width="22" height="22" aria-hidden="true" />,
        title: "Dla biur nieruchomości",
        desc: "Klienci, rezerwacje i prowizje",
        soon: true,
      },
      {
        to: null,
        tile: "t-d",
        icon: (
          <svg width="20" height="20" strokeWidth="1.8" {...stroke}>
            <path d="M8 9l5 5v7h-5v-4m0 4h-5v-7l5 -5m1 1v-6a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v17h-8" />
            <path d="M13 7l0 .01" />
            <path d="M17 7l0 .01" />
            <path d="M17 11l0 .01" />
            <path d="M17 15l0 .01" />
          </svg>
        ),
        title: "Deweloper",
        desc: "Dla deweloperów i firm wykończeniowych",
        soon: true,
      },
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
        desc: "Wdrożenie, filmy i artykuły",
        icon: tileIcon(
          <>
            <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
            <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
            <path d="M15 15l3.35 3.35" />
            <path d="M9 15l-3.35 3.35" />
            <path d="M5.65 5.65l3.35 3.35" />
            <path d="M18.35 5.65l-3.35 3.35" />
          </>,
        ),
      },
      {
        href: CONTACT_URL,
        title: "Kontakt",
        desc: "Napisz do zespołu Estats",
        icon: tileIcon(
          <>
            <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" />
            <path d="M3 7l9 6l9 -6" />
          </>,
        ),
      },
    ],
  },
  {
    title: "Rozwój Estats",
    items: [
      {
        href: CHANGELOG_URL,
        title: "Co nowego",
        desc: "Ważne zmiany w Estats",
        icon: tileIcon(
          <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245" />,
        ),
      },
      {
        href: FEEDBACK_URL,
        title: "Zgłoś pomysł",
        desc: "Głosuj na kolejne funkcje",
        icon: tileIcon(
          <>
            <path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" />
            <path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" />
            <path d="M9.7 17l4.6 0" />
          </>,
        ),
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

  const audience = (item: (typeof AUDIENCES)[number]["items"][number], mobile: boolean) => {
    const body = (
      <>
        <span className={`ptile ${item.tile}`}>{item.icon}</span>
        <span className="nvpc">
          <span className={mobile ? "nvmt" : "nvpt"}>
            {item.title}
            {"soon" in item && soonBadge}
          </span>
          <span className="nvpd">{item.desc}</span>
        </span>
      </>
    );
    const className = mobile ? "nvmp" : "nvpi";
    return item.to ? (
      <Link key={item.title} className={className} to={item.to}>
        {body}
      </Link>
    ) : (
      <span key={item.title} className={`${className} dis`} aria-disabled="true">
        {body}
      </span>
    );
  };

  const product = (item: (typeof PRODUCTS)[number], mobile: boolean) => (
    <Link key={item.to} className={mobile ? "nvmp" : "nvpi"} to={item.to}>
      <span className={`ptile ${item.tile}`}>{item.icon}</span>
      <span className="nvpc">
        <span className={mobile ? "nvmt" : "nvpt"}>
          {item.title}
          {"soon" in item && soonBadge}
        </span>
        <span className="nvpd">{item.desc}</span>
      </span>
    </Link>
  );

  const helpItem = (item: (typeof HELP)[number]["items"][number], mobile: boolean) => (
    <a key={item.href} className={mobile ? "nvmp" : "nvpi"} href={item.href}>
      <span className="nvtile">{item.icon}</span>
      <span className="nvpc">
        <span className={mobile ? "nvmt" : "nvpt"}>{item.title}</span>
        <span className="nvpd">{item.desc}</span>
      </span>
    </a>
  );

  const feature = (item: (typeof FEATURES)[number]["items"][number], mobile: boolean) => (
    <span key={item.label} className={mobile ? "nvmf dis" : "nvfi dis"} aria-disabled="true">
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
          <Link className="nvsign" to="/waitlista" onClick={closeMobile}>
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
          {AUDIENCES.map((group, i) => (
            <div key={group.title} className={`nvcol nvcol-h d${i + 1}`}>
              <p className="nvcap">{group.title}</p>
              <div className="nvlist nvlist-w">
                {group.items.map((item) => audience(item, false))}
              </div>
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
            <div key={group.title} className={`nvcol nvcol-h d${i + 1}`}>
              <p className="nvcap">{group.title}</p>
              <div className="nvlist nvlist-w">
                {group.items.map((item) => helpItem(item, false))}
              </div>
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
      <div className="nvm" id="nv-m" role="dialog" aria-label="Menu">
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
              <Link className="nvmb" to="/cennik" onClick={closeMobile}>
                <span>Cennik</span>
              </Link>
              <Link className="nvmb" to="/bezpieczenstwo" onClick={closeMobile}>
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
            <div className="nvms" onClick={closeMobile}>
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
            <div className="nvms" onClick={closeMobile}>
              {AUDIENCES.map((group) => (
                <div key={group.title} className="nvmsec">
                  <p className="nvcap">{group.title}</p>
                  <div className="nvmlist">{group.items.map((item) => audience(item, true))}</div>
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
                  <div className="nvmlist">{group.items.map((item) => helpItem(item, true))}</div>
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
