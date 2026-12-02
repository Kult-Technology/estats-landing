import { Link } from "@tanstack/react-router";
import type { Ref } from "react";

import {
  IconCursorSmall,
  IconStatusActive,
  IconStatusDone,
  IconStatusDoneSmall,
  IconStatusPlanned,
} from "../icons";

export function Team({ sceneRef }: { sceneRef: Ref<HTMLDivElement> }) {
  return (
    <section id="zespol" style={{ padding: "0 20px 150px", scrollMarginTop: "80px" }}>
      <div
        className="w"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "22px",
          textAlign: "center",
          paddingBottom: "40px",
        }}
      >
        <h2 className="h76" data-rv="1">
          Flipuj w zespole. <span className="g">Skaluj bez chaosu.</span>
        </h2>
        <p className="sub" data-rv="2" style={{ maxWidth: "650px" }}>
          Jeden flip to kilka osób: flipper, koordynator, sprzedawca i&nbsp;inwestor. W&nbsp;Estats
          pracują w&nbsp;jednym miejscu, więc prowadzisz więcej flipów naraz.
        </p>
        <div
          data-rv="3"
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}
        >
          <Link className="btn" to="/waitlista">
            Zacznij
          </Link>
          <a className="btn btn-g" href="#role">
            Zobacz role
          </a>
        </div>
      </div>
      <div className="team" data-es-scene="1" ref={sceneRef}>
        <div className="teambg" aria-hidden="true">
          <svg className="grain">
            <rect width="100%" height="100%" filter="url(#esgrain)" />
          </svg>
        </div>
        <div className="zgw0">
          <div
            className="zg"
            data-rv="1"
            role="img"
            aria-label="Jeden zespół prowadzi kilka flipów: każdy przechodzi przez cztery role - flipper prowadzi zakup, koordynator remont, sprzedawca sprzedaż, inwestor widzi rozliczenie - i kończy się podziałem zysku"
          >
            <svg className="zgl" viewBox="0 0 1080 830" fill="none" aria-hidden="true">
              <g className="zglb">
                <path d="M540 122V136Q540 148 528 148H132Q120 148 120 160V180" />
                <path d="M120 336V356Q120 368 132 368H528Q540 368 540 380V396" />
                <path d="M540 122V136Q540 148 528 148H412Q400 148 400 160V180" />
                <path d="M400 336V356Q400 368 412 368H528Q540 368 540 380V396" />
                <path d="M540 122V136Q540 148 552 148H668Q680 148 680 160V180" />
                <path d="M680 336V356Q680 368 668 368H552Q540 368 540 380V396" />
                <path d="M540 122V136Q540 148 552 148H948Q960 148 960 160V180" />
                <path d="M960 336V356Q960 368 948 368H552Q540 368 540 380V396" />
              </g>
              <g className="zglh">
                <path d="M116 175l4 5 4-5" />
                <path d="M396 175l4 5 4-5" />
                <path d="M676 175l4 5 4-5" />
                <path d="M956 175l4 5 4-5" />
                <path d="M536 391l4 5 4-5" />
              </g>
              <g className="zglc">
                <path
                  className="zgc0"
                  pathLength="100"
                  d="M540 122V136Q540 148 528 148H132Q120 148 120 160V180"
                />
                <path
                  className="zgco"
                  pathLength="100"
                  d="M120 336V356Q120 368 132 368H528Q540 368 540 380V396"
                />
                <path
                  className="zgc1"
                  pathLength="100"
                  d="M540 122V136Q540 148 528 148H412Q400 148 400 160V180"
                />
                <path
                  className="zgco"
                  pathLength="100"
                  d="M400 336V356Q400 368 412 368H528Q540 368 540 380V396"
                />
                <path
                  className="zgc2"
                  pathLength="100"
                  d="M540 122V136Q540 148 552 148H668Q680 148 680 160V180"
                />
                <path
                  className="zgco"
                  pathLength="100"
                  d="M680 336V356Q680 368 668 368H552Q540 368 540 380V396"
                />
                <path
                  className="zgc3"
                  pathLength="100"
                  d="M540 122V136Q540 148 552 148H948Q960 148 960 160V180"
                />
                <path
                  className="zgco"
                  pathLength="100"
                  d="M960 336V356Q960 368 948 368H552Q540 368 540 380V396"
                />
              </g>
            </svg>
            <div className="zgn zgf">
              <p className="zgtabs">
                <span className="zgtab zgtab0">
                  <em className="zgti">
                    <u className="zgtw" />
                    <u className="zgta" />
                    <IconStatusDoneSmall className="zgtc" />
                  </em>
                  Mokotów 12/3
                </span>
                <span className="zgtab zgtab1">
                  <em className="zgti">
                    <u className="zgtw" />
                    <u className="zgta" />
                    <IconStatusDoneSmall className="zgtc" />
                  </em>
                  Ursynów 8/12
                </span>
                <span className="zgtab zgtab2">
                  <em className="zgti">
                    <u className="zgtw" />
                    <u className="zgta" />
                    <IconStatusDoneSmall className="zgtc" />
                  </em>
                  Żoliborz 2/5
                </span>
                <span className="zgtab zgtab3">
                  <em className="zgti">
                    <u className="zgtw" />
                    <u className="zgta" />
                    <IconStatusDoneSmall className="zgtc" />
                  </em>
                  Ochota 14/2
                </span>
              </p>
              <p className="zgfh">
                <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                <span className="zgroll zgr1">
                  <span>
                    <b>Mokotów 12/3</b>
                    <b>Ursynów 8/12</b>
                    <b>Żoliborz 2/5</b>
                    <b>Ochota 14/2</b>
                    <b>Mokotów 12/3</b>
                  </span>
                </span>
                <span className="zgfs">
                  <small>Etap</small>
                  <span className="zgroll zgr3">
                    <span>
                      <b>Zakup</b>
                      <b>Remont</b>
                      <b>Sprzedaż</b>
                      <b>Rozliczenie</b>
                      <b>Zakup</b>
                    </span>
                  </span>
                </span>
              </p>
              <p className="zgsg">
                <i className="zgs0">
                  <u />
                </i>
                <i className="zgs1">
                  <u />
                </i>
                <i className="zgs2">
                  <u />
                </i>
                <i className="zgs3">
                  <u />
                </i>
              </p>
              <p className="zgsl">
                <span>Zakup</span>
                <span>Remont</span>
                <span>Sprzedaż</span>
                <span>Rozliczenie</span>
              </p>
            </div>
            <div className="zgn zgp zgp0">
              <p className="zgix">
                <em>01</em>Zakup
                <i className="zgst">
                  <IconStatusPlanned className="zgw" />
                  <IconStatusActive className="zgd" />
                  <IconStatusDone className="zgk" />
                </i>
              </p>
              <p className="zgwho">
                <span className="zgav">
                  <img loading="lazy" decoding="async" src="/img/avatars/adam.jpg" alt="" />
                </span>
                <span>
                  <b>Mateusz</b>
                  <small>Flipper</small>
                </span>
              </p>
              <p className="zgtk">Akt i transze zakupu</p>
              <i className="zgpb">
                <u />
              </i>
              <i className="zgcu">
                <IconCursorSmall width="12" height="14" />
                <em>Mateusz</em>
              </i>
            </div>
            <div className="zgn zgp zgp1">
              <p className="zgix">
                <em>02</em>Remont
                <i className="zgst">
                  <IconStatusPlanned className="zgw" />
                  <IconStatusActive className="zgd" />
                  <IconStatusDone className="zgk" />
                </i>
              </p>
              <p className="zgwho">
                <span className="zgav">
                  <img loading="lazy" decoding="async" src="/img/avatars/piotr.jpg" alt="" />
                </span>
                <span>
                  <b>Piotr</b>
                  <small>Koordynator</small>
                </span>
              </p>
              <p className="zgtk">Etapy, koszty i ekipy</p>
              <i className="zgpb">
                <u />
              </i>
              <i className="zgcu">
                <IconCursorSmall width="12" height="14" />
                <em>Piotr</em>
              </i>
            </div>
            <div className="zgn zgp zgp2">
              <p className="zgix">
                <em>03</em>Sprzedaż
                <i className="zgst">
                  <IconStatusPlanned className="zgw" />
                  <IconStatusActive className="zgd" />
                  <IconStatusDone className="zgk" />
                </i>
              </p>
              <p className="zgwho">
                <span className="zgav">
                  <img loading="lazy" decoding="async" src="/img/avatars/marta.jpg" alt="" />
                </span>
                <span>
                  <b>Marta</b>
                  <small>Sprzedawca</small>
                </span>
              </p>
              <p className="zgtk">Klienci, rezerwacja i akt</p>
              <i className="zgpb">
                <u />
              </i>
              <i className="zgcu">
                <IconCursorSmall width="12" height="14" />
                <em>Marta</em>
              </i>
            </div>
            <div className="zgn zgp zgp3">
              <p className="zgix">
                <em>04</em>Rozliczenie
                <i className="zgst">
                  <IconStatusPlanned className="zgw" />
                  <IconStatusActive className="zgd" />
                  <IconStatusDone className="zgk" />
                </i>
              </p>
              <p className="zgwho">
                <span className="zgav">
                  <img loading="lazy" decoding="async" src="/img/avatars/anna.jpg" alt="" />
                </span>
                <span>
                  <b>Anna</b>
                  <small>Inwestor</small>
                </span>
              </p>
              <p className="zgtk">Wkład, zysk i wypłata</p>
              <i className="zgpb">
                <u />
              </i>
              <i className="zgcu">
                <IconCursorSmall width="12" height="14" />
                <em>Anna</em>
              </i>
            </div>
            <div className="zgn zgres">
              <p className="zgrh">
                <img loading="lazy" decoding="async" src="/img/brand/mark.svg" alt="" />
                <strong>Rozliczenie</strong>
                <span className="zgroll zgr1 zgrn">
                  <span>
                    <b>Mokotów 12/3</b>
                    <b>Ursynów 8/12</b>
                    <b>Żoliborz 2/5</b>
                    <b>Ochota 14/2</b>
                    <b>Mokotów 12/3</b>
                  </span>
                </span>
                <span className="zgtg">
                  <i className="zgtag zgtag0">W toku</i>
                  <i className="zgtag zgtag1">Rozliczony</i>
                </span>
              </p>
              <p className="zgrv">
                <small>Zysk do podziału</small>
                <span className="zgvw">
                  <i className="zgph" />
                  <span className="zgroll zgr1 zgrr zgvis">
                    <span>
                      <b>+84 000 zł</b>
                      <b>+128 000 zł</b>
                      <b>+56 000 zł</b>
                      <b>+92 000 zł</b>
                      <b>+84 000 zł</b>
                    </span>
                  </span>
                </span>
              </p>
              <i className="zgsp">
                <u />
              </i>
              <p className="zglg">
                <span>
                  <i />
                  Flipper 60%
                  <span className="zgroll zgr1 zgra zgvis">
                    <span>
                      <b>50 400 zł</b>
                      <b>76 800 zł</b>
                      <b>33 600 zł</b>
                      <b>55 200 zł</b>
                      <b>50 400 zł</b>
                    </span>
                  </span>
                </span>
                <span>
                  <i className="v" />
                  Inwestor 40%
                  <span className="zgroll zgr1 zgra zgvis">
                    <span>
                      <b>33 600 zł</b>
                      <b>51 200 zł</b>
                      <b>22 400 zł</b>
                      <b>36 800 zł</b>
                      <b>33 600 zł</b>
                    </span>
                  </span>
                </span>
              </p>
            </div>
            <div className="zgn zgcell zgca">
              <p className="zgeb">
                <span>[ Zespół ]</span>
                <em>
                  <i />4 osoby we flipie
                </em>
              </p>
              <p className="zgar zgar0">
                <em>01</em>
                <img loading="lazy" decoding="async" src="/img/avatars/adam.jpg" alt="" />
                <b>Mateusz</b>
                <small>Flipper</small>
                <span>
                  Zakup
                  <i />
                </span>
              </p>
              <p className="zgar zgar1">
                <em>02</em>
                <img loading="lazy" decoding="async" src="/img/avatars/piotr.jpg" alt="" />
                <b>Piotr</b>
                <small>Koordynator</small>
                <span>
                  Remont
                  <i />
                </span>
              </p>
              <p className="zgar zgar2">
                <em>03</em>
                <img loading="lazy" decoding="async" src="/img/avatars/marta.jpg" alt="" />
                <b>Marta</b>
                <small>Sprzedawca</small>
                <span>
                  Sprzedaż
                  <i />
                </span>
              </p>
              <p className="zgar zgar3">
                <em>04</em>
                <img loading="lazy" decoding="async" src="/img/avatars/anna.jpg" alt="" />
                <b>Anna</b>
                <small>Inwestor</small>
                <span>
                  Rozliczenie
                  <i />
                </span>
              </p>
            </div>
            <div className="zgn zgcell zgcb">
              <p className="zgeb">
                <span>[ Flipy ]</span>
                <em>w toku</em>
              </p>
              <p className="zgbig">
                <b>8</b>
                <span>
                  flipów naraz,<u>jeden zespół</u>
                </span>
              </p>
              <p className="zgbr zgbr0">
                <span>Mokotów 12/3</span>
                <i>
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u />
                  <u />
                  <u />
                </i>
                <em>70%</em>
              </p>
              <p className="zgbr zgbr1">
                <span>Ursynów 8/12</span>
                <i>
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u />
                  <u />
                </i>
                <em>80%</em>
              </p>
              <p className="zgbr zgbr2">
                <span>Żoliborz 2/5</span>
                <i>
                  <u className="on" />
                  <u className="on" />
                  <u />
                  <u />
                  <u />
                  <u />
                  <u />
                  <u />
                  <u />
                  <u />
                </i>
                <em>20%</em>
              </p>
              <p className="zgbr zgbr3">
                <span>Ochota 14/2</span>
                <i>
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u className="on" />
                  <u />
                </i>
                <em>90%</em>
              </p>
            </div>
            <div className="zgn zgcell zgcc">
              <p className="zgeb">
                <span>[ Terminy ]</span>
                <em>od zakupu do wypłaty</em>
              </p>
              <p className="zgmr zgmr0">
                <i className="zgst">
                  <IconStatusPlanned className="zgw" />
                  <IconStatusActive className="zgd" />
                  <IconStatusDone className="zgk" />
                </i>
                <b>
                  Akt zakupu
                  <s />
                </b>
                <small>12 wrz</small>
              </p>
              <p className="zgmr zgmr1">
                <i className="zgst">
                  <IconStatusPlanned className="zgw" />
                  <IconStatusActive className="zgd" />
                  <IconStatusDone className="zgk" />
                </i>
                <b>
                  Koniec remontu
                  <s />
                </b>
                <small>6 lis</small>
              </p>
              <p className="zgmr zgmr2">
                <i className="zgst">
                  <IconStatusPlanned className="zgw" />
                  <IconStatusActive className="zgd" />
                  <IconStatusDone className="zgk" />
                </i>
                <b>
                  Akt sprzedaży
                  <s />
                </b>
                <small>22 gru</small>
              </p>
              <p className="zgmr zgmr3">
                <i className="zgst">
                  <IconStatusPlanned className="zgw" />
                  <IconStatusActive className="zgd" />
                  <IconStatusDone className="zgk" />
                </i>
                <b>
                  Wypłata inwestora
                  <s />
                </b>
                <small>22 gru</small>
              </p>
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            zIndex: "4",
            left: "0",
            right: "0",
            bottom: "40px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Link className="btn btn-md" to="/waitlista">
            Zbuduj swój zespół
          </Link>
        </div>
      </div>
    </section>
  );
}
