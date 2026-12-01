import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { SITE_URL } from "./seo";

// The site's two faces, as every Estats e-mail loads them (estats
// backend/app/templates/emails/_fonts.html): the files in public/fonts, which answer any origin. A
// client loading a message's fonts draws them (Apple Mail, iOS Mail); Gmail drops the block and draws
// its own Google Sans, next in each stack. A sent mail asks for these files for good, so they keep
// their names.
const FACES = [
  ["Plus Jakarta Sans", "plus-jakarta-sans", "200 800"],
  ["Inter", "inter", "100 900"],
] as const;
const SUBSETS = [
  [
    "latin",
    "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329," +
      "U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
  ],
  [
    "latin-ext",
    "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F," +
      "U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
  ],
] as const;
const FONTS = FACES.flatMap(([family, file, weights]) =>
  SUBSETS.map(
    ([subset, range]) =>
      `@font-face{font-family:'${family}';src:url(${SITE_URL}/fonts/${file}-${subset}.woff2) ` +
      `format('woff2');font-weight:${weights};font-style:normal;font-display:swap;` +
      `unicode-range:${range}}`,
  ),
).join("");

// Conditional comments React cannot write: Outlook on Windows reads no web font and is held to
// Arial, any other client is handed the faces in a block of their own
const HEAD =
  "<!--[if mso]><style>table,td,div,p,a,span{font-family:Arial,Helvetica,sans-serif !important}" +
  `</style><![endif]--><!--[if !mso]><!--><style>${FONTS}</style><!--<![endif]-->`;

// A mail the site sends, finished: rendered here rather than by Resend, because React 19 puts a
// <link rel="preload"> in the head for every picture it draws and no mail client wants them. They are taken
// out, the faces put in, and the page gets its doctype.
export function renderEmail(mail: ReactElement): string {
  const markup = renderToStaticMarkup(mail)
    .replace(/<link rel="preload" as="image"[^>]*>/g, "")
    .replace("</head>", `${HEAD}</head>`);
  return `<!DOCTYPE html>${markup}`;
}
