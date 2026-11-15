export function ProductStrip() {
  return (
    <section style={{ padding: "56px 0 150px" }}>
      <div className="w">
        <div className="pstrip">
          <span className="eb eb-g">W jednej przestrzeni</span>
          <div className="psg">
            <div className="psi">
              <img loading="lazy" decoding="async" src="/img/products/flipy.webp" alt="" />
              <span className="psn">Flipy</span>
            </div>
            <div className="psi">
              <img loading="lazy" decoding="async" src="/img/products/inwestor.webp" alt="" />
              <span className="psn">Inwestor</span>
            </div>
            <div className="psi">
              <img loading="lazy" decoding="async" src="/img/products/agencja.webp" alt="" />
              <span className="psn">Agencja</span>
              <span className="pst">Wkrótce</span>
            </div>
            <div className="psi">
              <img loading="lazy" decoding="async" src="/img/products/deweloper.webp" alt="" />
              <span className="psn">Deweloper</span>
              <span className="pst">Wkrótce</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
