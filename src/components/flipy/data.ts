// The example the whole /flipy page tells, in one place. Mokotów 12/3 was bought for 470 000 zł with an
// 83 000 zł renovation budget: 48 300 zł is spent, a realistic price of 631 000 zł leaves +78 000 zł of
// profit at 14,1% ROI, and Marta W. put in 200 000 zł for 40% of it.

// The people of the example, from the site's own avatars (img/avatars, as on the home page)
export const PEOPLE = {
  anna: { name: "Anna N.", face: "/img/avatars/anna.jpg" },
  karolina: { name: "Karolina M.", face: "/img/avatars/karolina.jpg" },
  piotr: { name: "Piotr Z.", face: "/img/avatars/piotr.jpg" },
  marta: { name: "Marta W.", face: "/img/avatars/marta.jpg" },
  pawel: { name: "Paweł K.", face: "/img/avatars/pawel.jpg" },
};
export type PersonId = keyof typeof PEOPLE;

// The flip's renovation, stage by stage. Overall it is 64% done.
export type Stage = { name: string; end: string; done: number; crew: PersonId };
export const STAGES: Stage[] = [
  { name: "Rozbiórka", end: "08.09", done: 100, crew: "piotr" },
  { name: "Instalacje", end: "03.10", done: 100, crew: "piotr" },
  { name: "Łazienka", end: "20.10", done: 70, crew: "karolina" },
  { name: "Podłogi", end: "28.10", done: 50, crew: "piotr" },
  { name: "Malowanie", end: "06.11", done: 0, crew: "karolina" },
];

// The renovation budget by category: 48 300 of 83 000 zł spent, the floors 1 100 zł over their plan
export type Category = { name: string; spent: number; plan: number };
export const BUDGET: Category[] = [
  { name: "Łazienka", spent: 18400, plan: 20000 },
  { name: "Podłogi", spent: 13100, plan: 12000 },
  { name: "Instalacje", spent: 15900, plan: 17000 },
  { name: "Kuchnia", spent: 900, plan: 22000 },
  { name: "Malowanie", spent: 0, plan: 12000 },
];

// 48300 -> "48 300" with a non-breaking space, as the app writes amounts
export const zl = (n: number) => n.toString().replace(/\B(?=(\d{3})+$)/g, " ");
