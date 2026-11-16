import { Link } from "@tanstack/react-router";

// A flip's jobs, three rows of them. Each row is drawn twice over and moves by one set per loop, so the wall
// is equally full on the left and the right at every moment; the rows go in turn left and right.
const ROWS: { pills: string[]; on: string; dir: "l" | "r" }[] = [
  {
    dir: "l",
    on: "Faktury z KSeF",
    pills: [
      "Oględziny",
      "Zakup mieszkania",
      "Kosztorys",
      "Budżet remontu",
      "Faktury z KSeF",
      "Harmonogram",
      "Odbiór instalacji",
      "Umowa z ekipą",
      "Odbiór kluczy",
      "Wypłata",
      "Ogłoszenie",
    ],
  },
  {
    dir: "r",
    on: "Lista kontrolna",
    pills: [
      "Zdjęcia z budowy",
      "Zadania dla ekipy",
      "Wpłata inwestora",
      "Transze",
      "Pożyczka",
      "Lista kontrolna",
      "Zamówienie płytek",
      "Dokumenty",
      "Gładzie",
      "Malowanie",
      "Podłogi",
    ],
  },
  {
    dir: "l",
    on: "",
    pills: [
      "Sesja zdjęciowa",
      "Cena ofertowa",
      "Rezerwacja",
      "Akt notarialny",
      "Podział zysku",
      "Rozliczenie",
      "Kolejny flip",
      "Wycena kuchni",
      "Umowa przedwstępna",
      "Protokół odbioru",
      "Raport dla inwestora",
    ],
  },
];

// ClickUp's "Tasks automated" counter with the figure the site already states, the flat before and after
// at its edges; then its wall of skills, here a flip's jobs, and the colour band into the dark part
export function Count() {
  return (
    <section className="fyn">
      <div className="w">
        <div className="fync" data-rv="1">
          <img
            className="fyncb"
            src="/img/photos/apartment-1.jpg"
            alt="Mieszkanie przed remontem"
            loading="lazy"
            decoding="async"
          />
          <img
            className="fynca"
            src="/img/photos/apartment-5.jpg"
            alt="To samo mieszkanie po remoncie"
            loading="lazy"
            decoding="async"
          />
          <span className="fyncl b">Przed</span>
          <span className="fyncl a">Po</span>
          <div className="fyncn">
            <p>
              200<span>+</span>
            </p>
            <p>flipów prowadzonych w Estats</p>
            <Link className="btn btn-md" to="/waitlista">
              Dołącz do listy
            </Link>
          </div>
        </div>
      </div>

      <div className="fynr" />
      <h2 className="fynh" data-rv="1">
        Od oględzin
        <br /> po podział zysku.
      </h2>
      <div className="fynwr" aria-hidden="true">
        <div className="fynw">
          {ROWS.map((row, i) => (
            <div key={i} className={`fynq ${row.dir} r${i + 1}`}>
              {[0, 1].map((copy) =>
                row.pills.map((p) => (
                  <span key={`${copy}${p}`} className={p === row.on ? "on" : undefined}>
                    {p}
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
        {/* the rows pass behind the house; the halo lets them fade there instead of being cut by its outline */}
        <div className="fynhalo" />
        <img
          className="fynhouse"
          src="/img/products/flipy.webp"
          alt=""
          width="640"
          height="640"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="fyband dn" aria-hidden="true" />
    </section>
  );
}
