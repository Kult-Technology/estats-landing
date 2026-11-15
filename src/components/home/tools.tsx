export function ToolsThread() {
  return (
    <section id="narzedzia" style={{ padding: "0 0 150px", scrollMarginTop: "80px" }}>
      <div className="w">
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            textAlign: "center",
          }}
        >
          <h2 className="h2" data-rv="1">
            Informacje o flipie giną między narzędziami{" "}
            <span className="g">- a z nimi czas i zysk</span>
          </h2>
          <p className="sub" data-rv="2">
            Rozproszone narzędzia hamują każdy kolejny flip.
          </p>
        </div>
        {/* On a phone the thread and its troubles keep their size and scroll sideways together, as
            ClickUp's do */}
        <div className="ribx">
          <div
            className="rib"
            data-rv="2"
            role="img"
            aria-label="Splątany kabel rozproszonych narzędzi, między którymi gubi się flip: Arkusze Google, WhatsApp, Gmail, Dysk Google, Trello, Kalendarz Google, Otodom i OLX"
          >
            <div className="tgw">
              <img
                loading="lazy"
                decoding="async"
                className="tgi"
                src="/img/home/tangled-thread.webp"
                alt=""
              />
            </div>
            <span className="tw t1" data-par="0.10">
              <span className="tile lg2">
                <img loading="lazy" decoding="async" src="/img/logos/google-sheets.svg" alt="" />
              </span>
              <span className="cap">Arkusze Google</span>
            </span>
            <span className="tw t2" data-par="0.20">
              <span className="tile lg2">
                <img loading="lazy" decoding="async" src="/img/logos/whatsapp.svg" alt="" />
              </span>
              <span className="cap">WhatsApp</span>
            </span>
            <span className="tw t3" data-par="0.07">
              <span className="tile lg2">
                <img loading="lazy" decoding="async" src="/img/logos/gmail.svg" alt="" />
              </span>
              <span className="cap">Gmail</span>
            </span>
            <span className="tw t4" data-par="0.22">
              <span className="tile lg2">
                <img loading="lazy" decoding="async" src="/img/logos/google-drive.svg" alt="" />
              </span>
              <span className="cap">Dysk Google</span>
            </span>
            <span className="tw t5" data-par="0.16">
              <span className="tile lg2">
                <img loading="lazy" decoding="async" src="/img/logos/trello.svg" alt="" />
              </span>
              <span className="cap">Trello</span>
            </span>
            <span className="tw t6" data-par="0.08">
              <span className="tile lg2">
                <img loading="lazy" decoding="async" src="/img/logos/google-calendar.svg" alt="" />
              </span>
              <span className="cap">Kalendarz Google</span>
            </span>
            <span className="tw t7" data-par="0.20">
              <span className="tile">
                <img loading="lazy" decoding="async" src="/img/logos/otodom.svg" alt="" />
              </span>
              <span className="cap">Otodom</span>
            </span>
            <span className="tw t8" data-par="0.12">
              <span className="tile">
                <img loading="lazy" decoding="async" src="/img/logos/olx.svg" alt="" />
              </span>
              <span className="cap">OLX</span>
            </span>
            <span className="bub b1" data-par="0.20">
              Gdzie jest ta faktura?
            </span>
            <span className="bub b2" data-par="0.09">
              Na jakim etapie jest remont?
            </span>
            <span className="bub b3" data-par="0.15">
              Ile zostało z budżetu?
            </span>
          </div>
          {/* The three troubles under the thread. On a phone they ride along with it, each under the
              stretch it describes, as ClickUp's do */}
          <div className="pcs">
            <div className="pc" data-rv="1">
              <h3>Przełączanie narzędzi</h3>
              <p>
                Koszty w arkuszu, zdjęcia w komunikatorze, faktury w skrzynce.{" "}
                <b>Jeden flip, kilka miejsc.</b>
              </p>
            </div>
            <div className="pc" data-rv="2">
              <h3>Brak całości</h3>
              <p>
                <b>Nikt nie widzi naraz</b> budżetu, etapów i pieniędzy inwestorów.
              </p>
            </div>
            <div className="pc" data-rv="3">
              <h3>Sklejanie danych</h3>
              <p>
                Rozliczenie z inwestorem <b>liczone ręcznie</b>, z kilku plików.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
