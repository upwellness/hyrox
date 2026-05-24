# การ Deploy ROXENGINE ขึ้น Vercel

## URL ของแอป
- หน้าหลัก ROXENGINE: `/` (root path)

## ขั้นตอน Deploy (มือเปล่า ใช้ Vercel CLI)

```bash
# 1) ติดตั้ง Vercel CLI ถ้ายังไม่มี
npm i -g vercel

# 2) เข้าโฟลเดอร์โปรเจกต์
cd "/path/to/this/project"

# 3) login (ครั้งแรก)
vercel login

# 4) deploy ครั้งแรก (จะถาม config 4-5 คำถาม)
vercel

# 5) deploy production
vercel --prod
```

## Deploy ผ่าน Vercel Dashboard (GUI)

1. push โค้ดขึ้น GitHub แล้ว (repo: upwellness/hyrox)
2. เข้า https://vercel.com/new
3. เลือก `upwellness/hyrox`
4. ระบบจะตรวจจับ Next.js อัตโนมัติ — ไม่ต้องตั้งค่าอะไร
5. กด **Deploy**

## ตั้งค่า ที่ Vercel ต้องการ
- Framework: **Next.js** (auto-detect)
- Build Command: `next build` (auto)
- Output Directory: `.next` (auto)
- Install Command: `npm install` (auto)
- Node version: **20.x** ขึ้นไป (Next.js 16 ต้องการ)

## โครงสร้างไฟล์ ROXENGINE

```
src/app/
├── layout.tsx                    ← Thai font + glassmorphism bg
├── page.tsx                      ← ประกอบทุก section + TourProvider
├── globals.css                   ← @theme tokens + glass utilities
├── _components/
│   ├── Charts.tsx                ← SVG sparkline, ring, bars, progress
│   ├── GlassCard.tsx             ← Glass card 3 variants
│   ├── HintBadge.tsx             ← จุด anchor ของ tour + tooltip
│   ├── Icons.tsx                 ← Inline SVG icon set (21 icons)
│   ├── Nav.tsx                   ← Sticky tab nav
│   └── TourProvider.tsx          ← ระบบ hint/tour จัดการ tour state
└── _sections/
    ├── Hero.tsx                  ← Predictor preview + value prop
    ├── Today.tsx                 ← Bento dashboard + SectionShell (shared)
    ├── Train.tsx                 ← Week plan + session detail
    ├── Fuel.tsx                  ← Macros + supplement stack
    ├── Body.tsx                  ← Composition + what-if model
    ├── Race.tsx                  ← Race mode + checklist
    ├── Community.tsx             ← Leaderboard + coaches
    ├── Pricing.tsx               ← 3 tier table
    └── CTA.tsx                   ← Final conversion
```

## ระบบ Hint (Tour)
- ครั้งแรกที่เปิดแอป — รอ 1.2 วินาที แล้วเด้ง tour อัตโนมัติ
- มีปุ่ม "**คู่มือเริ่มต้น**" ลอยอยู่มุมขวาล่าง — กดเปิด tour ได้ทุกเมื่อ
- 9 step tour อธิบายฟีเจอร์หลัก: Predictor → Today → Train → Fuel → Body → Race → Community → Pricing
- เมื่อจบ tour แล้ว state บันทึกใน `localStorage` (`roxengine.tour.completed`) — ไม่เด้งซ้ำ
- HintBadge แบบ "?" ขนาดเล็ก แทรกในแต่ละ section — hover/focus เพื่อดูคำอธิบาย ได้แม้ไม่เปิด tour

## Design Tokens ที่ใช้

ทั้งหมดอยู่ใน `src/app/globals.css` ภายใต้ `@theme inline` (Tailwind v4 syntax):

- **Surface**: `--color-rox-bg`, `--color-rox-surface-{1..3}`, `--color-rox-border`
- **Text**: `--color-rox-text-{hi|mid|lo}`
- **Brand**: `--color-rox-primary`, `--color-rox-primary-glow`, `--color-rox-primary-deep`
- **Semantic**: `--color-rox-{perf|caution|strain|recovery}`

ใช้เป็น Tailwind utility ได้ทันที เช่น `bg-rox-primary`, `text-rox-perf`, `border-rox-border`

## Glassmorphism Utilities
ใน `globals.css`:
- `.rox-glass` — glass card ปกติ (blur 24px, saturate 140%, border ใส 6%)
- `.rox-glass-strong` — แบบหนาขึ้น (blur 32px, saturate 160%, สำหรับ modal/overlay)
- `.rox-glow-primary` — เงาเรืองสี orange (primary CTA, hero)
- `.rox-bg-gradient` — pattern พื้นหลังของหน้า (radial gradient 3 สี + base)
