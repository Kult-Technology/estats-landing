import { createFileRoute } from "@tanstack/react-router";
import type { ComponentType, MouseEvent, ReactNode, SVGProps } from "react";

import {
  IconLock,
  IconProductAgency,
  IconProductFlips,
  IconProductInvestor,
  IconX,
} from "../components/icons";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { COMPANY } from "../lib/company";
import { pageHead } from "../lib/seo";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/marka.css?url";

export const Route = createFileRoute("/marka")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/marka",
      title: "Estats | Materiały marki i zasady użycia",
      description:
        "Logo, ikona, kolory i typografia Estats. Zasady użycia logo, widoki aplikacji i zestaw marki do pobrania.",
      crumb: "Marka",
      stylesheet: pageCss,
    }),
  component: BrandPage,
});

// The page follows ClickUp's brand page (clickup.com/brand, measured again 2026-12-05) section by section:
// the mark over two glows, Logo (full lockup, symbol, the products' signs, in context), Colours (two
// gradients and the products' colours), Typography, Logo guidance (clear space, things to avoid),
// Co-branding, Product screens and Application examples. Every box copies what it shows.

// What a copy button says while it waits and once the value is on the clipboard
const copyTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

function flash(el: HTMLElement) {
  el.setAttribute("data-ok", "1");
  clearTimeout(copyTimers.get(el));
  copyTimers.set(
    el,
    setTimeout(() => el.removeAttribute("data-ok"), 1400),
  );
}

function writeClipboard(el: HTMLElement, text: string) {
  const done = () => flash(el);
  try {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, done);
    else done();
  } catch {
    done();
  }
}

// A box's SVG: a file's markup (data-src) or the sign drawn in the box itself (svg[data-sign])
function copySvg(e: MouseEvent<HTMLButtonElement>) {
  const el = e.currentTarget;
  const src = el.getAttribute("data-src");
  if (src) {
    fetch(src)
      .then((r) => r.text())
      .then(
        (text) => writeClipboard(el, text),
        () => flash(el),
      );
    return;
  }
  const sign = el.closest(".bx")?.querySelector("svg[data-sign]");
  if (sign) writeClipboard(el, sign.outerHTML);
}

// A colour's value: a gradient's CSS or a HEX
function copyValue(e: MouseEvent<HTMLButtonElement>) {
  writeClipboard(e.currentTarget, e.currentTarget.getAttribute("data-copy") ?? "");
}

function CopyLabel({ idle }: { idle: string }) {
  return (
    <>
      <span className="cp">{idle}</span>
      <span className="ok">Skopiowano</span>
    </>
  );
}

function CopyGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

// A logo box: white with a line, black, or the brand's gradient; the copy button shows on hover
function LogoBox({
  tone = "light",
  src,
  children,
}: {
  tone?: "light" | "dark";
  src?: string;
  children: ReactNode;
}) {
  return (
    <div className={`bx bx-${tone}`}>
      {children}
      <button
        type="button"
        className="bxc"
        data-src={src}
        onClick={copySvg}
        aria-label="Kopiuj SVG"
        title="Kopiuj SVG"
      >
        <CopyGlyph />
        <span className="ok">Skopiowano</span>
      </button>
    </div>
  );
}

