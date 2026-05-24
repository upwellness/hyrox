import type { HTMLAttributes, ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "strong" | "primary";
  padding?: "sm" | "md" | "lg";
  children: ReactNode;
}

/**
 * GlassCard — กล่อง glassmorphism มาตรฐานของ ROXENGINE
 *
 * variant:
 *  - default: glass ปกติ (สำหรับ card ทั่วไป)
 *  - strong: glass หนาขึ้น (สำหรับ modal/overlay)
 *  - primary: มี glow สี Power Orange (สำหรับ hero/CTA)
 */
export function GlassCard({
  variant = "default",
  padding = "md",
  className = "",
  children,
  ...rest
}: GlassCardProps) {
  const variantClass =
    variant === "strong"
      ? "rox-glass-strong"
      : variant === "primary"
      ? "rox-glass rox-glow-primary"
      : "rox-glass";

  const paddingClass =
    padding === "sm" ? "p-4" : padding === "lg" ? "p-8" : "p-6";

  return (
    <div
      {...rest}
      className={`${variantClass} ${paddingClass} rounded-2xl ${className}`}
    >
      {children}
    </div>
  );
}
