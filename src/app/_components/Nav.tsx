"use client";

import { useEffect, useState } from "react";

/**
 * Nav — sticky top nav แบบ glassmorphism + section anchor scroll
 */
export type SectionId =
  | "today"
  | "train"
  | "fuel"
  | "body"
  | "race"
  | "community"
  | "pricing";

const SECTIONS: { id: SectionId; label: string }[] = [
  { id: "today", label: "วันนี้" },
  { id: "train", label: "เทรน" },
  { id: "fuel", label: "อาหาร" },
  { id: "body", label: "ร่างกาย" },
  { id: "race", label: "วันแข่ง" },
  { id: "community", label: "คอมมูนิตี้" },
  { id: "pricing", label: "ราคา" },
];

export function Nav() {
  const [active, setActive] = useState<SectionId>("today");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(e.target.id as SectionId);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="sticky top-3 z-30 mx-auto max-w-5xl px-3"
      aria-label="หมวดหลัก"
    >
      <div className="rox-glass-strong rounded-full px-2 py-2 flex items-center justify-between gap-1 overflow-x-auto">
        <a
          href="#hero"
          className="flex items-center gap-2 pl-3 pr-2 py-1 text-rox-text-hi font-semibold shrink-0"
          aria-label="กลับขึ้น"
        >
          <span className="w-2 h-2 rounded-full bg-rox-primary rox-glow-primary" />
          <span className="text-sm">ROXENGINE</span>
        </a>
        <div className="flex items-center gap-0.5 overflow-x-auto scrollbar-none">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                active === s.id
                  ? "bg-rox-primary/15 text-rox-primary-glow"
                  : "text-rox-text-mid hover:text-rox-text-hi hover:bg-white/5"
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>
        <a
          href="#pricing"
          className="shrink-0 hidden sm:inline-flex items-center gap-1 bg-rox-primary hover:bg-rox-primary-glow text-white text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
        >
          เริ่มฟรี
        </a>
      </div>
    </nav>
  );
}
