import { createFileRoute } from "@tanstack/react-router";

import { HELP_URL } from "../../lib/site";

// The help centre's search index (Pagefind), served from this site's own address for the 404 page's search
// (lib/help-search.ts): the help centre sends no CORS headers, so a page on estats.pl could not load it
// from there.
const UPSTREAM = `${HELP_URL}/pagefind/`;

// Pagefind's script is asked for without its .js: the dev server answers every .js address itself
const SCRIPT = "pagefind";

// Pagefind's own file names: pagefind-entry.json, wasm.pl.pagefind, index/pl_….pf_index and the like.
// Nothing else is asked for, and no name can climb out of the folder.
const FILE = /^(?:(?:index|fragment|filter)\/)?[\w-]+(?:\.[\w-]+)+$/;

// These carry a hash of their content in the name, so they never change; the rest are rewritten under the
// same name by every release of the help centre
const HASHED = /\.pf_(?:index|fragment|filter|meta)$/;
const CACHE_HASHED = "public, max-age=31536000, immutable";
const CACHE_NAMED = "public, max-age=60, s-maxage=300, stale-while-revalidate=3600";

const missing = (status = 404) =>
  new Response(null, { status, headers: { "x-robots-tag": "noindex" } });

export const Route = createFileRoute("/api/help-search/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const asked = params._splat ?? "";
        const file = asked === SCRIPT ? `${SCRIPT}.js` : asked;
        if (!FILE.test(file)) return missing();

        let upstream: Response;
        try {
          upstream = await fetch(UPSTREAM + file);
        } catch {
          return missing(502);
        }
        if (!upstream.ok) return missing(upstream.status === 404 ? 404 : 502);

        return new Response(await upstream.arrayBuffer(), {
          headers: {
            "content-type": upstream.headers.get("content-type") ?? "application/octet-stream",
            "cache-control": HASHED.test(file) ? CACHE_HASHED : CACHE_NAMED,
            "x-robots-tag": "noindex",
          },
        });
      },
    },
  },
});
