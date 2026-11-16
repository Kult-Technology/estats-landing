// Where an applicant to the ambassador programme means to recommend Estats - the choices on the form at
// /ambasador, which the server checks the application against
export const AMBASSADOR_CHANNELS = [
  "Szkolenia i webinary",
  "Media społecznościowe",
  "Klienci mojej firmy",
  "Znajomi z branży",
  "Inne",
] as const;

export type AmbassadorChannel = (typeof AMBASSADOR_CHANNELS)[number];
