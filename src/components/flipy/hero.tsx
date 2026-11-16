import { Link } from "@tanstack/react-router";

import { IconProductAgency, IconProductFlips, IconProductInvestor } from "../icons";
import { GlyphBuilding } from "./shared";

// Estats' products in a row under the menu, as ClickUp lists its Brain products under its own. Each is a
// page; the one not built yet stays a label.
export function ProductRow() {
  return (
    <nav className="fypr" aria-label="Produkty Estats">
      <Link className="fypi on" to="/flipy" aria-current="page">
        <IconProductFlips width="24" height="24" aria-hidden="true" />
        Flipy
        <i />
      </Link>
      <Link className="fypi" to="/inwestor">
        <IconProductInvestor width="24" height="24" aria-hidden="true" />
        Inwestor
        <i />
      </Link>
      <Link className="fypi" to="/agencja">
        <IconProductAgency width="24" height="24" aria-hidden="true" />
        Agencja
        <em>Wkrótce</em>
      </Link>
      <span className="fypi dis">
        <GlyphBuilding width="24" height="24" />
        Deweloper
        <em>Wkrótce</em>
      </span>
    </nav>
  );
}

// ClickUp's Super Agents hero: the product's name huge and faded behind its picture, then a short
// headline and two buttons. Nothing in it moves in on load; the house only floats.
export function Hero() {
  return (
    <section className="fyh">
      <div className="fyhs" aria-hidden="true">
        <div className="fyhg" />
        <p className="fyhw">Flipy</p>
        <img
          className="fyhi"
          src="/img/products/flipy.webp"
          alt=""
          width="640"
          height="640"
          fetchPriority="high"
        />
        <div className="fyhsh" />
      </div>
      <div className="w fyht">
        <h1>
          Każdy flip pod kontrolą.
          <br /> Od zakupu po rozliczenie.
        </h1>
        <div className="fyhb">
          <Link className="btn btn-md" to="/waitlista">
            Dołącz do listy
          </Link>
          <a className="btn btn-md btn-g" href="#zespol">
            Zobacz, jak działa
          </a>
        </div>
        <p className="fyhn">Plan darmowy na zawsze. Bez karty.</p>
      </div>
    </section>
  );
}
