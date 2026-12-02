import { createFileRoute } from "@tanstack/react-router";

import { InvoicesPage } from "../../components/feature/faktury";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/sheets: "ClickUp Sheets: Spreadsheets Alongside Your Work | ClickUp")
export const Route = createFileRoute("/funkcjonalnosci/faktury")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/faktury",
      title: "Estats Faktury: faktury z KSeF obok Twoich flipów | Estats",
      description:
        "Pobieraj faktury z KSeF, przyjmuj propozycje kosztów i pilnuj płatności w tabeli tuż obok flipów, kosztów i budżetu w Estats.",
      crumb: "Faktury",
      stylesheet: pageCss,
      faq: FAQ.faktury,
    }),
  component: InvoicesPage,
});
