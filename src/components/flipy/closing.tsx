import { Link } from "@tanstack/react-router";

// The page's people, left to right, the flipper in the middle and largest
const PEOPLE = ["koordynator", "inwestor", "flipper", "sprzedawca", "ekipa"];

// ClickUp's closing card: the headline on colour, the people of the page rising from its bottom edge in
// white dots - drawn as a positive, light dots where the photo is light, so faces read as faces
export function Closing() {
  return (
    <section className="fye">
      <div className="fyec" data-rv="1">
        <h2>
          Poprowadź kolejny
          <br /> flip w Estats
        </h2>
        <div className="fyecb">
          <Link className="btn btn-md btn-w" to="/waitlista">
            Dołącz do listy
          </Link>
          <p>Rejestracja rusza wkrótce. Zaproszenie przyjdzie e-mailem.</p>
        </div>
        <div className="fyecp" aria-hidden="true">
          {PEOPLE.map((p, i) => (
            <img
              key={p}
              className={`p${i + 1}`}
              src={`/img/flipy/people/hw-${p}.webp`}
              alt=""
              width="480"
              height="600"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
