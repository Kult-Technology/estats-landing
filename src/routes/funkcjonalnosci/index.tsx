import { createFileRoute } from "@tanstack/react-router";

import { AllFeaturesPage } from "../../components/feature/wszystkie";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// ClickUp's All features page (clickup.com/features: "ClickUp Product Features"). An open feature rides
// in the address, as ClickUp's ?feature= does, so a link opens its sheet; the canonical stays /funkcjonalnosci.
// The page was /funkcje until 2026-12-01 (vite.config.ts sends the old addresses here); a link from then still
// names the feature as ?funkcja= and opens it too.
export const Route = createFileRoute("/funkcjonalnosci/")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  validateSearch: (search: Record<string, unknown>): { funkcjonalnosc?: string } => {
    const key = search.funkcjonalnosc ?? search.funkcja;
    return typeof key === "string" ? { funkcjonalnosc: key } : {};
  },
  head: () =>
    pageHead({
      path: "/funkcjonalnosci",
      title: "Funkcjonalności Estats | Aplikacja do flipów nieruchomości",
      description:
        "Zobacz wszystkie funkcjonalności Estats dla flipów, biur nieruchomości i inwestorów. Każda ma krótki opis.",
      crumb: "Funkcjonalności",
      stylesheet: pageCss,
    }),
  component: AllFeaturesPage,
});
