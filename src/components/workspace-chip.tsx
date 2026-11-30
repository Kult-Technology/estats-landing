import { AppGlyph } from "./app-glyphs";

// The sample workspace every picture of the app is drawn in: the company behind Estats under its own
// mark (public/img/logos/kult-technology.png, the icon of kulttechnology.pl).
export const WORKSPACE = "Kult Tech";

// The workspace's face: its uploaded picture in a rounded tile, a quarter of the side for the corner,
// as the app's WorkspaceTile draws it
export function WorkspaceFace({ size = 18 }: { size?: number }) {
  return (
    <img
      className="wsf"
      src="/img/logos/kult-technology.png"
      alt=""
      width={size}
      height={size}
      style={size === 18 ? undefined : { width: size, height: size, borderRadius: size / 4 }}
      loading="lazy"
      decoding="async"
    />
  );
}

// The workspace switcher at the left of the app's top bar, as ClickUp draws it and the app copies it
// (estats frontend shell/TopBar): the face, the name and a chevron on a soft grey pill, 28px tall with
// a 6px corner. Every app window on the site shows its workspace through this chip. `dark` is the
// pill of the app's dark theme; `bare` leaves the pill to a container that draws its own (the phone's
// glass bar).
export function WorkspaceChip({
  dark,
  bare,
  className,
}: {
  dark?: boolean;
  bare?: boolean;
  className?: string;
}) {
  const classes = ["wsc", dark ? "wsc-d" : "", bare ? "wsc-b" : "", className ?? ""];
  return (
    <span className={classes.filter(Boolean).join(" ")}>
      <WorkspaceFace />
      {WORKSPACE}
      <AppGlyph n="chevron-down" s={14} className="wsc-c" />
    </span>
  );
}
