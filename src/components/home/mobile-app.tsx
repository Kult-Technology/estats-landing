import type { ReactNode } from "react";

import { IconCalendarDue, IconCheck, IconDeviceMobile, IconPlus, IconWorld } from "../icons";
import { IosNotification, IosStatusBar, IosTabBar } from "./ios";

const feature = (children: ReactNode) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const STAGES = [
  { name: "Rozbiórka", date: "02.09.2026", progress: 100, state: "done" },
  { name: "Instalacje", date: "17.10.2026", progress: 60, state: "act" },
  { name: "Tynki", date: "29.10.2026", progress: 0 },
  { name: "Łazienka", date: "16.11.2026", progress: 0 },
  { name: "Malowanie", date: "24.11.2026", progress: 0 },
];

// "Estats w kieszeni": the mobile app, told through what it is for first - the notifications. The
// phone at the back is the lock screen with Estats notifications on it; the one in front is a flip in
// the app, with a banner arriving from the Dynamic Island.
export function MobileApp() {
  return (
    <section style={{ padding: "0 0 150px" }}>
      <div className="w">
        <div className="mob" data-rv="1">
          <div className="mobt">
            <span className="eb">Aplikacja mobilna</span>
            <h3 className="rpt">
              Wiesz, zanim ktoś zadzwoni.{" "}
              <span className="g">Aplikacja na telefon już wkrótce.</span>
            </h3>
            <p className="rpp">
              Estats da Ci znać o&nbsp;nowych zdjęciach z&nbsp;remontu, fakturze do zapłaty
              i&nbsp;wpłacie inwestora. Zobaczysz to od razu na ekranie blokady. Do premiery
              aplikacji Estats działa w&nbsp;przeglądarce telefonu.
            </p>
            <div className="mfl">
              <div className="mfi">
                <span className="ico i-b">
                  {feature(
                    <>
                      <path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" />
                      <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
                    </>,
                  )}
                </span>
                <span>
                  <b>Powiadomienia o tym, co ważne</b>Tylko z&nbsp;Twoich flipów: zdjęcia, koszty,
                  etapy i&nbsp;wpłaty.
                </span>
              </div>
              <div className="mfi">
                <span className="ico i-b">
                  <IconCalendarDue width="20" height="20" strokeWidth="1.6" aria-hidden="true" />
                </span>
                <span>
                  <b>Przypomnienia, zanim minie termin</b>Estats przypomni na czas o&nbsp;akcie,
                  odbiorze etapu i&nbsp;racie dla inwestora.
                </span>
              </div>
              <div className="mfi">
                <span className="ico i-b">
                  {feature(
                    <>
                      <path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" />
                      <path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                    </>,
                  )}
                </span>
                <span>
                  <b>Aktualizacja prosto z nieruchomości</b>Zdjęcia i opis dodasz, zanim wyjdziesz z
                  lokalu.
                </span>
              </div>
            </div>
            <div className="mpl">
              <span className="mpb on">
                <IconWorld width="15" height="15" strokeWidth="1.8" aria-hidden="true" />
                Przeglądarka<i>Działa dziś</i>
              </span>
              <span className="mpb">
                <IconDeviceMobile width="15" height="15" aria-hidden="true" />
                iOS<i>Wkrótce</i>
              </span>
              <span className="mpb">
                <IconDeviceMobile width="15" height="15" aria-hidden="true" />
                Android<i>Wkrótce</i>
              </span>
            </div>
          </div>

          <div className="mobp" aria-hidden="true">
            <span className="mglow" />

            <div className="dev dev2" data-par="0.08">
              <div className="devs ios-lock">
                <IosStatusBar time={false} size="sm" />
                <svg className="ios-lock-icon" viewBox="0 0 12 16" fill="currentColor">
                  <path d="M6 0a4.2 4.2 0 0 0-4.2 4.2V6.6H1.5A1.5 1.5 0 0 0 0 8.1v6.4A1.5 1.5 0 0 0 1.5 16h9a1.5 1.5 0 0 0 1.5-1.5V8.1a1.5 1.5 0 0 0-1.5-1.5h-.3V4.2A4.2 4.2 0 0 0 6 0zm2.6 6.6H3.4V4.2a2.6 2.6 0 0 1 5.2 0z" />
                </svg>
                <p className="ios-lock-date">środa, 14 października</p>
                <p className="ios-lock-time">9:41</p>
                <div className="ios-lock-list">
                  <IosNotification
                    title="Piotr dodał 4 zdjęcia"
                    body="Mokotów 12/3 · Instalacje: elektryka gotowa do odbioru."
                    time="teraz"
                    thumb="/img/photos/apartment-2.jpg"
                  />
                  <IosNotification
                    title="Odbiór elektryki jutro o 10:00"
                    body="Żoliborz 2/5 · Ekipa Piotra. Potwierdź, że będziesz."
                    time="9 min temu"
                  />
                  <IosNotification
                    title="Wpłata kapitału zaksięgowana"
                    body="Anna W. przelała 300 000 zł na Mokotów 12/3."
                    time="1 godz. temu"
                  />
                </div>
                <span className="ios-lock-btn l">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 2h10a1 1 0 0 1 1 1v3.2c0 .5-.2 1-.6 1.4L16 9v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9L6.6 7.6A2 2 0 0 1 6 6.2V3a1 1 0 0 1 1-1zm5 9.5a1.5 1.5 0 0 0-1.5 1.5v2a1.5 1.5 0 0 0 3 0v-2a1.5 1.5 0 0 0-1.5-1.5z" />
                  </svg>
                </span>
                <span className="ios-lock-btn r">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9.2 3.5h5.6c.6 0 1.1.3 1.4.8l.9 1.7H19a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h1.9l.9-1.7c.3-.5.8-.8 1.4-.8zM12 8.6a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6zm0 2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6z" />
                  </svg>
                </span>
                <i className="ios-home" />
              </div>
              <img loading="lazy" decoding="async" src="/img/about/journey-app.webp" alt="" />
            </div>

            <div className="dev devf" data-par="0.16">
              <div className="devs lqs hd">
                <div className="lqc">
                  <div className="mqh">
                    <span className="mqk">
                      <i />
                      Aktywne
                    </span>
                    <span className="mqt">Mokotów 12/3</span>
                    <span className="mqa">ul. Puławska 12/3 · 48,5 m²</span>
                    <div className="lq lqx mqp">
                      <span className="mqrg">
                        <svg viewBox="0 0 44 44" aria-hidden="true">
                          <circle className="t" cx="22" cy="22" r="18" />
                          <path
                            className="v"
                            d="M40 22A18 18 0 1 1 4 22A18 18 0 1 1 40 22"
                            pathLength="100"
                          />
                        </svg>
                        <b>70%</b>
                      </span>
                      <span className="mqpt">
                        <b>Remont w toku</b>Etap 2 z 5 · Instalacje
                      </span>
                    </div>
                    <div className="mqst">
                      <span>
                        Budżet remontu<b>100 500 zł</b>z 140 000 zł
                      </span>
                      <span>
                        Koniec remontu<b>06.11.2026</b>5 etapów
                      </span>
                    </div>
                  </div>
                  <div className="dseg">
                    <span className="on">Etapy</span>
                    <span>Koszty</span>
                    <span>Aktualności</span>
                  </div>
                  <div className="mqc">
                    {STAGES.map((stage, i) => (
                      <div
                        key={stage.name}
                        className={stage.state ? `mqrow ${stage.state}` : "mqrow"}
                      >
                        <i className="mqn">
                          {stage.state === "done" ? (
                            <IconCheck width="13" height="13" strokeWidth="3" aria-hidden="true" />
                          ) : (
                            i + 1
                          )}
                        </i>
                        <span className="mqrn">
                          <b>{stage.name}</b>
                          {stage.date}
                        </span>
                        <span className="mqrp">
                          {stage.progress}%
                          <span className="mqbar">
                            <i style={{ width: `${stage.progress}%` }} />
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <IosStatusBar />
                <div className="lqn">
                  <span className="lq lqx lqb">
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 5l-7 7l7 7" />
                    </svg>
                  </span>
                  <span className="lq lqx lqg2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    >
                      <circle cx="10.5" cy="10.5" r="6.5" />
                      <path d="M15.5 15.5L20 20" />
                    </svg>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M8.5 9.5H7a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7.5a2 2 0 0 0-2-2h-1.5" />
                      <path d="M12 14.5V3M8.5 6.5L12 3l3.5 3.5" />
                    </svg>
                  </span>
                </div>
                <IosNotification
                  className="ios-banner"
                  title="Rezerwacja: Ursynów 8/12"
                  body="Marta: zadatek wpłacony, akt umówiony na 20 listopada."
                  time="teraz"
                />
                <span className="lqf" />
                <IosTabBar />
                <span className="lq lqa">
                  <IconPlus width="20" height="20" strokeWidth="2.4" aria-hidden="true" />
                </span>
                <i className="lqi" />
              </div>
              <img loading="lazy" decoding="async" src="/img/about/journey-app.webp" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
