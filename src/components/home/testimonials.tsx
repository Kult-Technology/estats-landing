import { IconHome, IconShieldCheck, IconWorld } from "../icons";

export function Testimonials() {
  return (
    <section id="opinie" style={{ padding: "0 0 150px", scrollMarginTop: "80px" }}>
      <div className="w">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px 40px",
            marginBottom: "40px",
          }}
        >
          <h2 className="h2" data-rv="1" style={{ maxWidth: "720px" }}>
            <span className="hfade">
              W&nbsp;Estats pracują flipperzy, inwestorzy i&nbsp;biura nieruchomości
            </span>
          </h2>
          <div className="aw" data-rv="2">
            <span className="awb">
              <IconShieldCheck width="22" height="22" strokeWidth="1.6" aria-hidden="true" />
              Zgodnie z RODO
            </span>
            <span className="awb">
              <IconWorld width="22" height="22" strokeWidth="1.6" aria-hidden="true" />
              Dane w UE
            </span>
          </div>
        </div>
        <div className="sgrid">
          <figure className="sc" data-rv="1">
            <div className="scv scv1">
              <img
                loading="lazy"
                decoding="async"
                className="sci"
                src="/img/products/flipy.webp"
                alt=""
              />
              <span className="scp">
                <IconHome width="14" height="14" aria-hidden="true" />
                Flipy
              </span>
              <span className="scl">TRBK</span>
            </div>
            <div className="scb">
              <figure className="sct">
                <blockquote className="scq">
                  „Zarządzanie dziesiątkami inwestycji jednocześnie nigdy nie było tak proste.”
                </blockquote>
                <figcaption className="sca">
                  <b>Dominik Torebko</b>
                  <span>TRBK</span>
                </figcaption>
              </figure>
              <svg className="scm" viewBox="0 0 43 32" aria-hidden="true">
                <path d="M0 0h18v13.5C18 23.6 12.4 30 2.6 32v-6.6c4.6-1.6 7-4.7 7.2-9.4H0zM25 0h18v13.5C43 23.6 37.4 30 27.6 32v-6.6c4.6-1.6 7-4.7 7.2-9.4H25z" />
              </svg>
            </div>
          </figure>
          <figure className="sc" data-rv="2">
            <div className="scv scv2">
              <img
                loading="lazy"
                decoding="async"
                className="sci"
                src="/img/products/inwestor.webp"
                alt=""
              />
              <span className="scp">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M17 8v-3a1 1 0 0 0 -1 -1h-10a2 2 0 0 0 0 4h12a1 1 0 0 1 1 1v3m0 4v3a1 1 0 0 1 -1 1h-12a2 2 0 0 1 -2 -2v-12" />
                  <path d="M20 12v4h-4a2 2 0 0 1 0 -4h4" />
                </svg>
                Inwestor
              </span>
              <span className="scl">Kalicki Invest</span>
            </div>
            <div className="scb">
              <figure className="sct">
                <blockquote className="scq">
                  „Mam stały wgląd w postępy i finanse wszystkich moich inwestycji.”
                </blockquote>
                <figcaption className="sca">
                  <b>Dariusz Kalicki</b>
                  <span>Kalicki Invest</span>
                </figcaption>
              </figure>
              <svg className="scm" viewBox="0 0 43 32" aria-hidden="true">
                <path d="M0 0h18v13.5C18 23.6 12.4 30 2.6 32v-6.6c4.6-1.6 7-4.7 7.2-9.4H0zM25 0h18v13.5C43 23.6 37.4 30 27.6 32v-6.6c4.6-1.6 7-4.7 7.2-9.4H25z" />
              </svg>
            </div>
          </figure>
          <figure className="sc" data-rv="3">
            <div className="scv scv3">
              <img
                loading="lazy"
                decoding="async"
                className="sci"
                src="/img/products/agencja.webp"
                alt=""
              />
              <span className="scp">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 12v.01" />
                  <path d="M3 21h18" />
                  <path d="M6 21v-16a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v16" />
                </svg>
                Agencja
              </span>
              <span className="scl">Tryb Comfort</span>
            </div>
            <div className="scb">
              <figure className="sct">
                <blockquote className="scq">
                  „System pozwolił nam lepiej organizować pracę i oszczędzać czas.”
                </blockquote>
                <figcaption className="sca">
                  <b>Wiktoria Panasewicz</b>
                  <span>Tryb Comfort</span>
                </figcaption>
              </figure>
              <svg className="scm" viewBox="0 0 43 32" aria-hidden="true">
                <path d="M0 0h18v13.5C18 23.6 12.4 30 2.6 32v-6.6c4.6-1.6 7-4.7 7.2-9.4H0zM25 0h18v13.5C43 23.6 37.4 30 27.6 32v-6.6c4.6-1.6 7-4.7 7.2-9.4H25z" />
              </svg>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
