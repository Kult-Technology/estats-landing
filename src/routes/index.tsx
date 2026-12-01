import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef } from "react";

import { Closing } from "../components/home/closing";
import { Features } from "../components/home/features";
import { Feedback } from "../components/home/feedback";
import { Hero, type HeroView } from "../components/home/hero";
import { MobileApp } from "../components/home/mobile-app";
import { Numbers } from "../components/home/numbers";
import { Pricing } from "../components/home/pricing";
import { ProductStrip } from "../components/home/products";
import { Roles } from "../components/home/roles";
import { Security } from "../components/home/security";
import { Team } from "../components/home/team";
import { Testimonials } from "../components/home/testimonials";
import { ToolsThread } from "../components/home/tools";
import { useScrollScenes, useStageScale } from "../components/home/use-scroll-scenes";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useAutoAdvance } from "../hooks/use-auto-advance";
import { useReveal } from "../hooks/use-reveal";
import {
  OG_IMAGE,
  ORGANIZATION_ID,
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
// phrase leads its title, its description and the line under the heading
const TITLE = "Estats | Aplikacja do flipów nieruchomości • Flipperzy i inwestorzy";
const DESCRIPTION =
  "Estats to aplikacja do flipów nieruchomości. Od zakupu i remontu po sprzedaż i podział zysku w jednym miejscu. Dla flipperów, inwestorów i biur nieruchomości.";

// The product window walks through these views, each held for its own time
const VIEWS: HeroView[] = ["list", "flip", "board", "timeline"];
const VIEW_DURATION: Record<HeroView, number> = {
  list: 10500,
  flip: 9000,
  board: 7500,
  timeline: 7500,
};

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
              name: SITE_NAME,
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

// Whether any part of an element is inside the window
const onScreen = (el: Element | null) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < (window.innerHeight || 800);
};

function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const bleedRef = useRef<HTMLDivElement>(null);

  useReveal(rootRef, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
  useStageScale(stageRef);
  useScrollScenes({ rootRef, sceneRef, stageRef, bleedRef });

  // The other pages link to sections of this one (/#cena, /#role). The router's scroll restoration
  // leaves the page at the top, so the jump to the section is made once the page is on screen. Links
  // within the page are plain anchors and scroll by themselves.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  // The product window walks its views while it is on screen; a view picked by hand holds for 20 s
  const [viewIndex, pickViewIndex] = useAutoAdvance({
    count: VIEWS.length,
    duration: (i) => VIEW_DURATION[VIEWS[i]],
    active: () => onScreen(stageRef.current),
    resumeAfter: 20000,
    onProgress: (p) => stageRef.current?.style.setProperty("--vp", p.toFixed(3)),
  });
  const showView = useCallback(
    (view: HeroView) => pickViewIndex(VIEWS.indexOf(view)),
    [pickViewIndex],
  );

  return (
    <div className="es" ref={rootRef}>
      <a className="ann" href={CHANGELOG_URL}>
        <span className="annt">NOWOŚĆ:</span>
        <b>Wyniki, cele i ranking w Agencji</b>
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
      <Hero view={VIEWS[viewIndex]} onShowView={showView} stageRef={stageRef} />
      <ProductStrip />
      <ToolsThread />
      <Features />
      <Team sceneRef={sceneRef} />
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
