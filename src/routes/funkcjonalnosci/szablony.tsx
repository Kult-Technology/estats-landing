import { createFileRoute } from "@tanstack/react-router";

import { TemplatesPage } from "../../components/feature/szablony";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/whiteboards: "Online Whiteboard Software | ClickUp Whiteboards")
export const Route = createFileRoute("/funkcjonalnosci/szablony")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/szablony",
      title: "Szablony remontu i budżetu flipa | Estats Szablony",
      description:
        "Estats Szablony łączą etapy remontu i kategorie budżetu z Twoimi flipami. Zaplanuj raz i wczytuj plan w każdym kolejnym flipie.",
      crumb: "Szablony",
      stylesheet: pageCss,
      faq: FAQ.szablony,
    }),
  component: TemplatesPage,
});
