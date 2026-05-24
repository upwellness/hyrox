"use client";

import { GlassCard } from "../_components/GlassCard";
import { HintBadge } from "../_components/HintBadge";
import { Ring, Sparkline } from "../_components/Charts";
import { IconArrowRight, IconBolt, IconClock } from "../_components/Icons";

/**
 * Hero — บรรยาย value prop + preview Race-Time Predictor (จุดเด่นหลัก)
 */
export function Hero() {
  return (
    <section id="hero" className="px-4 pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-5xl">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          {/* Left — pitch */}
          <div>
            <div className="inline-flex items-center gap-2 rox-glass rounded-full pl-2 pr-3 py-1 mb-5 rox-fade-in">
              <span className="w-2 h-2 rounded-full bg-rox-perf rox-pulse" />
              <span className="text-xs text-rox-text-mid">
                เปิดให้ใช้แล้วก่อน Hyrox Season 8 · กันยา 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-rox-text-hi mb-5 rox-fade-in">
              ระบบเดียวจบ
              <br />
              <span className="bg-gradient-to-r from-rox-primary-glow to-rox-primary bg-clip-text text-transparent">
                สำหรับนักกีฬา Hyrox
              </span>
            </h1>

            <p className="text-rox-text-mid text-base sm:text-lg leading-relaxed mb-7 max-w-xl">
              รวมแผนเทรน อาหาร body composition อาหารเสริม การพักฟื้น และแผนวันแข่ง
              ไว้ในที่เดียว — ทำนายเวลาแข่งระดับสถานี ปรับแผนตามนอนหลับและ HRV
              ทุกวัน ไม่ต้องสลับแอป 5-7 ตัวอีกต่อไป
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a
                href="#pricing"
                className="group inline-flex items-center gap-2 bg-rox-primary hover:bg-rox-primary-glow text-white font-medium px-5 py-3 rounded-xl transition-colors rox-glow-primary"
              >
                เริ่มฟรี ใช้ได้เลย
                <IconArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </a>
              <a
                href="#today"
                className="inline-flex items-center gap-2 rox-glass hover:bg-white/5 text-rox-text-hi font-medium px-5 py-3 rounded-xl transition-colors"
              >
                ดูหน้าจอจริง
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-rox-text-mid">
              <div className="flex items-center gap-2">
                <span className="text-rox-perf">✓</span> ภาษาไทยทุกหน้า
              </div>
              <div className="flex items-center gap-2">
                <span className="text-rox-perf">✓</span> เชื่อม Garmin/Whoop/Apple Health
              </div>
              <div className="flex items-center gap-2">
                <span className="text-rox-perf">✓</span> ฟรี ไม่ต้องใช้บัตรเครดิต
              </div>
            </div>
          </div>

          {/* Right — Predictor preview */}
          <div className="rox-fade-in">
            <GlassCard variant="primary" padding="lg" className="relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-rox-primary/15 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest text-rox-text-lo">
                      Race-Time Predictor
                    </span>
                    <HintBadge
                      order={1}
                      id="hint-predictor"
                      title="หัวใจของ ROXENGINE"
                      body="ระบบทำนายเวลาแข่ง Hyrox ของคุณจากข้อมูลเทรน + body composition + ผลแข่งเก่า แม่นยำ ±5% สำหรับ 70% ของผู้ใช้ และอัปเดตทุกสัปดาห์"
                    />
                  </div>
                  <span className="flex items-center gap-1 text-[11px] text-rox-perf">
                    <IconBolt size={11} /> สด
                  </span>
                </div>

                <p className="text-xs text-rox-text-mid mb-1">เวลาที่คาดว่าจะวิ่งได้</p>
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-5xl sm:text-6xl font-bold text-rox-text-hi rox-tabular leading-none">
                    1:24
                    <span className="text-rox-primary">:33</span>
                  </span>
                </div>
                <p className="text-xs text-rox-text-mid mb-5 rox-tabular">
                  ความเชื่อมั่น ±2.1% · เป้าหมาย 1:25:00 · เร็วกว่าเป้า 0:27
                </p>

                {/* trend */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex-1">
                    <p className="text-[10px] text-rox-text-lo uppercase tracking-wider mb-1">
                      แนวโน้ม 12 สัปดาห์
                    </p>
                    <Sparkline
                      data={[5340, 5310, 5280, 5260, 5230, 5210, 5180, 5160, 5140, 5120, 5100, 5073]}
                      width={220}
                      height={48}
                      color="var(--color-rox-perf)"
                    />
                  </div>
                  <Ring
                    value={87}
                    label="87"
                    sub="ฟิตเนส"
                    color="var(--color-rox-perf)"
                    size={70}
                  />
                </div>

                {/* split sample */}
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { l: "Run x 8", v: "4:38", c: "perf" },
                    { l: "SkiErg", v: "4:12", c: "perf" },
                    { l: "Sled Push", v: "2:18", c: "caution" },
                    { l: "Wall Balls", v: "4:50", c: "perf" },
                  ].map((s) => (
                    <div key={s.l} className="rox-glass rounded-lg py-2">
                      <p className="text-[9px] text-rox-text-lo uppercase tracking-wider">
                        {s.l}
                      </p>
                      <p
                        className={`text-sm font-semibold rox-tabular ${
                          s.c === "caution" ? "text-rox-caution" : "text-rox-text-hi"
                        }`}
                      >
                        {s.v}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-rox-text-mid">
                  <IconClock size={12} className="text-rox-caution" />
                  <span>
                    Sled Push เป็นจุดเสียเวลามากที่สุด — กดเข้าไปดูแผนแก้ใน 4 สัปดาห์
                  </span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* trust strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { k: "1M+", v: "นักกีฬา Hyrox ทั่วโลก 2026" },
            { k: "100+", v: "อีเวนต์ใน Season 8" },
            { k: "±5%", v: "ความแม่นทำนายเวลา" },
            { k: "7", v: "ระบบรวมในแอปเดียว" },
          ].map((s) => (
            <div key={s.k} className="rox-glass rounded-xl px-4 py-3">
              <p className="text-2xl font-bold text-rox-text-hi rox-tabular">{s.k}</p>
              <p className="text-xs text-rox-text-mid">{s.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
