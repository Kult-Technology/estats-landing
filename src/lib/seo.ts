// Single source of truth for SEO/canonical URLs. Change SITE_URL here if the
// production domain changes — every meta tag, canonical, OG/Twitter image and
// structured-data reference is derived from it.

import { COMPANY } from "./company";
import { FACEBOOK_URL, INSTAGRAM_URL } from "./site";

export const SITE_URL = "https://estats.pl";
export const SITE_NAME = "Estats";
// The site's other names for Google's site name, most wanted first: the Instagram name (estats_app),
// then the domain, which Google wants in lower case and last
export const SITE_ALTERNATE_NAMES = ["Estats App", "estats.pl"];

// Social share image: the brand's share card (public/og-image.jpg) laid out on ClickUp's - the logo
// and the headline on the left, the app drawn in perspective on the right. Twice 1200x630, as
// ClickUp's, so it stays sharp on dense screens; the brand page (/marka) shows the same card.
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_TYPE = "image/jpeg";
export const OG_IMAGE_WIDTH = "2400";
export const OG_IMAGE_HEIGHT = "1260";
export const OG_IMAGE_ALT = "Estats - cały biznes nieruchomości w jednym miejscu";

// Every indexable page: followed, and its snippet, image and video previews as large as a search
// engine likes (Google shows the large image preview in Discover only when allowed)
export const ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
// A page that has no business in search results, its links still followed
export const ROBOTS_NOINDEX = "noindex, follow";

// Titles follow ClickUp's, the name first and its short description after it: "Estats | Regulamin",
// "Estats Flipy | Aplikacja dla flipperów nieruchomości". On a product page the part after the bar is the phrase
// people search for ("aplikacja dla flipperów nieruchomości", "aplikacja dla biur nieruchomości"). No trademark sign. A feature page (/funkcjonalnosci/*) words
// its title and description as the ClickUp feature page it is built on does: "Inbox in ClickUp" is
// "Etapy w Estats", and the description speaks to the reader in the imperative.
type PageHead = {
  // The page's path, e.g. "/flipy" - its canonical address and og:url
  path: string;
  title: string;
  description: string;
  // The page's name in the breadcrumb search engines show instead of its address ("Estats › Cennik")
  crumb?: string;
  // The page's own stylesheet (a `?url` import from src/styles/pages); the global one comes from the root
  stylesheet?: string;
  // The questions the page answers, word for word as it shows them (ClickUp marks its FAQ up the same way)
  faq?: { q: string; a: string }[];
};

const pageUrl = (path: string) => `${SITE_URL}${path}`;

// A JSON-LD block for a route's head().scripts
export const jsonLd = (data: Record<string, unknown>) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", ...data }),
});

// The organisation behind the site, named in every graph by this id
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: COMPANY.name,
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/favicon-512x512.png`,
    width: 512,
    height: 512,
  },
  email: COMPANY.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    postalCode: COMPANY.postcode,
    addressLocality: COMPANY.city,
    addressCountry: "PL",
  },
  taxID: COMPANY.nip,
  sameAs: [FACEBOOK_URL, INSTAGRAM_URL],
};

// The head every page of the site shares: title, description, canonical address, the social cards'
// texts and the page's breadcrumb. The root route supplies the rest (share image, site name, locale,
// robots), which these override by name.
export function pageHead({ path, title, description, crumb, stylesheet, faq }: PageHead) {
  const url = pageUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(stylesheet ? [{ rel: "stylesheet", href: stylesheet }] : []),
    ],
    scripts: [
      ...(crumb
        ? [
            jsonLd({
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: crumb, item: url },
              ],
            }),
          ]
        : []),
      ...(faq?.length
        ? [
            jsonLd({
              "@type": "FAQPage",
              mainEntity: faq.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            }),
          ]
        : []),
    ],
  };
}
