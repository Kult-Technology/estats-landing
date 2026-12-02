import { createFileRoute } from "@tanstack/react-router";

import { CrewsPage } from "../../components/feature/ekipy";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/notepad: "ClickUp Notepad: Free Notes, Checklists, & Task Conversion")
export const Route = createFileRoute("/funkcjonalnosci/ekipy")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/ekipy",
      title: "Estats Ekipy: baza firm remontowych, branże i terminarz",
      description:
        "Zbierz firmy remontowe w jednym miejscu. Zapisz branże i kontakt, dodaj ekipę do etapu i sprawdź w Terminarzu, kto jest wolny.",
      crumb: "Ekipy",
      stylesheet: pageCss,
      faq: FAQ.ekipy,
    }),
  component: CrewsPage,
});