type Product = {
  name: string;
  color: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

// The three products' signs, as the app's rail and the site's tiles draw them
const PRODUCTS: Product[] = [
  { name: "Flipy", color: "#1090E0", Icon: IconProductFlips },
  { name: "Inwestor", color: "#202020", Icon: IconProductInvestor },
  { name: "Agencja", color: "#E16B16", Icon: IconProductAgency },
];

// A product's sign: its colour tile with the white icon, drawn as one SVG so the box can copy it
function ProductSign({ product, size = 44 }: { product: Product; size?: number }) {
  const { Icon } = product;
  return (
    <svg
      data-sign=""
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="13" fill={product.color} />
      <Icon x="10" y="10" width="28" height="28" color="#fff" />
    </svg>
  );
}

const GRADIENTS = [
  {
    name: "Niebieski",
    css: "linear-gradient(90deg, #0A3FB0 0%, #0070F3 100%)",
    stops: [
      { hex: "#0A3FB0", rgb: "10 63 176" },
      { hex: "#0070F3", rgb: "0 112 243" },
    ],
  },
  {
    name: "Atrament",
    css: "linear-gradient(90deg, #202020 0%, #8F8F8F 100%)",
    stops: [
      { hex: "#202020", rgb: "32 32 32" },
      { hex: "#8F8F8F", rgb: "143 143 143" },
    ],
  },
];

const PRODUCT_COLORS = [
  { name: "Flipy", hex: "#1090E0", rgb: "16 144 224" },
  { name: "Inwestor", hex: "#202020", rgb: "32 32 32" },
  { name: "Agencja", hex: "#E16B16", rgb: "225 107 22" },
];

function ColorCode({ hex, rgb, name }: { hex: string; rgb: string; name?: string }) {
  return (
    <div className="cc">
      <i style={{ background: hex }} />
      <p>
        {name ? <b>{name}</b> : null}
        <span>
          <em>HEX</em> {hex}
        </span>
        <span>
          <em>RGB</em> {rgb}
        </span>
      </p>
    </div>
  );
}

// The full logo or the symbol over its clear space, ClickUp's way: the sign in grey on dark, its
// box, the space around it dashed and x marked in the corners. x is the gap between the E and the
// edge of the symbol (91 of the logo file's units), so the space grows with the sign.
const X = 91;
// The sign's box in the logo file's units, and where its white file is laid so the sign fills it
const LOGO = {
  x: 220.6,
  y: 994.3,
  w: 1352.8,
  h: 412.4,
  src: "/img/brand/logo-white.svg",
  img: [209, 986, 1376, 429],
};
const MARK = {
  x: 220.6,
  y: 994.3,
  w: 393.2,
  h: 412.4,
  src: "/img/brand/mark-white.svg",
  img: [220.6, 994.3, 393.2, 412.4],
};

function ClearSpace({ box }: { box: typeof LOGO }) {
  const ox = box.x - X;
  const oy = box.y - X;
  const ow = box.w + 2 * X;
  const oh = box.h + 2 * X;
  const corners = [
    [ox, oy],
    [ox + ow - X, oy],
    [ox, oy + oh - X],
    [ox + ow - X, oy + oh - X],
  ];
  return (
    <svg className="csp" viewBox={`${ox - 2} ${oy - 2} ${ow + 4} ${oh + 4}`} aria-hidden="true">
      <image
        href={box.src}
        x={box.img[0]}
        y={box.img[1]}
        width={box.img[2]}
        height={box.img[3]}
        opacity=".72"
      />
      {corners.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <rect x={cx} y={cy} width={X} height={X} fill="#343434" />
          <text x={cx + X / 2} y={cy + X / 2 + 18} textAnchor="middle">
            x
          </text>
        </g>
      ))}
      <rect x={ox} y={oy} width={ow} height={oh} className="cso" />
      <rect x={box.x} y={box.y} width={box.w} height={box.h} className="csi" />
      <path
        d={`M${ox} ${box.y}H${ox + ow}M${ox} ${box.y + box.h}H${ox + ow}M${box.x} ${oy}V${oy + oh}M${box.x + box.w} ${oy}V${oy + oh}`}
        className="csi"
      />
    </svg>
  );
}

const AVOID = [
  { cls: "a-col", label: "Nie zmieniaj koloru" },
  { cls: "a-out", label: "Nie obrysowuj" },
  { cls: "a-str", label: "Nie rozciągaj" },
  { cls: "a-rot", label: "Nie obracaj" },
  { cls: "a-bg", label: "Nie używaj na kolorowym tle" },
  { cls: "a-wm", label: "Nie używaj bez ikony" },
];

// The app itself, captured in design/app-views: the demo workspace (Kult Tech, the welcome pages' faces,
// rooms made for these pictures) in a copy of the app of its own, the whole window at 1440 by 900 and
// twice its size. The frame shows the 1440 copy (-s), a click opens the full one.
const SCREENS = [
  {
    file: "flipy",
    label: "Flipy",
    alt: "Lista flipów ze statusem, etapami, budżetem remontu, zyskiem i zespołem",
  },
  {
    file: "inwestycje",
    label: "Inwestycje",
    alt: "Lista inwestycji z liczbą flipów, postępem etapów, zyskiem, kapitałem i zespołem",
  },
  {
    file: "powiadomienia",
    label: "Powiadomienia",
    alt: "Powiadomienia z komentarzami, wzmiankami i przypisanymi zadaniami według dni",
  },
  {
    file: "aktualnosci",
    label: "Aktualności",
    alt: "Aktualności z wpisami ekipy i zdjęciami z remontów",
  },
  {
    file: "kalendarz",
    label: "Kalendarz",
    alt: "Tydzień w kalendarzu agencji z prezentacjami, umowami i spotkaniami z klientami",
  },
  {
    file: "moje-zadania",
    label: "Moje zadania",
    alt: "Moje zadania z agendą dnia, ostatnio otwartymi i zadaniami na dziś",
  },
];

