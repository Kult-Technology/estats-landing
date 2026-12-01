import { Link } from "@tanstack/react-router";
import { useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";

import { prepareHelpSearch, searchHelp, type HelpHit } from "../lib/help-search";
import { CONTACT_URL, HELP_URL } from "../lib/site";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

// Questions the help centre answers, shown in turn in the empty search field as ClickUp shows its own
// examples. The field's stylesheet dims it once every three seconds and each round swaps the question.
const ASKS = [
  "Jak dodać nowego flipa?",
  "Jak Estats liczy zysk i ROI?",
  "Jak pobrać faktury z KSeF?",
  "Jak zaprosić inwestora do flipa?",
  "Jak zaplanować budżet remontu?",
];

// Without script the form still answers: the help centre's own results page reads its search from ?q=
const HELP_SEARCH_URL = `${HELP_URL}/szukaj/`;

type Page = "/" | "/flipy" | "/inwestor" | "/agencja" | "/cennik" | "/waitlista";
type Card = { label: string; title: string; action: string } & ({ to: Page } | { href: string });

// ClickUp's eight cards under "In the meantime", as the pages Estats has: home, the three products, help,
// contact, pricing and the waiting list
const CARDS: Card[] = [
  { label: "Wszystko o Estats", title: "Strona główna", action: "Wróć na start", to: "/" },
  { label: "Dla flipperów", title: "Flipy", action: "Poznaj Flipy", to: "/flipy" },
  { label: "Dla inwestorów", title: "Inwestor", action: "Poznaj Inwestora", to: "/inwestor" },
  {
    label: "Dla biur nieruchomości",
    title: "Agencja",
    action: "Poznaj Agencję",
    to: "/agencja",
  },
  {
    label: "Instrukcje krok po kroku",
    title: "Centrum pomocy",
    action: "Przejdź do pomocy",
    href: HELP_URL,
  },
  { label: "Napisz do nas", title: "Kontakt", action: "Zadaj pytanie", href: CONTACT_URL },
  { label: "Zobacz plany", title: "Cennik", action: "Porównaj plany", to: "/cennik" },
  {
    label: "Trwają zamknięte testy",
    title: "Lista oczekujących",
    action: "Dołącz do waitlisty",
    to: "/waitlista",
  },
];

type Answer =
  { state: "idle" } | { state: "hits"; hits: HelpHit[] } | { state: "none" } | { state: "down" };

// ClickUp's search box: a question is answered under the box by up to five help articles, each sliding
// in a moment after the one above. An empty box goes nowhere.
function HelpSearch() {
  const [ask, setAsk] = useState(0);
  const [answer, setAnswer] = useState<Answer>({ state: "idle" });
  const [busy, setBusy] = useState(false);
  // Each question asked: its answers are drawn afresh, and an answer to an older one arriving late is dropped
  const [round, setRound] = useState(0);
  const asked = useRef(0);
  const field = useRef<HTMLInputElement>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const question = field.current?.value.trim() ?? "";
    if (!question) {
      field.current?.focus();
      return;
    }
    const mine = ++asked.current;
    setBusy(true);
    let next: Answer;
    try {
      const hits = await searchHelp(question);
      next = hits.length ? { state: "hits", hits } : { state: "none" };
    } catch {
      next = { state: "down" };
    }
    if (mine !== asked.current) return;
    setAnswer(next);
    setRound(mine);
    setBusy(false);
  };

  return (
    <form
      className="nf-form"
      action={HELP_SEARCH_URL}
      method="get"
      role="search"
      onSubmit={onSubmit}
    >
      <div className="nf-row">
        <input
          ref={field}
          className="nf-in"
          type="text"
          name="q"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder={ASKS[ask]}
          aria-label="Szukaj w centrum pomocy"
          onFocus={prepareHelpSearch}
          onAnimationIteration={() => setAsk((i) => (i + 1) % ASKS.length)}
        />
        <button className="nf-btn" type="submit">
          <span className="nf-bt">Znajdź odpowiedź</span>
          <span className="nf-rb" aria-hidden="true">
            <span className="nf-rg" />
          </span>
        </button>
      </div>
      <p className="nf-note">Zobaczysz instrukcje krok po kroku z centrum pomocy. Bez logowania.</p>
      <div className="nf-res" aria-live="polite" aria-busy={busy}>
        {answer.state === "hits" && (
          <ul className="nf-hits" key={round}>
            {answer.hits.map((hit, i) => (
              <li key={hit.url} style={{ "--d": `${i * 0.03}s` } as CSSProperties}>
                <a className="nf-hit" href={hit.url}>
                  <span className="nf-hm">
                    <span className="nf-hs">{hit.section}</span>
                    <span className="nf-hh">{hit.title}</span>
                  </span>
                  <svg
                    className="nf-ha"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      d="M7.5 15l5-5-5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        )}
        {(answer.state === "none" || answer.state === "down") && (
          <div className="nf-none" key={round}>
            <p className="nf-nt">
              {answer.state === "none"
                ? "Brak dokładnych wyników"
                : "Wyszukiwarka jest chwilowo niedostępna"}
            </p>
            <p className="nf-nx">
              {answer.state === "none"
                ? "Opisz sprawę innymi słowami albo przejrzyj całe centrum pomocy."
                : "Odpowiedzi znajdziesz w centrum pomocy. Możesz też napisać do nas."}
            </p>
            <div className="nf-nb">
              <a className="btn btn-sm" href={HELP_URL}>
                Przejdź do centrum pomocy
              </a>
              <a className="btn btn-sm btn-g" href={CONTACT_URL}>
                Napisz do nas
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

function CardLink({ card }: { card: Card }) {
  const inside: ReactNode = (
    <>
      <span className="nf-top">
        <span className="nf-eb">{card.label}</span>
        <span className="nf-t">{card.title}</span>
      </span>
      <span className="nf-pill">{card.action}</span>
    </>
  );
  return "to" in card ? (
    <Link className="nf-card" to={card.to}>
      {inside}
    </Link>
  ) : (
    <a className="nf-card" href={card.href}>
      {inside}
    </a>
  );
}

// The page for an address no route answers, built on ClickUp's own 404 (clickup.com/xd): a search of
// the help centre first, then the pages people most likely meant. It sits in the root route, which keeps
// it out of search and answers with status 404, and brings its stylesheet in only when it is shown.
export function NotFoundPage() {
  return (
    <div className="es nf">
      <SiteNav />
      <main>
        <section className="nf-hero">
          <div className="nf-hw">
            <h1 className="nf-h">
              Tej strony nie ma.
              <br />
              Znajdźmy właściwą.
            </h1>
            <p className="nf-sub">
              Opisz sprawę w kilku słowach. Pokażemy pasujące instrukcje z centrum pomocy.
            </p>
          </div>
          <HelpSearch />
        </section>
        <section className="nf-more" aria-labelledby="nf-more-h">
          <h2 className="nf-h2" id="nf-more-h">
            Albo zacznij tutaj
          </h2>
          <p className="nf-lead">Może szukasz jednej z tych stron:</p>
          <ul className="nf-grid">
            {CARDS.map((card) => (
              <li key={card.title}>
                <CardLink card={card} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
