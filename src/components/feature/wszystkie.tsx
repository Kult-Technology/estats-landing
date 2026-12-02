import { useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { CONTACT_URL, FEEDBACK_URL, HELP_URL } from "../../lib/site";
import { flag } from "../../lib/ui";
import { AREAS, type Category, type Feature, type Tone } from "./catalog";
import { tie } from "./data";
import { Page, Start } from "./kit";
import { Ic } from "./ui";

// ClickUp's All features page (clickup.com/features, its styles read 2026-11-30): a hero holding the map of
// every category in five columns of cards, a search across the foot of it, then one row per category -
// its name, count and words kept in view on the left of a rail, its features as cards on the right. A card
// opens the feature in a sheet, with the category's other features under it. Search narrows the map and
// the rows to what matches, and the cards rise again. ClickUp's Feed tab, plan badges and AI builder have
// nothing true to stand for here: the builder's chip asks for an idea on the board instead.

// The app's own hues (variables.scss: the stage palette, success and warning) as ink and a pastel under it
const TONES: Record<Tone, [string, string]> = {
  blue: ["#0070f3", "rgba(0,112,243,.1)"],
  teal: ["#0f766e", "rgba(15,118,110,.1)"],
  violet: ["#7c3aed", "rgba(124,58,237,.1)"],
  amber: ["#b45309", "rgba(180,83,9,.1)"],
  rose: ["#be123c", "rgba(190,18,60,.09)"],
  green: ["#16a34a", "rgba(22,163,74,.1)"],
};
const tone = (t: Tone, i?: number) =>
  ({
    "--a": TONES[t][0],
    "--as": TONES[t][1],
    ...(i === undefined ? {} : { "--i": i }),
  }) as CSSProperties;

// 1 funkcjonalność, 2 funkcjonalności, 5 funkcjonalności, 22 funkcjonalności
const plural = (n: number, [one, few, many]: [string, string, string]) => {
  if (n === 1) return `${n} ${one}`;
  const d = n % 10;
  const t = n % 100;
  return `${n} ${d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many}`;
};
const features = (n: number) => plural(n, ["funkcjonalność", "funkcjonalności", "funkcjonalności"]);
const categories = (n: number) => plural(n, ["kategoria", "kategorie", "kategorii"]);

// A search ignores case and Polish marks: "zrodla" finds "Źródła"
const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");

// A feature's address in the sheet's link: its category and its name, e.g. "zadania.podzadania"
const slug = (s: string) =>
  fold(s)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const keyOf = (c: Category, f: Feature) => `${c.id}.${slug(f.name)}`;

const ALL = AREAS.flatMap((a) => a.categories);
const TOTAL = ALL.reduce((n, c) => n + c.features.length, 0);
const AREA_OF = new Map(AREAS.flatMap((a) => a.categories.map((c) => [c.id, a.name] as const)));

function find(key: string | undefined) {
  if (!key) return null;
  for (const c of ALL) {
    const i = c.features.findIndex((f) => keyOf(c, f) === key);
    if (i >= 0) return { c, i };
  }
  return null;
}

// What a search keeps: a category whose name matches keeps all its features, otherwise the features
// whose name, words or place match
function match(words: string) {
  return ALL.map((c) => {
    if (!words) return { c, shown: c.features };
    if (fold(c.name).includes(words)) return { c, shown: c.features };
    return {
      c,
      shown: c.features.filter((f) =>
        [f.name, f.text, f.where].some((s) => fold(s).includes(words)),
      ),
    };
  }).filter((r) => r.shown.length > 0);
}

// ---------- the hero: the words, the map and the search ----------

function Directory({ counts }: { counts: Record<string, number> | null }) {
  const [open, setOpen] = useState(-1);
  const areas = AREAS.map((area) => ({
    area,
    cats: area.categories.filter((c) => !counts || counts[c.id]),
  })).filter((a) => a.cats.length > 0);
  if (!areas.length) return null;
  return (
    <nav className="fa-map" aria-label="Kategorie funkcjonalności">
      {areas.map(({ area, cats }, i) => (
        <div
          key={area.name}
          className="fa-area"
          data-on={flag(open === i || counts !== null)}
          style={{ "--i": i } as CSSProperties}
        >
          <p className="fa-area-n">{area.name}</p>
          {/* a phone folds each card to its name, as ClickUp's does */}
          <button
            type="button"
            className="fa-area-t"
            aria-expanded={open === i || counts !== null}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span>
              <b>{area.name}</b>
              <small>{categories(cats.length)}</small>
            </span>
            <Ic n="chevron-right" s={16} />
          </button>
          <div className="fa-area-l">
            {cats.map((c) => {
              const n = counts ? counts[c.id] : c.features.length;
              return (
                <a key={c.id} className="fa-link" href={`#${c.id}`} style={tone(c.tone)}>
                  <span className="fa-ic">
                    <Ic n={c.icon} s={15} />
                  </span>
                  <span className="fa-link-n">{c.name}</span>
                  <span className="fa-link-c">
                    {n}
                    <span className="ft-sr"> {features(n).split(" ")[1]}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function Search({ q, setQ }: { q: string; setQ: (q: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  // "/" anywhere outside a field jumps to the search, as on ClickUp's page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key !== "/" || t?.closest("input,textarea,[contenteditable='true']")) return;
      e.preventDefault();
      ref.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <search className="fa-search">
      <Ic n="search" s={18} />
      <input
        ref={ref}
        type="search"
        value={q}
        placeholder="Szukaj funkcjonalności"
        aria-label="Szukaj funkcjonalności"
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setQ("");
        }}
      />
      {q ? (
        <button
          type="button"
          className="fa-search-x"
          aria-label="Wyczyść"
          onClick={() => {
            setQ("");
            ref.current?.focus();
          }}
        >
          <Ic n="x" s={14} />
        </button>
      ) : (
        <kbd>/</kbd>
      )}
    </search>
  );
}

// ---------- the rows ----------

// A grid's cards rise one after another the first time it comes into view
function Grid({
  c,
  shown,
  onOpen,
}: {
  c: Category;
  shown: Feature[];
  onOpen: (c: Category, i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // a grid already on screen when it appears (after a search) rises at once
    const box = el.getBoundingClientRect();
    if (typeof IntersectionObserver === "undefined" || (box.top < innerHeight && box.bottom > 0)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="fa-grid" data-inview={flag(seen)}>
      {shown.map((f, i) => (
        <button
          key={f.name}
          type="button"
          className="fa-card"
          aria-haspopup="dialog"
          style={{ "--i": i } as CSSProperties}
          onClick={() => onOpen(c, c.features.indexOf(f))}
        >
          <span className="fa-tile">
            <Ic n={f.icon} s={22} />
          </span>
          <span className="fa-meta">{f.where}</span>
          <span className="fa-name">{tie(f.name)}</span>
          <span className="fa-desc">{tie(f.text)}</span>
          <span className="fa-foot" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function Row({
  c,
  shown,
  query,
  onOpen,
}: {
  c: Category;
  shown: Feature[];
  query: string;
  onOpen: (c: Category, i: number) => void;
}) {
  return (
    <section className="fa-row" id={c.id} aria-labelledby={`${c.id}-t`} style={tone(c.tone)}>
      <div className="fa-side">
        <div className="fa-side-s">
          <span className="fa-tile">
            <Ic n={c.icon} s={22} />
          </span>
          <h2 id={`${c.id}-t`}>{c.name}</h2>
          <span className="fa-side-c">{features(shown.length)}</span>
        </div>
        <p className="fa-side-d">{tie(c.text)}</p>
      </div>
      {/* a new search draws the grid afresh, so its cards rise again */}
      <Grid key={query} c={c} shown={shown} onOpen={onOpen} />
    </section>
  );
}

// ---------- the sheet ----------

function Sheet({
  at,
  onGo,
  onClose,
}: {
  at: { c: Category; i: number } | null;
  onGo: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (at && !d.open) {
      d.showModal();
      // the sheet itself takes the focus, not its first arrow
      d.querySelector<HTMLElement>(".fa-sheet-in")?.focus({ preventScroll: true });
    }
    if (!at && d.open) d.close();
  }, [at]);
  // Escape closes a modal dialog by itself; its native close event clears the address too (React's
  // onClose did not reach it here)
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onNativeClose = () => closeRef.current();
    d.addEventListener("close", onNativeClose);
    return () => d.removeEventListener("close", onNativeClose);
  }, []);
  // each feature opens at the top of the sheet
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [at?.c.id, at?.i]);

  const c = at?.c;
  const f = c ? c.features[at.i] : null;
  const n = c ? c.features.length : 0;
  const others = c && f ? c.features.filter((x) => x !== f) : [];
  return (
    <dialog
      ref={ref}
      className="fa-sheet"
      aria-labelledby="fa-sheet-t"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={c ? tone(c.tone) : undefined}
    >
      {c && f ? (
        <div className="fa-sheet-in" tabIndex={-1}>
          <div className="fa-tools">
            <button
              type="button"
              className="fa-ib"
              aria-label="Poprzednia funkcjonalność"
              onClick={() => onGo((at.i - 1 + n) % n)}
            >
              <Ic n="chevron-left" s={16} />
            </button>
            <span className="fa-pos">
              {at.i + 1} / {n}
            </span>
            <button
              type="button"
              className="fa-ib"
              aria-label="Następna funkcjonalność"
              onClick={() => onGo((at.i + 1) % n)}
            >
              <Ic n="chevron-right" s={16} />
            </button>
            <button type="button" className="fa-ib" aria-label="Zamknij" onClick={onClose}>
              <Ic n="x" s={16} />
            </button>
          </div>
          <div className="fa-sbody">
            <p className="fa-eyebrow">
              <b>
                <Ic n={c.icon} s={14} />
                {c.name}
              </b>
              <span>· {f.where}</span>
            </p>
            <h2 id="fa-sheet-t" className="fa-sheet-h">
              {tie(f.name)}
            </h2>
            <p className="fa-lede">{tie(f.text)}</p>
            {/* ClickUp's picture: the feature's card tilted on its category's wash, its neighbours in it */}
            <div className="fa-art" aria-hidden="true">
              <span className="fa-chip">
                <Ic n={c.icon} s={13} />
                {c.name}
              </span>
              <span key={f.name} className="fa-art-c">
                <span className="fa-art-h">
                  <span className="fa-tile">
                    <Ic n={f.icon} s={22} />
                  </span>
                  <span>
                    <b>{f.name}</b>
                    <small>
                      {AREA_OF.get(c.id)} · {f.where}
                    </small>
                  </span>
                </span>
                <span className="fa-art-s">
                  {others.slice(0, 3).map((x) => (
                    <i key={x.name}>{x.name}</i>
                  ))}
                  {others.length > 3 ? <i>+{others.length - 3}</i> : null}
                </span>
              </span>
            </div>
            {others.length ? (
              <div>
                <p className="fa-label">Pozostałe funkcjonalności</p>
                <ul className="fa-subs">
                  {others.map((x) => (
                    <li key={x.name}>
                      <button type="button" onClick={() => onGo(c.features.indexOf(x))}>
                        <Ic n={x.icon} s={16} />
                        <span>{x.name}</span>
                        <Ic n="chevron-right" s={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

// ---------- the closing bands ----------

function Closing() {
  return (
    <>
      <section className="fa-help">
        <div className="fa-help-in">
          <i className="ft-end-bg" />
          <i className="ft-grain" />
          <h2>Masz pytania? Pomożemy przy wdrożeniu i na co dzień.</h2>
          <div className="fa-help-a">
            <a href={CONTACT_URL}>
              <Ic n="mail" s={16} />
              Napisz do nas
            </a>
            <a href={HELP_URL}>
              <Ic n="help-doc" s={16} />
              Centrum pomocy
            </a>
            <a href={FEEDBACK_URL}>
              <Ic n="bulb" s={16} />
              Zgłoś pomysł
            </a>
          </div>
          <p>
            Zajrzyj też na <a href={FEEDBACK_URL}>tablicę pomysłów</a> i zobacz, nad czym pracujemy.
          </p>
        </div>
      </section>
      <section className="fa-band">
        <p>Wszystkie funkcjonalności w jednej aplikacji.</p>
        <Start tone="w" />
      </section>
      <ul className="fa-trust">
        <li>
          <Ic n="help-doc" s={18} />
          <span>
            <b>Artykuły i filmy</b> krok po kroku
          </span>
        </li>
        <li>
          <Ic n="message" s={18} />
          <span>
            <b>Pomoc po polsku</b> od zespołu Estats
          </span>
        </li>
        <li>
          <Ic n="shield" s={18} />
          <span>
            <b>Dane w Polsce</b> i zgodność z RODO
          </span>
        </li>
      </ul>
    </>
  );
}

// ClickUp's "Or build your own feature": a chip docked under the rail while the list is in view. Hovered or
// pressed it opens to a line and a button - here to the board where a missing feature is asked for.
function Idea() {
  const ref = useRef<HTMLElement>(null);
  const [shut, setShut] = useState(false);
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const list = document.querySelector(".fa-list");
    const el = ref.current;
    if (!list || !el) return;
    // it docks where the rows' side column is: the same left edge and nearly its width
    const place = () => {
      const side = list.querySelector(".fa-side")?.getBoundingClientRect();
      if (!side || !side.width) return;
      el.style.setProperty("--idea-left", `${Math.round(side.left)}px`);
      el.style.setProperty("--idea-w", `${Math.max(200, Math.round(side.width - 16))}px`);
    };
    place();
    window.addEventListener("resize", place);
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([e]) => setShown(e.isIntersecting), {
            rootMargin: "-30% 0px -20% 0px",
          });
    io?.observe(list);
    return () => {
      window.removeEventListener("resize", place);
      io?.disconnect();
    };
  }, []);
  if (shut) return null;
  return (
    <aside
      ref={ref}
      className="fa-idea"
      aria-label="Zgłoś pomysł"
      data-visible={shown ? "1" : undefined}
      data-open={open ? "1" : undefined}
      inert={!shown}
    >
      <button
        type="button"
        className="fa-idea-t"
        aria-expanded={open}
        aria-controls="fa-idea-p"
        onClick={() => setOpen(!open)}
      >
        <span className="fa-idea-m">
          <Ic n="bulb" s={16} />
        </span>
        <span>Albo zgłoś własną funkcjonalność</span>
      </button>
      <div className="fa-idea-p" id="fa-idea-p">
        <div className="fa-idea-pi">
          <p>Nie ma tu tego, czego szukasz? Opisz pomysł na tablicy i głosuj na pomysły innych.</p>
          <a className="fa-idea-cta" href={FEEDBACK_URL}>
            Zgłoś pomysł
            <Ic n="arrow-right" s={14} />
          </a>
        </div>
      </div>
      <button
        type="button"
        className="fa-idea-x"
        aria-label="Ukryj tę podpowiedź"
        onClick={() => setShut(true)}
      >
        <Ic n="x" s={14} />
      </button>
    </aside>
  );
}

// ---------- the page ----------

export function AllFeaturesPage() {
  const [q, setQ] = useState("");
  // the cards wait for their rise only once the page runs; without it they simply show
  const [motion, setMotion] = useState(false);
  useEffect(() => setMotion(true), []);
  const search = useSearch({ from: "/funkcjonalnosci/" });
  const navigate = useNavigate({ from: "/funkcjonalnosci/" });
  const at = useMemo(() => find(search.funkcjonalnosc), [search.funkcjonalnosc]);

  const go = (c: Category, i: number) =>
    void navigate({
      search: { funkcjonalnosc: keyOf(c, c.features[i]) },
      replace: true,
      resetScroll: false,
    });
  const close = () => void navigate({ search: {}, replace: true, resetScroll: false });

  const words = fold(q.trim());
  const rows = useMemo(() => match(words), [words]);
  const counts = useMemo(
    () => (words ? Object.fromEntries(rows.map((r) => [r.c.id, r.shown.length])) : null),
    [rows, words],
  );
  const found = rows.reduce((n, r) => n + r.shown.length, 0);

  return (
    <Page>
      <section className="fa-hero">
        <i className="fa-hero-bg" />
        <div className="fa-hero-in">
          <p className="ft-label">{features(TOTAL)}</p>
          <h1 className="ft-h1 ft-grad">{"Wszystkie funkcjonalności, zero\u00a0bałaganu."}</h1>
          <p className="fa-sub">{tie("Włącz to, czego potrzebujesz, a resztę ukryj.")}</p>
          <Directory counts={counts} />
        </div>
        <Search q={q} setQ={setQ} />
      </section>

      <div className="fa-list" data-motion={motion ? "on" : undefined}>
        <p className="ft-sr" role="status">
          {words ? `Znaleziono: ${features(found)}` : ""}
        </p>
        {rows.length ? (
          rows.map(({ c, shown }) => (
            <Row key={c.id} c={c} shown={shown} query={words} onOpen={go} />
          ))
        ) : (
          <p className="fa-none">
            Brak wyników.{" "}
            <button type="button" onClick={() => setQ("")}>
              Zobacz wszystkie funkcjonalności.
            </button>
          </p>
        )}
      </div>

      <Closing />
      <Sheet at={at} onGo={(i) => at && go(at.c, i)} onClose={close} />
      <Idea />
    </Page>
  );
}
