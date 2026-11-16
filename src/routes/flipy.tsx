import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Closing } from "../components/flipy/closing";
import { Count } from "../components/flipy/count";
import { Hero, ProductRow } from "../components/flipy/hero";
import { Numbers } from "../components/flipy/numbers";
import { Pricing } from "../components/flipy/pricing";
import { Security } from "../components/flipy/security";
import { Team } from "../components/flipy/team";
import { Template } from "../components/flipy/template";
import { Tools } from "../components/flipy/tools";
import { Work } from "../components/flipy/work";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useReveal } from "../hooks/use-reveal";
import { pageHead } from "../lib/seo";
import pageCss from "../styles/pages/flipy.css?url";

export const Route = createFileRoute("/flipy")({
  head: () =>
    pageHead({
      path: "/flipy",
      title: "Estats Flipy | Zarządzanie flipami nieruchomości",
      description:
        "Prowadź flipy w jednym miejscu: budżet i koszty, etapy remontu, faktury, finansowanie i sprzedaż - razem z zespołem i inwestorami. Darmowy plan na zawsze.",
      crumb: "Flipy",
      stylesheet: pageCss,
    }),
  component: FlipsPage,
});

// Built on ClickUp's Super Agents page: light, with one dark stretch in the middle joined by colour bands.
// The dark stretch is one block, so its sections meet without a seam, and while the menu bar is over it the
// bar turns dark, as ClickUp's does - from where the band into the dark ends to the middle of the band out.
function FlipsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const darkRef = useRef<HTMLDivElement>(null);
  const [overDark, setOverDark] = useState(false);
  useReveal(rootRef);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      const dark = darkRef.current;
      if (!dark) return;
      const band = dark.querySelector<HTMLElement>(".fyband.up")?.getBoundingClientRect();
      const end = band ? band.top + band.height * 0.55 : dark.getBoundingClientRect().bottom;
      setOverDark(dark.getBoundingClientRect().top < 30 && end > 30);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="es fy" ref={rootRef}>
      <SiteNav variant={overDark ? "dark" : "light"} />
      <ProductRow />
      <main>
        <Hero />
        <Team />
        <Template />
        <Work />
        <Count />
        <div className="fydkz" ref={darkRef}>
          <Tools />
          <Numbers />
          <Security />
        </div>
        <Pricing />
        <Closing />
      </main>
      <SiteFooter />
    </div>
  );
}
