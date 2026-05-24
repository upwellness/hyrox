"use client";

import { GlassCard } from "../_components/GlassCard";
import { IconArrowRight, IconBolt } from "../_components/Icons";

export function CTA() {
  return (
    <section className="px-4 pb-20">
      <div className="mx-auto max-w-5xl">
        <GlassCard variant="strong" padding="lg" className="relative overflow-hidden">
          <div className="absolute -top-32 -right-20 w-80 h-80 rounded-full bg-rox-primary/15 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-rox-recovery/15 blur-3xl" />

          <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-6 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rox-glass rounded-full pl-2 pr-3 py-1 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-rox-perf" />
                <span className="text-xs text-rox-text-mid">รับ Pro ฟรี 90 วัน · ก่อน Hyrox BKK</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-rox-text-hi leading-tight mb-3">
                เริ่มทำนายเวลา Hyrox ของคุณวันนี้
              </h2>
              <p className="text-rox-text-mid text-sm sm:text-base mb-5 leading-relaxed">
                ใช้เวลา 3 นาทีกรอกข้อมูลพื้นฐาน รับเวลาคาดหมาย + แผนเทรน 4
                สัปดาห์แรกทันที — ไม่ต้องใช้บัตรเครดิต
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#hero"
                  className="inline-flex items-center gap-2 bg-rox-primary hover:bg-rox-primary-glow text-white font-medium px-6 py-3 rounded-xl transition-colors rox-glow-primary"
                >
                  <IconBolt size={16} /> เริ่มฟรี 3 นาที
                  <IconArrowRight size={16} />
                </a>
                <a
                  href="#community"
                  className="text-sm text-rox-text-mid hover:text-rox-text-hi transition-colors"
                >
                  หรือดูโค้ชก่อน →
                </a>
              </div>
            </div>

            <div className="space-y-2">
              {[
                { k: "30,000+", v: "นักกีฬาในระบบ" },
                { k: "4.8 ★", v: "App Store rating" },
                { k: "94%", v: "ยังคงใช้หลัง 6 เดือน" },
              ].map((s) => (
                <div
                  key={s.k}
                  className="rox-glass rounded-xl px-4 py-3 flex items-baseline justify-between"
                >
                  <span className="text-2xl font-bold text-rox-text-hi rox-tabular">
                    {s.k}
                  </span>
                  <span className="text-xs text-rox-text-mid">{s.v}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* footer mini */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-rox-text-lo">
          <p>© 2026 ROXENGINE · สร้างมาเพื่อนักกีฬา Hyrox โดยเฉพาะ</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-rox-text-mid transition-colors">
              นโยบายความเป็นส่วนตัว
            </a>
            <a href="#" className="hover:text-rox-text-mid transition-colors">
              เงื่อนไขบริการ
            </a>
            <a href="#" className="hover:text-rox-text-mid transition-colors">
              ติดต่อ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
