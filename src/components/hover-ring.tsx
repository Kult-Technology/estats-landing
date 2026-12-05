// The sign-up button's hover ring, built as ClickUp's (the "Get Started. It's FREE" button of clickup.com's
// home hero, measured 2026-12-05) and turned in the brand's blue. The layer sits behind the button's
// text; styles.css (.hring) draws it. Put it first inside the button.
export function HoverRing() {
  return <span className="hring" aria-hidden="true" />;
}
