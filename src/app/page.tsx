import { Nav } from "./_components/Nav";
import { TourProvider } from "./_components/TourProvider";
import { Hero } from "./_sections/Hero";
import { Today } from "./_sections/Today";
import { Train } from "./_sections/Train";
import { Fuel } from "./_sections/Fuel";
import { Body } from "./_sections/Body";
import { Race } from "./_sections/Race";
import { Community } from "./_sections/Community";
import { Pricing } from "./_sections/Pricing";
import { CTA } from "./_sections/CTA";

/**
 * ROXENGINE — Landing + Showcase Web App
 *
 * โครงสร้าง:
 *   Nav (sticky)
 *   Hero — predictor preview, value prop, trust strip
 *   Today — bento dashboard demo
 *   Train — week plan + session detail
 *   Fuel — macros + supplement stack
 *   Body — composition + what-if model
 *   Race — race mode + checklist
 *   Community — leaderboard + coaches
 *   Pricing — 3 tiers
 *   CTA — final conversion
 *
 * Hint system:
 *   - TourProvider จัดการ tour state + render overlay
 *   - HintBadge ลง anchor ใน section ที่ต้องอธิบาย
 *   - first visit แสดง auto-tour, ปุ่ม "คู่มือเริ่มต้น" floating ขวาล่าง
 */
export default function HomePage() {
  return (
    <TourProvider>
      <Nav />
      <Hero />
      <Today />
      <Train />
      <Fuel />
      <Body />
      <Race />
      <Community />
      <Pricing />
      <CTA />
    </TourProvider>
  );
}
