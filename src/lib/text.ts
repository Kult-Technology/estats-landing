// Polish typesetting: a one-letter word never ends a line (it is joined to the word after it) and an amount
// is never broken between its thousands or before its zł
export const nb = (text: string) =>
  text.replace(/(^|\s)([aiouwz]) /gi, "$1$2\u00a0").replace(/(\d) (?=\d{3}(?!\d)|zł)/g, "$1\u00a0");
