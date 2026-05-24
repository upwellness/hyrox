"use client";

import { GlassCard } from "../_components/GlassCard";
import { SectionShell } from "./Today";
import { Ring, Sparkline, VerticalBars } from "../_components/Charts";
import { IconArrowDown, IconHeart, IconScale } from "../_components/Icons";

export function Body() {
  return (
    <SectionShell
      id="body"
      eyebrow="หน้าจอ · ร่างกาย"
      title="Body Composition ผูกกับเวลาแข่งของคุณ"
      body="ลด 2 กก. จะวิ่งเร็วขึ้นจริงไหม? ระบบโชว์ผลกระทบของน้ำหนัก-มวลกล้าม-ไขมัน ต่อเวลา Hyrox ที่คาด — รู้ก่อนตัดสินใจ cut/bulk"
      hint={{
        id: "hint-body",
        title: "Body Comp ↔ Performance Loop",
        body: "ระบบ model power-to-weight + run economy ของคุณ บอกว่าน้ำหนักเปลี่ยน ±X กก. จะส่งผลต่อเวลาแข่งเท่าไร เพื่อให้ตัดสินใจได้ด้วยข้อมูล",
        order: 6,
      }}
    >
      <div className="grid md:grid-cols-3 gap-4">
        {/* Weight + composition */}
        <GlassCard className="md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <p className="text-rox-text-hi font-semibold flex items-center gap-2">
              <IconScale size={16} className="text-rox-recovery" /> น้ำหนัก 90 วัน
            </p>
            <span className="text-xs text-rox-perf flex items-center gap-1 rox-tabular">
              <IconArrowDown size={10} /> -2.1 kg / 12 wk
            </span>
          </div>

          <div className="flex items-end gap-4 mb-2">
            <p className="text-5xl font-bold text-rox-text-hi rox-tabular leading-none">
              74.2
            </p>
            <p className="text-xs text-rox-text-mid mb-2">
              kg · ค่าเฉลี่ย 7 วัน
            </p>
          </div>
          <p className="text-[11px] text-rox-text-lo mb-3">
            ค่ารายวันคือ noise — ดูเส้นเฉลี่ยรายสัปดาห์เพื่อตัดสินใจ
          </p>

          <Sparkline
            data={[
              76.3, 76.1, 75.9, 75.8, 75.6, 75.5, 75.4, 75.3, 75.2, 75.0, 74.9, 74.8,
              74.7, 74.6, 74.5, 74.4, 74.3, 74.2,
            ]}
            width={520}
            height={80}
            color="var(--color-rox-recovery)"
          />

          <div className="grid grid-cols-3 gap-3 mt-5">
            <div className="rox-glass rounded-lg p-3">
              <p className="text-[10px] text-rox-text-lo uppercase tracking-wider">
                ไขมัน (DEXA)
              </p>
              <p className="text-rox-text-hi text-xl font-bold rox-tabular">
                11.4<span className="text-sm text-rox-text-lo">%</span>
              </p>
              <p className="text-[11px] text-rox-perf">เป้า 8-14%</p>
            </div>
            <div className="rox-glass rounded-lg p-3">
              <p className="text-[10px] text-rox-text-lo uppercase tracking-wider">
                Lean Mass
              </p>
              <p className="text-rox-text-hi text-xl font-bold rox-tabular">
                63.2<span className="text-sm text-rox-text-lo">kg</span>
              </p>
              <p className="text-[11px] text-rox-perf">+0.4 kg / 12wk</p>
            </div>
            <div className="rox-glass rounded-lg p-3">
              <p className="text-[10px] text-rox-text-lo uppercase tracking-wider">
                FFMI
              </p>
              <p className="text-rox-text-hi text-xl font-bold rox-tabular">21.3</p>
              <p className="text-[11px] text-rox-text-mid">ช่วง 20-23</p>
            </div>
          </div>
        </GlassCard>

        {/* Sleep + HRV side */}
        <div className="space-y-4">
          <GlassCard>
            <p className="text-[10px] uppercase tracking-widest text-rox-text-lo mb-3 flex items-center gap-1.5">
              <IconHeart size={11} className="text-rox-strain" /> HRV (RMSSD) · 14 วัน
            </p>
            <div className="flex items-end justify-between mb-2">
              <p className="text-3xl font-bold text-rox-text-hi rox-tabular leading-none">
                62
              </p>
              <span className="text-xs text-rox-perf">ค่าฐาน 58</span>
            </div>
            <Sparkline
              data={[55, 58, 60, 57, 56, 59, 61, 60, 62, 61, 63, 62, 60, 62]}
              width={240}
              height={48}
              color="var(--color-rox-strain)"
            />
          </GlassCard>

          <GlassCard>
            <p className="text-[10px] uppercase tracking-widest text-rox-text-lo mb-3">
              นอนหลับ · ค่าเฉลี่ย 7 วัน
            </p>
            <div className="flex items-center justify-between">
              <Ring
                value={88}
                size={64}
                label="88"
                sub="คะแนน"
                color="var(--color-rox-recovery)"
              />
              <div className="text-right">
                <p className="text-rox-text-hi text-xl font-bold rox-tabular">
                  7:38
                </p>
                <p className="text-[11px] text-rox-text-mid">ชม. ต่อคืน</p>
                <p className="text-[11px] text-rox-perf">deep 1:42</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* What-if model */}
        <GlassCard variant="strong" className="md:col-span-3">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-rox-text-lo mb-1">
                What-if · ถ้าน้ำหนักลดอีก 2 กก.
              </p>
              <p className="text-rox-text-hi font-semibold text-base">
                จะวิ่ง Hyrox เร็วขึ้นไหม?
              </p>
            </div>
            <span className="text-xs text-rox-text-mid">
              อิงจาก power-to-weight + run economy ของคุณ
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-4 items-center">
            <div className="text-center">
              <p className="text-[10px] text-rox-text-lo uppercase">ปัจจุบัน</p>
              <p className="text-4xl font-bold text-rox-text-hi rox-tabular leading-tight">
                1:24:33
              </p>
              <p className="text-xs text-rox-text-mid">74.2 kg · 11.4% BF</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-rox-text-lo uppercase">ถ้า 72.2 kg</p>
              <p className="text-4xl font-bold text-rox-perf rox-tabular leading-tight">
                1:23:55
              </p>
              <p className="text-xs text-rox-perf">เร็วขึ้น 38 วินาที</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-rox-text-lo uppercase">เงื่อนไข</p>
              <p className="text-rox-text-hi text-sm leading-relaxed">
                ต้องรักษา lean mass &gt; <span className="rox-tabular">62 kg</span>
                <br />
                <span className="text-rox-caution">ถ้า lean หาย → ช้าลง 11 วินาที</span>
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Station percentile */}
        <GlassCard className="md:col-span-3">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] uppercase tracking-widest text-rox-text-lo">
              เทียบกับกลุ่มอายุ-เพศเดียวกัน · เปอร์เซนต์ไทล์
            </p>
            <span className="text-xs text-rox-text-mid">ยิ่งสูง ยิ่งเร็ว</span>
          </div>
          <VerticalBars
            data={[88, 84, 62, 71, 79, 83, 76, 91]}
            labels={["Run", "Ski", "Sled+", "Sled-", "BBJ", "Row", "Carry", "WB"]}
            width={520}
            height={120}
            highlight={2}
          />
          <p className="text-xs text-rox-text-mid mt-2">
            <span className="text-rox-caution font-medium">Sled Push</span> เป็นจุดอ่อน
            — อยู่ที่ percentile 62 ขณะที่จุดอื่นเกิน 75
          </p>
        </GlassCard>
      </div>
    </SectionShell>
  );
}
