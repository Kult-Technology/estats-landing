import type { Ref } from "react";

// The fan of everyday steps: seven rows sliding past each other as the section scrolls by
const ROWS = [
  [
    "Dodaj flip",
    "Zaplanuj etapy",
    "Przypisz zadanie",
    "Wrzuć fakturę",
    "Pilnuj budżetu",
    "Policz koszty",
    "Zaproś inwestora",
    "Rozlicz zysk",
    "Dodaj zdjęcia",
    "Zamknij etap",
    "Ustal cenę",
    "Zaplanuj sprzedaż",
    "Dodaj koszt",
    "Sprawdź postęp",
  ],
  [
    "KSeF",
    "Opłać transzę",
    "Policz kapitał",
    "Zaproś ekipę",
    "Udostępnij dokument",
    "Umów prezentację",
    "Zarezerwuj mieszkanie",
    "Policz prowizję",
    "Wyznacz cele",
    "Porównaj scenariusze",
    "Śledź wpływy",
    "Ustaw role",
    "Dodaj klienta",
    "Podpisz akt",
  ],
  [
    "Opisz remont",
    "Wyślij aktualność",
    "Wczytaj szablon",
    "Załóż firmę",
    "Zaplanuj kalendarz",
    "Rozlicz inwestora",
    "Sprawdź aktywność",
    "Wyszukaj dokument",
    "Zapisz widok",
    "Grupuj flipy",
    "Dodaj pożyczkę",
    "Wypłać zysk",
    "Zmień status",
    "Dodaj zespół",
  ],
  [
    "Oznacz zapłacone",
    "Udostępnij folder",
    "Dodaj podzadanie",
    "Skomentuj zadanie",
    "Załącz plik",
    "Włącz 2FA",
    "Przenieś flip",
    "Archiwizuj flip",
    "Przywróć z kosza",
    "Filtruj widok",
    "Dodaj flip",
    "Zaplanuj etapy",
    "Przypisz zadanie",
    "Wrzuć fakturę",
  ],
  [
    "Pilnuj budżetu",
    "Policz koszty",
    "Zaproś inwestora",
    "Rozlicz zysk",
    "Dodaj zdjęcia",
    "Zamknij etap",
    "Ustal cenę",
    "Zaplanuj sprzedaż",
    "KSeF",
    "Opłać transzę",
    "Policz kapitał",
    "Zaproś ekipę",
    "Udostępnij dokument",
    "Umów prezentację",
  ],
  [
    "Zarezerwuj mieszkanie",
    "Policz prowizję",
    "Wyznacz cele",
    "Porównaj scenariusze",
    "Śledź wpływy",
    "Ustaw role",
    "Dodaj klienta",
    "Podpisz akt",
    "Opisz remont",
    "Wyślij aktualność",
    "Wczytaj szablon",
    "Załóż firmę",
    "Zaplanuj kalendarz",
    "Rozlicz inwestora",
  ],
  [
    "Sprawdź aktywność",
    "Wyszukaj dokument",
    "Zapisz widok",
    "Grupuj flipy",
    "Dodaj pożyczkę",
    "Wypłać zysk",
    "Zmień status",
    "Dodaj zespół",
    "Oznacz zapłacone",
    "Udostępnij folder",
    "Dodaj podzadanie",
    "Skomentuj zadanie",
    "Załącz plik",
    "Włącz 2FA",
  ],
];

export function StepsFan({ fanRef }: { fanRef: Ref<HTMLElement> }) {
  return (
    <section className="pills" data-es-fan="1" ref={fanRef} style={{ padding: "0" }}>
      <div
        className="w"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "14px",
          textAlign: "center",
        }}
      >
        <h2 className="h2" data-rv="1">
          Od zakupu do rozliczenia. <span className="g">Każdy krok w Estats.</span>
        </h2>
        <p className="sub" data-rv="2">
          Zaplanuj etapy, pilnuj budżetu i rozlicz zysk - razem z zespołem.
        </p>
      </div>
      <div className="pstage" aria-hidden="true">
        <div className="prows">
          {ROWS.map((row, r) => (
            <div key={r} className="prow">
              {/* Each row twice over, so it reaches past the edges of the widest screen */}
              {[...row, ...row].map((pill, i) => (
                <span key={i} className="pl">
                  {pill === "KSeF" ? (
                    <>
                      Pobierz z <i className="ksg" />
                    </>
                  ) : (
                    pill
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="pobj">
          <img loading="lazy" decoding="async" src="/img/about/journey-phone.webp" alt="" />
        </div>
      </div>
    </section>
  );
}
