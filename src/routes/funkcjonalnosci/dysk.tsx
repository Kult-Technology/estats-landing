import { createFileRoute } from "@tanstack/react-router";

import { DiskPage } from "../../components/feature/dysk";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/docs: "Docs in ClickUp | ClickUp")
export const Route = createFileRoute("/funkcjonalnosci/dysk")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/dysk",
      title: "Dokumenty flipa w Dysku Estats | Estats",
      description:
        "Dodawaj i udostępniaj dokumenty prosto przy flipach i inwestycjach. Umowy, protokoły i rysunki są tam, gdzie toczy się praca.",
      crumb: "Dysk",
      stylesheet: pageCss,
      faq: FAQ.dysk,
    }),
  component: DiskPage,
});
