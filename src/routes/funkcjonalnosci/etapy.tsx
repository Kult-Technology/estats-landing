import { createFileRoute } from "@tanstack/react-router";

import { StagesPage } from "../../components/feature/etapy";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/inbox: "Inbox in ClickUp")
export const Route = createFileRoute("/funkcjonalnosci/etapy")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/etapy",
      title: "Etapy remontu flipa w Estats",
      description:
        "Zaplanuj remont flipa etap po etapie w jednym miejscu, a potem odhaczaj podetapy i pilnuj terminów. Postęp remontu liczy się sam.",
      crumb: "Etapy",
      stylesheet: pageCss,
      faq: FAQ.etapy,
    }),
  component: StagesPage,
});