function BrandPage() {
  return (
    <div className="es bp">
      <SiteNav />
      <section className="bph">
        <i className="bph-c" aria-hidden="true" />
        <i className="bph-w" aria-hidden="true" />
        <div className="w">
          <span className="bph-m">
            <img src="/img/brand/mark.svg" alt="" width="148" height="155" />
          </span>
          <h1>Marka Estats</h1>
          <p>Zasady, zasoby i przykłady.</p>
          <a className="btn" href="/img/brand/estats-brand-kit.zip" download="estats-brand-kit.zip">
            Pobierz zestaw marki
          </a>
        </div>
      </section>

      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Logo</h2>
            <p className="sub">Twarz naszej marki.</p>
          </div>
          <div className="bpb">
            <h3 className="bpk">Pełne logo</h3>
            <div className="bpr">
              <LogoBox src="/img/brand/logo.svg">
                <img className="lg" src="/img/brand/logo.svg" alt="Logo Estats" />
              </LogoBox>
              <LogoBox tone="dark" src="/img/brand/logo-white.svg">
                <img className="lg" src="/img/brand/logo-white.svg" alt="Białe logo Estats" />
              </LogoBox>
            </div>
          </div>
          <div className="bpb">
            <h3 className="bpk">Ikona</h3>
            <div className="bpr">
              <LogoBox src="/img/brand/mark.svg">
                <img className="mk" src="/img/brand/mark.svg" alt="Ikona Estats" />
              </LogoBox>
              <LogoBox tone="dark" src="/img/brand/mark-white.svg">
                <img className="mk" src="/img/brand/mark-white.svg" alt="Biała ikona Estats" />
              </LogoBox>
            </div>
          </div>
          <div className="bpb">
            <div className="bpkt">
              <h3 className="bpk">Produkty</h3>
              <p>Tożsamości aplikacji Flipy, Inwestor i Agencja.</p>
            </div>
            {(["light", "dark"] as const).map((tone) => (
              <div className="bpr bpr3" key={tone}>
                {PRODUCTS.map((product) => (
                  <LogoBox tone={tone} key={product.name}>
                    <span className="pl">
                      <ProductSign product={product} />
                      <b>{product.name}</b>
                    </span>
                  </LogoBox>
                ))}
              </div>
            ))}
          </div>
          <div className="bpb">
            <div className="bpkt">
              <h3 className="bpk">W kontekście</h3>
              <p>Logo na stronie, w aplikacji i w przeglądarce.</p>
            </div>
            <div className="bpr bpr-wrap">
              <div className="ctx ctx-grad">
                <img
                  src="/img/brand/logo-white.svg"
                  alt="Białe logo Estats na niebieskim gradiencie"
                />
              </div>
              <div className="ctx ctx-img">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/brand/context-login.webp"
                  alt="Ikona Estats nad formularzem logowania do aplikacji"
                />
              </div>
              <div className="ctx ctx-tab" aria-label="Karta estats.pl w przeglądarce" role="img">
                <div className="tb">
                  <span className="tt">
                    <img src="/favicon-32x32.png" alt="" width="16" height="16" />
                    Estats | Aplikacja do flipów
                    <IconX width="12" height="12" aria-hidden="true" />
                  </span>
                </div>
                <div className="ta">
                  <span className="ur">
                    <IconLock width="12" height="12" aria-hidden="true" />
                    estats.pl
                  </span>
                </div>
                <div className="tp">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="ctx ctx-glow">
                <img
                  src="/img/brand/mark-white.svg"
                  alt="Biała ikona Estats w niebieskiej poświacie"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Kolory</h2>
            <p className="sub">Gradienty, które nadają marce charakter.</p>
          </div>
          <div className="bpb">
            <h3 className="bpk">Gradienty</h3>
            <div className="bpr">
              {GRADIENTS.map((g) => (
                <div className="sw" key={g.name}>
                  <button
                    type="button"
                    className="swb"
                    style={{ background: g.css }}
                    data-copy={`background: ${g.css};`}
                    onClick={copyValue}
                    aria-label={`Kopiuj CSS gradientu ${g.name}`}
                  >
                    <span className="swh">
                      <CopyGlyph />
                      <CopyLabel idle="Kopiuj CSS" />
                    </span>
                  </button>
                  <div className="swd">
                    {g.stops.map((s) => (
                      <ColorCode key={s.hex} hex={s.hex} rgb={s.rgb} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bpb">
            <h3 className="bpk">Kolory produktów</h3>
            <div className="bpr bpr3">
              {PRODUCT_COLORS.map((c) => (
                <div className="sw" key={c.name}>
                  <button
                    type="button"
                    className="swb"
                    style={{ background: c.hex }}
                    data-copy={c.hex}
                    onClick={copyValue}
                    aria-label={`Kopiuj ${c.hex}`}
                  >
                    <span className="swh">
                      <CopyGlyph />
                      <CopyLabel idle="Kopiuj HEX" />
                    </span>
                  </button>
                  <div className="swd">
                    <ColorCode name={c.name} hex={c.hex} rgb={c.rgb} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Typografia</h2>
            <p className="sub">Trzy kroje, które tworzą głos marki.</p>
          </div>
          <div className="bpfs">
            <div className="bpf">
              <h3>Plus Jakarta Sans</h3>
              <p>Do nagłówków.</p>
              <span className="fd">
                <span className="f-pj">Więcej zysku z każdej nieruchomości</span>
              </span>
            </div>
            <div className="bpf">
              <h3>Inter</h3>
              <p>Do tekstu.</p>
              <span className="fd">
                <span className="f-in">Flipperzy, inwestorzy i biura</span>
              </span>
            </div>
            <div className="bpf">
              <h3>Sometype Mono</h3>
              <p>Do podpisów i ilustracji.</p>
              <span className="fd">
                <span className="f-mo">Prognoza zysku</span>
              </span>
            </div>
          </div>
          <p className="bpnote">W aplikacji Estats używa czcionki systemowej urządzenia.</p>
        </div>
      </section>

      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Zasady użycia logo</h2>
            <p className="sub">Trzymaj się ich, gdy używasz marki Estats.</p>
          </div>
          <div className="bpb">
            <h3 className="bpk">Wolna przestrzeń</h3>
            <div className="bpr">
              <div className="cs">
                <ClearSpace box={LOGO} />
              </div>
              <div className="cs">
                <ClearSpace box={MARK} />
              </div>
            </div>
            <p className="bpnote">
              Wokół loga zostaw co najmniej x wolnego miejsca. x to odstęp litery E od krawędzi
              ikony.
            </p>
          </div>
          <div className="bpb">
            <h3 className="bpk">Czego unikać</h3>
            <div className="av">
              {AVOID.map((a) => (
                <div className="avi" key={a.cls}>
                  <div className={`avb ${a.cls}`}>
                    <img src="/img/brand/logo.svg" alt="" />
                    <i />
                  </div>
                  <p>{a.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Estats obok innych marek</h2>
            <p className="sub">Przy wybranych partnerstwach możemy zgodzić się na wspólne logo.</p>
          </div>
          <div className="bpb">
            <h3 className="bpk">Logo Estats i logo partnera</h3>
            <div className="bpr">
              <div className="co">
                <img src="/img/brand/logo.svg" alt="Estats" />
                <CoCross />
                <span className="cop">Logo partnera</span>
              </div>
              <div className="co co-g">
                <span className="cog">
                  <img src="/img/brand/logo.svg" alt="" />
                </span>
                <span className="cox">x</span>
                <CoCross />
                <span className="cox">x</span>
                <span className="cop">Logo partnera</span>
              </div>
            </div>
            <p className="bpnote">
              Napisz do nas przed publikacją:{" "}
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Widoki produktu</h2>
            <p className="sub">Tak wygląda praca w Estats.</p>
          </div>
          <div className="scg">
            {SCREENS.map((s) => (
              <a
                className="sci"
                key={s.file}
                href={`/img/screens/${s.file}.webp`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="scf">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={`/img/screens/${s.file}-s.webp`}
                    srcSet={`/img/screens/${s.file}-s.webp 1440w, /img/screens/${s.file}.webp 2880w`}
                    sizes="(max-width: 900px) 86vw, 460px"
                    alt={s.alt}
                    width="1440"
                    height="900"
                  />
                </span>
                <span className="scl">{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Przykłady zastosowań</h2>
            <p className="sub">Marka w użyciu.</p>
          </div>
          <div className="ex">
            <img
              className="ex-a"
              loading="lazy"
              decoding="async"
              src="/img/brand/share-card.webp"
              alt="Karta udostępniania Estats: logo, hasło Cały biznes nieruchomości w jednym miejscu i części aplikacji"
            />
            <img
              className="ex-b"
              loading="lazy"
              decoding="async"
              src="/img/brand/example-instagram.webp"
              alt="Zdjęcie profilowe Estats na Instagramie: białe E na czarnym tle"
            />
            <img
              className="ex-c"
              loading="lazy"
              decoding="async"
              src="/email/waitlist-hero.jpg"
              alt="Grafika z e-maila powitalnego: prognoza zysku flipa i faktura z KSeF"
            />
            <img
              className="ex-d"
              loading="lazy"
              decoding="async"
              src="/img/brand/example-facebook.webp"
              alt="Zdjęcie w tle na Facebooku: hasło marki nad oknem aplikacji"
            />
            <img
              className="ex-e"
              loading="lazy"
              decoding="async"
              src="/email/waitlist-roadmap.jpg"
              alt="Grafika z e-maila powitalnego: ikona Estats w niebieskiej kuli wśród pytań do asystenta"
            />
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

// ClickUp's co-branding cross, 13px
function CoCross() {
  return (
    <svg className="coc" width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">
      <path
        d="M1.5 1.5l10 10M11.5 1.5l-10 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
