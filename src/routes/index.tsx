import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { Closing } from "../components/home/closing";
import { Features } from "../components/home/features";
import { Feedback } from "../components/home/feedback";
import { Hero } from "../components/home/hero";
import { MobileApp } from "../components/home/mobile-app";
import { Numbers } from "../components/home/numbers";
import { Pricing } from "../components/home/pricing";
import { Roles } from "../components/home/roles";
import { Security } from "../components/home/security";
import { Team } from "../components/home/team";
import { Testimonials } from "../components/home/testimonials";
import { ToolsThread } from "../components/home/tools";
import { useScrollScenes, useStageScale } from "../components/home/use-scroll-scenes";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useReveal } from "../hooks/use-reveal";
import {
  OG_IMAGE,
  ORGANIZATION_ID,
  SITE_ALTERNATE_NAMES,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  jsonLd,
  organization,
  pageHead,
} from "../lib/seo";
import { SIGNED_IN_REDIRECT } from "../lib/session-hint";
import { CHANGELOG_URL } from "../lib/site";
import { stylesheetReady } from "../lib/stylesheet";
import pageCss from "../styles/pages/home.css?url";

// The home page is the one Google ranks for the product's searches ("aplikacja do flipów"), so the
// phrase leads its title and the line under the heading starts with "aplikacja do flipów". The
// description names the three groups and repeats the hero's promise.
const TITLE = "Estats | Aplikacja do flipów nieruchomości • Flipperzy i inwestorzy";
const DESCRIPTION =
  "Estats to aplikacja dla flipperów, inwestorów i biur nieruchomości. Znasz zysk z każdej transakcji i zamykasz ich więcej w tym samym czasie.";

export const Route = createFileRoute("/")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () => {
    const head = pageHead({
      path: "/",
      title: TITLE,
      description: DESCRIPTION,
      stylesheet: pageCss,
    });
    return {
      ...head,
      scripts: [
        // A signed-in visitor goes on to the app before the page shows (see session-hint.ts)
        { children: SIGNED_IN_REDIRECT },
        // Who stands behind the site, the site itself and the product it offers, as one graph
        jsonLd({
          "@graph": [
            organization,
            {
              "@type": "WebSite",
              "@id": WEBSITE_ID,
              url: `${SITE_URL}/`,
              // The name Google shows above a result (developers.google.com/search/docs/appearance/site-names).
              // Where it doubts "Estats" it weighs the alternates in order, the domain in lower case last.
              name: SITE_NAME,
              alternateName: SITE_ALTERNATE_NAMES,
              description: DESCRIPTION,
              inLanguage: "pl-PL",
              publisher: { "@id": ORGANIZATION_ID },
            },
            {
              "@type": "SoftwareApplication",
              name: SITE_NAME,
              url: `${SITE_URL}/`,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description: DESCRIPTION,
              inLanguage: "pl-PL",
              image: OG_IMAGE,
              offers: { "@type": "Offer", price: "0", priceCurrency: "PLN" },
              publisher: { "@id": ORGANIZATION_ID },
            },
          ],
        }),
      ],
    };
  },
  component: Home,
});

function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bleedRef = useRef<HTMLDivElement>(null);

  useReveal(rootRef, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
  useStageScale(stageRef);
  useScrollScenes({ rootRef, stageRef, bleedRef });

  // The other pages link to sections of this one (/#cena, /#role). The router's scroll restoration
  // leaves the page at the top, so the jump to the section is made once the page is on screen. Links
  // within the page are plain anchors and scroll by themselves.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="es" ref={rootRef}>
      {/* The newest update on the changelog (25 listopada 2026); on hover the whole line takes ClickUp's
          streaming highlight */}
      <a className="ann" href={CHANGELOG_URL}>
        <span className="annx">
          NOWOŚĆ: <b>Powiadomienia i&nbsp;logowanie przez Google</b>
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 6l6 6l-6 6" />
        </svg>
      </a>
      <SiteNav />
      <Hero stageRef={stageRef} />
      <ToolsThread />
      <Features />
      <Team />
      <Numbers />
      <Security bleedRef={bleedRef} />
      <Roles />
      <Pricing />
      <Testimonials />
      <MobileApp />
      <Feedback />
      <Closing />
      <SiteFooter />
    </div>
  );
}
