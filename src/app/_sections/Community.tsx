"use client";

import { GlassCard } from "../_components/GlassCard";
import { SectionShell } from "./Today";
import { IconChevronRight, IconTrophy, IconUsers } from "../_components/Icons";

const LB = [
  { rank: 1, name: "นัท · BKK", time: "1:18:22", div: "M 30-34", you: false },
  { rank: 2, name: "ปาน · CNX", time: "1:19:48", div: "M 30-34", you: false },
  { rank: 3, name: "คุณ", time: "1:21:14", div: "M 30-34", you: true },
  { rank: 4, name: "เจมส์ · BKK", time: "1:22:30", div: "M 30-34", you: false },
  { rank: 5, name: "โอม · HKT", time: "1:23:55", div: "M 30-34", you: false },
];

const COACHES = [
  {
    name: "โค้ชเค",
    badge: "HYROX L2",
    desc: "ดูแลแอตหลีทระดับ Pro 8 คน · เน้น hybrid + sled mechanics",
    price: 8900,
    rating: 4.9,
    spots: 2,
  },
  {
    name: "Coach Tom",
    badge: "HYROX L1 · TH-ENG",
    desc: "Online programming + video review รายสัปดาห์",
    price: 4500,
    rating: 4.7,
    spots: 5,
  },
  {
    name: "พี่บอย",
    badge: "S&C · CISSN",
    desc: "เน้น strength + sleep + nutrition integration",
    price: 6500,
    rating: 4.8,
    spots: 3,
  },
];

export function Community() {
  return (
    <SectionShell
      id="community"
      eyebrow="หน้าจอ · คอมมูนิตี้"
      title="คนที่เข้าใจสิ่งที่คุณทำ"
      body="หาคนแข่งเป้าเดียวกันในเมืองคุณ ดู leaderboard ตามอายุ-เพศ-เป้าเวลา หรือเลือกโค้ชที่ปั้นนักกีฬาระดับเดียวกับคุณมาก่อน"
      hint={{
        id: "hint-community",
        title: "Coach Marketplace + Leaderboards",
        body: "leaderboard กรองตามอายุ/เพศ/เป้าเวลา ไม่ใช่ปนกันทั้งโลก · marketplace มีโค้ช Hyrox Performance Coach ที่ผ่านการตรวจสอบ พร้อม rev-share กับแอป",
        order: 8,
      }}
    >
      <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-4">
        {/* Leaderboard */}
        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <p className="text-rox-text-hi font-semibold flex items-center gap-2">
              <IconTrophy size={16} className="text-rox-caution" />
              Leaderboard
            </p>
            <span className="text-[11px] text-rox-text-mid">M 30-34 · BKK · เป้า 1:25</span>
          </div>

          <div className="space-y-1.5">
            {LB.map((u) => (
              <div
                key={u.rank}
                className={`flex items-center gap-3 rounded-lg p-2.5 ${
                  u.you
                    ? "bg-rox-primary/10 ring-1 ring-rox-primary/30"
                    : "rox-glass"
                }`}
              >
                <span className="w-6 text-right text-rox-text-lo font-mono text-xs">
                  {u.rank}
                </span>
                <span className="flex-1 text-sm text-rox-text-hi">
                  {u.name}
                  {u.you && (
                    <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-rox-primary/20 text-rox-primary-glow">
                      คุณ
                    </span>
                  )}
                </span>
                <span className="text-sm rox-tabular text-rox-text-hi font-medium">
                  {u.time}
                </span>
              </div>
            ))}
          </div>

          <button className="mt-3 w-full text-xs text-rox-text-mid hover:text-rox-text-hi flex items-center justify-center gap-1 py-2 transition-colors">
            ดูทั้งหมด <IconChevronRight size={11} />
          </button>
        </GlassCard>

        {/* Coach marketplace */}
        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <p className="text-rox-text-hi font-semibold flex items-center gap-2">
              <IconUsers size={16} className="text-rox-recovery" />
              Coach Marketplace
            </p>
            <span className="text-[11px] text-rox-text-mid">โค้ชที่ ROXENGINE ตรวจสอบ</span>
          </div>

          <div className="space-y-2">
            {COACHES.map((c) => (
              <div
                key={c.name}
                className="rox-glass rounded-lg p-3 flex items-center gap-3"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-rox-primary/30 to-rox-recovery/30 text-rox-text-hi font-semibold shrink-0">
                  {c.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-rox-text-hi text-sm font-medium truncate">
                      {c.name}
                    </p>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-rox-perf/15 text-rox-perf font-mono">
                      {c.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-rox-text-mid leading-tight truncate">
                    {c.desc}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-rox-text-hi rox-tabular">
                    ฿{c.price.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-rox-text-lo">/เดือน</p>
                  <p className="text-[10px] text-rox-caution mt-0.5">
                    ⭐ {c.rating} · เหลือ {c.spots} ที่
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-3 w-full text-xs text-rox-primary-glow hover:text-rox-primary flex items-center justify-center gap-1 py-2 transition-colors">
            ดูโค้ชทั้งหมด <IconChevronRight size={11} />
          </button>
        </GlassCard>
      </div>
    </SectionShell>
  );
}
