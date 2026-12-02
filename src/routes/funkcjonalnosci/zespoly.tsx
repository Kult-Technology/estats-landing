import { createFileRoute } from "@tanstack/react-router";

import { FAQ } from "../../components/feature/faq";
import { TeamsPage } from "../../components/feature/zespoly";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/mind-maps: "Mind Mapping Software | Map Your Ideas with ClickUp")
export const Route = createFileRoute("/funkcjonalnosci/zespoly")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/zespoly",
      title: "Zarządzanie zespołem flipów | Zespoły w Estats",
      description:
        "Zbierz ludzi w zespoły i dodawaj je do flipów, zadań i dokumentów naraz. Każdy członek zespołu dostaje powiadomienie o swojej pracy.",
      crumb: "Zespoły",
      stylesheet: pageCss,
      faq: FAQ.zespoly,
    }),
  component: TeamsPage,
});
