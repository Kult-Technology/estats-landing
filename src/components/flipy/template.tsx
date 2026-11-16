import { Link } from "@tanstack/react-router";

import { HOUSE_ASCII } from "./ascii";
import { GlyphLayers, GlyphList, GlyphReceipt } from "./shared";
import { IconCheck } from "../icons";

const BRANCHES = [
  {
    key: "st",
    Glyph: IconCheck,
    label: "Etapy · 5",
    leaves: ["Rozbiórka", "Instalacje", "Tynki i gładzie", "Łazienka", "Malowanie"],
  },
  {
    key: "bu",
    Glyph: GlyphReceipt,
    label: "Budżet · 8 kategorii",
    leaves: ["Materiały", "Robocizna", "Łazienka · 20 000 zł", "Kuchnia · 24 000 zł"],
  },
  {
    key: "ta",
    Glyph: GlyphList,
    label: "Zadania · 12",
    leaves: ["Wycena kuchni", "Zamówić płytki", "Odbiór instalacji", "Sesja zdjęciowa"],
  },
];

// ClickUp's "Build the exact agent you need" banner and its "One prompt spins up an entire team" tree,
// told through templates: one template sets up a flip's stages, budget and first tasks
export function Template() {
  return (
    <section className="fytp">
      <div className="w">
        <div className="fybn" data-rv="1">
          <pre className="fybna" aria-hidden="true">
            {HOUSE_ASCII}
          </pre>
          <div className="fybnt">
            <h2>
              Nowe flipy
              <br /> w kilka minut
            </h2>
            <p>
              Wybierz szablon, a etapy, budżet i zadania startowe są gotowe od pierwszego dnia. Bez
              arkusza i bez ustawiania.
            </p>
          </div>
          <Link className="btn btn-md btn-w fybnb" to="/waitlista">
            Dołącz do listy
          </Link>
        </div>

        <div className="fytt" data-rv="2">
          <div className="fytree" aria-hidden="true">
            <span className="fytr0">
              <i>
                <GlyphLayers width="13" height="13" strokeWidth="2.2" />
              </i>
              Szablon · Remont generalny 50 m²
            </span>
            <div className="fytbr">
              {BRANCHES.map((b) => (
                <div key={b.key} className={`fytb b-${b.key}`}>
                  <span className="fytn">
                    <b.Glyph width="16" height="16" strokeWidth="2.2" />
                  </span>
                  <span className="fytl">
                    <i />
                    {b.label}
                  </span>
                  <ul>
                    {b.leaves.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="fyttx">
            <p className="eb">Szablony</p>
            <h3>
              Jeden szablon.
              <br /> Cały plan flipa.
            </h3>
            <p>
              Etapy remontu, kategorie budżetu i zadania na start zapisujesz raz - i używasz przy
              każdym kolejnym flipie.
            </p>
            <div className="fyttc">
              {["Etapy remontu", "Budżet 50 m²", "Zadania startowe"].map((t) => (
                <span key={t}>
                  <GlyphLayers width="13" height="13" strokeWidth="2.2" />
                  {t}
                </span>
              ))}
            </div>
            <Link className="btn btn-md" to="/waitlista">
              Dołącz do listy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
