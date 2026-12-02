import { createFileRoute } from "@tanstack/react-router";

import { FinancingPage } from "../../components/feature/finansowanie";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/sync-up: "ClickUp SyncUps: One-Click Calls with AI Summaries & Action Items")
export const Route = createFileRoute("/funkcjonalnosci/finansowanie")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/finansowanie",
      title: "Estats Finansowanie: kapitał, odsetki i podział zysku flipa",
      description:
        "Zastąp Excela z rozliczeniami inwestorów Finansowaniem wbudowanym w Estats. Zapisuj wpłaty, licz odsetki co do dnia i dziel zysk w jednym miejscu.",
      crumb: "Finansowanie",
      stylesheet: pageCss,
      faq: FAQ.finansowanie,
    }),
  component: FinancingPage,
});
