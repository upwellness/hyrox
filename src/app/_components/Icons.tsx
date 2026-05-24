// Lightweight inline SVG icon set for ROXENGINE
// Strokes ตั้งไว้ 1.75 ตาม design system (ไม่หนาเกิน, เหมาะกับ data-dense screen)

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const baseProps = (size = 20) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconRun = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <circle cx="13" cy="4" r="2" />
    <path d="m4 22 5-7 2-4 4-2 4 4 3 1" />
    <path d="m9 11-2 3-3 1" />
  </svg>
);

export const IconBolt = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
  </svg>
);

export const IconHeart = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
  </svg>
);

export const IconFlame = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c1.5 0 3-1.2 3-3.5 0-1.5-1-3-3-4-1 2-2 2.5-3 4-.5.7-.5 1.4-.5 2 0 .8.4 1.5 1 2Z" />
    <path d="M14 4c0 6-7 6-7 12 0 3.3 2.7 6 6 6s7-2.7 7-6c0-4-3-5.5-3-9 0-1.5.7-2.5.8-3-.5.4-2.3 1-3.8 0Z" />
  </svg>
);

export const IconScale = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M16 16.5a4 4 0 0 1-8 0L12 5l4 11.5Z" />
    <path d="M12 5v15M5 20h14" />
  </svg>
);

export const IconPill = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M10.5 20.5a7.07 7.07 0 0 1-10-10l10-10a7.07 7.07 0 0 1 10 10Z" />
    <path d="m8.5 8.5 7 7" />
  </svg>
);

export const IconTrophy = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M6 9V4h12v5a6 6 0 0 1-12 0Z" />
    <path d="M18 4h3v2a3 3 0 0 1-3 3M6 4H3v2a3 3 0 0 0 3 3" />
    <path d="M10 16h4v4h-4zM8 20h8" />
  </svg>
);

export const IconUsers = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2 21a7 7 0 0 1 14 0" />
    <circle cx="17" cy="6" r="2.5" />
    <path d="M22 16a5 5 0 0 0-7.5-4.3" />
  </svg>
);

export const IconHome = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="m3 11 9-8 9 8v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2V11Z" />
  </svg>
);

export const IconSpark = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M5.6 18.4l2-2M16.4 7.6l2-2" />
  </svg>
);

export const IconHelp = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.5 9a2.5 2.5 0 1 1 4 2c-.8.5-1.5 1-1.5 2.5" />
    <circle cx="12" cy="17" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

export const IconClose = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const IconCheck = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="m5 12 5 5L20 7" />
  </svg>
);

export const IconArrowRight = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export const IconArrowUp = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

export const IconArrowDown = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M12 5v14M5 12l7 7 7-7" />
  </svg>
);

export const IconChevronRight = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const IconClock = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const IconCalendar = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 3v4M16 3v4" />
  </svg>
);

export const IconMoon = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" />
  </svg>
);

export const IconStation = ({ size, ...p }: IconProps) => (
  <svg {...baseProps(size)} {...p}>
    <rect x="3" y="8" width="18" height="10" rx="2" />
    <path d="M3 14h18M7 8V4M17 8V4" />
  </svg>
);
