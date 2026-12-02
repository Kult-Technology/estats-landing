import { createFileRoute } from "@tanstack/react-router";

import { SalesPage } from "../../components/feature/sprzedaz";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/project-time-tracking: "Time Tracking Software | ClickUp")
export const Route = createFileRoute("/funkcjonalnosci/sprzedaz")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/sprzedaz",
      title: "Sprzedaż flipa od wyceny do aktu | Estats",
      description:
        "Porównuj scenariusze ceny, zapisuj rezerwację i akt, wyliczaj wypłaty dla siebie i inwestorów. Wszystko w Estats. Bez osobnego Excela.",
      crumb: "Sprzedaż",
      stylesheet: pageCss,
      faq: FAQ.sprzedaz,
    }),
  component: SalesPage,
});
