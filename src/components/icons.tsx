import type { ReactNode, SVGProps } from "react";

// Icons the design repeats across pages, drawn exactly as the design draws them (mostly Tabler glyphs).
// Each takes its most common size-independent attributes as defaults, and every usage passes its own
// width, height and anything it changes - e.g. <IconCheck width="16" height="16" strokeWidth="2.4" />.

export type IconProps = SVGProps<SVGSVGElement>;

function icon(name: string, defaults: IconProps, children: ReactNode) {
  const Icon = (props: IconProps) => (
    <svg {...defaults} {...props}>
      {children}
    </svg>
  );
  Icon.displayName = name;
  return Icon;
}

export const IconCheck = icon(
  "IconCheck",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M5 12l5 5l10 -10" />
  </>,
);

export const IconX = icon(
  "IconX",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
  </>,
);

export const IconPlus = icon(
  "IconPlus",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M12 5l0 14" />
    <path d="M5 12l14 0" />
  </>,
);

export const IconProductFlips = icon(
  "IconProductFlips",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M10.05 2.75a3 3 0 0 1 3.9 0l7.6 6.6c1.45 1.25.6 3.6-1.25 3.75v5.4A3.5 3.5 0 0 1 16.8 22H7.2a3.5 3.5 0 0 1-3.5-3.5v-5.4c-1.85-.15-2.7-2.5-1.25-3.75z M12 10.2c.4 2.1 1.6 3.3 3.7 3.7-2.1.4-3.3 1.6-3.7 3.7-.4-2.1-1.6-3.3-3.7-3.7 2.1-.4 3.3-1.6 3.7-3.7z"
    />
  </>,
);

export const IconChevronDown = icon(
  "IconChevronDown",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M6 9l6 6l6 -6" />
  </>,
);

export const IconFolder = icon(
  "IconFolder",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2" />
  </>,
);

export const IconCircleCheck = icon(
  "IconCircleCheck",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M9 12l2 2l4 -4" />
  </>,
);

export const IconCursor = icon(
  "IconCursor",
  {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    stroke: "#ffffff",
    strokeWidth: "1.5",
    strokeLinejoin: "round",
  },
  <>
    <path d="M4 3l15 7-6.500 2.200L10 19z" />
  </>,
);

export const IconFileText = icon(
  "IconFileText",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2" />
    <path d="M9 9l1 0" />
    <path d="M9 13l6 0" />
    <path d="M9 17l6 0" />
  </>,
);

export const IconDeviceMobile = icon(
  "IconDeviceMobile",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14" />
    <path d="M11 4h2" />
    <path d="M12 17v.01" />
  </>,
);

export const IconArrowUpRight = icon(
  "IconArrowUpRight",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M17 7l-10 10" />
    <path d="M8 7l9 0l0 9" />
  </>,
);

export const IconDownload = icon(
  "IconDownload",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
    <path d="M7 11l5 5l5 -5" />
    <path d="M12 4l0 12" />
  </>,
);

export const IconLock = icon(
  "IconLock",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6" />
    <path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" />
    <path d="M8 11v-4a4 4 0 1 1 8 0v4" />
  </>,
);

export const IconArrowRight = icon(
  "IconArrowRight",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M5 12l14 0" />
    <path d="M13 18l6 -6" />
    <path d="M13 6l6 6" />
  </>,
);

export const IconCircleMinus = icon(
  "IconCircleMinus",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M9 12l6 0" />
  </>,
);

export const IconSearch = icon(
  "IconSearch",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
    <path d="M21 21l-6 -6" />
  </>,
);

export const IconProductInvestor = icon(
  "IconProductInvestor",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M9.4 8.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0z M13.25 10.3a.9.9 0 0 0 1.27 1.27l2.48-2.48V10a.9.9 0 0 0 1.8 0V6.6a.9.9 0 0 0-.9-.9h-3.4a.9.9 0 0 0 0 1.8h1.23z"
    />
    <path
      fill="currentColor"
      stroke="none"
      d="M8.51 9.78A4.6 4.6 0 1 0 14.36 15.84A7.5 7.5 0 0 1 8.51 9.78z"
    />
    <path
      fill="currentColor"
      stroke="none"
      d="M4.63 15.3A3 3 0 1 0 8.17 19.36A5.6 5.6 0 0 1 4.63 15.3z"
    />
  </>,
);

export const IconUsers = icon(
  "IconUsers",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
    <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    <path d="M21 21v-2a4 4 0 0 0 -3 -3.85" />
  </>,
);

