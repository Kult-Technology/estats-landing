import { createFileRoute } from "@tanstack/react-router";

import { UpdatesPage } from "../../components/feature/aktualnosci";
import { FAQ } from "../../components/feature/faq";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/forms: "Online Form Builder with Task Routing and AI | ClickUp")
export const Route = createFileRoute("/funkcjonalnosci/aktualnosci")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/aktualnosci",
      title: "Dziennik remontu ze zdjęciami | Aktualności w Estats",
      description:
        "Pisz krótkie posty z remontu i dołączaj zdjęcia. Przypinaj je do etapów, a inwestor zobaczy postęp prac bez dzwonienia.",
      crumb: "Aktualności",
      stylesheet: pageCss,
      faq: FAQ.aktualnosci,
    }),
  component: UpdatesPage,
});
