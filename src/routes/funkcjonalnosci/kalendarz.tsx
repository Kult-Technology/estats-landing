import { createFileRoute } from "@tanstack/react-router";

import { FAQ } from "../../components/feature/faq";
import { CalendarPage } from "../../components/feature/kalendarz";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/calendar: "ClickUp Calendar: Schedule your meetings and your work-automatically")
export const Route = createFileRoute("/funkcjonalnosci/kalendarz")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/kalendarz",
      title: "Estats Kalendarz: wszystkie terminy flipów i sprzedaży",
      description:
        "Planuj prezentacje, spotkania i akty notarialne obok terminów zadań. Inwestor widzi w kalendarzu swoje wpłaty i wypłaty.",
      crumb: "Kalendarz",
      stylesheet: pageCss,
      faq: FAQ.kalendarz,
    }),
  component: CalendarPage,
});
