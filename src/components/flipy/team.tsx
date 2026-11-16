import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";

import { IconArrowRight, IconCheck, IconLock, IconPlus, IconX } from "../icons";
import {
  GlyphFlipper,
  GlyphHelmet,
  GlyphTag,
  GlyphTrend,
  GlyphWrench,
  SectionHead,
} from "./shared";

type Role = {
  key: string;
  name: string;
  person: string;
  line: string;
  where: string;
  Glyph: ComponentType<SVGProps<SVGSVGElement>>;
  screen?: { src: string; alt: string };
  lead: string;
  // What the app itself says the role reaches (frontend roleLabels / presets)
  access: string;
  does: string[];
  // What stays out of reach; none for a role that sees everything
  hidden: string[];
  soon?: string;
};

// The people of a flip, one card each. Who reaches what is the app's own wording for its roles.
const ROLES: Role[] = [
  {
    key: "flipper",
    name: "Flipper",
    person: "Mateusz",
    line: "prowadzi flipy, budżety i pieniądze",
    where: "Mokotów 12/3, Ursynów 8/12, Żoliborz 2/5",
    Glyph: GlyphFlipper,
    screen: {
      src: "/img/flipy/screens/home-money.webp",
      alt: "Przegląd: kapitał w flipach 1,24 mln zł",
    },
    lead: "Prowadzi flipy od zakupu po rozliczenie i decyduje, kto co widzi.",
    access: "Ma dostęp do wszystkiego, co otwarte w przestrzeni, razem z cenami i zyskiem.",
    does: [
      "Budżety, koszty i faktury wszystkich flipów",
      "Finansowanie, inwestorzy i podział zysku",
      "Zaprasza zespół, inwestorów i gości",
      "Udostępnia pliki, także linkiem",
    ],
    hidden: [],
  },
  {
    key: "koordynator",
    name: "Koordynator",
    person: "Piotr",
    line: "prowadzi remont, etapy i koszty",
    where: "Mokotów 12/3, Żoliborz 2/5",
    Glyph: GlyphHelmet,
    screen: { src: "/img/flipy/screens/flips-stages.webp", alt: "Etapy flipa z postępem" },
    lead: "Prowadzi remont na co dzień: etapy, koszty, ekipy i zdjęcia z budowy.",
    access: "Ma dostęp do wszystkiego, co otwarte w przestrzeni, bez cen i zysku.",
    does: [
      "Prowadzi etapy i listy kontrolne - postęp liczy się sam",
      "Dodaje koszty i faktury do budżetu remontu",
      "Wrzuca zdjęcia i wpisy z budowy do Aktualności",
      "Przydziela zadania i terminy ekipom",
    ],
    hidden: ["Cen i zysku", "Finansowania i inwestorów"],
  },
  {
    key: "sprzedawca",
    name: "Sprzedawca",
    person: "Marta",
    line: "cena, rezerwacja i akt",
    where: "Ursynów 8/12",
    Glyph: GlyphTag,
    lead: "Sprzedaje gotowe mieszkania: oferta, klienci, rezerwacje i akt.",
    access: "Ma dostęp do Agencji w przestrzeni, bez kosztów i zysku.",
    does: ["Oferty i klienci", "Rezerwacje i terminy w kalendarzu", "Dokumenty sprzedaży"],
    hidden: ["Kosztów i zysku"],
    soon: "Agencja",
  },
  {
    key: "inwestor",
    name: "Inwestor",
    person: "Adam",
    line: "widzi tylko swoje wpłaty i zysk",
    where: "Ursynów 8/12, Mokotów 12/3",
    Glyph: GlyphTrend,
    screen: {
      src: "/img/flipy/screens/inwestor-overview.webp",
      alt: "Portfel inwestora: +84 tys. zł",
    },
    lead: "Finansuje flipy i śledzi swoje pieniądze bez pytania o nie flippera.",
    access: "Ma dostęp tylko do flipów, które finansuje, i do własnych pieniędzy.",
    does: [
      "Własny Przegląd: wkład, zysk i wypłaty",
      "Raty i wypłaty w jednym kalendarzu",
      "Aktualności z remontu swoich flipów",
    ],
    hidden: ["Innych flipów", "Kwot innych inwestorów"],
  },
  {
    key: "ekipa",
    name: "Ekipy",
    person: "Tomasz",
    line: "ekipa Hydro-Instal, łazienka",
    where: "Hydro-Instal · łazienka i instalacje",
    Glyph: GlyphWrench,
    screen: {
      src: "/img/flipy/screens/crews-stage.webp",
      alt: "Ekipy przypisane do etapu Łazienka",
    },
    lead: "Wykonawcy z Twojej bazy ekip: każda ma branżę i historię pracy przy Twoich flipach.",
    access: "Zaproszona osoba z ekipy ma dostęp tylko do tego, co jej udostępnisz.",
    does: [
      "Etap i termin w harmonogramie flipa",
      "Historia współpracy przy każdym flipie",
      "Zadania i pliki etapu, gdy je udostępnisz",
    ],
    hidden: ["Niczego poza tym, co udostępnisz"],
  },
];

// A sale's facts drawn in place of a screen: the Sprzedawca's work lives in Agencja, still to come
function SaleCard() {
  return (
    <div className="fycw fysale" aria-hidden="true">
      <p>
        <b>Sprzedaż</b>
        <span>MOKOTÓW 12/3</span>
      </p>
      <p>
        Cena ofertowa<b>689 000 zł</b>
      </p>
      <p>
        Rezerwacja<i>Podpisana</i>
      </p>
      <p>
        Akt notarialny<b>14 sty</b>
      </p>
    </div>
  );
}

