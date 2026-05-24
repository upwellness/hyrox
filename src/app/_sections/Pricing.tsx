"use client";

import { SectionShell } from "./Today";
import { GlassCard } from "../_components/GlassCard";
import { IconArrowRight, IconCheck } from "../_components/Icons";

const TIERS = [
  {
    name: "ฟรี",
    price: "฿0",
    period: "ตลอดไป",
    desc: "เริ่มต้นทดลอง — ดูจะใช่หรือเปล่า",
    cta: "เริ่มเลย",
    features: [
      "Onboarding + ทำนายเวลา 1 ครั้ง",
      "ลอกการเทรนด้วยมือ",
      "เชื่อม Apple Health",
      "ดู community + leaderboard ได้",
    ],
    locked: ["แผนปรับอัตโนมัติ", "อาหาร / body comp", "Race Mode"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "฿499",
    period: "/เดือน",
    desc: "สำหรับ amateur ที่จริงจัง · ครอบคลุมที่สุด",
    cta: "ทดลอง 14 วัน ฟรี",
    features: [
      "ทุกอย่างใน Free",
      "แผนเทรน adaptive + วางใหม่อัตโนมัติ",
      "เชื่อม Garmin / Whoop / Strava ทั้งหมด",
      "โภชนาการ + Brick-day macro adjust",
      "Body composition + sleep + HRV",
      "Race Mode + race-week protocol",
      "Supplement stack (T1+T2)",
      "Community + ส่งข้อความหาเพื่อน",
    ],
    locked: ["AI Coach Chat", "DEXA/lab parsing", "Female athlete layer"],
    highlight: true,
  },
  {
    name: "Elite",
    price: "฿999",
    period: "/เดือน",
    desc: "สำหรับเป้า Pro / podium age-group",
    cta: "ทดลอง 14 วัน ฟรี",
    features: [
      "ทุกอย่างใน Pro",
      "AI Coach Chat — ถามได้ทุกอย่าง 24/7",
      "Station-by-station percentile vs cohort",
      "Female athlete layer (cycle + iron)",
      "Lab + DEXA report parsing",
      "Custom periodization (16-24 wk)",
      "Priority support (ตอบใน 4 ชม.)",
    ],
    locked: [],
    highlight: false,
  },
];

export function Pricing() {
  return (
    <SectionShell
      id="pricing"
      eyebrow="ราคา · คุ้มกว่าโค้ชส่วนตัว 10 เท่า"
      title="เลือกแพ็กเกจตามเป้าหมาย"
      body="ทุกแพ็กเกจมาพร้อมการันตี: ถ้าเวลาแข่งจริงไม่อยู่ในกรอบ ±5% ของที่ทำนาย คืนเงินค่าเดือนแข่งให้ — เราเชื่อในระบบเรา"
      hint={{
        id: "hint-pricing",
        title: "Pricing & Money-back",
        body: "Pro/Elite มี 14 วัน ทดลองฟรี ยกเลิกได้ทันที · ถ้าเวลาแข่งจริงห่างจากที่ทำนาย > 5% คืนเงินค่าเดือนแข่งให้",
        order: 9,
      }}
    >
      <div className="grid md:grid-cols-3 gap-4">
        {TIERS.map((t) => (
          <GlassCard
            key={t.name}
            variant={t.highlight ? "primary" : "default"}
            className={`relative flex flex-col ${
              t.highlight ? "md:scale-[1.02]" : ""
            }`}
          >
            {t.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rox-primary text-white text-[10px] uppercase tracking-widest font-semibold px-2 py-1 rounded-full">
                แนะนำ
              </span>
            )}
            <div className="mb-4">
              <p className="text-[11px] uppercase tracking-widest text-rox-text-lo mb-1">
                แพ็กเกจ {t.name}
              </p>
              <div className="flex items-baseline gap-1.5">
                <p className="text-4xl font-bold text-rox-text-hi rox-tabular">
                  {t.price}
                </p>
                <p className="text-sm text-rox-text-mid">{t.period}</p>
              </div>
              <p className="text-xs text-rox-text-mid mt-2 leading-relaxed">
                {t.desc}
              </p>
            </div>

            <div className="space-y-2 flex-1 mb-5">
              {t.features.map((f) => (
                <div key={f} className="flex items-start gap-2">
                  <span className="flex items-center justify-center w-4 h-4 rounded-full bg-rox-perf/15 text-rox-perf mt-0.5 shrink-0">
                    <IconCheck size={10} />
                  </span>
                  <span className="text-rox-text-hi text-xs leading-relaxed">
                    {f}
                  </span>
                </div>
              ))}
              {t.locked.map((f) => (
                <div key={f} className="flex items-start gap-2 opacity-50">
                  <span className="w-4 h-4 rounded-full bg-white/5 mt-0.5 shrink-0" />
                  <span className="text-rox-text-mid text-xs leading-relaxed line-through">
                    {f}
                  </span>
                </div>
              ))}
            </div>

            <button
              className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 font-medium text-sm transition-colors ${
                t.highlight
                  ? "bg-rox-primary hover:bg-rox-primary-glow text-white"
                  : "rox-glass hover:bg-white/5 text-rox-text-hi"
              }`}
            >
              {t.cta} <IconArrowRight size={14} />
            </button>
          </GlassCard>
        ))}
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-3 text-center text-xs text-rox-text-mid">
        <div className="rox-glass rounded-xl p-3">
          <p className="text-rox-text-hi font-medium mb-0.5">ยกเลิกได้ทันที</p>
          ใน 1 คลิก · ไม่มีคำถาม ไม่มีโทรตาม
        </div>
        <div className="rox-glass rounded-xl p-3">
          <p className="text-rox-text-hi font-medium mb-0.5">ข้อมูลของคุณ</p>
          export CSV/JSON ได้ทุกเมื่อ · ลบบัญชี = ลบข้อมูล
        </div>
        <div className="rox-glass rounded-xl p-3">
          <p className="text-rox-text-hi font-medium mb-0.5">การันตีผล</p>
          ทำนายห่าง &gt;5% = คืนเงินค่าเดือนแข่ง
        </div>
      </div>
    </SectionShell>
  );
}