export const IconUser = icon(
  "IconUser",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
    <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
  </>,
);

export const IconStatusPlanned = icon(
  "IconStatusPlanned",
  { viewBox: "0 0 16 16", fill: "none" },
  <>
    <circle
      cx="8"
      cy="8"
      r="6"
      stroke="#b6bcc6"
      strokeWidth="1.6"
      strokeDasharray="2.4 2.6"
      strokeLinecap="round"
    />
  </>,
);

export const IconStatusActive = icon(
  "IconStatusActive",
  { viewBox: "0 0 16 16", fill: "none" },
  <>
    <circle cx="8" cy="8" r="6" stroke="#d6e4ff" strokeWidth="1.8" />
    <path d="M8 2a6 6 0 0 1 6 6" stroke="#0070f3" strokeWidth="1.8" strokeLinecap="round" />
  </>,
);

export const IconStatusDone = icon(
  "IconStatusDone",
  { viewBox: "0 0 16 16", fill: "none" },
  <>
    <circle cx="8" cy="8" r="7" fill="#10b981" />
    <path
      d="M5 8.2l2.1 2.1L11.2 6"
      stroke="#fff"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const IconEye = icon(
  "IconEye",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
    <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
  </>,
);

export const IconHome = icon(
  "IconHome",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M5 12l-2 0l9 -9l9 9l-2 0" />
    <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" />
    <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" />
  </>,
);

export const IconCheckbox = icon(
  "IconCheckbox",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M9 11l3 3l8 -8" />
    <path d="M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9" />
  </>,
);

export const IconCalendarDue = icon(
  "IconCalendarDue",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" />
    <path d="M16 3v4" />
    <path d="M8 3v4" />
    <path d="M4 11h16" />
    <path d="M11 15h1" />
    <path d="M12 15v3" />
  </>,
);

export const IconShieldCheck = icon(
  "IconShieldCheck",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06" />
    <path d="M15 19l2 2l4 -4" />
  </>,
);

export const IconWorld = icon(
  "IconWorld",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
    <path d="M3.6 9h16.8" />
    <path d="M3.6 15h16.8" />
    <path d="M11.5 3a17 17 0 0 0 0 18" />
    <path d="M12.5 3a17 17 0 0 1 0 18" />
  </>,
);

export const IconProductAgency = icon(
  "IconProductAgency",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M4 21V10a8 8 0 0 1 16 0v11" />
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M8.3 6.25l7.6 2.2A1.5 1.5 0 0 1 17 9.9v11.6a1.5 1.5 0 0 1-1.9 1.45l-7.6-2.2A1.5 1.5 0 0 1 6.4 19.3V7.7a1.5 1.5 0 0 1 1.9-1.45zM14 13.6a1 1 0 0 0-1 1v1a1 1 0 1 0 2 0v-1a1 1 0 0 0-1-1z"
    />
  </>,
);

export const IconKey = icon(
  "IconKey",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M16.555 3.843l3.602 3.602a2.877 2.877 0 0 1 0 4.069l-2.643 2.643a2.877 2.877 0 0 1 -4.069 0l-.301 -.301l-6.558 6.558a2 2 0 0 1 -1.239 .578l-.175 .008h-1.172a1 1 0 0 1 -.993 -.883l-.007 -.117v-1.172a2 2 0 0 1 .467 -1.284l.119 -.13l.414 -.414h2v-2h2v-2l2.144 -2.144l-.301 -.301a2.877 2.877 0 0 1 0 -4.069l2.643 -2.643a2.877 2.877 0 0 1 4.069 0" />
    <path d="M15 9h.01" />
  </>,
);

export const IconListCheck = icon(
  "IconListCheck",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M3.5 5.5l1.5 1.5l2.5 -2.5" />
    <path d="M3.5 11.5l1.5 1.5l2.5 -2.5" />
    <path d="M3.5 17.5l1.5 1.5l2.5 -2.5" />
    <path d="M11 6l9 0" />
    <path d="M11 12l9 0" />
    <path d="M11 18l9 0" />
  </>,
);

export const IconPercentage = icon(
  "IconPercentage",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M16 17a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M6 7a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M6 18l12 -12" />
  </>,
);

export const IconCoins = icon(
  "IconCoins",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M9 14c0 1.657 2.686 3 6 3s6 -1.343 6 -3s-2.686 -3 -6 -3s-6 1.343 -6 3" />
    <path d="M9 14v4c0 1.656 2.686 3 6 3s6 -1.344 6 -3v-4" />
    <path d="M3 6c0 1.072 1.144 2.062 3 2.598s4.144 .536 6 0c1.856 -.536 3 -1.526 3 -2.598c0 -1.072 -1.144 -2.062 -3 -2.598s-4.144 -.536 -6 0c-1.856 .536 -3 1.526 -3 2.598" />
    <path d="M3 6v10c0 .888 .772 1.45 2 2" />
    <path d="M3 11c0 .888 .772 1.45 2 2" />
  </>,
);

export const IconLayoutList = icon(
  "IconLayoutList",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M4 5a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1l0 -2" />
    <path d="M4 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" />
    <path d="M14 12l6 0" />
    <path d="M14 16l6 0" />
    <path d="M14 20l6 0" />
  </>,
);

export const IconArrowSmall = icon(
  "IconArrowSmall",
  { viewBox: "0 0 16 16", fill: "none" },
  <>
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const IconDoor = icon(
  "IconDoor",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M4 21V10a8 8 0 0 1 16 0v11" />
    <path d="M8 8l7 2v12l-7-2z" />
    <circle cx="12.6" cy="15.3" r=".4" fill="currentColor" strokeWidth="1.2" />
  </>,
);

export const IconCoinsGrowth = icon(
  "IconCoinsGrowth",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M10.4 8.5a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0z" />
    <path d="M13.9 10.5l3.8-3.8M14.5 6.6h3.4V10" strokeWidth="1.8" />
    <path
      fill="currentColor"
      stroke="none"
      d="M8.51 9.78A4.6 4.6 0 1 0 14.36 15.84A7.5 7.5 0 0 1 8.51 9.78z"
    />
    <path
      fill="currentColor"
      stroke="none"
      d="M4.63 15.3A3 3 0 1 0 8.17 19.36A5.6 5.6 0 0 1 4.63 15.3z"
    />
  </>,
);

export const IconChartLine = icon(
  "IconChartLine",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M4 16l6 -7l5 5l5 -6" />
    <path d="M14 14a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M9 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M3 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M19 8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
  </>,
);

export const IconStatusDoneSmall = icon(
  "IconStatusDoneSmall",
  { viewBox: "0 0 12 12", fill: "none" },
  <>
    <circle cx="6" cy="6" r="6" fill="#10b981" />
    <path
      d="M3.6 6.2l1.6 1.6 3.2-3.4"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>,
);

export const IconCursorSmall = icon(
  "IconCursorSmall",
  { viewBox: "0 0 14 16", fill: "currentColor" },
  <>
    <path d="M1 1l11 5.2-4.6 1.5L5.6 12.6z" />
  </>,
);

export const IconBan = icon(
  "IconBan",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M5.7 5.7l12.6 12.6" />
  </>,
);

export const IconEyeOff = icon(
  "IconEyeOff",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  <>
    <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" />
    <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" />
    <path d="M3 3l18 18" />
  </>,
);

// The ambassador page's glyphs (Tabler), all drawn with the same 2px stroke
const STROKE: IconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const IconLink = icon(
  "IconLink",
  STROKE,
  <>
    <path d="M9 15l6 -6" />
    <path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" />
    <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" />
  </>,
);

export const IconCopy = icon(
  "IconCopy",
  STROKE,
  <>
    <path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z" />
    <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" />
  </>,
);

export const IconQrcode = icon(
  "IconQrcode",
  STROKE,
  <>
    <path d="M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
    <path d="M7 17l0 .01" />
    <path d="M14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
    <path d="M7 7l0 .01" />
    <path d="M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
    <path d="M17 7l0 .01" />
    <path d="M14 14l3 0" />
    <path d="M20 14l0 .01" />
    <path d="M14 14l0 3" />
    <path d="M14 20l3 0" />
    <path d="M17 17l3 0" />
    <path d="M20 17l0 3" />
  </>,
);

export const IconBuildingBank = icon(
  "IconBuildingBank",
  STROKE,
  <>
    <path d="M3 21l18 0" />
    <path d="M3 10l18 0" />
    <path d="M5 6l7 -3l7 3" />
    <path d="M4 10l0 11" />
    <path d="M20 10l0 11" />
    <path d="M8 14l0 3" />
    <path d="M12 14l0 3" />
    <path d="M16 14l0 3" />
  </>,
);

export const IconUserPlus = icon(
  "IconUserPlus",
  STROKE,
  <>
    <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
    <path d="M16 19h6" />
    <path d="M19 16v6" />
    <path d="M6 21v-2a4 4 0 0 1 4 -4h4" />
  </>,
);

export const IconUserCircle = icon(
  "IconUserCircle",
  STROKE,
  <>
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
    <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" />
  </>,
);

export const IconMenu = icon(
  "IconMenu",
  STROKE,
  <>
    <path d="M4 6l16 0" />
    <path d="M4 12l16 0" />
    <path d="M4 18l16 0" />
  </>,
);

export const IconBook = icon(
  "IconBook",
  STROKE,
  <>
    <path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
    <path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
    <path d="M3 6l0 13" />
    <path d="M12 6l0 13" />
    <path d="M21 6l0 13" />
  </>,
);

export const IconAdjustments = icon(
  "IconAdjustments",
  STROKE,
  <>
    <path d="M4 10a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
    <path d="M6 4v4" />
    <path d="M6 12v8" />
    <path d="M10 16a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
    <path d="M12 4v10" />
    <path d="M12 18v2" />
    <path d="M16 7a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
    <path d="M18 4v1" />
    <path d="M18 9v11" />
  </>,
);

export const IconPresentation = icon(
  "IconPresentation",
  STROKE,
  <>
    <path d="M3 4l18 0" />
    <path d="M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-10" />
    <path d="M12 16l0 4" />
    <path d="M9 20l6 0" />
    <path d="M8 12l3 -3l2 2l3 -3" />
  </>,
);

export const IconMessage = icon(
  "IconMessage",
  STROKE,
  <>
    <path d="M8 9h8" />
    <path d="M8 13h6" />
    <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z" />
  </>,
);

export const IconBriefcase = icon(
  "IconBriefcase",
  STROKE,
  <>
    <path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z" />
    <path d="M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2" />
    <path d="M12 12l0 .01" />
    <path d="M3 13a20 20 0 0 0 18 0" />
  </>,
);

export const IconFilePdf = icon(
  "IconFilePdf",
  STROKE,
  <>
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path d="M5 12v-7a2 2 0 0 1 2 -2h7l5 5v4" />
    <path d="M5 18h1.5a1.5 1.5 0 0 0 0 -3h-1.5v6" />
    <path d="M17 18h2" />
    <path d="M20 15h-3v6" />
    <path d="M11 15v6h1a2 2 0 0 0 2 -2v-2a2 2 0 0 0 -2 -2h-1z" />
  </>,
);

// The app's envelope (Icon.tsx "mail"), drawn filled as the app draws it
export const IconMail = icon(
  "IconMail",
  { viewBox: "0 0 24 24", fill: "currentColor" },
  <>
    <path d="M5.093 3.214C6.496 3.111 8.755 3 12 3s5.504.11 6.907.214c1.542.114 2.737 1.313 2.873 2.864.11 1.268.22 3.21.22 5.922s-.11 4.654-.22 5.922c-.136 1.551-1.33 2.75-2.873 2.864-1.403.103-3.662.214-6.907.214s-5.504-.11-6.907-.214c-1.542-.114-2.737-1.312-2.873-2.864C2.11 16.654 2 14.712 2 12s.11-4.654.22-5.922c.136-1.551 1.33-2.75 2.873-2.864M12 5c-3.2 0-5.409.11-6.76.209-.544.04-.976.45-1.027 1.042C4.108 7.458 4 9.341 4 12s.108 4.542.213 5.749c.051.593.483 1.002 1.027 1.042 1.351.1 3.56.209 6.76.209s5.409-.11 6.76-.209c.544-.04.975-.45 1.027-1.043.105-1.206.213-3.09.213-5.748s-.108-4.542-.213-5.749c-.052-.593-.483-1.002-1.027-1.042C17.409 5.109 15.2 5 12 5" />
    <path d="M20.453 9.163a1 1 0 0 1 1.094 1.674L21 10l.547.837-.006.004-.015.01-.058.037-.216.14c-.188.118-.457.288-.787.491-.66.406-1.57.95-2.558 1.493-.986.543-2.07 1.096-3.075 1.516-.967.403-1.999.745-2.832.745s-1.865-.341-2.832-.745c-1.006-.42-2.089-.973-3.075-1.515a62 62 0 0 1-3.561-2.125l-.058-.037-.015-.01-.006-.004L3 10l-.547.837a1 1 0 0 1 1.094-1.674l.004.002.013.009.052.034.207.132a60.186 60.186 0 0 0 3.235 1.92c.955.526 1.968 1.041 2.88 1.422.953.398 1.662.59 2.062.59s1.109-.192 2.061-.59c.913-.38 1.926-.896 2.882-1.422a60 60 0 0 0 3.44-2.052l.053-.034.013-.009z" />
  </>,
);
