import { HELP_URL } from "./site";

// The help centre's search for the 404 page (components/not-found.tsx): Pagefind's index of
// help.estats.pl, served from this site's own address (routes/api/help-search.$.ts) and searched in the
// browser, as the help centre searches it.
const BASE = "/api/help-search/";

type PagefindHit = { url: string; meta: { title?: string } };
type PagefindResult = { id: string; score: number; data: () => Promise<PagefindHit> };
type Pagefind = {
  options: (options: Record<string, unknown>) => Promise<void>;
  init: () => Promise<void>;
  search: (term: string) => Promise<{ results: PagefindResult[] }>;
};

export type HelpHit = { url: string; title: string; section: string };

// As many answers as ClickUp's 404 lists
const SHOWN = 5;

// The help centre's sections by their address, named as its own menu names them (estats-help
// src/categories.ts); a section added there later reads "Artykuł" here until it is named
const SECTIONS: Record<string, string> = {
  "pierwsze-kroki": "Pierwsze kroki",
  "pierwsze-kroki-w-roli": "Pierwsze kroki w roli",
  nawigacja: "Poruszanie się po Estats",
  "role-i-uprawnienia": "Role i uprawnienia",
  flipy: "Flipy",
  remont: "Remont",
  koszty: "Koszty i zysk",
  finansowanie: "Finansowanie",
  portfel: "Estats Inwestor",
  konto: "Konto i bezpieczeństwo",
};

// The words of a question that say nothing of its subject
const QUESTION_WORDS = new Set(
  "jak czy co gdzie kiedy ktory ktora ktore moge mozna sie do w we z ze i a na o od po za dla to jest mam moj moja moje".split(
    " ",
  ),
);

// Lower case without Polish marks, ł included, so "Budżet" and "budzet" are one word
const fold = (text: string) =>
  text.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[̀-ͯ]/g, "");

const wordsOf = (text: string) => fold(text).split(/[^a-z0-9]+/);

// A word without its last letter stands for its other forms: "flipa" finds "flipy", "dodać" "dodawanie"
const stem = (word: string) => word.slice(0, Math.max(4, word.length - 1));

let loading: Promise<Pagefind> | undefined;

// Pagefind's script is fetched and run from a blob: the dev server keeps every request for a script to
// itself, so an import of the address would never reach the route. Search runs on the page rather than
// in Pagefind's worker, which could start only from a .js address; the index is small.
function load(): Promise<Pagefind> {
  loading ??= (async () => {
    const response = await fetch(`${BASE}pagefind`);
    if (!response.ok) throw new Error(`Help search unavailable: ${response.status}`);
    const script = URL.createObjectURL(
      new Blob([await response.text()], { type: "text/javascript" }),
    );
    const pagefind = (await import(/* @vite-ignore */ script)) as Pagefind;
    URL.revokeObjectURL(script);
    await pagefind.options({ basePath: BASE, noWorker: true });
    await pagefind.init();
    return pagefind;
  })().catch((error: unknown) => {
    loading = undefined;
    throw error;
  });
  return loading;
}

// Loads the index ahead, once the reader is in the field, so the first answer is not kept waiting
export function prepareHelpSearch() {
  load().catch(() => {});
}

// ClickUp answers a question rather than matching words: here the question's own words are searched all
// together and each on its own, and the articles whose titles carry them come first. Throws when the
// index cannot be reached.
export async function searchHelp(question: string): Promise<HelpHit[]> {
  const words = wordsOf(question).filter((word) => word.length > 1 && !QUESTION_WORDS.has(word));
  if (!words.length) return [];

  const pagefind = await load();
  const terms = [words.join(" "), ...(words.length > 1 ? words : [])];
  const [together, ...alone] = await Promise.all(terms.map((term) => pagefind.search(term)));

  const pool = new Map<string, { result: PagefindResult; together: number; score: number }>();
  for (const result of together.results.slice(0, 10)) {
    pool.set(result.id, { result, together: 1, score: result.score });
  }
  for (const { results } of alone) {
    for (const result of results.slice(0, 8)) {
      const held = pool.get(result.id);
      if (held) held.score = Math.max(held.score, result.score);
      else pool.set(result.id, { result, together: 0, score: result.score });
    }
  }

  const ranked = await Promise.all(
    [...pool.values()].map(async ({ result, together, score }) => {
      const hit = await result.data();
      const title = hit.meta.title ?? "";
      const titleWords = wordsOf(title);
      const inTitle = words.filter((word) =>
        titleWords.some((titleWord) => titleWord.startsWith(stem(word))),
      ).length;
      return { hit, title, inTitle, together, score };
    }),
  );
  // Articles that name the subject or answer the whole question; the rest only when nothing else does
  const relevant = ranked.filter((item) => item.inTitle || item.together);
  return (relevant.length ? relevant : ranked)
    .sort((a, b) => b.inTitle - a.inTitle || b.together - a.together || b.score - a.score)
    .slice(0, SHOWN)
    .map(({ hit, title }) => {
      const url = new URL(hit.url, HELP_URL);
      const section = url.pathname.split("/").filter(Boolean)[0] ?? "";
      return {
        url: url.href,
        title: title || url.pathname,
        section: SECTIONS[section] ?? "Artykuł",
      };
    });
}
