import {
  GlyphBars,
  GlyphCalendar,
  GlyphDeal,
  GlyphHome,
  GlyphPeople,
  GlyphPercent,
  GlyphTick,
  IconChip,
  SectionHead,
} from "./shared";

const INSIDE = [
  { label: "Nieruchomości", Icon: GlyphHome },
  { label: "Klienci", Icon: GlyphPeople },
  { label: "Kalendarz", Icon: GlyphCalendar },
  { label: "Rezerwacje", Icon: GlyphDeal },
  { label: "Prowizje", Icon: GlyphPercent },
  { label: "Cele i wyniki", Icon: GlyphBars },
];

// What is inside, in the place ClickUp lists its customers
export function Strip() {
  return (
    <section className="ag-strip" aria-label="Co jest w Agencji">
      <div className="ag-w ag-stripi">
        <p className="ag-kick">W Agencji</p>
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

// The three questions a visitor comes with, answered one card each
export function Brief() {
  return (
    <section className="ag-sec">
      <div className="ag-lines">
        <SectionHead
          label="W skrócie"
          title={
            <>
              Pełny obraz
              <br /> każdej sprzedaży
            </>
          }
        />
        <div className="ag-bleed">
          <div className="ag-cards3" data-rv="1">
            <div className="ag-card">
              <IconChip>
                <GlyphHome />
              </IconChip>
              <p className="ag-kick">Co to jest</p>
              <h3>Cała sprzedaż biura w&nbsp;jednej aplikacji</h3>
              <p className="ag-tx">
                Każda nieruchomość ma swoją kartę z&nbsp;klientami i&nbsp;prezentacjami oraz
                rezerwacją i&nbsp;prowizją. Niczego nie trzeba szukać w&nbsp;telefonach i&nbsp;w
                Excelu.
              </p>
            </div>
            <div className="ag-card">
              <IconChip>
                <GlyphPeople />
              </IconChip>
              <p className="ag-kick">Dla kogo</p>
              <h3>Dla właściciela biura i pośredników</h3>
              <p className="ag-tx">
                Właściciel widzi oferty i&nbsp;wyniki całego biura. Pośrednik widzi swoich klientów
                i&nbsp;swoje prowizje.
              </p>
            </div>
            <div className="ag-card">
              <IconChip>
                <GlyphTick />
              </IconChip>
              <p className="ag-kick">Co z tego masz</p>
              <h3>Klienci i&nbsp;terminy zostają w&nbsp;biurze</h3>
              <p className="ag-tx">
                Znasz etap i&nbsp;opiekuna każdej sprzedaży oraz prowizję z&nbsp;niej. Także po
                odejściu pośrednika.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
