"use client";

import { GlassCard } from "../_components/GlassCard";
import { SectionShell } from "./Today";
import { IconBolt, IconCalendar, IconCheck, IconClock, IconStation, IconTrophy } from "../_components/Icons";

const STATIONS = [
  { n: 1, name: "SkiErg", target: "4:12", actual: "4:08", state: "perf" },
  { n: 2, name: "Sled Push", target: "2:18", actual: "2:24", state: "caution" },
  { n: 3, name: "Sled Pull", target: "2:35", actual: "2:31", state: "perf" },
  { n: 4, name: "Burpees BJ", target: "4:00", actual: "—", state: "next" },
  { n: 5, name: "Row", target: "3:55", actual: "—", state: "wait" },
  { n: 6, name: "Farmers", target: "1:08", actual: "—", state: "wait" },
  { n: 7, name: "Lunges", target: "3:30", actual: "—", state: "wait" },
  { n: 8, name: "Wall Balls", target: "4:50", actual: "—", state: "wait" },
];

export function Race() {
  return (
    <SectionShell
      id="race"
      eyebrow="หน้าจอ · วันแข่ง"
      title="Race Mode — เครื่องมือที่ใช้ในสนามจริง"
      body="กดแล้วโชว์ทุกอย่างที่ต้องรู้ ตั้งแต่ pace target แต่ละสถานี การเติมพลังงาน checklist ก่อนเริ่ม จนถึงสรุปหลังแข่งอัตโนมัติเมื่อ chip-timing เข้า"
      hint={{
        id: "hint-race",
        title: "Race Mode",
        body: "ออกแบบให้อ่านระยะแขนได้ในสนาม โชว์เลขใหญ่อันเดียว: ตอนนี้อยู่สถานีไหน เป้า pace เท่าไร เร็ว/ช้ากว่าเป้ากี่วินาที + เตือนเติม gel ตอนไหน",
        order: 7,
      }}
    >
      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-4">
        {/* Race mode live */}
        <GlassCard variant="primary" className="relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-rox-primary/20 blur-3xl" />

          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] uppercase tracking-widest text-rox-primary-glow flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rox-primary rox-pulse" /> Race Mode · LIVE
              </span>
              <span className="text-xs text-rox-text-mid rox-tabular">
                <IconClock size={10} className="inline mr-1" />
                เวลารวม 28:14
              </span>
            </div>

            <p className="text-xs text-rox-text-mid mb-1">
              ตอนนี้: Run 4 / 8 · ก้าว 312 / 1000
            </p>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-rox-text-lo mb-0.5">
                  Pace ปัจจุบัน
                </p>
                <p className="text-4xl font-bold text-rox-text-hi rox-tabular leading-none">
                  4:34
                </p>
                <p className="text-[11px] text-rox-text-mid mt-1">/km</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-rox-text-lo mb-0.5">
                  เทียบเป้า
                </p>
                <p className="text-4xl font-bold text-rox-perf rox-tabular leading-none">
                  -12s
                </p>
                <p className="text-[11px] text-rox-perf mt-1">เร็วกว่าเป้า</p>
              </div>
            </div>

            <div className="rox-glass-strong rounded-xl p-3 mb-4 flex items-start gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-md bg-rox-caution/15 text-rox-caution shrink-0">
                <IconBolt size={14} />
              </span>
              <div>
                <p className="text-rox-text-hi text-sm font-medium">
                  ครั้งหน้า: Burpee Broad Jumps
                </p>
                <p className="text-[11px] text-rox-text-mid leading-relaxed">
                  เป้า 4:00 · จังหวะ 1 ครั้ง/3.2 วินาที · เติม gel หลังเสร็จที่ Roxzone
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button className="rox-glass rounded-lg py-2.5 text-rox-text-hi text-sm">
                Roxzone Cue
              </button>
              <button className="bg-rox-primary hover:bg-rox-primary-glow rounded-lg py-2.5 text-white text-sm font-medium transition-colors">
                ต่อ
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Stations grid */}
        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <p className="text-rox-text-hi font-semibold flex items-center gap-2">
              <IconStation size={16} className="text-rox-primary-glow" />
              สถานี 8 ด่าน
            </p>
            <span className="text-xs text-rox-text-mid">เป้า vs จริง</span>
          </div>
          <div className="space-y-1.5">
            {STATIONS.map((s) => {
              const c =
                s.state === "perf"
                  ? "text-rox-perf"
                  : s.state === "caution"
                  ? "text-rox-caution"
                  : s.state === "next"
                  ? "text-rox-primary-glow"
                  : "text-rox-text-lo";
              return (
                <div
                  key={s.n}
                  className={`flex items-center gap-2 rounded-lg p-2 ${
                    s.state === "next"
                      ? "bg-rox-primary/10 ring-1 ring-rox-primary/30"
                      : "rox-glass"
                  }`}
                >
                  <span className="text-[10px] font-mono text-rox-text-lo w-4 text-right">
                    {s.n}
                  </span>
                  <span className="text-xs text-rox-text-hi flex-1">{s.name}</span>
                  <span className="text-[11px] text-rox-text-mid rox-tabular">
                    {s.target}
                  </span>
                  <span className={`text-xs ${c} rox-tabular w-12 text-right font-medium`}>
                    {s.actual}
                  </span>
                  {s.state === "perf" && (
                    <IconCheck size={11} className="text-rox-perf" />
                  )}
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Race-week checklist */}
        <GlassCard className="md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <p className="text-rox-text-hi font-semibold flex items-center gap-2">
              <IconCalendar size={16} className="text-rox-recovery" />
              Checklist สัปดาห์แข่ง · D-3
            </p>
            <span className="text-xs text-rox-perf flex items-center gap-1">
              <IconTrophy size={11} /> 11 / 14 เช็คแล้ว
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-2">
            {[
              { d: "D-3", t: "เริ่ม carb-load 8 g/kg", done: true },
              { d: "D-3", t: "ลดไฟเบอร์ อาหารคุ้นเคย", done: true },
              { d: "D-2", t: "ดื่มน้ำ + sodium 4-5L", done: true },
              { d: "D-2", t: "เช็คอุปกรณ์: รองเท้า, ถุงเท้า, gel", done: true },
              { d: "D-1", t: "ปั้นชุด race kit ใส่ถุง", done: false },
              { d: "D-1", t: "ดูแผนที่สนาม + ทำใจ", done: false },
              { d: "Race", t: "อาหารเช้า 3 ชม. ก่อน · ข้าวต้ม + น้ำผึ้ง", done: false },
              { d: "Race", t: "Caffeine 300mg · 75 นาที ก่อน start", done: false },
            ].map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rox-glass rounded-lg p-2.5"
              >
                <span
                  className={`flex items-center justify-center w-5 h-5 rounded-md shrink-0 ${
                    c.done
                      ? "bg-rox-perf/20 text-rox-perf"
                      : "border border-rox-border text-rox-text-lo"
                  }`}
                >
                  {c.done ? <IconCheck size={11} /> : ""}
                </span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                    c.d === "Race"
                      ? "bg-rox-primary/20 text-rox-primary-glow"
                      : "bg-white/8 text-rox-text-mid"
                  }`}
                >
                  {c.d}
                </span>
                <span
                  className={`text-xs flex-1 ${
                    c.done ? "text-rox-text-mid line-through" : "text-rox-text-hi"
                  }`}
                >
                  {c.t}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </SectionShell>
  );
}
