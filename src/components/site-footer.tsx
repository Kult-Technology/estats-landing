import { Link } from "@tanstack/react-router";
import { useEffect, useId, useState, type ReactNode } from "react";

import { COMPANY } from "../lib/company";
import { loadImagesAhead } from "../lib/images-ahead";
import {
  APP_LOGIN_URL,
  CHANGELOG_URL,
  CONTACT_URL,
  FACEBOOK_URL,
  FEEDBACK_URL,
  HELP_URL,
  INSTAGRAM_URL,
  KULT_TECHNOLOGY_URL,
} from "../lib/site";
import { flag } from "../lib/ui";
import { IconArrowUpRight, IconChevronDown, IconShieldCheck, IconWorld } from "./icons";

type SiteFooterProps = {
  // Agencja, Flipy and Inwestor end on a dark band, so their footer is drawn light-on-dark
  variant?: "light" | "dark";
};

// Every feature listed has its own page
const FEATURES = [
  "Etapy",
  "Zadania",
  "Koszty i budżet",
  "Faktury",
  "Finansowanie",
  "Sprzedaż",
  "Dysk",
  "Kalendarz",
  "Szablony",
  "Role i uprawnienia",
  "Zespoły",
  "Ekipy",
  "Aktualności",
  "Wszystkie funkcjonalności",
];
const FEATURE_PAGES = {
  Etapy: "/funkcjonalnosci/etapy",
  Zadania: "/funkcjonalnosci/zadania",
  "Koszty i budżet": "/funkcjonalnosci/koszty-i-budzet",
  Finansowanie: "/funkcjonalnosci/finansowanie",
  Sprzedaż: "/funkcjonalnosci/sprzedaz",
  Dysk: "/funkcjonalnosci/dysk",
  Faktury: "/funkcjonalnosci/faktury",
  Szablony: "/funkcjonalnosci/szablony",
  Kalendarz: "/funkcjonalnosci/kalendarz",
  "Role i uprawnienia": "/funkcjonalnosci/role-i-uprawnienia",
  Zespoły: "/funkcjonalnosci/zespoly",
  Ekipy: "/funkcjonalnosci/ekipy",
  Aktualności: "/funkcjonalnosci/aktualnosci",
  "Wszystkie funkcjonalności": "/funkcjonalnosci",
} as const;
const hasPage = (feature: string): feature is keyof typeof FEATURE_PAGES =>
  feature in FEATURE_PAGES;

// Facebook and Instagram drawn as outlines in the footer's grey, like the rest of its icons
const socialIcon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const COMPARISONS = [
  { to: "/porownaj/estats-vs-arkusze-google", label: "vs Arkusze Google" },
  { to: "/porownaj/estats-vs-trello", label: "vs Trello" },
  { to: "/porownaj/estats-vs-whatsapp", label: "vs WhatsApp" },
  { to: "/porownaj/estats-vs-dysk-google", label: "vs Dysk Google" },
  { to: "/porownaj/estats-vs-kalendarz-google", label: "vs Kalendarz Google" },
] as const;

// A link to another site, as ClickUp's footer draws one: the arrow beside its words shows on hover
// and on keyboard focus
function Away({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="fl" href={href}>
      {children}
      <IconArrowUpRight className="flx" width="12" height="12" strokeWidth="2" aria-hidden="true" />
    </a>
  );
}

// A column of links. On a phone the columns fold into an accordion, as ClickUp's footer does: the
// heading becomes a button that opens its links, and only the first column starts open. On a wider
// screen the button is hidden and the column is simply shown.
function Column({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className="fcol" data-open={flag(open)}>
      <p className="fh">{title}</p>
      <button
        type="button"
        className="fhb"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
      >
        {title}
        <IconChevronDown width="16" height="16" strokeWidth="1.75" aria-hidden="true" />
      </button>
      <div className="fls" id={id}>
        <div className="flsi">{children}</div>
      </div>
    </div>
  );
}

