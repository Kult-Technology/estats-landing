import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";

import { Account } from "../components/investor/account";
import { Answers } from "../components/investor/answers";
import { Brief, Strip } from "../components/investor/brief";
import { Callout, Closing, Faq, Quote } from "../components/investor/closing";
import { Gains } from "../components/investor/gains";
import { Hero } from "../components/investor/hero";
import { Inside } from "../components/investor/inside";
import { Privacy } from "../components/investor/privacy";
import { Questions } from "../components/investor/questions";
import { Steps } from "../components/investor/steps";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useReveal } from "../hooks/use-reveal";
import { pageHead } from "../lib/seo";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/inwestor.css?url";

export const Route = createFileRoute("/inwestor")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/inwestor",
      title: "Estats Inwestor | Aplikacja dla inwestorów nieruchomości i flipów",
      description:
        "Aplikacja dla inwestorów finansujących flipy nieruchomości udziałem w zysku albo pożyczką. Twój wkład i zysk z każdego flipa na jednym koncie.",
      crumb: "Inwestor",
      stylesheet: pageCss,
    }),
  component: InvestorPage,
});

// Built on ClickUp's Brain page: black, framed in thin lines, its radar drawn in green and its cards lit from
// below. What Inwestor is, whom it is for and what it gives are said first; the rest of the page shows it.
function InvestorPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  return (
    <div className="es iw" ref={rootRef}>
      <SiteNav variant="dark" />
      <main className="iwm">
        <Hero />
        <Strip />
        <Brief />
        <Answers />
        <Questions />
        <Gains />
        <Callout />
        <Steps />
        <Inside />
        <Quote />
        <Account />
        <Privacy />
        <Faq />
        <Closing />
      </main>
      <SiteFooter variant="dark" />
    </div>
  );
}
