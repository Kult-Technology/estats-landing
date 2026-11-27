import { useRef } from "react";

import { useLive } from "../../hooks/use-live";
import { GBank, GFlag, GReceipt, GUsers, GWallet, Head, Mark } from "./shared";

const CHORES = [
  "Przepisywać faktury",
  "Liczyć zysk w Excelu",
  "Szukać paragonów",
  "Dzwonić do ekipy",
  "Pytać o postępy",
  "Wysyłać zdjęcia",
  "Pilnować terminów",
  "Rozliczać inwestora",
  "Sprawdzać budżet",
  "Szukać umów",
  "Przypominać o wpłacie",
  "Zbierać faktury",
  "Umawiać notariusza",
  "Liczyć ROI",
  "Pisać do koordynatora",
  "Poprawiać kosztorys",
  "Przesyłać protokoły",
  "Liczyć podział zysku",
  "Szukać zdjęć sprzed remontu",
  "Aktualizować harmonogram",
  "Pytać o wpłaty",
  "Zgadywać cenę",
  "Kopiować dane",
  "Sklejać raporty",
];

const rows = Array.from({ length: 5 }, (_, r) =>
  Array.from({ length: 8 }, (_, k) => CHORES[(r * 5 + k * 3) % CHORES.length]),
);

// What a flip keeps in the app, as the app marks its tabs
const INSIDE = [
  { Icon: GWallet, name: "Koszty" },
  { Icon: GFlag, name: "Etapy" },
  { Icon: GReceipt, name: "Faktury" },
  { Icon: GBank, name: "Finansowanie" },
  { Icon: GUsers, name: "Zespół" },
];

// Super Agents' "Become superhuman, with Super Agents.": the chores of a flip done by hand drift past
// in rows, and in the middle sits the app they all go into, Estats' mark on a lit glass card with the
// tabs a flip keeps. The rows only move while the band is on screen.
export function Marquee() {
  const ref = useRef<HTMLElement>(null);
  useLive(ref);

  return (
    <section className="fy-sec fy-mq" ref={ref}>
      <div className="fy-w">
        <Head
          className="fy-center"
          title={
            <>
              Mniej przepisywania.
              <br />
              Więcej flipów.
            </>
          }
          sub="Faktury przychodzą z KSeF. Etapy remontu prowadzi koordynator. Ty szukasz kolejnego mieszkania."
        />
      </div>
      <div className="fy-mq-stage" aria-hidden="true">
        {rows.map((row, r) => (
          <div
            key={r}
            className="fy-mq-row"
            data-dir={r % 2 ? "r" : "l"}
            style={{ animationDuration: `${70 + r * 9}s` }}
          >
            {[...row, ...row].map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        ))}
        <i className="fy-mq-halo" />
        <div className="fy-mq-core">
          <Mark className="fy-core-mark" size={50} />
          <b>Estats Flipy</b>
          <small>Cały flip w jednym miejscu</small>
          <span className="fy-core-in">
            {INSIDE.map(({ Icon, name }) => (
              <i key={name}>
                <Icon width="16" />
              </i>
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}
