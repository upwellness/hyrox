"use client";

import { GlassCard } from "../_components/GlassCard";
import { HintBadge } from "../_components/HintBadge";
import { ProgressBar, Ring, Sparkline } from "../_components/Charts";
import {
  IconArrowDown,
  IconArrowUp,
  IconBolt,
  IconClock,
  IconFlame,
  IconHeart,
  IconMoon,
  IconTrophy,
} from "../_components/Icons";

/**
 * Today — เลียนแบบหน้าจอ "วันนี้" บน mobile
 * โชว์ Card stack แบบ bento — ตามที่ระบุใน PRD §7.2 Screen 2
 */
export function Today() {
  return (
    <SectionShell
      id="today"
      eyebrow="หน้าจอ · วันนี้"
      title="เปิดแอปแล้วเห็นทุกอย่างที่ต้องทำ"
      body="ดูสถานะวันนี้ใน 0.5 วินาที — งานเทรนวันนี้ การพักฟื้น แมโครที่เหลือ น้ำหนัก สรุปข้อมูลที่ AI วิเคราะห์ให้แล้ว"
      hint={{
        id: "hint-today",
        title: "หน้าแรกเมื่อเปิดแอป",
        body: "ROXENGINE จัดลำดับสิ่งที่สำคัญที่สุดให้ก่อน — งานเทรน, recovery, อาหาร, น้ำหนัก, และ insight จาก AI หนึ่งอันต่อวัน",
        order: 2,
      }}
    >
      <div className="grid md:grid-cols-3 gap-4">
        {/* Race countdown */}
        <GlassCard variant="primary" className="md:col-span-2 relative overflow-hidden">
          <div className="absolute -top-14 -right-14 w-44 h-44 rounded-full bg-rox-primary/20 blur-3xl" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-rox-text-lo mb-1">
                อีก D-58 → Hyrox Bangkok
              </p>
              <p className="text-3xl font-bold text-rox-text-hi rox-tabular leading-tight">
                1:24:33
              </p>
              <p className="text-xs text-rox-text-mid mt-1 rox-tabular">
                คาดเวลา · เป้า 1:25:00 · เร็วกว่าเป้า 27 วินาที
              </p>
            </div>
            <span className="rox-glass-strong rounded-full px-3 py-1 text-xs text-rox-perf flex items-center gap-1">
              <IconBolt size={11} /> on track
            </span>
          </div>
        </GlassCard>

        {/* Recovery score */}
        <GlassCard className="flex items-center gap-4">
          <Ring
            value={78}
            label="78"
            sub="พร้อม"
            color="var(--color-rox-perf)"
            size={72}
          />
          <div className="flex-1">
            <p className="text-[10px] uppercase tracking-widest text-rox-text-lo mb-1 flex items-center gap-1.5">
              <IconHeart size={11} /> การพักฟื้น
            </p>
            <p className="text-rox-text-hi text-sm">คะแนนพักฟื้นดี · เทรนเต็มได้</p>
            <div className="mt-2 text-xs text-rox-text-mid flex items-center gap-3 rox-tabular">
              <span>
                HRV <span className="text-rox-perf">62</span>
              </span>
              <span>
                RHR <span className="text-rox-text-hi">48</span>
              </span>
            </div>
          </div>
        </GlassCard>

        {/* Today session */}
        <GlassCard className="md:col-span-2">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-rox-primary/15 text-rox-primary-glow">
                <IconFlame size={18} />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-rox-text-lo">
                  วันนี้ · 18:30 น.
                </p>
                <p className="text-rox-text-hi font-semibold">
                  Brick: 4 รอบ Run 1km + Wall Balls 30 ครั้ง
                </p>
              </div>
            </div>
            <button className="bg-rox-primary hover:bg-rox-primary-glow text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">
              เริ่มเลย
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="rox-glass rounded-lg px-3 py-2">
              <p className="text-[10px] text-rox-text-lo uppercase tracking-wider">
                ระยะเวลา
              </p>
              <p className="text-rox-text-hi font-semibold rox-tabular">~52 นาที</p>
            </div>
            <div className="rox-glass rounded-lg px-3 py-2">
              <p className="text-[10px] text-rox-text-lo uppercase tracking-wider">
                เป้า HR
              </p>
              <p className="text-rox-text-hi font-semibold rox-tabular">
                152–168 bpm
              </p>
            </div>
            <div className="rox-glass rounded-lg px-3 py-2">
              <p className="text-[10px] text-rox-text-lo uppercase tracking-wider">
                Pace วิ่ง
              </p>
              <p className="text-rox-text-hi font-semibold rox-tabular">
                4:30/km
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Sleep */}
        <GlassCard className="flex items-center gap-4">
          <Ring
            value={88}
            label="7:42"
            sub="นอน"
            color="var(--color-rox-recovery)"
            size={72}
          />
          <div>
            <p className="text-[10px] uppercase tracking-widest text-rox-text-lo flex items-center gap-1.5">
              <IconMoon size={11} /> เมื่อคืน
            </p>
            <p className="text-rox-text-hi text-sm">deep 1:42 · REM 1:50</p>
            <p className="text-xs text-rox-perf mt-1 flex items-center gap-1">
              <IconArrowUp size={10} /> +14 นาที จากค่าเฉลี่ย
            </p>
          </div>
        </GlassCard>

        {/* Macros */}
        <GlassCard className="md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] uppercase tracking-widest text-rox-text-lo flex items-center gap-1.5">
              <IconFlame size={11} /> อาหารวันนี้
            </p>
            <span className="text-[11px] text-rox-caution flex items-center gap-1">
              <IconArrowUp size={10} /> วัน Brick +50g คาร์บ
            </span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[
              { l: "พลังงาน", v: "2,140", t: "3,100", u: "kcal", c: "var(--color-rox-primary)" },
              { l: "โปรตีน", v: "138", t: "165", u: "g", c: "var(--color-rox-strain)" },
              { l: "คาร์บ", v: "260", t: "420", u: "g", c: "var(--color-rox-caution)" },
              { l: "ไขมัน", v: "62", t: "82", u: "g", c: "var(--color-rox-recovery)" },
            ].map((m) => (
              <div key={m.l}>
                <p className="text-[10px] text-rox-text-lo uppercase tracking-wider">
                  {m.l}
                </p>
                <p className="text-rox-text-hi text-base font-semibold rox-tabular leading-tight">
                  {m.v}
                  <span className="text-rox-text-lo text-xs"> / {m.t}{m.u}</span>
                </p>
                <ProgressBar
                  value={(parseInt(m.v, 10) / parseInt(m.t, 10)) * 100}
                  color={m.c}
                  height={4}
                />
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Weight trend */}
        <GlassCard>
          <p className="text-[10px] uppercase tracking-widest text-rox-text-lo mb-1">
            น้ำหนัก (avg 7 วัน)
          </p>
          <div className="flex items-end gap-2 mb-2">
            <p className="text-3xl font-bold text-rox-text-hi rox-tabular leading-none">
              74.2
            </p>
            <p className="text-xs text-rox-text-mid mb-1">kg</p>
            <p className="text-[11px] text-rox-perf ml-auto flex items-center gap-1">
              <IconArrowDown size={10} /> -0.4 kg / 2wk
            </p>
          </div>
          <Sparkline
            data={[75.3, 75.1, 74.9, 74.9, 74.7, 74.5, 74.3, 74.2]}
            width={240}
            height={40}
            color="var(--color-rox-recovery)"
          />
        </GlassCard>

        {/* AI insight */}
        <GlassCard variant="strong" className="md:col-span-3 flex items-start gap-3">
          <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-rox-recovery/15 text-rox-recovery shrink-0">
            <IconTrophy size={18} />
          </span>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-[10px] uppercase tracking-widest text-rox-text-lo">
                AI Coach · มุมที่ควรดูวันนี้
              </p>
              <HintBadge
                order={3}
                id="hint-ai-insight"
                title="AI Coach Insight"
                body="แอปวิเคราะห์ข้อมูลเทรน + พักฟื้น + อาหาร แล้วสรุปสิ่งที่ควรรู้วันละ 1 ประเด็น — ไม่ใช่ noise หลายอัน เพื่อให้คุณโฟกัส"
              />
            </div>
            <p className="text-rox-text-hi text-sm leading-relaxed">
              <span className="text-rox-perf font-medium">Wall ball cycle</span> ของคุณเฉลี่ย{" "}
              <span className="font-mono">2.8 วินาที/ครั้ง</span> ดีกว่า median อายุกลุ่มเดียวกัน
              12% แต่{" "}
              <span className="text-rox-caution font-medium">Sled Push split</span>{" "}
              ช้ากว่า median 9% — แนะนำเพิ่ม heavy sled 2 ครั้งใน 4 สัปดาห์ก่อนแข่ง
            </p>
          </div>
        </GlassCard>
      </div>
    </SectionShell>
  );
}

// shared section shell
export function SectionShell({
  id,
  eyebrow,
  title,
  body,
  hint,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  hint?: { id: string; title: string; body: string; order: number };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="px-4 py-16 sm:py-20 scroll-mt-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-rox-primary mb-2 flex items-center gap-2">
              {eyebrow}
              {hint && (
                <HintBadge
                  id={hint.id}
                  title={hint.title}
                  body={hint.body}
                  order={hint.order}
                />
              )}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-rox-text-hi mb-2 leading-tight">
              {title}
            </h2>
            <p className="text-rox-text-mid max-w-2xl">{body}</p>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
