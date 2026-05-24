"use client";

import { useEffect } from "react";
import { useTour } from "./TourProvider";
import { IconHelp } from "./Icons";

/**
 * HintBadge — จุด anchor ของ tour
 *  - register step นี้กับ TourProvider
 *  - แสดงจุด pulse บนหน้าเมื่อ step นี้ active
 *  - hover/tap แสดง tooltip คำอธิบาย
 *
 * order: ค่าน้อย → แสดงก่อนใน tour
 */
type HintBadgeProps = {
  id: string;
  title: string;
  body: string;
  order: number;
};

export function HintBadge({ id, title, body, order }: HintBadgeProps) {
  const { registerStep, activeId } = useTour();

  useEffect(() => {
    return registerStep({ id, title, body, order });
  }, [registerStep, id, title, body, order]);

  const isActive = activeId === id;

  return (
    <span
      data-hint-id={id}
      className="relative inline-flex items-center gap-1 group"
      role="note"
      tabIndex={0}
      aria-label={`คำใบ้: ${title}`}
    >
      <span
        className={`flex items-center justify-center w-5 h-5 rounded-full transition-all ${
          isActive
            ? "bg-rox-primary text-white rox-pulse"
            : "bg-white/8 text-rox-text-mid group-hover:bg-rox-primary/20 group-hover:text-rox-primary"
        }`}
      >
        <IconHelp size={12} />
      </span>
      {/* Tooltip */}
      <span
        className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 z-30 w-64 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity rox-glass-strong rounded-xl p-3"
        role="tooltip"
      >
        <span className="block text-rox-text-hi text-xs font-semibold mb-1">
          {title}
        </span>
        <span className="block text-rox-text-mid text-[11px] leading-relaxed">
          {body}
        </span>
      </span>
    </span>
  );
}
