import { createFileRoute } from "@tanstack/react-router";
import type { MouseEvent } from "react";

import {
  IconCoinsGrowth,
  IconDoor,
  IconDownload,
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
import pageCss from "../styles/pages/marka.css?url";

export const Route = createFileRoute("/marka")({
  head: () =>
    pageHead({
      path: "/marka",
      title: "Estats | Materiały marki i zasady użycia",
      description:
        "Logo, kolory, typografia i materiały do pobrania - zasady i przykłady użycia marki Estats zebrane w jednym miejscu.",
      crumb: "Marka",
      stylesheet: pageCss,
    }),
  component: BrandPage,
});

// Copies a colour's value; the button shows it is done for a moment
const copyTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

function copyValue(e: MouseEvent<HTMLButtonElement>) {
  const el = e.currentTarget;
  const done = () => {
    el.setAttribute("data-ok", "1");
    clearTimeout(copyTimers.get(el));
    copyTimers.set(
      el,
      setTimeout(() => el.removeAttribute("data-ok"), 1400),
    );
  };
  const text = el.getAttribute("data-copy") ?? "";
  try {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, done);
    else done();
  } catch {
    done();
  }
}

function BrandPage() {
  return (
    <div className="es bp">
      <SiteNav />
      <section className="bph">
        <div className="w">
          <h1>Marka Estats</h1>
          <p>Zasady, zasoby i przykłady.</p>{" "}
          <a className="btn" href="/img/brand/estats-brand-kit.zip" download="estats-brand-kit.zip">
            <IconDownload width="18" height="18" aria-hidden="true" />
            Pobierz zestaw marki
          </a>{" "}
          <nav className="bpj" aria-label="Na tej stronie">
            <a href="#logo">Logo</a>
            <a href="#kolory">Kolory</a>
            <a href="#typografia">Typografia</a>
            <a href="#zasady">Zasady</a>
          </nav>
        </div>
      </section>
      <section className="bps" id="logo" style={{ scrollMarginTop: "80px" }}>
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Logo</h2>
            <p className="sub">Twarz naszej marki.</p>
          </div>
          <p className="bpk" style={{ marginTop: "0" }}>
            Pełny znak
          </p>
          <div className="bpg bpg2">
            <div className="bpc">
              <span className="bpl">Na jasne tła</span>
              <img
                loading="lazy"
                decoding="async"
                className="lg"
                src="/img/brand/logo.svg"
                alt="Logo Estats w atramencie"
              />
              <a className="bpd" href="/img/brand/logo.svg" download="estats-logo.svg">
                <IconDownload width="14" height="14" aria-hidden="true" />
                SVG
              </a>
            </div>
            <div className="bpc dk">
              <span className="bpl">Na ciemne tła</span>
              <img
                loading="lazy"
                decoding="async"
                className="lg"
                src="/img/brand/logo-white.svg"
                alt="Białe logo Estats"
              />
              <a className="bpd" href="/img/brand/logo-white.svg" download="estats-logo-white.svg">
                <IconDownload width="14" height="14" aria-hidden="true" />
                SVG
              </a>
            </div>
          </div>
          <p className="bpk">Sygnet</p>
          <div className="bpg bpg3">
            <div className="bpc sm">
              <img
                loading="lazy"
                decoding="async"
                className="mk"
                src="/img/brand/mark.svg"
                alt="Sygnet Estats w atramencie"
              />
              <a className="bpd" href="/img/brand/mark.svg" download="estats-mark.svg">
                <IconDownload width="14" height="14" aria-hidden="true" />
                SVG
              </a>
            </div>
            <div className="bpc sm dk">
              <img
                loading="lazy"
                decoding="async"
                className="mk"
                src="/img/brand/mark-white.svg"
                alt="Biały sygnet Estats"
              />
              <a className="bpd" href="/img/brand/mark-white.svg" download="estats-mark-white.svg">
                <IconDownload width="14" height="14" aria-hidden="true" />
                SVG
              </a>
            </div>
            <div className="bpc sm">
              <span className="bpl">Ikona aplikacji</span>
              <img
                loading="lazy"
                decoding="async"
                className="ai"
                src="/img/brand/app-icon.png"
                alt="Ikona aplikacji Estats"
              />
              <a className="bpd" href="/img/brand/app-icon.png" download="estats-app-icon.png">
                <IconDownload width="14" height="14" aria-hidden="true" />
                PNG
              </a>
            </div>
          </div>
          <p className="bpk">Ikony produktów</p>
          <div className="bpg bpg3">
            <div className="bpc sm">
              <span className="bpl">Flipy</span>
              <span className="bppi">
                <span className="bppg">
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10.7 3.5a2 2 0 0 1 2.6 0l7.6 6.6c.8.7.3 2-.75 2H19.5v6.4a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5v-6.4h-.65c-1.05 0-1.55-1.3-.75-2z" />
                    <path
                      d="M12 10.7c.35 1.8 1.4 2.85 3.2 3.2-1.8.35-2.85 1.4-3.2 3.2-.35-1.8-1.4-2.85-3.2-3.2 1.8-.35 2.85-1.4 3.2-3.2z"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <span className="bppg">
                  <IconProductFlips width="36" height="36" aria-hidden="true" />
                </span>
                <span className="bppt t-f">
                  <IconProductFlips width="28" height="28" aria-hidden="true" />
                </span>
              </span>
              <a className="bpd" href="/img/brand/estats-flipy.svg" download="estats-flipy.svg">
                <IconDownload width="14" height="14" aria-hidden="true" />
                SVG
              </a>
            </div>
            <div className="bpc sm">
              <span className="bpl">Inwestor</span>
              <span className="bppi">
                <span className="bppg">
                  <IconCoinsGrowth width="36" height="36" aria-hidden="true" />
                </span>
                <span className="bppg">
                  <IconProductInvestor width="36" height="36" aria-hidden="true" />
                </span>
                <span className="bppt t-i">
                  <IconProductInvestor width="28" height="28" aria-hidden="true" />
                </span>
              </span>
              <a
                className="bpd"
                href="/img/brand/estats-inwestor.svg"
                download="estats-inwestor.svg"
              >
                <IconDownload width="14" height="14" aria-hidden="true" />
                SVG
              </a>
            </div>
            <div className="bpc sm">
              <span className="bpl">Agencja</span>
              <span className="bppi">
                <span className="bppg">
                  <IconDoor width="36" height="36" aria-hidden="true" />
                </span>
                <span className="bppg">
                  <IconProductAgency width="36" height="36" aria-hidden="true" />
                </span>
                <span className="bppt t-a">
                  <IconProductAgency width="28" height="28" aria-hidden="true" />
                </span>
              </span>
              <a className="bpd" href="/img/brand/estats-agencja.svg" download="estats-agencja.svg">
                <IconDownload width="14" height="14" aria-hidden="true" />
                SVG
              </a>
            </div>
          </div>
          <p className="bpk">W kontekście</p>
          <div className="bpg bpg3">
            <div className="bpc sm" style={{ alignItems: "stretch" }}>
              <span className="bpl">W produkcie</span>
              <div className="bprail">
                <span className="lg">
                  <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                </span>
                <span className="on">
                  <IconProductFlips width="20" height="20" aria-hidden="true" />
                </span>
                <span>
                  <IconDoor width="20" height="20" aria-hidden="true" />
                </span>
                <span>
                  <IconCoinsGrowth width="20" height="20" aria-hidden="true" />
                </span>
              </div>
            </div>
            <div className="bpc sm">
              <span className="bpl">Na karcie</span>
              <span className="bpchip">
                <img loading="lazy" decoding="async" src="/img/brand/logo.svg" alt="" />
              </span>
            </div>
            <div className="bpc sm bl">
              <span className="bpl">Na niebieskim tle</span>
              <img
                loading="lazy"
                decoding="async"
                className="lg"
                src="/img/brand/logo-white.svg"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
      <section className="bps" id="kolory" style={{ scrollMarginTop: "80px" }}>
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Kolory</h2>
            <p className="sub">Atrament, biel i jeden niebieski akcent.</p>
          </div>
          <div className="bpg bpg4">
            <button
              type="button"
              className="bpsw c-ink"
              data-copy="#202020"
              onClick={copyValue}
              aria-label="Kopiuj #202020"
            >
              <em>
                <span className="cp">Kopiuj</span>
                <span className="ok">Skopiowano</span>
              </em>
              <b>Atrament</b>
              <span>#202020</span>
              <span>RGB 32, 32, 32</span>
            </button>
            <button
              type="button"
              className="bpsw c-blue"
              data-copy="#0070F3"
              onClick={copyValue}
              aria-label="Kopiuj #0070F3"
            >
              <em>
                <span className="cp">Kopiuj</span>
                <span className="ok">Skopiowano</span>
              </em>
              <b>Niebieski Estats</b>
              <span>#0070F3</span>
              <span>RGB 0, 112, 243</span>
            </button>
            <button
              type="button"
              className="bpsw c-white"
              data-copy="#FFFFFF"
              onClick={copyValue}
              aria-label="Kopiuj #FFFFFF"
            >
              <em>
                <span className="cp">Kopiuj</span>
                <span className="ok">Skopiowano</span>
              </em>
              <b>Biel</b>
              <span>#FFFFFF</span>
              <span>RGB 255, 255, 255</span>
            </button>
            <button
              type="button"
              className="bpsw c-bg"
              data-copy="#FAFAFA"
              onClick={copyValue}
              aria-label="Kopiuj #FAFAFA"
            >
              <em>
                <span className="cp">Kopiuj</span>
                <span className="ok">Skopiowano</span>
              </em>
              <b>Tło</b>
              <span>#FAFAFA</span>
              <span>RGB 250, 250, 250</span>
            </button>
          </div>
          <p className="bpk">Gradient marki</p>
          <div className="bpg">
            <button
              type="button"
              className="bpsw c-grad sm"
              data-copy="linear-gradient(135deg, #0A3FB0 0%, #0058D6 48%, #0070F3 78%, #4DA3FF 100%)"
              onClick={copyValue}
              aria-label="Kopiuj CSS gradientu"
            >
              <em>
                <span className="cp">Kopiuj CSS</span>
                <span className="ok">Skopiowano</span>
              </em>
              <b>Niebieski gradient</b>
              <span>#0A3FB0 → #0058D6 → #0070F3 → #4DA3FF</span>
            </button>
          </div>
          <p className="bpk">Kolory produktów</p>
          <div className="bpg bpg3">
            <button
              type="button"
              className="bpsw c-flipy sm"
              data-copy="#1090E0"
              onClick={copyValue}
              aria-label="Kopiuj #1090E0"
            >
              <em>
                <span className="cp">Kopiuj</span>
                <span className="ok">Skopiowano</span>
              </em>
              <b>Flipy</b>
              <span>#1090E0</span>
              <span>RGB 16, 144, 224</span>
            </button>
            <button
              type="button"
              className="bpsw c-ink sm"
              data-copy="#202020"
              onClick={copyValue}
              aria-label="Kopiuj #202020"
            >
              <em>
                <span className="cp">Kopiuj</span>
                <span className="ok">Skopiowano</span>
              </em>
              <b>Inwestor</b>
              <span>#202020</span>
              <span>RGB 32, 32, 32</span>
            </button>
            <button
              type="button"
              className="bpsw c-agencja sm"
              data-copy="#E16B16"
              onClick={copyValue}
              aria-label="Kopiuj #E16B16"
            >
              <em>
                <span className="cp">Kopiuj</span>
                <span className="ok">Skopiowano</span>
              </em>
              <b>Agencja</b>
              <span>#E16B16</span>
              <span>RGB 225, 107, 22</span>
            </button>
          </div>
        </div>
      </section>
      <section className="bps" id="typografia" style={{ scrollMarginTop: "80px" }}>
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Typografia</h2>
            <p className="sub">Trzy kroje, które tworzą głos marki.</p>
          </div>
          <div className="bpg bpg3">
            <div className="bpty">
              <span className="aa f-pj">Aa</span>
              <b>Plus Jakarta Sans</b>
              <p>Nagłówki</p>
              <p
                className="smp f-pj"
                style={{ fontSize: "22px", lineHeight: "28px", letterSpacing: "-0.6px" }}
              >
                Jedna przestrzeń do skalowania flipów
              </p>
            </div>
            <div className="bpty">
              <span className="aa f-in">Aa</span>
              <b>Inter</b>
              <p>Tekst</p>
              <p className="smp f-in" style={{ fontSize: "16px", lineHeight: "22px" }}>
                Prowadź więcej flipów naraz - od zakupu po rozliczenie.
              </p>
            </div>
            <div className="bpty">
              <span className="aa f-mo">Aa</span>
              <b>Sometype Mono</b>
              <p>Etykiety i podpisy</p>
              <p
                className="smp f-mo"
                style={{ fontSize: "14px", lineHeight: "18px", textTransform: "uppercase" }}
              >
                Cztery role, jeden flip
              </p>
            </div>
          </div>
          <p className="bpnote">W aplikacji Estats używa czcionki systemowej urządzenia.</p>
        </div>
      </section>
      <section className="bps" id="zasady" style={{ scrollMarginTop: "80px" }}>
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Zasady użycia logo</h2>
            <p className="sub">Trzymaj się ich, gdy używasz znaku Estats.</p>
          </div>
          <p className="bpk" style={{ marginTop: "0" }}>
            Wolna przestrzeń
          </p>
          <div className="bpg bpg2">
            <div className="bpc">
              <div className="bpsp">
                <i className="x1">x</i>
                <i className="x2">x</i>
                <img loading="lazy" decoding="async" src="/img/brand/logo.svg" alt="" />
              </div>
            </div>
            <div className="bpc">
              <div className="bpsp m">
                <i className="x1">x</i>
                <i className="x2">x</i>
                <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
              </div>
            </div>
          </div>
          <p className="bpk">Czego unikać</p>
          <div className="bpg bpg3">
            <div className="bpdn">
              <div className="bpc n-col">
                <span className="bpx">
                  <IconX width="14" height="14" strokeWidth="2.6" aria-hidden="true" />
                </span>
                <img loading="lazy" decoding="async" src="/img/brand/logo.svg" alt="" />
              </div>
              <p>Nie zmieniaj koloru</p>
            </div>
            <div className="bpdn">
              <div className="bpc n-out">
                <span className="bpx">
                  <IconX width="14" height="14" strokeWidth="2.6" aria-hidden="true" />
                </span>
                <img loading="lazy" decoding="async" src="/img/brand/logo.svg" alt="" />
              </div>
              <p>Nie obrysowuj znaku</p>
            </div>
            <div className="bpdn">
              <div className="bpc n-str">
                <span className="bpx">
                  <IconX width="14" height="14" strokeWidth="2.6" aria-hidden="true" />
                </span>
                <img loading="lazy" decoding="async" src="/img/brand/logo.svg" alt="" />
              </div>
              <p>Nie rozciągaj</p>
            </div>
            <div className="bpdn">
              <div className="bpc n-rot">
                <span className="bpx">
                  <IconX width="14" height="14" strokeWidth="2.6" aria-hidden="true" />
                </span>
                <img loading="lazy" decoding="async" src="/img/brand/logo.svg" alt="" />
              </div>
              <p>Nie obracaj</p>
            </div>
            <div className="bpdn">
              <div className="bpc n-bg">
                <span className="bpx">
                  <IconX width="14" height="14" strokeWidth="2.6" aria-hidden="true" />
                </span>
                <img loading="lazy" decoding="async" src="/img/brand/logo.svg" alt="" />
              </div>
              <p>Nie stawiaj na kolorowym tle</p>
            </div>
            <div className="bpdn">
              <div className="bpc n-wm">
                <span className="bpx">
                  <IconX width="14" height="14" strokeWidth="2.6" aria-hidden="true" />
                </span>
                <img loading="lazy" decoding="async" src="/img/brand/logo.svg" alt="" />
              </div>
              <p>Nie używaj napisu bez sygnetu</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Estats obok innych marek</h2>
            <p className="sub">Zestawienie logo Estats z logo partnera wymaga naszej zgody.</p>
          </div>
          <div className="bpco">
            <img loading="lazy" decoding="async" src="/img/brand/logo.svg" alt="Estats" />
            <i />
            <span>Logo partnera</span>
          </div>
          <p className="bpnote">
            Napisz do nas przed publikacją: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>
        </div>
      </section>
      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Widoki produktów</h2>
            <p className="sub">Ekrany aplikacji w trybie jasnym i ciemnym.</p>
          </div>
          <div className="bpg bpg2">
            <figure className="bpsh sh-b">
              <span className="bpl">Przegląd: kapitał i zysk</span>
              <img
                loading="lazy"
                decoding="async"
                src="/img/screens/overview.webp"
                alt="Karty z kapitałem we flipach i prognozą zysku"
              />
            </figure>
            <figure className="bpsh sh-p">
              <span className="bpl">Lista flipów</span>
              <img
                loading="lazy"
                decoding="async"
                src="/img/screens/flips-list.webp"
                alt="Lista flipów z postępem etapów i terminami"
              />
            </figure>
            <figure className="bpsh sh-p">
              <span className="bpl">Etapy remontu</span>
              <img
                loading="lazy"
                decoding="async"
                src="/img/screens/stages.webp"
                alt="Harmonogram etapów remontu z postępem"
              />
            </figure>
            <figure className="bpsh sh-b">
              <span className="bpl">Koszty i faktury</span>
              <img
                loading="lazy"
                decoding="async"
                src="/img/screens/costs.webp"
                alt="Koszty w kategoriach budżetu z fakturami"
              />
            </figure>
            <figure className="bpsh sh-b">
              <span className="bpl">Finansowanie</span>
              <img
                loading="lazy"
                decoding="async"
                src="/img/screens/financing.webp"
                alt="Źródła finansowania flipa: środki własne, inwestor, pożyczka"
              />
            </figure>
            <figure className="bpsh sh-p">
              <span className="bpl">Portfel inwestora</span>
              <img
                loading="lazy"
                decoding="async"
                src="/img/screens/investor-portfolio.webp"
                alt="Zysk zrealizowany inwestora i wykres"
              />
            </figure>
            <figure className="bpsh sh-p">
              <span className="bpl">Dokumenty</span>
              <img
                loading="lazy"
                decoding="async"
                src="/img/screens/documents.webp"
                alt="Foldery i pliki flipa"
              />
            </figure>
            <figure className="bpsh sh-k">
              <span className="bpl">Tryb ciemny</span>
              <img
                loading="lazy"
                decoding="async"
                src="/img/screens/flips-list-dark.webp"
                alt="Lista flipów w trybie ciemnym"
              />
            </figure>
          </div>
        </div>
      </section>
      <section className="bps">
        <div className="w">
          <div className="bpt">
            <h2 className="h2">Przykłady zastosowań</h2>
            <p className="sub">Marka w użyciu.</p>
          </div>
          <div className="bpg bpex">
            <img
              loading="lazy"
              decoding="async"
              src="/img/brand/update-banner.webp"
              alt="Baner aktualizacji Estats: niebieskie tło, biały nagłówek, znak i ekran produktu"
            />
          </div>
          <div className="bpg bpg2" style={{ marginTop: "16px" }}>
            <div className="bpc bpxo">
              <span className="bpl">Karta udostępniania</span>
              <img
                loading="lazy"
                decoding="async"
                className="bpog"
                src="/img/brand/share-card.webp"
                alt="Karta udostępniania Estats: logo, hasło i ekrany produktu"
              />
            </div>
            <div className="bpc bpxo bpml">
              <span className="bpl">E-mail</span>
              <div className="bpmc">
                <img loading="lazy" decoding="async" src="/img/brand/app-icon.png" alt="" />
                <b>Mateusz Kowalczyk zaprasza Cię do przestrzeni Flip Invest</b>
                <i />
                <i className="s" />
                <span className="bpmb">Przyjmij zaproszenie</span>
              </div>
            </div>
          </div>
          <div className="bpg bpg3" style={{ marginTop: "16px" }}>
            <div className="bpc sm">
              <span className="bpl">Karta przeglądarki</span>
              <div className="bptab">
                <div className="bptb">
                  <span className="bptt">
                    <img loading="lazy" decoding="async" src="/img/brand/app-icon.png" alt="" />
                    Estats
                    <IconX width="12" height="12" aria-hidden="true" />
                  </span>
                </div>
                <div className="bpta">
                  <span className="bpur">
                    <IconLock width="12" height="12" aria-hidden="true" />
                    estats.pl
                  </span>
                </div>
              </div>
            </div>
            <div className="bpc sm">
              <span className="bpl">Ekran ładowania</span>
              <span className="bpld">
                <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
              </span>
            </div>
            <div className="bpc sm">
              <span className="bpl">Awatar</span>
              <span className="bpav">
                <img loading="lazy" decoding="async" src="/img/brand/mark-white.svg" alt="" />
              </span>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
