import { Link } from "@tanstack/react-router";

// The products of one space, each leading to its own page; Deweloper has none yet
export function ProductStrip() {
  return (
    <div style={{ padding: "56px 0 150px" }}>
      <div className="w">
        <div className="pstrip">
          <span className="eb eb-g">W jednej przestrzeni</span>
          <div className="psg">
            <Link className="psi" to="/flipy">
              <img loading="lazy" decoding="async" src="/img/products/flipy.webp" alt="" />
              <span className="psn">Flipy</span>
            </Link>
            <Link className="psi" to="/inwestor">
              <img loading="lazy" decoding="async" src="/img/products/inwestor.webp" alt="" />
              <span className="psn">Inwestor</span>
            </Link>
            <Link className="psi" to="/agencja">
              <img loading="lazy" decoding="async" src="/img/products/agencja.webp" alt="" />
              <span className="psn">Agencja</span>
            </Link>
            <div className="psi">
              <img loading="lazy" decoding="async" src="/img/products/deweloper.webp" alt="" />
              <span className="psn">Deweloper</span>
              <span className="pst">Wkrótce</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
