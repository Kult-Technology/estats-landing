import { nb } from "../../lib/text";
import { spotlight, spotlightOut } from "../../lib/ui";
import {
  IconCalendarDue,
  IconChartLine,
  IconCheckbox,
  IconCoins,
  IconDeviceMobile,
  IconDownload,
  IconFileText,
  IconFolder,
  IconKey,
  IconLayoutList,
  IconListCheck,
  IconPercentage,
  IconProductAgency,
  IconProductFlips,
  IconProductInvestor,
  IconSearch,
  IconShieldCheck,
  IconUser,
  IconUsers,
} from "../icons";

export function Features() {
  return (
    <section id="funkcjonalnosci" style={{ padding: "0 0 150px", scrollMarginTop: "80px" }}>
      <div className="w" style={{ paddingBottom: "48px" }}>
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            textAlign: "center",
          }}
        >
          {/* What every reader gains, flipper, investor or agency alike; "zarabiać na nieruchomościach" is a
              phrase people search for */}
          <h2 className="h2" data-rv="1">
            <span className="hfade">Zarabiaj więcej na nieruchomościach</span>
          </h2>
          <p className="sub" data-rv="2">
            {nb(
              "Ponad 40 funkcjonalności dla flipperów, inwestorów i biur nieruchomości. Mniej czasu tracisz na Excela i telefony, więcej masz na kolejne transakcje.",
            )}
          </p>
        </div>
      </div>
      <div className="wallwrap" data-rv="2">
        <div className="wall" onPointerMove={spotlight} onPointerLeave={spotlightOut}>
          <div className="fb fb1">
            <div className="fbv mv">
              <div className="mvk">
                <div className="mvc">
                  <span className="mvp p-a">
                    <i />
                    Aktywne<b>3</b>
                  </span>
                  <div className="mvcard">
                    <i className="sk" style={{ width: "72%" }} />
                    <span className="mvrow">
                      <i className="mve" />
                      <i className="sk sk2" style={{ width: "44%" }} />
                    </span>
                    <span className="mvbar">
                      <i style={{ width: "64%" }} />
                    </span>
                    <span className="mvrow">
                      <i className="mva a1" />
                      <i className="mva a2" />
                      <i className="sk sk2" style={{ width: "30%", marginLeft: "auto" }} />
                    </span>
                  </div>
                  <div className="mvcard">
                    <i className="sk" style={{ width: "56%" }} />
                    <span className="mvrow">
                      <i className="mve" />
                      <i className="sk sk2" style={{ width: "52%" }} />
                    </span>
                    <span className="mvbar">
                      <i style={{ width: "38%" }} />
                    </span>
                  </div>
                </div>
                <div className="mvc">
                  <span className="mvp p-s">
                    <i />
                    Sprzedane<b>2</b>
                  </span>
                  <div className="mvcard">
                    <i className="sk" style={{ width: "64%" }} />
                    <span className="mvrow">
                      <i className="mve" />
                      <i className="sk sk2" style={{ width: "38%" }} />
                    </span>
                    <span className="mvbar g">
                      <i style={{ width: "100%" }} />
                    </span>
                    <span className="mvrow">
                      <i className="mva a3" />
                      <i className="sk sk2" style={{ width: "34%", marginLeft: "auto" }} />
                    </span>
                  </div>
                  <div className="mvcard">
                    <i className="sk" style={{ width: "48%" }} />
                    <span className="mvbar g">
                      <i style={{ width: "100%" }} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <span className="fbn">
              <span className="ptile t-f">
                <IconProductFlips width="16" height="16" aria-hidden="true" />
              </span>
              Flipy
            </span>
          </div>
          <div className="fb fb2">
            <div className="fbv mv">
              <div className="mvone">
                <div className="mvcard mvbig">
                  <span className="mvcap">Twój portfel</span>
                  <span className="mvval">
                    +84 tys. zł<span className="mvp p-s">ROI 21%</span>
                  </span>
                  <span className="mvbars">
                    <i style={{ height: "26%" }} />
                    <i style={{ height: "40%" }} />
                    <i style={{ height: "34%" }} />
                    <i style={{ height: "56%" }} />
                    <i style={{ height: "70%" }} />
                    <i className="on" style={{ height: "94%" }} />
                  </span>
                </div>
                <div className="mvli">
                  <i className="mve" />
                  <span className="mvcol">
                    <i className="sk" style={{ width: "46%" }} />
                  </span>
                  <i className="sk sk2" style={{ width: "22%" }} />
                </div>
              </div>
            </div>
            <span className="fbn">
              <span className="ptile t-i">
                <IconProductInvestor width="16" height="16" aria-hidden="true" />
              </span>
              Inwestor
            </span>
          </div>
          <div className="fb fb3">
            <div className="fbv mv">
              <div className="mvone">
                <div className="mvli">
                  <i className="mva big a3" />
                  <span className="mvcol">
                    <i className="sk" style={{ width: "52%" }} />
                    <i className="sk sk2" style={{ width: "78%" }} />
                  </span>
                </div>
                <div className="mvli">
                  <i className="mva big a1" />
                  <span className="mvcol">
                    <i className="sk" style={{ width: "40%" }} />
                    <i className="sk sk2" style={{ width: "64%" }} />
                  </span>
                </div>
                <span className="mvchips">
                  <span className="mvp p-b">
                    <i />
                    Prezentacja
                  </span>
                  <span className="mvp p-v">
                    <i />
                    Rezerwacja
                  </span>
                  <span className="mvp p-s">
                    <i />
                    Kupił
                  </span>
                </span>
              </div>
            </div>
            <span className="fbn">
              <span className="ptile t-a">
                <IconProductAgency width="16" height="16" aria-hidden="true" />
              </span>
              Agencja
            </span>
          </div>
          <div className="fb fb4">
            <div className="fbv mv">
              <div className="mvdocs">
                <div className="mvdoc d3" />
                <div className="mvdoc d2" />
                <div className="mvdoc d1">
                  <span className="mvdt">Akt notarialny</span>
                  <span className="mvrow">
                    <i className="mvpdf">PDF</i>
                    <i className="sk sk2" style={{ width: "46%" }} />
                  </span>
                  <i className="sk" style={{ width: "88%" }} />
                  <i className="sk" style={{ width: "74%" }} />
                  <i className="sk" style={{ width: "82%" }} />
                  <i className="sk" style={{ width: "52%" }} />
                  <i className="sk" style={{ width: "68%" }} />
                </div>
              </div>
            </div>
            <span className="fbn">
              <span className="ptile t-g">
                <IconFolder width="15" height="15" strokeWidth="1.9" aria-hidden="true" />
              </span>
              Dysk
            </span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
              <path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
              <path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
              <path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
            </svg>
            <span>Podsumowanie</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9" />
              <path d="M5 21v-7" />
            </svg>
            <span>Etapy</span>
          </div>
          <div className="ft">
            <IconCheckbox aria-hidden="true" />
            <span>Zadania</span>
          </div>
          <div className="ft">
            <IconListCheck strokeWidth="1.5" aria-hidden="true" />
            <span>Listy kontrolne</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 8v-3a1 1 0 0 0 -1 -1h-10a2 2 0 0 0 0 4h12a1 1 0 0 1 1 1v3m0 4v3a1 1 0 0 1 -1 1h-12a2 2 0 0 1 -2 -2v-12" />
              <path d="M20 12v4h-4a2 2 0 0 1 0 -4h4" />
            </svg>
            <span>Koszty</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 5a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -14" />
              <path d="M8 8a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1l0 -1" />
              <path d="M8 14l0 .01" />
              <path d="M12 14l0 .01" />
              <path d="M16 14l0 .01" />
              <path d="M8 17l0 .01" />
              <path d="M12 17l0 .01" />
              <path d="M16 17l0 .01" />
            </svg>
            <span>Budżet</span>
          </div>
          <div className="ft">
            <i className="ksg ksl" />
            <span>Faktury</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 21l18 0" />
              <path d="M3 10l18 0" />
              <path d="M5 6l7 -3l7 3" />
              <path d="M4 10l0 11" />
              <path d="M20 10l0 11" />
              <path d="M8 14l0 3" />
              <path d="M12 14l0 3" />
              <path d="M16 14l0 3" />
            </svg>
            <span>Finansowanie</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" />
              <path d="M7 10a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -8" />
              <path d="M12 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
            </svg>
            <span>Transze</span>
          </div>
          <div className="ft">
            <IconPercentage strokeWidth="1.5" aria-hidden="true" />
            <span>Rozliczenie</span>
          </div>
          <div className="ft">
            <IconFileText strokeWidth="1.5" aria-hidden="true" />
            <span>Dokumenty</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 9h8" />
              <path d="M8 13h6" />
              <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12" />
            </svg>
            <span>Aktualności</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" />
              <path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
            </svg>
            <span>Zdjęcia z remontu</span>
          </div>
          <div className="ft">
            <IconUsers strokeWidth="1.5" aria-hidden="true" />
            <span>Zespół</span>
          </div>
          <div className="ft">
            <IconUser strokeWidth="1.5" aria-hidden="true" />
            <span>Klienci</span>
          </div>
          <div className="ft">
            <IconCalendarDue aria-hidden="true" />
            <span>Kalendarz</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3" />
            </svg>
            <span>Sprzedaż</span>
          </div>
          <div className="ft">
            <IconKey aria-hidden="true" />
            <span>Rezerwacje</span>
          </div>
          <div className="ft">
            <IconCoins strokeWidth="1.5" aria-hidden="true" />
            <span>Prowizje</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 9l5 5v7h-5v-4m0 4h-5v-7l5 -5m1 1v-6a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v17h-8" />
              <path d="M13 7l0 .01" />
              <path d="M17 7l0 .01" />
              <path d="M17 11l0 .01" />
              <path d="M17 15l0 .01" />
            </svg>
            <span>Inwestycje</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9" />
              <path d="M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2" />
              <path d="M12 12l0 .01" />
              <path d="M3 13a20 20 0 0 0 18 0" />
            </svg>
            <span>Firmy</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 21h4l13 -13a1.5 1.5 0 0 0 -4 -4l-13 13v4" />
              <path d="M14.5 5.5l4 4" />
              <path d="M12 8l-5 -5l-4 4l5 5" />
              <path d="M7 8l-1.5 1.5" />
              <path d="M16 12l5 5l-4 4l-5 -5" />
              <path d="M16 17l-1.5 1.5" />
            </svg>
            <span>Ekipy</span>
          </div>
          <div className="ft">
            <IconLayoutList aria-hidden="true" />
            <span>Szablony</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 17l6 -6l4 4l8 -8" />
              <path d="M14 7l7 0l0 7" />
            </svg>
            <span>Kapitał</span>
          </div>
          <div className="ft">
            <IconChartLine strokeWidth="1.5" aria-hidden="true" />
            <span>Oś czasu</span>
          </div>
          <div className="ft">
            <IconDownload strokeWidth="1.5" aria-hidden="true" />
            <span>Wpływy</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
              <path d="M12 7a5 5 0 1 0 5 5" />
              <path d="M13 3.055a9 9 0 1 0 7.941 7.945" />
              <path d="M15 6v3h3l3 -3h-3v-3l-3 3" />
              <path d="M15 9l-3 3" />
            </svg>
            <span>Cele</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0" />
              <path d="M12 15l3.4 5.89l1.598 -3.233l3.598 .232l-3.4 -5.889" />
              <path d="M6.802 12l-3.4 5.89l3.598 -.233l1.598 3.232l3.4 -5.889" />
            </svg>
            <span>Wyniki</span>
          </div>
          <div className="ft">
            <IconShieldCheck aria-hidden="true" />
            <span>Role i uprawnienia</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 9h-1a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-8a2 2 0 0 0 -2 -2h-1" />
              <path d="M12 14v-11" />
              <path d="M9 6l3 -3l3 3" />
            </svg>
            <span>Udostępnianie</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 15l6 -6" />
              <path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" />
              <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" />
            </svg>
            <span>Linki publiczne</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
              <path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" />
              <path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
              <path d="M17 10h2a2 2 0 0 1 2 2v1" />
              <path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
              <path d="M3 13v-1a2 2 0 0 1 2 -2h2" />
            </svg>
            <span>Zespoły</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
              <path d="M16 19h6" />
              <path d="M19 16v6" />
              <path d="M6 21v-2a4 4 0 0 1 4 -4h4" />
            </svg>
            <span>Goście</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227" />
            </svg>
            <span>Filtry</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4" />
            </svg>
            <span>Zapisane widoki</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 14l-3 -3h-7a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1h9a1 1 0 0 1 1 1v10" />
              <path d="M14 15v2a1 1 0 0 1 -1 1h-7l-3 3v-10a1 1 0 0 1 1 -1h2" />
            </svg>
            <span>Komentarze</span>
          </div>
          <div className="ft">
            <IconSearch strokeWidth="1.5" aria-hidden="true" />
            <span>Wyszukiwarka</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 8l0 4l2 2" />
              <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
            </svg>
            <span>Aktywność</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 7l16 0" />
              <path d="M10 11l0 6" />
              <path d="M14 11l0 6" />
              <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
              <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
            </svg>
            <span>Kosz</span>
          </div>
          <div className="ft">
            <IconKey aria-hidden="true" />
            <span>Logowanie 2FA</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 8a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2l0 -8" />
              <path d="M6 10l0 .01" />
              <path d="M10 10l0 .01" />
              <path d="M14 10l0 .01" />
              <path d="M18 10l0 .01" />
              <path d="M6 14l0 .01" />
              <path d="M18 14l0 .01" />
              <path d="M10 14l4 .01" />
            </svg>
            <span>Skróty klawiszowe</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />
            </svg>
            <span>Tryb ciemny</span>
          </div>
          <div className="ft">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
              <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
              <path d="M15 15l3.35 3.35" />
              <path d="M9 15l-3.35 3.35" />
              <path d="M5.65 5.65l3.35 3.35" />
              <path d="M18.35 5.65l-3.35 3.35" />
            </svg>
            <span>Centrum pomocy</span>
          </div>
          <div className="ft">
            <IconDeviceMobile strokeWidth="1.5" aria-hidden="true" />
            <span>Telefon</span>
          </div>
          <svg className="wstar" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0c.8 6.800 4.400 10.400 12 12-7.600 1.600-11.200 5.200-12 12-.8-6.800-4.400-10.400-12-12C7.600 10.400 11.200 6.800 12 0z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
