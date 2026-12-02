import { createFileRoute } from "@tanstack/react-router";

import { CostsPage } from "../../components/feature/koszty";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/views: "ClickUp - View your work, your way.")
export const Route = createFileRoute("/funkcjonalnosci/koszty-i-budzet")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/koszty-i-budzet",
      title: "Estats - Koszty i budżet flipa po Twojemu.",
      description:
        "Przeglądaj koszty i budżet flipa w widoku wygodnym dla Ciebie: lista, tabela albo budżet. Faktury z KSeF trafiają do kosztów bez przepisywania.",
      crumb: "Koszty i budżet",
      stylesheet: pageCss,
      faq: FAQ.koszty,
    }),
  component: CostsPage,
});