export function SiteFooter({ variant = "light" }: SiteFooterProps) {
  // Pictures load and decode before they scroll into view (see images-ahead.ts). Started here, inside the
  // page, because the router hydrates a page in a pass of its own after the root: from the root it switched
  // pictures to eager loading before React had matched them against the server's HTML, and React warned.
  // Every page but the bare unsubscribe one has this footer.
  useEffect(() => loadImagesAhead(), []);

  // Which columns are open on a phone; the first starts open
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(["Produkt"]));
  const column = (title: string) => ({
    title,
    open: open.has(title),
    onToggle: () =>
      setOpen((now) => {
        const next = new Set(now);
        if (!next.delete(title)) next.add(title);
        return next;
      }),
  });

  const logo = (
    <img
      loading="lazy"
      decoding="async"
      src={variant === "dark" ? "/img/brand/logo-white.svg" : "/img/brand/logo.svg"}
      alt="Estats"
      style={{ height: "26px", width: "83px", display: "block" }}
    />
  );

  return (
    <footer className={variant === "dark" ? "ftd" : undefined} style={{ padding: "104px 0 40px" }}>
      <div className="w">
        <Link to="/" aria-label="Estats - początek strony" style={{ display: "inline-flex" }}>
          {logo}
        </Link>{" "}
        <div className="fcols">
          <Column {...column("Produkt")}>
            <Link className="fl" to="/flipy">
              Flipy
            </Link>
            <Link className="fl" to="/inwestor">
              Inwestor
            </Link>
            <Link className="fl" to="/agencja">
              Agencja
            </Link>
            <span className="fl dis">
              Deweloper<span className="tag">Wkrótce</span>
            </span>
          </Column>
          <Column {...column("Funkcjonalności")}>
            {FEATURES.map((feature) =>
              hasPage(feature) ? (
                <Link key={feature} className="fl" to={FEATURE_PAGES[feature]}>
                  {feature === "Faktury" ? (
                    <>
                      Faktury z <i className="ksg" />
                    </>
                  ) : (
                    feature
                  )}
                </Link>
              ) : (
                <span key={feature} className="fl dis">
                  {feature}
                </span>
              ),
            )}
          </Column>
          <Column {...column("Porównaj")}>
            {COMPARISONS.map((item) => (
              <Link key={item.to} className="fl" to={item.to}>
                {item.label}
              </Link>
            ))}
          </Column>
          <Column {...column("Firma")}>
            <Link className="fl" to="/o-nas">
              O nas
            </Link>
            <Away href={KULT_TECHNOLOGY_URL}>Kult Technology</Away>
            <Link className="fl" to="/ambasador">
              Ambasadorzy
            </Link>
            <Link className="fl" to="/cennik">
              Cennik
            </Link>
            <Link className="fl" to="/bezpieczenstwo">
              Bezpieczeństwo
            </Link>
            <Link className="fl" to="/regulamin">
              Regulamin
            </Link>
            <Link className="fl" to="/prywatnosc">
              Polityka prywatności
            </Link>
            <p className="fh fh2">Pobierz</p>
            <span className="fl">
              iOS i Android<span className="tag">Wkrótce</span>
            </span>
          </Column>
          <Column {...column("Pomoc")}>
            <Away href={HELP_URL}>Centrum pomocy</Away>
            <Away href={CONTACT_URL}>Kontakt</Away>
            <Away href={CHANGELOG_URL}>Co nowego</Away>
            <Away href={FEEDBACK_URL}>Zgłoś pomysł</Away>
            <Link className="fl" to="/waitlista">
              Lista oczekujących
            </Link>
            <Away href={APP_LOGIN_URL}>Zaloguj się</Away>
          </Column>
        </div>
        <div className="fmid">
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <a className="soc" href={FACEBOOK_URL} aria-label="Estats na Facebooku">
              <svg width="20" height="20" {...socialIcon}>
                <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3" />
              </svg>
            </a>
            <a className="soc" href={INSTAGRAM_URL} aria-label="Estats na Instagramie">
              <svg width="20" height="20" {...socialIcon}>
                <path d="M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
                <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                <path d="M16.5 7.5v.01" />
              </svg>
            </a>
          </div>
          <div className="fbdgs">
            <span className="fbdg">
              <span>
                <IconShieldCheck width="15" height="15" strokeWidth="1.75" aria-hidden="true" />
              </span>
              Zgodnie z RODO
            </span>
            <span className="fbdg">
              <span>
                <IconWorld width="15" height="15" aria-hidden="true" />
              </span>
              Dane w UE
            </span>
            <span className="fbdg">
              <span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14.8 9a2 2 0 0 0 -1.8 -1h-1m-2.82 1.171a2 2 0 0 0 1.82 2.829h1m2.824 2.822a2 2 0 0 1 -1.824 1.178h-2a2 2 0 0 1 -1.8 -1" />
                  <path d="M20.042 16.045a9 9 0 0 0 -12.087 -12.087m-2.318 1.677a9 9 0 1 0 12.725 12.73" />
                  <path d="M12 6v2m0 8v2" />
                  <path d="M3 3l18 18" />
                </svg>
              </span>
              Nie sprzedajemy danych
            </span>
          </div>
        </div>
        <div
          className="fbot"
          style={{ marginTop: "22px", paddingTop: "20px", borderTop: "1px solid #e8e8e8" }}
        >
          <span>
            © {new Date().getFullYear()} {COMPANY.name}
          </span>
          <span style={{ display: "flex", flexWrap: "wrap", gap: "0 24px" }}>
            <Link className="fbl" to="/bezpieczenstwo">
              Bezpieczeństwo
            </Link>
            <Link className="fbl" to="/prywatnosc">
              Prywatność
            </Link>
            <Link className="fbl" to="/regulamin">
              Regulamin
            </Link>
            <a className="fbl" href={HELP_URL}>
              Centrum pomocy
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
