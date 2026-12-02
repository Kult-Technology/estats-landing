import type { CSSProperties, ReactNode } from "react";

import { COMPANY } from "./company";
import { SITE_URL } from "./seo";
import { FEEDBACK_URL } from "./site";

type WaitlistWelcomeEmailProps = {
  email: string;
  unsubscribeUrl: string;
};

// The mail a waitlist sign-up gets, on the chrome of ClickUp's "Welcome to ClickUp!" (measured 2026-11-23)
// that the app's own welcome wears too (estats backend/app/templates/emails/welcome): the logo and the line
// beside it over a 600px card with 20px corners, sections down it, the foot under it. It must not read like
// the app's welcome, which comes once the account exists, so its parts are its own: a dark opening with the
// app as the picture, the steps to the account, Flipy with investors and the investor's portfolio, and the
// roadmap drawn as ClickUp draws its AI.
//
// A mail client is not a browser: tables and inline styles, no flex, no grid. The <style> block reaches only
// the clients that keep one (Gmail, Apple Mail), so it holds the phone's layout and nothing the desktop's
// depends on. The card is #fffffe, not #ffffff, so Apple Mail in dark mode leaves it light.

// The app's glyphs, logos and social marks: served for good, never renamed or removed
const APP_IMAGES = "https://app.estats.pl/email";
// This mail's own pictures (public/email): a mail sent once asks for them for good, so they are never renamed
// or redrawn under their names either
const OWN_IMAGES = `${SITE_URL}/email`;
const HOME = `${SITE_URL}/?noRedirect=true`;

// The site's faces, as every Estats e-mail sets them (render-email.ts loads the files): headings in
// Plus Jakarta Sans, the rest in Inter, then Gmail's own Google Sans, which it draws where it drops a
// message's fonts, then the system's
const SYSTEM = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const FONT = `Inter,'Google Sans',${SYSTEM}`;
const HEAD = `'Plus Jakarta Sans','Google Sans',${SYSTEM}`;
// The line beside the logo at the top of every Estats e-mail
const TAGLINE = "Więcej zysku z każdej nieruchomości";
const INK = "#202020";
const GREY = "#646464";
const FAINT = "#838383";
const LINE = "#e8e8e8";
const DARK = "#0b0b0c";

const type = (
  size: number,
  line: number,
  color = INK,
  weight = 400,
  face = FONT,
): CSSProperties => ({
  fontFamily: face,
  fontSize: `${size}px`,
  lineHeight: `${line}px`,
  fontWeight: weight,
  color,
});

// The address's map link in the foot's grey (the address one .addr span, as ClickUp's product mail
// keeps it), then the phone's layout
const PHONE = `
.addr a{color:inherit !important;text-decoration:none !important}
@media only screen and (max-width:480px){
  .w-page{padding:0 10px !important}
  .w-head{padding:26px 0 !important}
  .w-head td{display:block !important;width:100% !important;text-align:center !important}
  .w-head img{margin:0 auto !important}
  .w-tag{padding-top:8px !important;font-size:12px !important}
  .w-hero{padding:32px 18px 0 !important}
  .w-card{padding:0 18px 30px !important}
  .w-h1{font-size:22px !important;line-height:28px !important}
  .w-h2{font-size:18px !important;line-height:26px !important}
  .w-section{padding-top:40px !important}
  .w-step{padding:14px 16px !important}
  .w-cell{padding:12px 4px 10px !important;font-size:14px !important;line-height:20px !important}
}`;

// The cell colour older clients read from the attribute and not the style; React's types do not know it
const bg = (color: string) => ({ bgcolor: color }) as Record<string, string>;

const table = {
  role: "presentation",
  cellPadding: 0,
  cellSpacing: 0,
  border: 0,
} as const;

function Section({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="w-section" style={{ paddingTop: "50px" }}>
      <div
        className="w-h2"
        style={{
          ...type(24, 30, INK, 700, HEAD),
          letterSpacing: "-0.7px",
          fontFeatureSettings: "'calt' 0",
        }}
      >
        {title}
      </div>
      <div style={{ ...type(16, 24, GREY), paddingTop: "6px" }}>{lead}</div>
    </div>
  );
}

