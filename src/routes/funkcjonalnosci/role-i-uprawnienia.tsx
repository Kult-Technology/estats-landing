import { createFileRoute } from "@tanstack/react-router";

import { FAQ } from "../../components/feature/faq";
import { RolesPage } from "../../components/feature/role";
import { pageHead } from "../../lib/seo";
import { stylesheetReady } from "../../lib/stylesheet";
import pageCss from "../../styles/pages/funkcjonalnosci.css?url";

// The title and the description are worded as the ClickUp page's this one is built on
// (clickup.com/features/views: "ClickUp - View your work, your way.")
export const Route = createFileRoute("/funkcjonalnosci/role-i-uprawnienia")({
  // The page waits for its stylesheet before it is drawn (lib/stylesheet.ts)
  loader: () => stylesheetReady(pageCss),
  head: () =>
    pageHead({
      path: "/funkcjonalnosci/role-i-uprawnienia",
      title: "Estats - Role i uprawnienia na Twoich zasadach.",
      description:
        "Nadaj każdej osobie rolę i zdecyduj, co widzi w przestrzeni. Ceny, zysk i koszty pokażesz tylko tym, którzy ich potrzebują.",
      crumb: "Role i uprawnienia",
      stylesheet: pageCss,
      faq: FAQ.role,
    }),
  component: RolesPage,
});
