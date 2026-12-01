import { Bar, Face, GEye, GEyeOff, GGlobe, GHistory, GTrash } from "./shared";

// Super Agents' security section on the Artifacts page's black: what an investor's view shows and hides,
// then three cells. Checked in the app 2026-11-26: the activity trail (Historia działań) and the 30-day
// Kosz, which keeps costs, documents, photos, stages and tasks. EU data and no AI training are the site's
// own policy claims.
export function Security() {
  return (
    <section className="fy-sec">
      <div className="fy-w">
        <div className="fy-head2" data-rv="1">
          <div>
            <p className="fy-label">Bezpieczeństwo</p>
            <h2 className="fy-h2">
              Dostęp na
              <br />
              Twoich zasadach.
            </h2>
          </div>
          <p className="fy-aside">
            Ty widzisz całego flipa. Koordynator prowadzi etapy i zadania bez cen i zysku. Inwestor
            widzi swój wkład i udział w zysku. Resztę włączasz mu w uprawnieniach.
          </p>
        </div>
        <div className="fy-sec-grid">
          <div className="fy-sec-big" data-rv="1">
            <p className="fy-sec-k">Podgląd dla inwestora</p>
            <div className="fy-invbox" aria-hidden="true">
              <p className="fy-post-a">
                <Face who="marta" size={26} />
                <b>Marta W.</b>
                <span>Inwestor · Mokotów 12/3</span>
                <i className="fy-pill" data-c="blue">
                  <GEye width="12" />
                  tylko podgląd
                </i>
              </p>
              <div className="fy-invrow">
                <p>
                  <small>Wpłacono</small>
                  <b>200 000 zł</b>
                </p>
                <p>
                  <small>Udział w zysku</small>
                  <b>40%</b>
                </p>
                <p>
                  <small>Prognoza</small>
                  <b className="fy-g">+31 200 zł</b>
                </p>
              </div>
              <div className="fy-bd">
                <span>Remont</span>
                <Bar value={64} />
                <em>64%</em>
              </div>
            </div>
            <div className="fy-sees">
              <div>
                <p className="fy-sees-h">
                  <GEye width="16" />
                  Widzi
                </p>
                <ul>
                  <li>Podsumowanie flipa</li>
                  <li>Etapy remontu</li>
                  <li>Swoje wpłaty</li>
                </ul>
              </div>
              <div>
                <p className="fy-sees-h" data-no="1">
                  <GEyeOff width="16" />
                  Nie widzi
                </p>
                <ul data-no="1">
                  <li>Cudzych wpłat</li>
                  <li>Rezerwacji</li>
                  <li>Faktur z KSeF</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="fy-cell" data-rv="2">
            <span className="fy-cell-i">
              <GHistory width="22" />
            </span>
            <h3>Historia działań</h3>
            <p>Każda zmiana kosztu ma autora i godzinę.</p>
          </div>
          <div className="fy-cell" data-rv="2">
            <span className="fy-cell-i">
              <GGlobe width="22" />
            </span>
            <h3>Dane w UE</h3>
            <p>Serwery w Unii Europejskiej. Twoje dane nie trenują AI.</p>
          </div>
          <div className="fy-cell" data-rv="2">
            <span className="fy-cell-i">
              <GTrash width="22" />
            </span>
            <h3>Kosz na 30 dni</h3>
            <p>Usunięty koszt lub plik przywrócisz z kosza.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
