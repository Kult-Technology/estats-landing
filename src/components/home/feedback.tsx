import type { ReactNode } from "react";

import { CHANGELOG_URL, CONTACT_URL, FEEDBACK_URL, HELP_URL } from "../../lib/site";
import { nb } from "../../lib/text";
import { IconArrowRight, IconPlus } from "../icons";

const icon = (children: ReactNode) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

// The ideas board, as it looks on the feedback site: one idea up for a vote for each audience, its chip
// naming who it is for and its votes beside it, so a reader sees an idea can be voted on. These are ideas,
// not promises, so none is marked as planned or shipped
const IDEAS = [
  {
    title: "Asystent AI Twoich flipów",
    desc: "Pytasz, ile kosztowały łazienki w tym roku, i od razu dostajesz odpowiedź.",
    group: "Flipperzy",
    votes: 48,
  },
  {
    title: "Alert ryzyka",
    desc: "Dostajesz powiadomienie, gdy flip przekracza budżet albo termin.",
    group: "Inwestorzy",
    votes: 36,
  },
  {
    title: "Klienci dopasowani do ofert",
    desc: "Nowa nieruchomość sama trafia do klientów, którzy jej szukają.",
    group: "Biura nieruchomości",
    votes: 29,
  },
];

const HELP = [
  {
    href: HELP_URL,
    title: "Wdrożenie na start",
    caption: "Wdrożenie",
    icon: icon(
      <>
        <path d="M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3 -5a9 9 0 0 0 6 -8a3 3 0 0 0 -3 -3a9 9 0 0 0 -8 6a6 6 0 0 0 -5 3" />
        <path d="M7 14a6 6 0 0 0 -3 6a6 6 0 0 0 6 -3" />
        <path d="M14 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
      </>,
    ),
  },
  {
    href: HELP_URL,
    title: "Filmy i artykuły krok po kroku",
    caption: "Poradniki",
    icon: icon(
      <>
        <path d="M12 21a9 9 0 1 0 0-18a9 9 0 0 0 0 18z" />
        <path d="M10 8.8v6.4a.5.5 0 0 0 .76.43l5.06-3.2a.5.5 0 0 0 0-.86l-5.06-3.2a.5.5 0 0 0-.76.43z" />
      </>,
    ),
  },
  {
    href: CONTACT_URL,
    title: "Kontakt z zespołem",
    caption: "Kontakt",
    icon: icon(
      <>
        <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" />
        <path d="M3 7l9 6l9 -6" />
      </>,
    ),
  },
  {
    href: CHANGELOG_URL,
    title: "Co nowego w Estats",
    caption: "Aktualizacje",
    icon: icon(
      <path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z" />,
    ),
  },
];

// Built with its users, and help at every step: the feedback board and the help centre, side by side
// in a ruled block
export function Feedback() {
  return (
    <section style={{ padding: "0 0 150px" }}>
      <div className="w">
        <div className="hcg">
          <div className="hc" data-rv="1">
            <span className="eb">Rozwijany z użytkownikami</span>
            <h3>
              <span className="hfade">Twoje pomysły trafiają do Estats</span>
            </h3>
            <p>
              Zgłaszaj pomysły, głosuj na kolejne funkcjonalności i śledź ważne zmiany w Estats.
            </p>
            <div className="ib">
              <a className="ibh" href={FEEDBACK_URL}>
                <span>Zaproponuj pomysł…</span>
                <i>
                  <IconPlus width="16" height="16" strokeWidth="2.2" aria-hidden="true" />
                </i>
              </a>
              {IDEAS.map((idea) => (
                <a key={idea.title} className="ibr" href={FEEDBACK_URL}>
                  <span className="ibv">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M11.2 5.2a1 1 0 0 1 1.6 0l7 9.6a1 1 0 0 1-.8 1.6H5a1 1 0 0 1-.8-1.6z" />
                    </svg>
                    {idea.votes}
                  </span>
                  <span className="ibt">
                    <b>{nb(idea.title)}</b>
                    {nb(idea.desc)}
                  </span>
                  <span className="ibs">{idea.group}</span>
                </a>
              ))}
            </div>
            <div className="hca">
              <a
                className="btn btn-sm"
                href={FEEDBACK_URL}
                style={{ minHeight: "40px", padding: "0 16px" }}
              >
                Zgłoś pomysł
              </a>
              <a className="hcl" href={CHANGELOG_URL}>
                Zobacz, co nowego
                <IconArrowRight width="16" height="16" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hc" data-rv="2">
            <span className="eb">Centrum pomocy</span>
            <h3>
              <span className="hfade">Pomoc na każdym kroku</span>
            </h3>
            <p>
              Wdrożenie na start, filmy i artykuły krok po kroku oraz kontakt z zespołem Estats.
            </p>
            <div className="ht">
              {HELP.map((tile) => (
                <a key={tile.title} className="hti" href={tile.href}>
                  <span className="htic">{tile.icon}</span>
                  <b>{tile.title}</b>
                  <span className="htm">{tile.caption}</span>
                </a>
              ))}
            </div>
            <div className="hca">
              <a
                className="btn btn-sm btn-g"
                href={HELP_URL}
                style={{ minHeight: "40px", padding: "0 16px" }}
              >
                Otwórz centrum pomocy
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