// The primary button, black on the card or white on the dark opening, or the quiet grey one ClickUp's later
// blocks end on
function Button({
  label,
  href,
  look = "ink",
}: {
  label: string;
  href: string;
  look?: "ink" | "white" | "quiet";
}) {
  const ground = look === "ink" ? INK : look === "white" ? "#ffffff" : "#f0f0f0";
  const ink = look === "ink" ? "#ffffff" : INK;
  return (
    <table {...table} width="100%" style={{ marginTop: "24px" }}>
      <tbody>
        <tr>
          <td
            align="center"
            {...bg(ground)}
            style={{ backgroundColor: ground, borderRadius: "12px" }}
          >
            <a
              href={href}
              style={{
                ...type(16, 24, ink, 600),
                display: "block",
                padding: "13px 24px",
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              {label}
            </a>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

function Picture({
  name,
  alt,
  href,
  top = 24,
}: {
  name: string;
  alt: string;
  href: string;
  top?: number;
}) {
  return (
    <a href={href} style={{ display: "block", marginTop: `${top}px` }}>
      <img
        src={`${OWN_IMAGES}/${name}`}
        width="518"
        alt={alt}
        style={{
          display: "block",
          width: "100%",
          maxWidth: "518px",
          height: "auto",
          border: 0,
          borderRadius: "12px",
        }}
      />
    </a>
  );
}

// One of the three steps to the account: its circle, its words, a tag for what is done today
function Step({
  icon,
  title,
  text,
  tag,
  first,
}: {
  icon: string;
  title: string;
  text: string;
  tag?: string;
  first?: boolean;
}) {
  return (
    <tr>
      <td
        className="w-step"
        style={{ padding: "18px 20px", borderTop: first ? "0" : `1px solid ${LINE}` }}
      >
        <table {...table} width="100%">
          <tbody>
            <tr>
              <td width="42" valign="top" style={{ width: "42px" }}>
                <img
                  src={`${OWN_IMAGES}/${icon}`}
                  width="28"
                  height="28"
                  alt=""
                  style={{ display: "block", width: "28px", height: "28px", border: 0 }}
                />
              </td>
              <td valign="top">
                <div style={type(16, 24, INK, 600)}>{title}</div>
                <div style={{ ...type(14, 20, GREY), paddingTop: "2px" }}>{text}</div>
              </td>
              {tag ? (
                <td width="60" valign="top" align="right" style={{ width: "60px" }}>
                  <span
                    style={{
                      ...type(12, 18, "#17703c", 600),
                      display: "inline-block",
                      marginTop: "2px",
                      padding: "2px 9px",
                      borderRadius: "999px",
                      backgroundColor: "#e9f6ee",
                    }}
                  >
                    {tag}
                  </span>
                </td>
              ) : null}
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
  );
}

// A grid cell, ClickUp's: a 38px framed tile with the app's glyph, the words under it, the whole of it a link
function Cell({ glyph, label, href }: { glyph: string; label: string; href: string }) {
  return (
    <a href={href} style={{ display: "block", color: INK, textDecoration: "none" }}>
      <table {...table} align="center">
        <tbody>
          <tr>
            <td
              style={{
                width: "36px",
                height: "36px",
                border: `1px solid ${LINE}`,
                borderRadius: "8px",
                textAlign: "center",
                verticalAlign: "middle",
              }}
            >
              <img
                src={`${APP_IMAGES}/${glyph}.png`}
                width="24"
                height="24"
                alt=""
                style={{
                  display: "block",
                  margin: "0 auto",
                  width: "24px",
                  height: "24px",
                  border: 0,
                }}
              />
            </td>
          </tr>
        </tbody>
      </table>
      <span style={{ display: "block", paddingTop: "10px" }}>{label}</span>
    </a>
  );
}

// The features the site gives a page each, three across in two rows under one hairline frame
const FEATURES = [
  [
    { glyph: "stages", label: "Etapy", path: "/funkcjonalnosci/etapy" },
    { glyph: "add-cost", label: "Koszty i budżet", path: "/funkcjonalnosci/koszty-i-budzet" },
    { glyph: "sources", label: "Finansowanie", path: "/funkcjonalnosci/finansowanie" },
  ],
  [
    { glyph: "sale", label: "Sprzedaż", path: "/funkcjonalnosci/sprzedaz" },
    { glyph: "invoices", label: "Faktury", path: "/funkcjonalnosci/faktury" },
    { glyph: "drive", label: "Dysk", path: "/funkcjonalnosci/dysk" },
  ],
];

function Grid() {
  return (
    <div
      style={{
        marginTop: "24px",
        border: `1px solid ${LINE}`,
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      {FEATURES.map((row, r) => (
        <table key={r} {...table} width="100%">
          <tbody>
            <tr>
              {row.map((cell, c) => (
                <td
                  key={cell.path}
                  className="w-cell"
                  width="33.33%"
                  align="center"
                  valign="top"
                  style={{
                    ...type(16, 24, INK, 600),
                    width: "33.33%",
                    padding: "21px 6px 19px",
                    borderStyle: "solid",
                    borderColor: LINE,
                    borderWidth: `${r === 0 ? 0 : 1}px ${c === row.length - 1 ? 0 : 1}px 0 0`,
                  }}
                >
                  <Cell glyph={cell.glyph} label={cell.label} href={`${SITE_URL}${cell.path}`} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      ))}
    </div>
  );
}

function Foot({ children }: { children: ReactNode }) {
  return (
    <tr>
      <td style={{ ...type(12, 20, FAINT), padding: "48px 20px 0", letterSpacing: "-0.14px" }}>
        {children}
      </td>
    </tr>
  );
}

export function WaitlistWelcomeEmail({ email, unsubscribeUrl }: WaitlistWelcomeEmailProps) {
  const year = new Date().getFullYear();
  const link = { color: FAINT, textDecoration: "underline" } as const;
  const whole = { whiteSpace: "nowrap" } as const;

  return (
    <html lang="pl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Jesteś na waitliście Estats</title>
        <style dangerouslySetInnerHTML={{ __html: PHONE }} />
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#fcfcfc",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        {/* What the inbox prints beside the subject */}
        <span
          style={{
            display: "none",
            visibility: "hidden",
            opacity: 0,
            color: "transparent",
            height: 0,
            width: 0,
            overflow: "hidden",
          }}
        >
          Zaproszenie przyjdzie e-mailem na ten adres.
        </span>
        <table {...table} width="100%" style={{ backgroundColor: "#fcfcfc" }}>
          <tbody>
            <tr>
              <td align="center" className="w-page" style={{ padding: "0 24px" }}>
                <table {...table} width="600" style={{ width: "100%", maxWidth: "600px" }}>
                  <tbody>
                    {/* The logo and the line beside it above the card */}
                    <tr>
                      <td className="w-head" style={{ padding: "40px 0 30px" }}>
                        <table {...table} width="100%">
                          <tbody>
                            <tr>
                              <td align="left" width="140" style={{ width: "140px" }}>
                                <a href={HOME}>
                                  <img
                                    src={`${APP_IMAGES}/logo-filled.png`}
                                    width="112"
                                    height="35"
                                    alt="Estats"
                                    style={{
                                      display: "block",
                                      width: "112px",
                                      height: "35px",
                                      border: 0,
                                    }}
                                  />
                                </a>
                              </td>
                              <td
                                className="w-tag"
                                align="right"
                                style={{
                                  ...type(14, 20, GREY),
                                  letterSpacing: "-0.15px",
                                  textAlign: "right",
                                }}
                              >
                                {TAGLINE}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    <tr>
                      <td
                        {...bg("#fffffe")}
                        style={{
                          backgroundColor: "#fffffe",
                          border: "1px solid #ececec",
                          borderRadius: "20px",
                          overflow: "hidden",
                        }}
                      >
                        <table {...table} width="100%">
                          <tbody>
                            {/* The dark opening: what the list is for, and the app as its picture */}
                            <tr>
                              <td
                                className="w-hero"
                                align="center"
                                {...bg(DARK)}
                                style={{
                                  backgroundColor: DARK,
                                  borderRadius: "19px 19px 0 0",
                                  padding: "44px 40px 0",
                                  textAlign: "center",
                                }}
                              >
                                <div
                                  className="w-h1"
                                  style={{
                                    ...type(28, 35, "#ffffff", 700, HEAD),
                                    letterSpacing: "-0.8px",
                                    fontFeatureSettings: "'calt' 0",
                                  }}
                                >
                                  Jesteś na waitliście Estats
                                </div>
                                <div style={{ ...type(16, 24, "#a3a3a9"), paddingTop: "6px" }}>
                                  Zaproszenie przyjdzie na adres {email}
                                </div>
                                <Button label="Poznaj Estats" href={HOME} look="white" />
                                <Picture
                                  name="waitlist-hero.jpg"
                                  alt="Estats: prognoza zysku flipa, etapy i faktura z KSeF"
                                  href={`${SITE_URL}/flipy`}
                                  top={28}
                                />
                              </td>
                            </tr>

                            <tr>
                              <td className="w-card" style={{ padding: "0 40px 42px" }}>
                                <Section title="Co dalej" lead="Trzy kroki do Twojego konta" />
                                <table
                                  {...table}
                                  width="100%"
                                  style={{
                                    marginTop: "24px",
                                    border: `1px solid ${LINE}`,
                                    borderRadius: "12px",
                                    borderCollapse: "separate",
                                  }}
                                >
                                  <tbody>
                                    <Step
                                      first
                                      icon="step-done.png"
                                      title="Zapis na waitlistę"
                                      text="Gotowe. Twój adres jest na waitliście."
                                      tag="Dziś"
                                    />
                                    <Step
                                      icon="step-2.png"
                                      title="Zaproszenie e-mailem"
                                      text="Link działa 7 dni i otwiera się raz."
                                    />
                                    <Step
                                      icon="step-3.png"
                                      title="Konto i przestrzeń"
                                      text="Imię i hasło albo konto Google. Potem firma i zespół."
                                    />
                                  </tbody>
                                </table>

                                <Section
                                  title="Co zobaczysz w Estats"
                                  lead="Wszystko, czego potrzebuje Twój flip"
                                />
                                <Picture
                                  name="waitlist-flips.jpg"
                                  alt="Lista flipów, inwestorzy i Estats Inwestor"
                                  href={`${SITE_URL}/flipy`}
                                />
                                <Grid />
                                <Button label="Zobacz wszystkie funkcjonalności" href={HOME} />

                                <Section
                                  title="Zobacz, co budujemy"
                                  lead="Sprawdź nasz plan rozwoju i zagłosuj na nowe funkcjonalności"
                                />
                                <Picture
                                  name="waitlist-roadmap.jpg"
                                  alt="W planach: Estats AI z Claude, ChatGPT i Gemini oraz pliki i kalendarz Google"
                                  href={FEEDBACK_URL}
                                />
                                <Button
                                  label="Zobacz plan rozwoju"
                                  href={FEEDBACK_URL}
                                  look="quiet"
                                />

                                {/* An answer reaches the team (the message's Reply-To) */}
                                <div
                                  style={{
                                    ...type(14, 21, GREY),
                                    marginTop: "50px",
                                    paddingTop: "28px",
                                    borderTop: "1px solid #ececec",
                                    textAlign: "center",
                                  }}
                                >
                                  Masz pytanie albo pomysł? Odpowiedz na tę wiadomość. Czytamy
                                  każdą.
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    <Foot>
                      Dostajesz tę wiadomość, bo ten adres zapisano na waitlistę na estats.pl.{" "}
                      <span style={whole}>
                        <a href={unsubscribeUrl} style={link}>
                          Wypisz się jednym kliknięciem
                        </a>
                        .
                      </span>
                      <br />
                      {/* Three parts, each whole; the address one span, whose rule (PHONE) gives the
                          link Gmail draws round it the foot's grey */}
                      <span style={whole}>
                        &copy; {year} {COMPANY.name}
                      </span>{" "}
                      /{" "}
                      <span className="addr" style={whole}>
                        ul. Kraszewskiego 30/23, {COMPANY.postcode} {COMPANY.city}
                      </span>{" "}
                      /{" "}
                      <span style={whole}>
                        <a href={`${SITE_URL}/prywatnosc`} style={link}>
                          Polityka prywatności
                        </a>
                      </span>
                    </Foot>

                    <tr>
                      <td style={{ padding: "24px 20px 0" }}>
                        <table {...table} width="100%">
                          <tbody>
                            <tr>
                              <td
                                height="1"
                                style={{
                                  height: "1px",
                                  lineHeight: "1px",
                                  fontSize: 0,
                                  backgroundColor: "#ececec",
                                }}
                              >
                                &nbsp;
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {/* The grey logo and the social marks on one line, on a phone too */}
                    <tr>
                      <td style={{ padding: "24px 20px 40px" }}>
                        <table {...table} width="100%">
                          <tbody>
                            <tr>
                              <td align="left" valign="middle">
                                <img
                                  src={`${APP_IMAGES}/logo-grey-filled.png`}
                                  width="80"
                                  height="25"
                                  alt="Estats"
                                  style={{
                                    display: "block",
                                    width: "80px",
                                    height: "25px",
                                    border: 0,
                                  }}
                                />
                              </td>
                              <td
                                align="right"
                                valign="middle"
                                style={{ textAlign: "right", fontSize: 0, lineHeight: 0 }}
                              >
                                <a
                                  href="https://www.instagram.com/estats_app"
                                  style={{ display: "inline-block", marginLeft: "12px" }}
                                >
                                  <img
                                    src={`${APP_IMAGES}/instagram.png`}
                                    width="24"
                                    height="24"
                                    alt="Instagram"
                                    style={{
                                      display: "inline-block",
                                      width: "24px",
                                      height: "24px",
                                      border: 0,
                                    }}
                                  />
                                </a>
                                <a
                                  href="https://www.facebook.com/profile.php?id=61590924098750"
                                  style={{ display: "inline-block", marginLeft: "12px" }}
                                >
                                  <img
                                    src={`${APP_IMAGES}/facebook.png`}
                                    width="24"
                                    height="24"
                                    alt="Facebook"
                                    style={{
                                      display: "inline-block",
                                      width: "24px",
                                      height: "24px",
                                      border: 0,
                                    }}
                                  />
                                </a>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  );
}
