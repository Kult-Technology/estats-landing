import type { ReactNode } from "react";

import { nb } from "../../lib/text";

// The tools a flip is scattered across, as ClickUp's "lost in context" section draws its own (measured on
// clickup.com 2026-12-01): one still picture under the heading - a cord with three knots across its top, the
// tools sitting on the first two knots and the questions on the third, and under each knot its trouble, tied
// to it by a thin line. Nothing in it moves. The picture keeps its proportions at every width (its words are
// sized to it); on a phone it keeps a readable size and scrolls sideways, as ClickUp's does.

// The rendered cord (public/img/home/tangled-thread.webp, 2448 by 692, transparent): its knots lie at 17%, 50%
// and 81% of its width, and the picture is raised so the cord runs along the top of the frame
const TOOLS: { src: string; name: string; x: number; y: number; r: number }[] = [
  { src: "/img/logos/excel.svg", name: "Excel", x: 10.6, y: 21, r: -8 },
  { src: "/img/logos/whatsapp.svg", name: "WhatsApp", x: 20.4, y: 8, r: 10 },
  { src: "/img/logos/gmail.svg", name: "Gmail", x: 23.6, y: 37, r: 8 },
  { src: "/img/logos/google-drive.svg", name: "Dysk Google", x: 13.6, y: 46, r: -10 },
  { src: "/img/logos/trello.svg", name: "Trello", x: 44.2, y: 17, r: 9 },
  { src: "/img/logos/google-calendar.svg", name: "Kalendarz Google", x: 54.6, y: 7, r: -8 },
  { src: "/img/logos/otodom.svg", name: "Otodom", x: 56.6, y: 38, r: -12 },
  { src: "/img/logos/olx.svg", name: "OLX", x: 46, y: 47, r: 8 },
];

const ASKS: { text: string; x: number; y: number }[] = [
  { text: "Gdzie jest ta faktura?", x: 75.6, y: 10 },
  { text: "Na jakim etapie jest remont?", x: 86.4, y: 27 },
  { text: "Ile zostało z budżetu?", x: 78.2, y: 45 },
];

// Each trouble's column starts under the left of its knot; its line leaves the knot's foot and runs down
// the column's edge
const TROUBLES: { x: number; from: [number, number]; title: string; text: ReactNode }[] = [
  {
    x: 9,
    from: [14.5, 52],
    title: "Ciągłe przełączanie",
    text: (
      <>
        Koszty w&nbsp;Excelu, zdjęcia na WhatsAppie, faktury w&nbsp;Gmailu.{" "}
        <b>Jeden flip w&nbsp;kilku aplikacjach.</b>
      </>
    ),
  },
  {
    x: 41,
    from: [46.5, 54],
    title: "Brak pełnego obrazu",
    text: (
      <>
        <b>Nikt nie widzi naraz</b> budżetu, etapów i pieniędzy inwestorów.
      </>
    ),
  },
  {
    x: 71,
    from: [75.5, 52],
    title: "Ręczne rozliczenia",
    text: (
      <>
        Zysk inwestora <b>liczysz ręcznie</b> z&nbsp;kilku plików.
      </>
    ),
  },
];

// The frame's own units: 1224 by 350, the size it is drawn at on a wide screen
const W = 1224;
const H = 350;
const CAPTION_TOP = 66;

export function ToolsThread() {
  return (
    <section id="narzedzia" className="tk" style={{ scrollMarginTop: "80px" }}>
      <div className="w">
        <div className="tk-head">
          <h2 className="h2 tk-h2">
            Flip rozrzucony po aplikacjach <br className="hbr" />
            to stracony czas i&nbsp;zysk
          </h2>
          <p className="sub">
            {nb(
              "Szukasz faktur, przepisujesz koszty i dopytujesz ekipę o postępy. Z każdym flipem jest tego więcej.",
            )}
          </p>
        </div>
        <div className="tk-x">
          <div className="tk-f">
            <div
              className="tk-pic"
              role="img"
              aria-label="Splątany sznur rozproszonych narzędzi, między którymi gubi się flip: Excel, WhatsApp, Gmail, Dysk Google, Trello, Kalendarz Google, Otodom i OLX"
            >
              <div className="tk-cord">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/img/home/tangled-thread.webp"
                  alt=""
                  width={2448}
                  height={692}
                />
              </div>
              <svg
                className="tk-lines"
                viewBox={`0 0 ${W} ${H}`}
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <linearGradient id="tk-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#e1e4e8" stopOpacity="0" />
                    <stop offset=".22" stopColor="#e1e4e8" />
                    <stop offset=".78" stopColor="#e1e4e8" />
                    <stop offset="1" stopColor="#e1e4e8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {TROUBLES.map((t) => {
                  const x = (t.x / 100) * W;
                  const fx = (t.from[0] / 100) * W;
                  const fy = (t.from[1] / 100) * H;
                  const turn = (CAPTION_TOP / 100) * H - 14;
                  return (
                    <path
                      key={t.title}
                      d={`M${fx} ${fy}L${x} ${turn}L${x} ${H}`}
                      fill="none"
                      stroke="url(#tk-fade)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  );
                })}
              </svg>
              {TOOLS.map((t) => (
                <span
                  key={t.name}
                  className="tk-tile"
                  style={{ left: `${t.x}%`, top: `${t.y}%`, rotate: `${t.r}deg` }}
                >
                  <img loading="lazy" decoding="async" src={t.src} alt="" />
                </span>
              ))}
              {ASKS.map((a) => (
                <span key={a.text} className="tk-ask" style={{ left: `${a.x}%`, top: `${a.y}%` }}>
                  {a.text}
                </span>
              ))}
            </div>
            {TROUBLES.map((t) => (
              <div
                key={t.title}
                className="tk-cap"
                style={{ left: `${t.x}%`, top: `${CAPTION_TOP}%` }}
              >
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
