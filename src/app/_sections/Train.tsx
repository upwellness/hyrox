"use client";

import { GlassCard } from "../_components/GlassCard";
import { SectionShell } from "./Today";
import { IconBolt, IconCheck, IconClock, IconRun } from "../_components/Icons";

type SessionType = "run" | "strength" | "brick" | "recovery";

const WEEK: { day: string; date: number; sessions: { type: SessionType; title: string; dur: string; done?: boolean; today?: boolean }[] }[] = [
  { day: "จ", date: 19, sessions: [{ type: "run", title: "Z2 60'", dur: "60", done: true }] },
  { day: "อ", date: 20, sessions: [{ type: "strength", title: "Squat + Sled", dur: "70", done: true }] },
  { day: "พ", date: 21, sessions: [{ type: "run", title: "Threshold 4x6'", dur: "55", done: true }] },
  { day: "พฤ", date: 22, sessions: [{ type: "recovery", title: "Mobility 30'", dur: "30", done: true }] },
  { day: "ศ", date: 23, sessions: [{ type: "brick", title: "Run+Wall Balls", dur: "52", today: true }] },
  { day: "ส", date: 24, sessions: [{ type: "strength", title: "Pull + Lunges", dur: "75" }] },
  { day: "อา", date: 25, sessions: [{ type: "run", title: "Race Sim", dur: "90" }] },
];

const TYPE_STYLES: Record<SessionType, { bg: string; text: string; label: string }> = {
  run: { bg: "bg-rox-recovery/15", text: "text-rox-recovery", label: "วิ่ง" },
  strength: { bg: "bg-rox-primary/15", text: "text-rox-primary-glow", label: "พลัง" },
  brick: { bg: "bg-rox-strain/15", text: "text-rox-strain", label: "Brick" },
  recovery: { bg: "bg-rox-perf/15", text: "text-rox-perf", label: "พักฟื้น" },
};

export function Train() {
  return (
    <SectionShell
      id="train"
      eyebrow="หน้าจอ · เทรน"
      title="แผน 1 สัปดาห์ที่ปรับตัวเองได้"
      body="แอปสร้างแผนตามเวลาที่คุณมี อุปกรณ์ที่เข้าถึงได้ และสภาพร่างกายล่าสุด — พลาดวันไหน ระบบ re-plan ใหม่ทั้งสัปดาห์อัตโนมัติ"
      hint={{
        id: "hint-train",
        title: "Adaptive Plan Engine",
        body: "แผนปรับตามนอน HRV ความเหนื่อย และวันที่พลาด เช่น HRV ลด 3 วัน → ระบบจะลดความหนักวันพรุ่งโดยอัตโนมัติ พร้อมเหตุผลให้ดู",
        order: 4,
      }}
    >
      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-4">
        {/* week plan */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <p className="text-rox-text-hi font-semibold">สัปดาห์นี้</p>
            <button className="text-xs rox-glass hover:bg-white/5 px-3 py-1 rounded-md text-rox-text-mid hover:text-rox-text-hi transition-colors">
              วางแผนใหม่
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {WEEK.map((d) => (
              <div
                key={d.date}
                className={`flex flex-col items-center rounded-xl p-2 text-center ${
                  d.sessions[0]?.today ? "bg-rox-primary/10 ring-1 ring-rox-primary/40" : ""
                }`}
              >
                <p className="text-[10px] text-rox-text-lo">{d.day}</p>
                <p
                  className={`text-sm font-semibold rox-tabular ${
                    d.sessions[0]?.today ? "text-rox-primary-glow" : "text-rox-text-hi"
                  }`}
                >
                  {d.date}
                </p>
                <div className="mt-2 flex flex-col gap-1 w-full">
                  {d.sessions.map((s) => {
                    const style = TYPE_STYLES[s.type];
                    return (
                      <div
                        key={s.title}
                        className={`text-[9px] py-1 px-1 rounded-md flex items-center justify-center gap-0.5 ${style.bg} ${style.text}`}
                        title={s.title}
                      >
                        {s.done ? <IconCheck size={9} /> : <span>{style.label}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
            <div className="rox-glass rounded-lg px-3 py-2">
              <p className="text-[10px] text-rox-text-lo uppercase">ทำไปแล้ว</p>
              <p className="text-rox-text-hi font-semibold rox-tabular">4/7</p>
            </div>
            <div className="rox-glass rounded-lg px-3 py-2">
              <p className="text-[10px] text-rox-text-lo uppercase">ชั่วโมงรวม</p>
              <p className="text-rox-text-hi font-semibold rox-tabular">9.2</p>
            </div>
            <div className="rox-glass rounded-lg px-3 py-2">
              <p className="text-[10px] text-rox-text-lo uppercase">Load Score</p>
              <p className="text-rox-perf font-semibold rox-tabular">82</p>
            </div>
          </div>
        </GlassCard>

        {/* session detail */}
        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-rox-strain/15 text-rox-strain">
                <IconRun size={18} />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-rox-text-lo">
                  วันนี้ · Brick Workout
                </p>
                <p className="text-rox-text-hi font-semibold">
                  Run 1km × 4 + Wall Balls 30 × 4
                </p>
              </div>
            </div>
            <span className="rox-tabular text-xs text-rox-text-mid flex items-center gap-1">
              <IconClock size={11} /> 52 นาที
            </span>
          </div>

          <div className="space-y-2">
            {[
              { idx: 1, w: "Warm-up", body: "Easy run 6 นาที + ดัด 5 นาที", t: "11:00" },
              { idx: 2, w: "Set 1-4", body: "Run 1km @ 4:30 → Wall Balls 30 ครั้ง @ 9kg → พัก 90s", t: "32:00", hi: true },
              { idx: 3, w: "Cooldown", body: "Easy walk 8 นาที + mobility สะโพก", t: "9:00" },
            ].map((b) => (
              <div
                key={b.idx}
                className={`flex items-start gap-3 rounded-lg p-3 ${
                  b.hi ? "bg-rox-primary/10 ring-1 ring-rox-primary/30" : "rox-glass"
                }`}
              >
                <span className="flex items-center justify-center w-6 h-6 rounded-md bg-white/8 text-xs font-mono text-rox-text-hi shrink-0">
                  {b.idx}
                </span>
                <div className="flex-1">
                  <p className="text-rox-text-hi text-sm font-medium">{b.w}</p>
                  <p className="text-xs text-rox-text-mid leading-relaxed">{b.body}</p>
                </div>
                <span className="text-xs text-rox-text-lo rox-tabular shrink-0">
                  {b.t}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 bg-rox-primary hover:bg-rox-primary-glow text-white font-medium py-2.5 rounded-lg transition-colors">
              <IconBolt size={14} /> เริ่มเทรน
            </button>
            <button className="rox-glass hover:bg-white/5 text-rox-text-mid hover:text-rox-text-hi text-sm px-4 py-2.5 rounded-lg transition-colors">
              เลื่อน
            </button>
          </div>
        </GlassCard>
      </div>
    </SectionShell>
  );
}