// ClickUp's "Agents for everything": tall tinted cards at staggered heights in a row that runs off the
// right edge, moved by its arrows (and by a finger on a phone, the next card peeking). "+" opens the
// role: what it does in Estats and what stays out of its reach.
export function Team() {
  const rowRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState(0);

  // Which way the row can still go, and which card a phone's dots mark
  const measure = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const max = row.scrollWidth - row.clientWidth;
    setEnds({ start: row.scrollLeft < 4, end: row.scrollLeft > max - 4 });
    const card = row.querySelector<HTMLElement>(".fyc");
    const step = card ? card.offsetWidth + 14 : 1;
    setShown(Math.min(ROLES.length - 1, Math.round(row.scrollLeft / step)));
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    row.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [measure]);

  const move = (dir: 1 | -1) => {
    const row = rowRef.current;
    const card = row?.querySelector<HTMLElement>(".fyc");
    if (!row || !card) return;
    row.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  // The page stays put under the open card; Escape, the close button and a tap beside it close it
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => document.documentElement.style.removeProperty("overflow");
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const show = (i: number) => {
    setOpen(i);
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.showModal();
  };

  const role = ROLES[open];

  return (
    <section id="zespol" className="fyt">
      <div className="w">
        <SectionHead
          label="Zespół flipa"
          title={
            <>
              Jeden flip.
              <br /> Cały zespół.
            </>
          }
          aside={
            <>
              <p>
                Flipper, koordynator, sprzedawca, inwestor i ekipy pracują w jednym miejscu - każdy
                w swojej roli i tylko z tym, czego potrzebuje.
              </p>
              <div className="fyar">
                <button
                  type="button"
                  aria-label="Poprzednie"
                  disabled={ends.start}
                  onClick={() => move(-1)}
                >
                  <IconArrowRight width="16" height="16" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Następne"
                  disabled={ends.end}
                  onClick={() => move(1)}
                >
                  <IconArrowRight width="16" height="16" aria-hidden="true" />
                </button>
              </div>
            </>
          }
        />
      </div>

      <div className="fytr" ref={rowRef} data-rv="2">
        {ROLES.map((r, i) => (
          <article key={r.key} className={`fyc t-${r.key}${i % 2 === 0 ? " lo" : ""}`}>
            <div className="fych">
              <span className="fyct">
                <r.Glyph width="17" height="17" />
              </span>
              <h3>{r.name}</h3>
            </div>
            <p className="fycs">
              {r.person} · {r.line}
            </p>
            <img
              className="fycp"
              src={`/img/flipy/people/ht-${r.key}.webp`}
              alt={`${r.person}, ${r.name.toLowerCase()}`}
              width="480"
              height="600"
              loading="lazy"
              decoding="async"
            />
            {r.screen ? (
              <img
                className="fycw"
                src={r.screen.src}
                alt={r.screen.alt}
                width="744"
                height="536"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <SaleCard />
            )}
            <button
              type="button"
              className="fycb"
              aria-label={`${r.name} - więcej`}
              aria-haspopup="dialog"
              onClick={() => show(i)}
            >
              <IconPlus width="16" height="16" strokeWidth="2.4" aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
      <div className="fytd" aria-hidden="true">
        {ROLES.map((r, i) => (
          <i key={r.key} className={i === shown ? "on" : undefined} />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className={`fyrd t-${role.key}`}
        aria-labelledby="fyrd-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="fyrdb">
          <div className="fyrdh">
            <div className="fych">
              <span className="fyct">
                <role.Glyph width="18" height="18" />
              </span>
              <h3 id="fyrd-title">{role.name}</h3>
              {role.soon && <span className="tag">{role.soon} · Wkrótce</span>}
            </div>
            <button
              type="button"
              className="fyrdx"
              aria-label="Zamknij"
              onClick={() => dialogRef.current?.close()}
            >
              <IconX width="16" height="16" strokeWidth="2.4" aria-hidden="true" />
            </button>
            <p className="fyrdp">
              <img src={`/img/flipy/people/av-${role.key}.jpg`} alt="" width="44" height="44" />
              <span>
                <b>{role.person}</b>
                {role.name} · {role.where}
              </span>
            </p>
            <p className="fyrdl">
              {role.lead} {role.access}
            </p>
          </div>
          <div className="fyrdc">
            <p className="fyrdk">W Estats</p>
            <ul>
              {role.does.map((d) => (
                <li key={d}>
                  <IconCheck width="16" height="16" className="ok" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="fyrdk">{role.hidden.length ? "Nie widzi" : "Widzi"}</p>
            <ul>
              {role.hidden.length ? (
                role.hidden.map((h) => (
                  <li key={h} className="off">
                    <IconLock width="16" height="16" aria-hidden="true" />
                    {h}
                  </li>
                ))
              ) : (
                <li className="off">
                  <IconCheck width="16" height="16" className="ok" aria-hidden="true" />
                  Wszystko, co otwarte w przestrzeni
                </li>
              )}
            </ul>
          </div>
          <div className="fyrdf">
            <span>Rolę nadajesz Ty i zmienisz ją w każdej chwili.</span>
            <Link to="/bezpieczenstwo">
              Bezpieczeństwo
              <IconArrowRight width="14" height="14" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </dialog>
    </section>
  );
}
