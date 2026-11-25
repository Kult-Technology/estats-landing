import {
  IconCalendarDue,
  IconCheckbox,
  IconFolder,
  IconLayoutList,
  IconShieldCheck,
  IconUsers,
} from "../icons";
import { Glyph, SectionHead } from "./shared";

const size = { width: "26", height: "26" };

const PARTS = [
  {
    label: "Etapy",
    icon: (
      <Glyph {...size}>
        <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9" />
        <path d="M5 21v-7" />
      </Glyph>
    ),
  },
  { label: "Zadania", icon: <IconCheckbox {...size} aria-hidden="true" /> },
  { label: "Dokumenty", icon: <IconFolder {...size} aria-hidden="true" /> },
  {
    label: "Aktualności",
    icon: (
      <Glyph {...size}>
        <path d="M16 6h3a1 1 0 0 1 1 1v11a2 2 0 0 1 -4 0v-13a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1v12a3 3 0 0 0 3 3h11" />
        <path d="M8 8l4 0" />
        <path d="M8 12l4 0" />
        <path d="M8 16l4 0" />
      </Glyph>
    ),
  },
  { label: "Zespół", icon: <IconUsers {...size} strokeWidth="1.5" aria-hidden="true" /> },
  { label: "Kalendarz", icon: <IconCalendarDue {...size} aria-hidden="true" /> },
  { label: "Szablony", icon: <IconLayoutList {...size} aria-hidden="true" /> },
  { label: "Uprawnienia", icon: <IconShieldCheck {...size} aria-hidden="true" /> },
  {
    label: "Historia zmian",
    icon: (
      <Glyph {...size}>
        <path d="M12 8l0 4l2 2" />
        <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
      </Glyph>
    ),
  },
  {
    label: "Kosz",
    icon: (
      <Glyph {...size}>
        <path d="M4 7l16 0" />
        <path d="M10 11l0 6" />
        <path d="M14 11l0 6" />
        <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
        <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
      </Glyph>
    ),
  },
];

// What every property has, on the grid ClickUp lists its connected apps on
export function Records() {
  return (
    <section className="ag-sec">
      <div className="ag-lines ag-lines-end">
        <SectionHead
          label="W każdej nieruchomości"
          title={
            <>
              Wszystko o&nbsp;ofercie
              <br /> jest przy ofercie
            </>
          }
        />
        <div className="ag-apps" data-rv="1">
          <p className="ag-kick">Każda nieruchomość ma swoje</p>
          <ul>
            {PARTS.map((part) => (
              <li key={part.label}>
                {part.icon}
                {part.label}
              </li>
            ))}
            <li className="fill" aria-hidden="true" />
          </ul>
        </div>
      </div>
    </section>
  );
}
