import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";

import { Closing, Compare, Faq } from "../components/flipy/closing";
import { Hero, Strip } from "../components/flipy/hero";
import { How } from "../components/flipy/how";
import { Live } from "../components/flipy/live";
import { Marquee } from "../components/flipy/marquee";
import { Security } from "../components/flipy/security";
import { Team } from "../components/flipy/team";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useReveal } from "../hooks/use-reveal";
import { pageHead } from "../lib/seo";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/flipy.css?url";

export const Route = createFileRoute("/flipy")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/flipy",
      title: "Estats Flipy | Aplikacja do flipów nieruchomości",
      description:
        "Aplikacja do flipów i flipowania mieszkań. Od zakupu przez remont po sprzedaż i podział zysku. Jedno narzędzie dla flipperów, ich zespołów i inwestorów.",
      crumb: "Flipy",
      stylesheet: pageCss,
    }),
  component: FlipsPage,
});

// Built on two ClickUp pages (measured 2026-11-26): Artifacts (clickup.com/brain/artifacts) gives the
// black page, the app shown in windows and most sections; Super Agents (clickup.com/brain/agents) gives
// the roles, the band of chores, the panel of seven jobs, the security section and the questions. Every picture is the app in its dark theme,
// lit in blues; green means profit.
function FlipsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  return (
    <div className="es fy" ref={rootRef}>
      <SiteNav variant="dark" />
      <main className="fy-m">
        <Hero />
        <Strip />
        <Team />
        <Live />
        <Marquee />
        <How />
        <Security />
        <Compare />
        <Faq />
        <Closing />
      </main>
      <SiteFooter variant="dark" />
    </div>
  );
}
