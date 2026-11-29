import { Ic, Pill, type IcName } from "./ui";

// Pictures more than one feature page shows.

// The tile a template leads with, coloured by its kind as the app's library does
export function Kind({ k }: { k: "flip" | "stages" | "budget" | "property" }) {
  const look: Record<typeof k, [IcName, string | undefined]> = {
    flip: ["rail-flips", undefined],
    stages: ["flag", "s"],
    budget: ["wallet", "b"],
    property: ["property", "p"],
  };
  const [icon, tone] = look[k];
  return (
    <i className="ft-kind" data-k={tone}>
      <Ic n={icon} s={13} />
    </i>
  );
}

// "Wczytaj z szablonu" in a flip's Etapy: the sets on the left, and the plan of the one under the pointer -
// each stage numbered where it will land, the ones the flip already has marked. Checked in the app
// (features/stages StageTemplateMenu, 2026-11-29): the groups are Szablony etapów and Szablony nieruchomości,
// a row says "5 etapów · 15 podetapów", the button says "Dopisz N etapy".
export function StageTemplatePicture() {
  const sets: ["stages" | "property", string, string, boolean][] = [
    ["stages", "Remont standard", "5 etapów · 30 podetapów", true],
    ["stages", "Remont łazienki", "5 etapów · 18 podetapów", false],
    ["property", "Sprzedaż nieruchomości", "6 etapów · 19 podetapów", false],
  ];
  const plan: [string, boolean][] = [
    ["Rozbiórka", true],
    ["Instalacje", true],
    ["Łazienka", false],
    ["Podłogi", false],
    ["Malowanie", false],
  ];
  const row = (i: number) => {
    const [kind, name, line, on] = sets[i];
    return (
      <p
        key={name}
        className="ft-mi"
        data-on={on ? "1" : undefined}
        style={{ minHeight: 0, padding: "7px 8px" }}
      >
        <Kind k={kind} />
        <span style={{ display: "grid", gap: 1 }}>
          {name}
          <span className="ft-mut" style={{ fontSize: 11.5, lineHeight: "15px" }}>
            {line}
          </span>
        </span>
      </p>
    );
  };
  return (
    <>
      <div className="ft-card ft-menu ft-abs" style={{ left: 28, top: 30, width: 264 }}>
        <p className="ft-mi ft-faint">
          <Ic n="search" s={14} />
          Szukaj szablonu
        </p>
        <p className="ft-menu-h">Szablony etapów</p>
        {row(0)}
        {row(1)}
        <p className="ft-menu-h">Szablony nieruchomości</p>
        {row(2)}
        <p className="ft-mi ft-mut" style={{ marginTop: 4, borderTop: "1px solid var(--bd2)" }}>
          <Ic n="gear" s={14} />
          Zarządzaj szablonami
        </p>
      </div>
      <div className="ft-card ft-menu ft-abs" style={{ left: 250, top: 118, width: 262 }}>
        <p className="ft-menu-h">Remont standard</p>
        {plan.map(([name, has], i) => (
          <p key={name} className="ft-mi">
            <i className="ft-nmark">{i + 1}</i>
            <span className={has ? "ft-faint" : undefined}>{name}</span>
            {has ? <Pill>już we flipie</Pill> : null}
          </p>
        ))}
        <p style={{ padding: "8px 8px 6px" }}>
          <span className="ft-btn-a" style={{ width: "100%" }}>
            Dopisz 3 etapy
          </span>
        </p>
      </div>
    </>
  );
}
