import { Link } from "@tanstack/react-router";

import { CHANGELOG_URL } from "../../lib/site";
import { CountUp } from "../count-up";

export function Numbers() {
  return (
    <section id="liczby" style={{ padding: "0 0 150px", scrollMarginTop: "80px" }}>
      <div className="w">
        <div className="imh" data-rv="1">
          <div className="imt">
            <h2 className="h2">
              To jak dodatkowy pracownik <span className="g">przy każdej inwestycji</span>
            </h2>
            <p className="sub">
              Zespoły flipperów prowadzą w Estats ponad 200 flipów: zakup, remont, sprzedaż i
              rozliczenie w jednym miejscu.
            </p>
          </div>
          <Link className="btn btn-md" to="/waitlista">
            Zacznij
          </Link>
        </div>
        <div className="ims" data-rv="2">
          <div className="imc">
            <div className="imk">
              <p className="iml">Prowadzone flipy</p>
              <p className="imv">
                <span role="img" aria-label="ponad 200">
                  <CountUp to={200} />+
                </span>
              </p>
            </div>
            <p className="imd">
              Tyle flipów prowadzą dziś zespoły w Estats - od zakupu po rozliczenie z inwestorem.
            </p>
          </div>
          <div className="imc">
            <div className="imk">
              <p className="iml">Zespoły</p>
              <p className="imv">
                <span role="img" aria-label="ponad 10">
                  <CountUp to={10} />+
                </span>
              </p>
            </div>
            <p className="imd">Zespoły flipperów, które pracują w Estats na co dzień.</p>
          </div>
          <div className="imc">
            <div className="imk">
              <p className="iml">Funkcje</p>
              <p className="imv">40+</p>
            </div>
            <p className="imd">Od etapów i kosztów po faktury z KSeF i rozliczenie z inwestorem.</p>
          </div>
          <div className="imc">
            <div className="imk">
              <p className="iml">Wsparcie</p>
              <p className="imv">24/7</p>
            </div>
            <p className="imd">Zespół Estats pomaga o każdej porze, każdego dnia.</p>
          </div>
        </div>
        <p className="imf" data-rv="3">
          *Dane Estats, listopad 2026. <a href={CHANGELOG_URL}>Zobacz, co nowego</a>
        </p>
      </div>
    </section>
  );
}
