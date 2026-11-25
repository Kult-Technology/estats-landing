import { useRef } from "react";

import { CountUp } from "../count-up";
import { useAutoAdvance } from "../../hooks/use-auto-advance";
import { useEvenSteps } from "../../hooks/use-even-steps";
import { flag, inView } from "../../lib/ui";
import { GlyphCalendar, GlyphDoc, GlyphHome, GlyphPercent, SectionHead } from "./shared";

const STEPS = [
  {
    Icon: GlyphHome,
    title: "Marta pozyskuje mieszkanie",
    text: "Dodaje nieruchomość z\u00a0umową i\u00a0ceną 640\u00a0000\u00a0zł.",
    state: "Do zarobienia",
  },
  {
    Icon: GlyphCalendar,
    title: "Anna ogląda je w sobotę",
    text: "Prezentacja jest w\u00a0kalendarzu i\u00a0na karcie klientki.",
    state: "Do zarobienia",
  },
  {
    Icon: GlyphDoc,
    title: "Anna rezerwuje",
    text: "Zadatek i termin aktu są zapisane. Właściciel biura widzi je od razu.",
    state: "W toku",
  },
  {
    Icon: GlyphPercent,
    title: "Akt",
    text: "Prowizja jest zarobiona. Jej podział jest gotowy do wypłaty.",
    state: "Zarobiona",
  },
];

const STEP_LENGTH = 4200;

// 12800 as „12 800 zł", its spaces ones that never break
const zloty = (value: number) =>
  `${value.toString().replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0zł`;

// One sale worked through to its commission, as ClickUp sets out a case: the course on the left walks its
// steps while on screen (one picked by hand holds for 14 s), the sums on the right
export function Example() {
  const cardRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const [step, pickStep] = useAutoAdvance({
    count: STEPS.length,
    duration: STEP_LENGTH,
    active: () => inView(cardRef.current, 0.9),
    resumeAfter: 14000,
  });
  // The open step's description is padded to the longest one, so the list keeps one height
  useEvenSteps(stepsRef, ".ag-cs", ".ag-csx > span");

  return (
    <section className="ag-sec">
      <div className="ag-lines">
        <SectionHead
          label="Przykład"
          title={
            <>
              Mieszkanie za 640&nbsp;000&nbsp;zł
              <br /> policzone do końca
            </>
          }
        />
        <div className="ag-bleed">
          <div className="ag-case" data-rv="1" ref={cardRef}>
            <div className="ag-card">
              <p className="ag-lab">Przebieg</p>
              <p className="ag-sub">Prowizja 2% od kupującego. Z tego 60% dla pośrednika.</p>
              <div className="ag-csl" ref={stepsRef}>
                {STEPS.map(({ Icon, title, text }, i) => (
                  <button
                    key={title}
                    type="button"
                    className="ag-cs"
                    data-on={flag(step === i)}
                    data-past={flag(i < step)}
                    aria-pressed={step === i}
                    onClick={() => pickStep(i)}
                  >
                    <span className="rl" aria-hidden="true">
                      <span className="ic">
                        <Icon width="18" height="18" />
                      </span>
                      <span className="ln">
                        <i style={{ animationDuration: `${STEP_LENGTH}ms` }} />
                      </span>
                    </span>
                    <span className="cc">
                      <span className="ct">{title}</span>
                      <span className="ag-csx">
                        <span>{text}</span>
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <div className="ag-quote">
                <p>Stawki ustawiasz sam</p>
                <p>
                  Udział biura i pośredników ustawiasz raz dla całego biura albo osobno dla
                  nieruchomości.
                </p>
              </div>
            </div>
            <div className="ag-card">
              <p className="ag-lab">Rozliczenie</p>
              <div className="ag-stats">
                <div className="ag-stat hero">
                  <em className="ag-tag" data-st={step}>
                    {STEPS[step].state}
                  </em>
                  <b>
                    <CountUp to={12800} format={zloty} />
                  </b>
                  <strong>Prowizja od kupującego</strong>
                  <span>2% z ceny 640 000 zł. Zarobiona w dniu aktu.</span>
                </div>
                <div className="ag-stat">
                  <b>
                    <CountUp to={5120} format={zloty} />
                  </b>
                  <strong>Dla biura 40%</strong>
                </div>
                <div className="ag-stat">
                  <b>
                    <CountUp to={7680} format={zloty} />
                  </b>
                  <strong>Dla Marty 60%</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
