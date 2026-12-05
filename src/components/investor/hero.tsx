import { Link } from "@tanstack/react-router";
import { useRef } from "react";

import { useLive } from "../../hooks/use-live";
import {
  IconArrowSmall,
  IconBuildingBank,
  IconCheck,
  IconHome,
  IconPercentage,
  IconProductInvestor,
} from "../icons";
import { HoverRing } from "../hover-ring";
import { Radar } from "./radar";

const GAINS = ["Znasz swój zysk", "Znasz datę wypłaty", "Nie czekasz na raport"];

// The three ways the app knows to fund a flip: whom the page is for, in ClickUp's row of app links
const KINDS = [
  { label: "Udział w zysku", Icon: IconPercentage },
  { label: "Pożyczka", Icon: IconBuildingBank },
  { label: "Cała inwestycja", Icon: IconHome },
];

// ClickUp's Brain hero: the pill, two lines of headline, the ticked gains, two buttons and the radar. What
// Inwestor is, whom it is for and what it gives are said before anything is scrolled.
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useLive(ref);

  return (
    <section className="iw-hero" ref={ref}>
      <div className="iw-w iw-herot">
        <span className="iw-pill">
          Produkt Estats
          <b>
            <IconProductInvestor width="16" height="16" aria-hidden="true" />
            Inwestor
          </b>
        </span>
        <h1>
          Twoje inwestycje we&nbsp;flipy{" "}
          <span>
            w&nbsp;<em>jednym</em> miejscu
          </span>
        </h1>
        <p className="iw-lede">
          Twój wkład i&nbsp;zysk z&nbsp;każdego flipa na jednym koncie.
          <br /> Dla <b>inwestorów finansujących flipy</b> udziałem w&nbsp;zysku albo pożyczką.
        </p>
        <ul className="iw-checks">
          {GAINS.map((gain) => (
            <li key={gain}>
              <IconCheck width="18" height="18" strokeWidth="2.2" aria-hidden="true" />
              {gain}
            </li>
          ))}
        </ul>
        <div className="iw-btns">
          <Link className="iw-btn" to="/waitlista">
            <HoverRing />
            Zacznij. ZA DARMO
            <IconArrowSmall width="14" height="14" aria-hidden="true" />
          </Link>
          <a className="iw-btn two" href="#jak-to-dziala">
            <IconProductInvestor width="16" height="16" aria-hidden="true" />
            Jak to działa
          </a>
        </div>
        <ul className="iw-kinds" aria-label="Jak możesz finansować flipy">
          {KINDS.map(({ label, Icon }) => (
            <li key={label}>
              <Icon width="16" height="16" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <Radar />
    </section>
  );
}
