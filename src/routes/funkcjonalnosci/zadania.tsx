import { createFileRoute } from "@tanstack/react-router";

import { TasksPage } from "../../components/feature/zadania";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/tasks: "Managing Tasks with ClickUp")
export const Route = createFileRoute("/funkcjonalnosci/zadania")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/zadania",
      title: "Zarządzanie zadaniami flipa w Estats",
      description:
        "Trzymaj wszystkie zadania flipa w jednym miejscu. Żadne nie jest za małe ani za duże. Rozmawiaj z zespołem w komentarzach i przydzielaj osoby z terminem.",
      crumb: "Zadania",
      stylesheet: pageCss,
      faq: FAQ.zadania,
    }),
  component: TasksPage,
});
