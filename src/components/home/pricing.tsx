import { Link } from "@tanstack/react-router";

export function Pricing() {
  return (
    <section id="cena" style={{ padding: "0 0 150px", scrollMarginTop: "80px" }}>
      <div className="w">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "20px 40px",
            marginBottom: "44px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "760px" }}>
            <h2 className="h2" data-rv="1">
              Zacznij za darmo. <span className="g">Rośnij we własnym tempie.</span>
            </h2>
            <p className="sub" data-rv="2">
              Plan darmowy nie ma limitu czasu. Plan płatny wybierzesz, gdy będziesz potrzebował
              więcej.
            </p>
          </div>
          <div data-rv="3">
            <Link className="btn" to="/waitlista">
              Zacznij
            </Link>
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
            gap: "28px 0",
          }}
        >
          <div className="frc" data-rv="1">
            <span className="eb">Plan darmowy</span>
            <b>Na zawsze</b>
            <p>Nie wygasa i nie zamienia się w okres próbny.</p>
          </div>
          <div className="frc" data-rv="2">
            <span className="eb">Karta</span>
            <b>Bez karty</b>
            <p>Konto założysz adresem e-mail.</p>
          </div>
          <div className="frc" data-rv="3">
            <span className="eb">Zespół</span>
            <b>Od pierwszego dnia</b>
            <p>Zaproś inwestorów, koordynatorów i sprzedawców.</p>
          </div>
          <div className="frc" data-rv="4">
            <span className="eb">Plany płatne</span>
            <b>Dla rosnących firm</b>
            <p>Więcej możliwości, gdy prowadzisz więcej flipów.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
