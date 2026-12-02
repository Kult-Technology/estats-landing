import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";

import {
  IconArrowRight,
  IconCalendarDue,
  IconChartLine,
  IconCheck,
  IconCheckbox,
  IconCoins,
  IconFolder,
  IconMail,
  IconPlus,
  IconProductAgency,
  IconProductFlips,
  IconProductInvestor,
} from "../components/icons";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { WORKSPACE, WorkspaceFace } from "../components/workspace-chip";
import { joinWaitlist } from "../lib/api/waitlist.functions";
import { pageHead } from "../lib/seo";
import { APP_LOGIN_URL, HELP_URL } from "../lib/site";
import { flag, prefersReducedMotion } from "../lib/ui";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/waitlista.css?url";

export const Route = createFileRoute("/waitlista")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/waitlista",
      title: "Estats | Dołącz do listy oczekujących",
      description:
        "Trwają zamknięte testy Estats i wpuszczamy kolejne osoby. Dołącz do listy, a zaproszenie przyjdzie e-mailem. Flipy, koszty, zespół i inwestorzy w jednym miejscu.",
      crumb: "Lista oczekujących",
      stylesheet: pageCss,
    }),
  component: WaitlistPage,
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// A piece of a view that rises in, the i-th after the view appears (see .wzv in waitlista.css)
const rise = (i: number) => ({ "--i": i }) as CSSProperties;

