"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IconClose, IconArrowRight, IconHelp, IconSpark } from "./Icons";

/**
 * TourProvider — ระบบ hint/tour ให้ user มือใหม่เข้าใจระบบทีละ section
 *
 * ทำงานยังไง:
 *  1) component หน้าๆ ใช้ <HintBadge id="..." /> ลงในจุดที่อยากให้ hint
 *  2) registerStep() จะลงทะเบียน hint นั้น (พร้อม title + body)
 *  3) startTour() เริ่ม tour จาก step แรก scroll ไปจุดนั้น แล้วโชว์ tooltip
 *  4) Next ก็ไป step ต่อไป
 *  5) เมื่อ tour จบ เก็บใน localStorage ไม่ต้องเด้งอีก
 *  6) ปุ่ม "ช่วยเหลือ" floating ขวาล่าง — กดเปิด tour ได้ทุกเมื่อ
 */

type Step = {
  id: string;
  title: string;
  body: string;
  order: number;
};

type TourContextValue = {
  registerStep: (step: Step) => () => void;
  startTour: () => void;
  isActive: boolean;
  currentStep: Step | null;
  stepIndex: number;
  totalSteps: number;
  next: () => void;
  prev: () => void;
  close: () => void;
  // for HintBadge to show its inline pulse when this step is active
  activeId: string | null;
};

const TourContext = createContext<TourContextValue | null>(null);

const STORAGE_KEY = "roxengine.tour.completed";

export function TourProvider({ children }: { children: React.ReactNode }) {
  const [steps, setSteps] = useState<Step[]>([]);
  const [isActive, setIsActive] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const stepsRef = useRef<Step[]>([]);

  // sync ref
  useEffect(() => {
    stepsRef.current = [...steps].sort((a, b) => a.order - b.order);
  }, [steps]);

  // auto-start ครั้งแรก
  useEffect(() => {
    if (typeof window === "undefined") return;
    const done = localStorage.getItem(STORAGE_KEY);
    if (done) return;
    // delay เล็กน้อย รอ section register เสร็จก่อน
    const t = setTimeout(() => {
      if (stepsRef.current.length > 0) {
        setStepIndex(0);
        setIsActive(true);
      }
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  const registerStep = useCallback((step: Step) => {
    setSteps((prev) => {
      if (prev.some((s) => s.id === step.id)) return prev;
      return [...prev, step];
    });
    return () => {
      setSteps((prev) => prev.filter((s) => s.id !== step.id));
    };
  }, []);

  const sortedSteps = useMemo(
    () => [...steps].sort((a, b) => a.order - b.order),
    [steps],
  );
  const currentStep = sortedSteps[stepIndex] ?? null;

  // scroll active step into view
  useEffect(() => {
    if (!isActive || !currentStep) return;
    const el = document.querySelector<HTMLElement>(
      `[data-hint-id="${currentStep.id}"]`,
    );
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [isActive, currentStep]);

  const startTour = useCallback(() => {
    setStepIndex(0);
    setIsActive(true);
  }, []);

  const next = useCallback(() => {
    setStepIndex((i) => {
      if (i + 1 >= stepsRef.current.length) {
        setIsActive(false);
        if (typeof window !== "undefined") {
          localStorage.setItem(STORAGE_KEY, "1");
        }
        return 0;
      }
      return i + 1;
    });
  }, []);

  const prev = useCallback(() => {
    setStepIndex((i) => Math.max(0, i - 1));
  }, []);

  const close = useCallback(() => {
    setIsActive(false);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, "1");
    }
  }, []);

  const value = useMemo<TourContextValue>(
    () => ({
      registerStep,
      startTour,
      isActive,
      currentStep,
      stepIndex,
      totalSteps: sortedSteps.length,
      next,
      prev,
      close,
      activeId: isActive ? currentStep?.id ?? null : null,
    }),
    [
      registerStep,
      startTour,
      isActive,
      currentStep,
      stepIndex,
      sortedSteps.length,
      next,
      prev,
      close,
    ],
  );

  return (
    <TourContext.Provider value={value}>
      {children}
      {/* Floating help button */}
      <button
        onClick={startTour}
        aria-label="เปิดทัวร์การใช้งาน"
        className="fixed bottom-5 right-5 z-40 group flex items-center gap-2 rox-glass-strong rounded-full pl-3 pr-4 py-2.5 text-rox-text-hi text-sm hover:scale-[1.03] active:scale-95 transition-all"
      >
        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-rox-primary text-white">
          <IconHelp size={16} />
        </span>
        <span className="hidden sm:inline">คู่มือเริ่มต้น</span>
      </button>

      {/* Tour overlay */}
      {isActive && currentStep && (
        <TourOverlay
          step={currentStep}
          stepIndex={stepIndex}
          total={sortedSteps.length}
          onNext={next}
          onPrev={prev}
          onClose={close}
        />
      )}
    </TourContext.Provider>
  );
}

export function useTour() {
  const ctx = useContext(TourContext);
  if (!ctx) throw new Error("useTour must be used inside <TourProvider />");
  return ctx;
}

// ----- Tour Overlay -----
function TourOverlay({
  step,
  stepIndex,
  total,
  onNext,
  onPrev,
  onClose,
}: {
  step: Step;
  stepIndex: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
}) {
  const isLast = stepIndex === total - 1;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-5 pointer-events-none"
      role="dialog"
      aria-label="ทัวร์การใช้งาน ROXENGINE"
    >
      <div className="pointer-events-auto rox-glass-strong rounded-2xl max-w-xl w-full p-5 rox-fade-in">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-rox-primary text-white">
              <IconSpark size={14} />
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-rox-text-lo">
                คู่มือเริ่มต้น · ขั้นที่ {stepIndex + 1}/{total}
              </p>
              <h3 className="text-rox-text-hi font-semibold text-base leading-tight">
                {step.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="ปิดคู่มือ"
            className="text-rox-text-mid hover:text-rox-text-hi p-1 rounded-md hover:bg-white/5 transition-colors"
          >
            <IconClose size={18} />
          </button>
        </div>

        <p className="text-rox-text-mid text-sm leading-relaxed mb-4">
          {step.body}
        </p>

        {/* progress dots */}
        <div className="flex items-center gap-1.5 mb-4" aria-hidden>
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all ${
                i === stepIndex
                  ? "w-6 bg-rox-primary"
                  : i < stepIndex
                  ? "w-2 bg-rox-perf"
                  : "w-2 bg-white/15"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={onPrev}
            disabled={stepIndex === 0}
            className="text-rox-text-mid hover:text-rox-text-hi text-sm disabled:opacity-30 disabled:hover:text-rox-text-mid transition-colors"
          >
            ย้อนกลับ
          </button>
          <button
            onClick={onNext}
            className="flex items-center gap-1.5 bg-rox-primary hover:bg-rox-primary-glow text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            {isLast ? "เริ่มใช้งานเลย" : "ขั้นต่อไป"}
            <IconArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
