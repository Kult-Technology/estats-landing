import { CountUp } from "../count-up";
import {
  GlyphBars,
  GlyphCalendar,
  GlyphDeal,
  GlyphDoc,
  GlyphHome,
  GlyphTick,
} from "../agency/shared";

const INSIDE = [
  { label: "Przegląd", Icon: GlyphBars },
  { label: "Flipy", Icon: GlyphHome },
  { label: "Inwestycje", Icon: GlyphDeal },
  { label: "Kalendarz", Icon: GlyphCalendar },
  { label: "Aktualności", Icon: GlyphDoc },
  { label: "Powiadomienia", Icon: GlyphTick },
];

// What is inside, in the place ClickUp lists its customers
export function Strip() {
  return (
    <section className="iw-strip" aria-label="Co jest w Estats Inwestor">
      <div className="iw-w">
        <p>W&nbsp;środku</p>
        {INSIDE.map(({ label, Icon }) => (
          <span key={label}>
            <Icon width="19" height="19" />
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}

const zloty = (value: number) =>
  `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0zł`;
const gain = (value: number) => `+${zloty(value)}`;

// The four figures Przegląd opens on, in the app's own words
const FIGURES = [
  { label: "Zysk zrealizowany", to: 96400, format: gain, note: "z 2 sprzedanych flipów" },
  { label: "Zainwestowane teraz", to: 600000, format: zloty, note: "w 3 flipach" },
  { label: "Możliwy zysk", to: 112800, format: gain, note: "po sprzedaży wszystkich" },
  { label: "Do wpłaty", to: 50000, format: zloty, note: "nic po terminie" },
];

// What Inwestor is, in one sentence, over the figures it shows
export function Brief() {
  return (
    <section className="iw-sec">
      <div className="iw-w iw-brief">
        <div className="iw-bh" data-rv="1">
          <p className="iw-eb">Czym jest Estats Inwestor</p>
          <h2>
            Flipper prowadzi flipa w&nbsp;Estats.
            <br /> Ty <em>na&nbsp;bieżąco</em> widzisz postępy swojej inwestycji.
          </h2>
          <p className="iw-tx">
            To Twoje konto inwestora. Liczby pochodzą prosto z&nbsp;aplikacji flippera i&nbsp;nikt
            nie przepisuje ich do Excela.
          </p>
        </div>
        <ul className="iw-figs" aria-label="Przykładowy portfel" data-rv="1">
          {FIGURES.map((figure) => (
            <li key={figure.label}>
              <p>{figure.label}</p>
              <b>
                <CountUp to={figure.to} format={figure.format} />
              </b>
              <small>{figure.note}</small>
            </li>
          ))}
        </ul>
        <p className="iw-fn">Przykładowy portfel inwestora</p>
      </div>
    </section>
  );
}