function WaitlistPage() {
  const emailRef = useRef<HTMLInputElement>(null);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<"" | "email" | "consent" | "server">("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [sentTo, setSentTo] = useState("");
  // The open view stepping out before the other one comes in, and the form coming back after a sign-up
  const [leaving, setLeaving] = useState(false);
  const [back, setBack] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // Switches between the form and the confirmation: the open view steps out, then the other one rises
  // in piece by piece, as ClickUp's waitlist confirmation takes the place of its form
  const show = (confirmation: boolean) => {
    const swap = () => {
      setLeaving(false);
      setSending(false);
      setBack(!confirmation);
      setDone(confirmation);
    };
    if (prefersReducedMotion()) return swap();
    setLeaving(true);
    window.setTimeout(swap, 180);
  };

  // The view that came in takes the focus, so a screen reader reads the confirmation out. On a phone
  // the confirmation starts higher than the button that was pressed, so it is brought into view.
  useEffect(() => {
    if (done) {
      const heading = doneRef.current;
      heading?.focus({ preventScroll: true });
      const top = heading?.getBoundingClientRect().top ?? 0;
      if (top < 72) window.scrollTo({ top: window.scrollY + top - 96 });
    } else if (back) emailRef.current?.focus({ preventScroll: true });
  }, [done, back]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const email = (emailRef.current?.value ?? "").trim();
    if (!EMAIL_PATTERN.test(email)) {
      setError("email");
      emailRef.current?.focus();
      return;
    }
    if (!consent) {
      setError("consent");
      return;
    }
    setSending(true);
    setError("");
    try {
      await joinWaitlist({ data: { email } });
    } catch {
      setError("server");
      setSending(false);
      return;
    }
    setSentTo(email);
    show(true);
  };

  const startOver = () => {
    setConsent(false);
    setError("");
    show(false);
  };

  return (
    <div className="es wz">
      <SiteNav />
      <main className="wzm" data-js="1">
        <div className="wzs">
          <section className="wzl" aria-label="Estats w skrócie">
            <div className="wzlc">
              <h2 className="wzlh">
                <span>Cały flip w jednym miejscu:</span>
                <span>etapy, koszty, finansowanie i sprzedaż.</span>
              </h2>
              <div className="wzvis" aria-hidden="true">
                <div className="wzwin">
                  <div className="wzpl">
                    <div className="wzcr">
                      <WorkspaceFace size={14} />
                      {WORKSPACE}
                      <span>Udostępnij</span>
                    </div>
                    <div className="wzti">
                      Flipy
                      <em>
                        <IconPlus width="10" height="10" strokeWidth="2.6" aria-hidden="true" />
                        Flip
                      </em>
                    </div>
                    <div className="wztb">
                      <span className="on">
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -2" />
                          <path d="M4 16a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -2" />
                        </svg>
                        Lista
                      </span>
                      <span>
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 4l6 0" />
                          <path d="M14 4l6 0" />
                          <path d="M4 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -8" />
                          <path d="M14 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -2" />
                        </svg>
                        Tablica
                      </span>
                      <span>
                        <IconChartLine
                          width="11"
                          height="11"
                          strokeWidth="1.8"
                          aria-hidden="true"
                        />
                        Oś czasu
                      </span>
                      <span>
                        <IconCalendarDue
                          width="11"
                          height="11"
                          strokeWidth="1.8"
                          aria-hidden="true"
                        />
                        Kalendarz
                      </span>
                    </div>
                    <div className="wzgr">
                      <b>
                        <IconCheck width="8" height="8" strokeWidth="3" aria-hidden="true" />
                        Aktywne
                      </b>
                      <small>4</small>
                    </div>
                    <div className="wzhd">
                      <span>Nazwa</span>
                      <span>Zespół</span>
                      <span>Koniec</span>
                      <span>Etap</span>
                    </div>
                    <div className="wzrw on">
                      <span>
                        <i className="o" />
                        Mokotów 12/3
                      </span>
                      <span className="wzfa">
                        <img src="/img/avatars/karolina.jpg" alt="" />
                        <img src="/img/avatars/piotr.jpg" alt="" />
                      </span>
                      <span>6 lis</span>
                      <span className="wzst2">Remont</span>
                    </div>
                    <div className="wzrw">
                      <span>
                        <i className="o" />
                        Ursynów 8/12
                      </span>
                      <span className="wzfa">
                        <img src="/img/avatars/marta.jpg" alt="" />
                        <img src="/img/avatars/pawel.jpg" alt="" />
                      </span>
                      <span>30 lis</span>
                      <span className="wzst2 g">Sprzedaż</span>
                    </div>
                    <div className="wzrw">
                      <span>
                        <i className="o" />
                        Żoliborz 2/5
                      </span>
                      <span className="wzfa">
                        <img src="/img/avatars/piotr.jpg" alt="" />
                        <img src="/img/avatars/jan.jpg" alt="" />
                      </span>
                      <span>14 gru</span>
                      <span className="wzst2">Remont</span>
                    </div>
                    <div className="wzrw">
                      <span>
                        <i>
                          <IconCheck width="8" height="8" strokeWidth="3.4" aria-hidden="true" />
                        </i>
                        Ochota 14/2
                      </span>
                      <span className="wzfa">
                        <img src="/img/avatars/karolina.jpg" alt="" />
                        <img src="/img/avatars/marta.jpg" alt="" />
                      </span>
                      <span>10 paź</span>
                      <span className="wzst2 v">Rozliczenie</span>
                    </div>
                    <div className="wzadd">
                      <IconPlus width="10" height="10" strokeWidth="2.2" aria-hidden="true" />
                      Dodaj flipa
                    </div>
                    <div className="wzgr">
                      <b className="p">Planowane</b>
                      <small>2</small>
                    </div>
                    <div className="wzrw">
                      <span>
                        <i className="o" />
                        Mokotów 45/8
                      </span>
                      <span className="wzfa">
                        <img src="/img/avatars/pawel.jpg" alt="" />
                      </span>
                      <span>20 lut</span>
                      <span className="wzst2 n">Zakup</span>
                    </div>
                    <div className="wzrw">
                      <span>
                        <i className="o" />
                        Wola 3/21
                      </span>
                      <span className="wzfa">
                        <img src="/img/avatars/karolina.jpg" alt="" />
                        <img src="/img/avatars/anna.jpg" alt="" />
                      </span>
                      <span>15 mar</span>
                      <span className="wzst2 n">Zakup</span>
                    </div>
                  </div>
                  <div className="wzpr">
                    <div className="wzcr">Flipy / Mokotów 12/3</div>
                    <div className="wzprh">
                      <i>
                        <IconCheck width="8" height="8" strokeWidth="3.4" aria-hidden="true" />
                      </i>
                      Mokotów 12/3
                    </div>
                    <div className="wzprt">
                      <span className="on">Podsumowanie</span>
                      <span>Etapy</span>
                      <span>Koszty</span>
                    </div>
                    <div className="wzkv">
                      <div>
                        <small>Status</small>
                        <span className="wzchip">Aktywne</span>
                      </div>
                      <div>
                        <small>Zespół</small>
                        <span className="wzfa">
                          <img src="/img/avatars/karolina.jpg" alt="" />
                          <img src="/img/avatars/marta.jpg" alt="" />
                          <img src="/img/avatars/piotr.jpg" alt="" />
                        </span>
                      </div>
                      <div>
                        <small>Etap</small>
                        <b>Remont · 70%</b>
                      </div>
                      <div>
                        <small>Koniec remontu</small>
                        <b>6 lis</b>
                      </div>
                      <div className="wzmb">
                        <small>Budżet remontu</small>
                        <b>104 780 / 140 000 zł</b>
                        <i>
                          <u />
                        </i>
                      </div>
                      <div>
                        <small>Cena zakupu</small>
                        <b>412 000 zł</b>
                      </div>
                      <div>
                        <small>Inwestor</small>
                        <span className="wzfa">
                          <img src="/img/avatars/anna.jpg" alt="" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="wzcard">
                  <span className="wzorb">
                    <IconCoins width="18" height="18" aria-hidden="true" />
                  </span>
                  <small>Rozliczenie · Ursynów 8/12</small>
                  <b>Zysk do podziału</b>
                  <span className="wzbig">+128 000 zł</span>
                  <div className="wzsp">
                    <u />
                  </div>
                  <div className="wzcr2">
                    <span>Flipper 60%</span>
                    <b>76 800 zł</b>
                  </div>
                  <div className="wzcr2 v">
                    <span>Inwestor 40%</span>
                    <b>51 200 zł</b>
                  </div>
                  <div className="wzcr2 n">
                    <span>Wypłata po akcie</span>
                    <b>29 gru</b>
                  </div>
                </div>
                <div className="wzbdg">
                  <small>Ponad</small>
                  <b>200</b>
                  <small>prowadzonych</small>
                  <small>flipów</small>
                </div>
              </div>
              <div className="wztl" aria-hidden="true">
                <span>
                  <i className="wzpt wzpt-f">
                    <IconProductFlips width="16" height="16" strokeWidth="1.8" aria-hidden="true" />
                  </i>
                  Flipy
                </span>
                <span>
                  <i className="wzpt wzpt-i">
                    <IconProductInvestor
                      width="16"
                      height="16"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    />
                  </i>
                  Inwestor
                </span>
                <span>
                  <i className="wzpt wzpt-a">
                    <IconProductAgency
                      width="16"
                      height="16"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    />
                  </i>
                  Agencja
                </span>
                <span>
                  <i className="wzpt wzpt-n">
                    <IconCheckbox width="16" height="16" strokeWidth="1.9" aria-hidden="true" />
                  </i>
                  Zadania
                </span>
                <span>
                  <i className="wzpt wzpt-g">
                    <IconFolder width="16" height="16" strokeWidth="1.9" aria-hidden="true" />
                  </i>
                  Dysk
                </span>
                <span>
                  <i className="wzpt wzpt-n">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                      <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2" />
                      <path d="M9 7l1 0" />
                      <path d="M9 13l6 0" />
                      <path d="M13 17l2 0" />
                    </svg>
                  </i>
                  Faktury z KSeF
                </span>
              </div>
              <p className="wzlj">Jedna aplikacja dla całego zespołu</p>
            </div>
          </section>
          <section className="wzr">
            <div className="wzrc">
              {done ? (
                // Each view keeps its own key, so the one coming in is drawn afresh and its pieces rise
                // in again on every switch, not reused from the view that left
                <div key="done" className="wzv wzok" role="status" data-out={flag(leaving)}>
                  <h1 ref={doneRef} tabIndex={-1} data-rise="" style={rise(0)}>
                    Jesteś na liście oczekujących
                  </h1>
                  <p className="wzsub" data-rise="" style={rise(1)}>
                    Wpuszczamy kolejne osoby z listy. Zaproszenie przyjdzie <em>e-mailem</em>.
                  </p>
                  <span className="wzaddr" data-rise="" style={rise(2)}>
                    <IconMail width="18" height="18" aria-hidden="true" />
                    <b>{sentTo}</b>
                  </span>
                  <div className="wzf" data-rise="" style={rise(3)}>
                    <p className="wzsh">Co dalej</p>
                    <ol className="wzst">
                      <li className="on" data-rise="" style={rise(4)}>
                        <i>
                          <IconCheck width="18" height="18" strokeWidth="2.4" aria-hidden="true" />
                        </i>
                        <div>
                          <b>Zapis na liście</b>
                          <span>Gotowe. Twój adres jest na liście.</span>
                        </div>
                      </li>
                      <li data-rise="" style={rise(5)}>
                        <i>2</i>
                        <div>
                          <b>Zaproszenie e-mailem</b>
                          <span>Link działa 7 dni i otwiera się raz.</span>
                        </div>
                      </li>
                      <li data-rise="" style={rise(6)}>
                        <i>3</i>
                        <div>
                          <b>Start w Estats</b>
                          <span>Zaproś zespół i przetestuj Estats!</span>
                        </div>
                      </li>
                    </ol>
                    <Link className="btn" to="/funkcjonalnosci" data-rise="" style={rise(7)}>
                      Zobacz wszystkie funkcjonalności
                      <IconArrowRight width="20" height="20" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      className="wzagain"
                      onClick={startOver}
                      data-rise=""
                      style={rise(8)}
                    >
                      Zapisz inny adres
                    </button>
                  </div>
                </div>
              ) : (
                <div key="form" className="wzv" data-out={flag(leaving)} data-back={flag(back)}>
                  <h1 data-rise="" style={rise(0)}>
                    Dołącz do listy oczekujących
                  </h1>
                  <p className="wzsub" data-rise="" style={rise(1)}>
                    Wpuszczamy kolejne osoby do zamkniętych testów.
                    <br />
                    Zaproszenie przyjdzie <em>e-mailem</em>.
                    <span>
                      Masz już konto? <a href={APP_LOGIN_URL}>Zaloguj się</a>.
                    </span>
                  </p>
                  <div className="wzf" data-rise="" style={rise(2)}>
                    <form aria-label="Lista oczekujących" noValidate onSubmit={submit}>
                      <label className="wzlb" htmlFor="wz-mail">
                        Adres e-mail <i>*</i>
                      </label>
                      <input
                        className="wzin"
                        id="wz-mail"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="jan@firma.pl"
                        aria-invalid={error === "email"}
                        data-bad={flag(error === "email")}
                        ref={emailRef}
                        onInput={() => error === "email" && setError("")}
                      />{" "}
                      <p className="wzer" data-on={flag(error === "email")} role="alert">
                        Podaj poprawny adres e-mail.
                      </p>{" "}
                      <label className="wzck" data-bad={flag(error === "consent")}>
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => {
                            setConsent(e.target.checked);
                            setError("");
                          }}
                        />
                        <span>
                          Akceptuję <Link to="/regulamin">Regulamin</Link> i{" "}
                          <Link to="/prywatnosc">Politykę prywatności</Link>.
                        </span>
                      </label>{" "}
                      <p className="wzer" data-on={flag(error === "consent")} role="alert">
                        Zaznacz zgodę, aby dołączyć do listy.
                      </p>{" "}
                      <p className="wzer" data-on={flag(error === "server")} role="alert">
                        Nie udało się zapisać. Spróbuj ponownie za chwilę.
                      </p>
                      <button type="submit" className="wzgo" disabled={sending} aria-busy={sending}>
                        {sending ? "Wysyłanie..." : "Dołącz do listy"}
                      </button>
                    </form>
                  </div>
                </div>
              )}
              <p className="wzhelp">
                <a href={HELP_URL}>Potrzebujesz pomocy?</a>
              </p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
