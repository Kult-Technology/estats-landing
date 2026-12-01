import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";

import { Brief, Strip } from "../components/agency/brief";
import { Closing, Faq } from "../components/agency/closing";
import { Example } from "../components/agency/example";
import { Flow } from "../components/agency/flow";
import { Gains } from "../components/agency/gains";
import { Hero } from "../components/agency/hero";
import { Problem } from "../components/agency/problem";
import { Records } from "../components/agency/records";
import { Roles } from "../components/agency/roles";
import { Steps } from "../components/agency/steps";
import { Tour } from "../components/agency/tour";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useReveal } from "../hooks/use-reveal";
import { pageHead } from "../lib/seo";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/agencja.css?url";

export const Route = createFileRoute("/agencja")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/agencja",
      title: "Estats Agencja | Aplikacja dla biur nieruchomości",
      description:
        "Aplikacja dla biur nieruchomości. Oferty, klienci, rezerwacje i prowizje w jednym miejscu. Dla właścicieli biur i pośredników.",
      crumb: "Agencja",
      stylesheet: pageCss,
    }),
  component: AgencyPage,
});

// Built on ClickUp's Process Miner page: black, framed in dashed lines, its pictures drawn in green. What
// Agencja is, whom it is for and what it gives are said first; the rest of the page shows it.
function AgencyPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  return (
    <div className="es ag" ref={rootRef}>
      <SiteNav variant="dark" />
      <main className="agm">
        <Hero />
        <Strip />
        <Brief />
        <Problem />
        <Steps />
        <Tour />
        <Roles />
        <Flow />
        <Gains />
        <Example />
        <Records />
        <Closing />
        <Faq />
      </main>
      <SiteFooter variant="dark" />
    </div>
  );
}
