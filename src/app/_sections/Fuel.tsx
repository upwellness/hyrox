"use client";

import { GlassCard } from "../_components/GlassCard";
import { SectionShell } from "./Today";
import { MacroRings, ProgressBar } from "../_components/Charts";
import { IconArrowUp, IconClock, IconFlame, IconPill } from "../_components/Icons";

const SUPP_TIERS = {
  T1: { color: "var(--color-rox-perf)", label: "หลักฐานแน่น" },
  T2: { color: "var(--color-rox-caution)", label: "หลักฐานกลาง" },
  T3: { color: "var(--color-rox-text-lo)", label: "เพิ่งเริ่มศึกษา" },
};

const SUPPS = [
  { name: "Creatine Monohydrate", dose: "5 g", time: "08:00 ทุกวัน", tier: "T1", adh: 96 },
  { name: "Caffeine", dose: "300 mg", time: "75 นาที ก่อนเทรน", tier: "T1", adh: 100 },
  { name: "Beta-alanine", dose: "1.6 g × 2", time: "เช้า + ก่อนเทรน", tier: "T1", adh: 88 },
  { name: "Vitamin D3", dose: "2,000 IU", time: "08:00 พร้อมไขมัน", tier: "T1", adh: 92 },
  { name: "Beetroot", dose: "8 mmol", time: "2 ชม. ก่อนแข่ง", tier: "T2", adh: null },
];

export function Fuel() {
  return (
    <SectionShell
      id="fuel"
      eyebrow="หน้าจอ · อาหาร & อาหารเสริม"
      title="โภชนาการที่ปรับตามวันเทรนของคุณ"
      body="วัน Brick คาร์บเพิ่ม วันพักคาร์บลด อาหารเสริมจัดตามหลักฐานวิทยาศาสตร์ ไม่ใช่ตามแบรนด์ — รู้ว่าต้องกินอะไร เมื่อไหร่ ก่อน-ระหว่าง-หลังแข่ง"
      hint={{
        id: "hint-fuel",
        title: "Brick-Day Fueling Engine",
        body: "ระบบคำนวณ macro/timing ตามว่าวันนั้นเป็นวิ่ง brick หรือ strength แล้วบอกว่าควรกินอะไร 1-3 ชม. ก่อนเทรน และฟื้นฟูยังไงหลังเทรน",
        order: 5,
      }}
    >
      <div className="grid md:grid-cols-[1fr_1.2fr] gap-4">
        {/* macros */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <p className="text-rox-text-hi font-semibold flex items-center gap-2">
              <IconFlame size={16} className="text-rox-primary" /> วันนี้ · Brick day
            </p>
            <span className="text-[10px] text-rox-caution flex items-center gap-1">
              <IconArrowUp size={10} /> +50g คาร์บ
            </span>
          </div>

          <div className="flex items-center gap-6 mb-5">
            <div className="relative flex items-center justify-center">
              <MacroRings
                protein={138}
                proteinTarget={165}
                carb={260}
                carbTarget={420}
                fat={62}
                fatTarget={82}
                size={140}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-2xl font-bold text-rox-text-hi rox-tabular leading-none">
                  2,140
                </p>
                <p className="text-[10px] text-rox-text-lo">/ 3,100 kcal</p>
              </div>
            </div>
            <div className="flex-1 space-y-3 text-xs">
              {[
                { l: "โปรตีน", v: 138, t: 165, u: "g", c: "var(--color-rox-strain)" },
                { l: "คาร์บ", v: 260, t: 420, u: "g", c: "var(--color-rox-caution)" },
                { l: "ไขมัน", v: 62, t: 82, u: "g", c: "var(--color-rox-recovery)" },
              ].map((m) => (
                <div key={m.l}>
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-rox-text-mid">{m.l}</span>
                    <span className="text-rox-text-hi font-semibold rox-tabular">
                      {m.v}
                      <span className="text-rox-text-lo">/{m.t}{m.u}</span>
                    </span>
                  </div>
                  <ProgressBar value={(m.v / m.t) * 100} color={m.c} height={5} />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { l: "ก่อนเทรน 60'", v: "ข้าวสวย 1 จาน + กล้วย", c: "rox-caution" },
              { l: "หลังเทรน 30'", v: "Whey 30g + ข้าว 150g", c: "rox-perf" },
              { l: "มื้อเย็น", v: "ไก่ย่าง 200g + ข้าว + ผัก", c: "rox-text-hi" },
            ].map((m, i) => (
              <div key={i} className="rox-glass rounded-lg p-2.5">
                <p className="text-[10px] text-rox-text-lo uppercase tracking-wider">
                  {m.l}
                </p>
                <p className={`text-xs text-${m.c} leading-tight mt-0.5`}>{m.v}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* supplements stack */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <p className="text-rox-text-hi font-semibold flex items-center gap-2">
              <IconPill size={16} className="text-rox-recovery" />
              สแตคอาหารเสริม
            </p>
            <span className="text-[11px] text-rox-text-mid">Informed Sport ผ่านทุกตัว</span>
          </div>

          <div className="space-y-2">
            {SUPPS.map((s) => {
              const t = SUPP_TIERS[s.tier as keyof typeof SUPP_TIERS];
              return (
                <div
                  key={s.name}
                  className="rox-glass rounded-lg p-3 flex items-center gap-3"
                >
                  <span
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0"
                    style={{ color: t.color, background: `${t.color}1a` }}
                    title={t.label}
                  >
                    {s.tier}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-rox-text-hi text-sm font-medium truncate">
                      {s.name}
                    </p>
                    <p className="text-[11px] text-rox-text-mid flex items-center gap-1.5 rox-tabular">
                      <span className="text-rox-text-lo">{s.dose}</span>
                      <span>·</span>
                      <IconClock size={10} />
                      <span>{s.time}</span>
                    </p>
                  </div>
                  {s.adh != null && (
                    <div className="text-right shrink-0">
                      <p className="text-[10px] text-rox-text-lo">14 วัน</p>
                      <p
                        className={`text-sm font-semibold rox-tabular ${
                          s.adh >= 90 ? "text-rox-perf" : "text-rox-caution"
                        }`}
                      >
                        {s.adh}%
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-rox-text-lo mt-3 leading-relaxed">
            T1 = หลักฐานวิทยาศาสตร์แน่น · T2 = ระดับกลาง · T3 = เพิ่งเริ่มศึกษา —
            ระบบจะปรับ dose 7-14 วันก่อนแข่งอัตโนมัติ
          </p>
        </GlassCard>
      </div>
    </SectionShell>
  );
}
