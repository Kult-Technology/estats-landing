import { createFileRoute } from "@tanstack/react-router";

import { AllFeaturesPage } from "../../components/feature/wszystkie";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcje.css?url";

// ClickUp's All features page (clickup.com/features: "ClickUp Product Features"). An open feature rides
// in the address, as ClickUp's ?feature= does, so a link opens its sheet; the canonical stays /funkcje.
export const Route = createFileRoute("/funkcje/")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  validateSearch: (search: Record<string, unknown>): { funkcja?: string } =>
    typeof search.funkcja === "string" ? { funkcja: search.funkcja } : {},
  head: () =>
    pageHead({
      path: "/funkcje",
      title: "Funkcje Estats | Wszystkie funkcje aplikacji do flipów",
      description:
        "Zobacz wszystkie funkcje Estats dla flipów, biur nieruchomości i inwestorów. Każda ma krótki opis.",
      crumb: "Funkcje",
      stylesheet: pageCss,
    }),
  component: AllFeaturesPage,
});
