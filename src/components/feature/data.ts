import type { ReactNode } from "react";

import { nb } from "../../lib/text";

// What the feature pages' pictures share: the people of the examples and how an amount is written

// The people of the examples: the faces of the app's welcome pages (public/img/avatars)
export const PEOPLE = {
  anna: "Anna N.",
  karolina: "Karolina M.",
  piotr: "Piotr Z.",
  marta: "Marta W.",
  pawel: "Paweł K.",
  adam: "Adam N.",
  jan: "Jan K.",
} as const;
export type Who = keyof typeof PEOPLE;

// 48300 -> "48 300 zł", the thousands and the unit held together
export const zl = (n: number) =>
  `${n < 0 ? "−" : ""}${Math.abs(n)
    .toString()
    .replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0zł`;

// 1284.6 -> "1 284,60 zł": an invoice's amount, to the grosz
export const zlg = (n: number) => {
  const [whole, rest] = Math.abs(n).toFixed(2).split(".");
  return `${n < 0 ? "−" : ""}${whole.replace(/\B(?=(\d{3})+$)/g, "\u00a0")},${rest}\u00a0zł`;
};

// Copy reaches the parts as plain strings: a one-letter word is tied to the word after it, so it never
// ends a line (Polish typesetting, lib/text)
export const tie = (node: ReactNode) => (typeof node === "string" ? nb(node) : node);

// The rest of Estats, as links: the other feature pages, the products and the plans. Security has no
// tile: every page that shows these tiles has the security strip right under them.
export const PLATFORM = [
  {
    to: "/funkcjonalnosci/etapy",
    icon: "flag",
    title: "Etapy",
    text: "Remont etap po etapie",
    tile: "#1465ff",
  },
  {
    to: "/funkcjonalnosci/zadania",
    icon: "check-square",
    title: "Zadania",
    text: "Osoba i termin",
    tile: "#0b88fd",
  },
  {
    to: "/funkcjonalnosci/koszty-i-budzet",
    icon: "wallet",
    title: "Koszty i budżet",
    text: "Plan i wydatki",
    tile: "#2f6bff",
  },
  {
    to: "/funkcjonalnosci/finansowanie",
    icon: "bank",
    title: "Finansowanie",
    text: "Kapitał i udziały",
    tile: "#0052c7",
  },
  {
    to: "/funkcjonalnosci/sprzedaz",
    icon: "tag",
    title: "Sprzedaż",
    text: "Od wyceny do aktu",
    tile: "#4f9dff",
  },
  {
    to: "/funkcjonalnosci/dysk",
    icon: "folder",
    title: "Dysk",
    text: "Pliki przy flipie",
    tile: "#0b88fd",
  },
  {
    to: "/funkcjonalnosci/faktury",
    icon: "receipt",
    title: "Faktury",
    text: "Prosto z KSeF",
    tile: "#1465ff",
  },
  {
    to: "/funkcjonalnosci/szablony",
    icon: "template",
    title: "Szablony",
    text: "Gotowy plan flipa",
    tile: "#2f6bff",
  },
  {
    to: "/funkcjonalnosci/role-i-uprawnienia",
    icon: "shield",
    title: "Role i uprawnienia",
    text: "Kto co widzi",
    tile: "#0052c7",
  },
  {
    to: "/funkcjonalnosci/zespoly",
    icon: "rail-teams",
    title: "Zespoły",
    text: "Ludzie w zespołach",
    tile: "#1090e0",
  },
  {
    to: "/funkcjonalnosci/ekipy",
    icon: "hammer",
    title: "Ekipy",
    text: "Firmy i terminarz",
    tile: "#4f9dff",
  },
  {
    to: "/funkcjonalnosci/kalendarz",
    icon: "calendar",
    title: "Kalendarz",
    text: "Terminy sprzedaży",
    tile: "#1465ff",
  },
  {
    to: "/funkcjonalnosci/aktualnosci",
    icon: "message",
    title: "Aktualności",
    text: "Posty z remontu",
    tile: "#0b88fd",
  },
  {
    to: "/flipy",
    icon: "rail-flips",
    title: "Flipy",
    text: "Cały flip w aplikacji",
    tile: "#1090e0",
  },
  {
    to: "/inwestor",
    icon: "trending-up",
    title: "Inwestor",
    text: "Portfel inwestora",
    tile: "#202020",
  },
  { to: "/agencja", icon: "key", title: "Agencja", text: "Biuro nieruchomości", tile: "#e16b16" },
  { to: "/cennik", icon: "coins", title: "Cennik", text: "Zobacz plany", tile: "#5a6b85" },
] as const;
