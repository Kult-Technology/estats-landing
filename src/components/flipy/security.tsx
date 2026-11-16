import { Link } from "@tanstack/react-router";
import { useRef } from "react";

import { useLive } from "../../hooks/use-live";
import { HOUSE_ASCII } from "./ascii";
import { SectionHead } from "./shared";
import { IconCheck, IconLock, IconShieldCheck, IconWorld, IconX } from "../icons";

// A day of a flip's history, the author first as the app writes it
const LOG: { kind: "ok" | "no" | "back"; who: string; what: string; when: string }[] = [
  { kind: "ok", who: "Adam", what: "dołączył jako inwestor", when: "08:15 · Ursynów 8/12" },
  { kind: "ok", who: "Piotr", what: "zakończył etap Instalacje", when: "09:42 · Mokotów 12/3" },
  { kind: "ok", who: "Piotr", what: "dodał koszt 2 340 zł", when: "10:20 · Łazienka" },
  {
    kind: "ok",
    who: "Mateusz",
    what: "oznaczył transzę jako zapłaconą",
    when: "11:03 · Wola 3/21",
  },
  { kind: "no", who: "Marta", what: "usunęła fakturę FV 118", when: "14:15 · trafiła do kosza" },
  { kind: "back", who: "Marta", what: "przywróciła fakturę FV 118", when: "14:17 · z kosza" },
  {
    kind: "ok",
    who: "Mateusz",
    what: "zaksięgował wpłatę kapitału",
    when: "15:40 · Ursynów 8/12",
  },
  {
    kind: "ok",
    who: "Piotr",
    what: "dodał aktualizację z remontu",
    when: "16:05 · Mokotów 12/3",
  },
];

const Undo = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 14l-4 -4l4 -4" />
    <path d="M5 10h11a4 4 0 1 1 0 8h-1" />
  </svg>
);

// ClickUp's "Agentic User Security": a picture of access split in two - the people on one side, the
// money on the other - then three cells. Only what the site already promises. The history runs by like
// ClickUp's audit log, and the bin's four steps take turns as a light circles them, like its Reflection.
// The circle and the light are drawn in SVG at a fixed size, so every browser puts them in the same place.
export function Security() {
  const cellsRef = useRef<HTMLDivElement>(null);
  useLive(cellsRef);
  return (
    <section className="fydk fys">
      <div className="w">
        <SectionHead
          label="Bezpieczeństwo"
          title={
            <>
              Twoje flipy widzą
              <br /> tylko Twoi ludzie
            </>
          }
          aside={
            <p>
              Każda rola widzi tyle, ile powinna. Kwoty, zysk i cena zakupu to osobne uprawnienia,
              które nadajesz Ty.
            </p>
          }
        />

        <div className="fysp" data-rv="1">
          <div className="fyspt">
            <h3>Role i uprawnienia, pieniądze osobno</h3>
            <p>
              Jedna rola na osobę, a dostęp do pieniędzy jako osobne uprawnienie. Inwestor widzi
              wyłącznie flipy, w które zainwestował, i własne kwoty.
            </p>
          </div>
          <Link className="fyspl" to="/bezpieczenstwo">
            Więcej o bezpieczeństwie
          </Link>
          <div className="fyspv" aria-hidden="true">
            <div className="fyspbox">
              <div className="fyspa">
                <pre>{HOUSE_ASCII}</pre>
              </div>
              <div className="fyspg">
                <img
                  src="/img/products/flipy.webp"
                  alt=""
                  width="640"
                  height="640"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <i className="fyspline" />
            </div>
            <ul className="fysl l">
              <li>Zespół</li>
              <li>Ekipy</li>
              <li>Goście</li>
            </ul>
            <ul className="fysl r">
              <li>Kwoty</li>
              <li>Zysk</li>
              <li>Cena zakupu</li>
            </ul>
          </div>
        </div>

        <div className="fysc" data-rv="2" ref={cellsRef}>
          <div>
            <h3>Każda zmiana ma autora</h3>
            <p>Kto, co i kiedy zmienił - w historii każdego flipa.</p>
            <div className="fyslogw" aria-hidden="true">
              <ul className="fyslog">
                {[...LOG, ...LOG].map((l, i) => (
                  <li key={i} className={l.kind}>
                    <span>
                      {l.kind === "ok" ? (
                        <IconCheck width="12" height="12" />
                      ) : l.kind === "no" ? (
                        <IconX width="12" height="12" />
                      ) : (
                        <Undo />
                      )}
                    </span>
                    <p>
                      <b>
                        <strong>{l.who}</strong> {l.what}
                      </b>
                      <small>{l.when}</small>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h3>
              Bez trenowania AI.
              <br /> Bez sprzedaży danych.
            </h3>
            <p>Twoje dane służą tylko Twojej pracy w Estats.</p>
            <img
              className="fysshield"
              src="/img/home/glass-shield.webp"
              alt=""
              width="720"
              height="760"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <h3>Kosz na 30 dni</h3>
            <p>Usunięty flip, plik czy koszt wraca jednym kliknięciem.</p>
            <div className="fysbin" aria-hidden="true">
              <svg className="ring" viewBox="0 0 180 180" width="180" height="180">
                <circle cx="90" cy="90" r="89.5" />
              </svg>
              <div className="orb">
                <svg viewBox="0 0 180 180" width="180" height="180">
                  <defs>
                    <linearGradient
                      id="fys-trail"
                      gradientUnits="userSpaceOnUse"
                      x1="2"
                      y1="106"
                      x2="90"
                      y2="0"
                    >
                      <stop offset="0" stopColor="#6ee7b7" stopOpacity="0" />
                      <stop offset="1" stopColor="#6ee7b7" stopOpacity=".9" />
                    </linearGradient>
                  </defs>
                  <path d="M1.86 105.54A89.5 89.5 0 0 1 90 .5" className="tr" />
                  <circle cx="90" cy=".5" r="7" className="hg" />
                  <circle cx="90" cy=".5" r="3.5" className="hd" />
                </svg>
              </div>
              <span className="t">Usuń</span>
              <span className="r">Kosz</span>
              <span className="b">Przywróć</span>
              <span className="l">Historia</span>
              <p>
                <b>30</b>
                <small>dni</small>
              </p>
            </div>
          </div>
        </div>

        <div className="fysb">
          <span>
            <IconShieldCheck width="14" height="14" strokeWidth="2" aria-hidden="true" />
            Zgodnie z RODO
          </span>
          <span>
            <IconWorld width="14" height="14" strokeWidth="2" aria-hidden="true" />
            Dane w UE
          </span>
          <span>
            <IconLock width="14" height="14" strokeWidth="2" aria-hidden="true" />
            Logowanie dwuetapowe
          </span>
        </div>
      </div>
      <div className="fyband up" aria-hidden="true" />
    </section>
  );
}
