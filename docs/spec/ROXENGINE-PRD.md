# ROXENGINE — Product Requirements Document (PRD)

**Working name:** ROXENGINE
**Tagline:** *The operating system for hybrid performance.*
**Author:** Product / Design
**Date:** 2026-05-23
**Status:** Draft v1.0
**Tags:** `hyrox` `hybrid-athlete` `performance` `mobile-first` `electron` `nextjs`

---

## 0. TL;DR

A Hyrox-native performance platform that unifies **training, nutrition, body composition, supplements, recovery, race execution, and community** into one app for serious amateur to pro Hyrox athletes. Differentiated by station-level race intelligence, brick-day fueling guidance, and a body-comp ↔ performance feedback loop that no existing app does well.

- **Market:** ~1M global Hyrox athletes by end of 2025/26 season, growing 50–100% YoY.
- **Wedge:** Personalized **race-time predictor + pacing model** + **brick-day fueling** that competitors can't match because they lack Hyrox-specific data.
- **Business model:** Freemium SaaS (Free / Pro / Elite tiers) + Coach Marketplace + Hardware/Affiliate revenue.
- **Target ARR (Year 3):** $12–25M base case, $40M+ stretch.

---

## 1. Problem Statement

Hyrox is the fastest-growing global mass-participation sport (~750k → ~1M athletes in two seasons, 100+ events on 5 continents, 57 races in season 8). Athletes training for it are **hybrid athletes** — they need simultaneous expertise in running economy, lactate-threshold work, max strength, glycolytic stations, body composition, and race-day execution.

**Today, serving these athletes is a mess.** A typical Hyrox-serious athlete uses 4–7 disconnected apps: Garmin/Whoop for tracking, MacroFactor/MyFitnessPal for nutrition, FITR/TrainHeroic for programming, Notes app for body comp, Strava for community, plus a Sheets file with their goal pace. None of these tools share data, none of them understand Hyrox-specific demands (sled push, wall ball cycle time, brick fatigue), and none of them tell the athlete:

- *"At your current fitness, can you go sub-1:20?"*
- *"You have 2 wall-ball workouts and a 90-min Z2 brick tomorrow — what should you eat?"*
- *"Your sled-pull split was 12% slower than your last race — here is a 4-week fix."*
- *"You cut 2 kg in 6 weeks but your run pace dropped 8 sec/km — should you keep cutting?"*

**Cost of not solving:** Athletes plateau, get injured (lower back, hip flexors, patellar tendon are the top three), spend $200–400/month on 1:1 coaching they can't afford long-term, or churn out of the sport. The market is moving from "general fitness" to "hybrid performance" — whichever platform owns the connective tissue (data + AI + Hyrox-native intelligence) owns the category.

---

## 2. Target Users

### Primary Persona — "Competitive Amateur" (~70% of TAM)
- **Age:** 28–42
- **Profile:** White-collar professional, 6–12 training hours/week, has done 1–4 Hyrox races, has a sub-1:30 goal
- **Pain:** Fragmented tools, generic plans, doesn't know pacing, eats by feel
- **Spend:** Already pays for Whoop + Garmin + MacroFactor + occasional coach drop-ins → $30–80/month on fitness stack
- **Trigger to buy:** Has a race booked in 8–16 weeks

### Secondary Persona — "Aspiring Pro / Age-Group Podium" (~10% of TAM)
- **Age:** 22–38
- **Profile:** 15–25+ training hours/week, often has a coach, targeting World Championships qualification
- **Pain:** Wants data depth, station-by-station optimization, race execution checklists
- **Spend:** $200–500/month on coaching + supplements; will pay premium tier

### Tertiary Persona — "Newcomer" (~20% of TAM)
- **Age:** 25–48
- **Profile:** Did first race or signed up for one, intimidated by station mechanics
- **Pain:** Doesn't know where to start; needs structure
- **Spend:** Low willingness to pay initially; conversion target via Free → Pro within 8 weeks

### Negative Persona (NOT our target)
- Pure CrossFit athletes (different sport)
- Bodybuilders (no aerobic component)
- Casual gym-goers (no race motivation)

---

## 3. Goals

1. **Activation:** 60% of new sign-ups complete onboarding + log 1 workout within 7 days.
2. **Habit:** 40% of activated users return ≥4 days/week in month 1.
3. **Conversion:** 12% Free → Pro conversion within 30 days; 25% within 90 days.
4. **Race outcomes:** Of users who race with a ROXENGINE plan, **70% finish within ±5% of their predicted race time**.
5. **Retention:** 70% paid 6-month retention; 50% 12-month.
6. **NPS:** ≥50 among Pro tier subscribers by Month 6.
7. **Revenue:** $1M ARR by end of Year 1; $8M by end of Year 2; $20M by end of Year 3 (base case).

---

## 4. Non-Goals (Out of Scope for v1)

| Non-Goal | Why |
|---|---|
| **Replacing Whoop / Garmin hardware** | Capital-intensive; we integrate with their data instead. |
| **Powerlifting or pure bodybuilding programs** | Different sport; would dilute Hyrox-native brand. |
| **Live in-event tracking / chip timing** | Hyrox owns the timing infrastructure; we'd be a parasite. Partner instead. |
| **Social network / DMs / video sharing** | Strava + Instagram already serve this; we focus on community around training data, not media. |
| **Medical / clinical features (diagnosis, prescriptions)** | Regulatory burden; we surface labs but interpret them as athlete data, not medical. |
| **Cross-sport generalization (triathlon, marathon, CrossFit) at launch** | Comes in V3 after we own Hyrox; expanding too early kills positioning. |
| **Multi-language support beyond EN at launch** | Add DE, FR, ES in V2 — strong Hyrox markets but English serves >70% in Year 1. |

---

## 5. User Stories

### Onboarding & Profile
- As a **new user**, I want to enter my Hyrox race history, training availability, and current PRs so the app builds a plan for me without 30 minutes of setup.
- As a **new user**, I want to connect Garmin/Whoop/Apple Health in two taps so my training data flows automatically.
- As a **new user with no Hyrox experience**, I want a "first race" diagnostic that gives me a realistic goal time and a training plan.

### Training
- As an **athlete**, I want a weekly plan that adapts to my recent sleep, HRV, and missed sessions so I'm not just following a static PDF.
- As an **athlete**, I want a brick workout that pairs a 1km run with a wall-ball block and gives me cues on cycle time and breathing.
- As an **athlete with a goal time**, I want target paces for runs and target split times for each of the 8 stations.
- As an **athlete**, I want to log a sled push and have the app understand it (load, distance, RPE) without me typing free text.

### Nutrition
- As an **athlete**, I want my daily macro targets to shift up on brick/threshold days and down on rest days, automatically.
- As an **athlete on race week**, I want a meal-by-meal carb-loading plan from -48h to start gun.
- As an **athlete**, I want intra-race fueling recommended based on my projected finish time, body weight, and sweat profile.

### Body Composition
- As an **athlete**, I want a weight + photo + circumference log that triages noise vs signal.
- As an **athlete**, I want my projected race time to update when my body composition changes (so I see "cutting 2 kg improves projected time by 38s, but only if you keep protein at 2.0g/kg").
- As an **athlete**, I want DEXA scan integration so my regional lean mass is in the same place as my training.

### Supplements
- As an **athlete**, I want a personalized, evidence-tier-ranked supplement stack — not a brand-influenced one.
- As an **athlete**, I want timing reminders for caffeine (75 min pre), creatine (daily), and beta-alanine (split doses), with race-week protocol changes flagged.
- As a **Pro-tier athlete competing under a Hyrox License**, I want to verify all my supplements are WADA/Informed-Sport compliant.

### Race Day
- As an **athlete in race week**, I want a daily countdown checklist (gear, fuel, sleep, mental cues).
- As an **athlete in the corral**, I want a "Race Mode" that shows my target splits, fueling schedule, and pacing strategy on my phone or watch.
- As an **athlete after the race**, I want my actual splits ingested and a debrief: what worked, what to fix, what to train next.

### Community
- As an **athlete**, I want to find training partners and athletes targeting my goal time in my city.
- As a **competitive athlete**, I want a leaderboard against my age group, gender, and goal time — not just everyone.
- As an **athlete with a coach**, I want my coach to see my data and update my plan inside ROXENGINE instead of WhatsApp.

---

## 6. Solution Overview

ROXENGINE is a **mobile-first cross-platform application** (iOS native + responsive web + Electron desktop companion) built around **four data engines** that share a unified athlete model:

### 6.1 The Four Engines

| Engine | What it does | Core IP |
|---|---|---|
| **Race-Time Predictor** | Projects expected Hyrox time + 16-segment splits based on training data, body comp, recent racing | Proprietary regression on >100k anonymized Hyrox race results + training data |
| **Adaptive Plan Engine** | Generates and re-plans the next 7 days based on sleep, HRV, fatigue, missed sessions, calendar | Periodization rules + sport-specific load model |
| **Brick Fueling Engine** | Recommends pre/intra/post nutrition for each session based on session type, duration, time of day | Custom nutrient timing logic combining ISSN guidelines with hybrid-session demands |
| **Body Comp ↔ Performance Loop** | Models how weight, lean mass, fat mass changes affect projected race time | Power-to-weight + run economy modeling |

These four engines feed a single **Athlete State** object (training load, recovery score, projected race time, fueling state, supplement adherence) which powers every screen.

### 6.2 Information Architecture

```
ROXENGINE
├─ Today (default tab)              ← Adaptive daily card stack
├─ Train                            ← Plan, calendar, sessions, library
│  ├─ This Week
│  ├─ Race Plan (4–24 wk view)
│  ├─ Session Library (200+ Hyrox-specific)
│  └─ Brick Workouts
├─ Fuel                             ← Nutrition + hydration + supplements
│  ├─ Today (macros + meals)
│  ├─ Pantry / Recipes
│  ├─ Supplement Stack
│  └─ Race-Week Protocol
├─ Body                             ← Composition + biometrics
│  ├─ Weight & Composition
│  ├─ DEXA / Lab integration
│  ├─ Photos & Measurements
│  └─ Sleep / HRV / Recovery
├─ Race                             ← Race mode + history + predictor
│  ├─ Upcoming Races
│  ├─ Race-Time Predictor
│  ├─ Race Mode (live)
│  └─ Past Races & Debriefs
└─ Community                        ← Athletes, coaches, leaderboards
   ├─ Find Athletes
   ├─ Coach Marketplace
   ├─ Leaderboards (age/gender/goal)
   └─ Squads (groups)
```

---

## 7. UI/UX Design

### 7.1 Design System: ROXENGINE OS

**Design language reference:** Whoop (data-dense recovery) + Strava (performance social) + MacroFactor (analytical nutrition) + Linear (premium dark UI craftsmanship). Reject Calm/Headspace softness; reject CrossFit hyper-aggression; reject MyFitnessPal consumer clutter.

#### Style
- **Primary style:** **Dark-first Minimalism with Tactical Data Density**
- **Secondary accents:** Subtle glassmorphism on overlay layers (race mode, modals); bento-grid composition on the Today dashboard.
- **Override of generic guidance:** Dark mode IS the default (a deliberate violation of "avoid dark mode by default" — justified because athletes train at dawn/dusk, race in arenas with stage lighting, and the reference cohort (Whoop, Strava night theme) sets the expectation).

#### Color Palette

| Role | Hex | CSS Variable | Usage |
|---|---|---|---|
| **Surface 0** (deepest bg) | `#06070A` | `--surface-0` | App background |
| **Surface 1** (cards) | `#0F1115` | `--surface-1` | Cards, sheets |
| **Surface 2** (raised) | `#171A22` | `--surface-2` | Modals, popovers |
| **Surface 3** (interactive) | `#22262F` | `--surface-3` | Hover, pressed |
| **Border** | `#2A2F3A` | `--border` | Hairlines, dividers |
| **Text Hi** | `#F4F5F7` | `--text-hi` | Primary text |
| **Text Mid** | `#A8AEBC` | `--text-mid` | Secondary text |
| **Text Lo** | `#5B6275` | `--text-lo` | Captions, hints |
| **Primary** (Power Orange) | `#FF5A1F` | `--primary` | CTAs, hero data, race-mode |
| **Primary Glow** | `#FF7A3D` | `--primary-glow` | Hover, gradient stops |
| **Accent — Performance** | `#22D3A0` | `--accent-perf` | "Good" / on-target metrics |
| **Accent — Caution** | `#F5C84A` | `--accent-caution` | "Watch" / yellow zone |
| **Accent — Strain** | `#E6394A` | `--accent-strain` | "Hard" / red zone, alerts |
| **Accent — Recovery** | `#5B8DEF` | `--accent-recovery` | Sleep, HRV, recovery zones |

Rationale: **Power Orange** as primary signals heat/intensity (used by Strava red, Whoop's orange strain) without being a pure alarm color. Four functional accents map directly to athlete states (Performance, Caution, Strain, Recovery) so charts use color as semantic data, not decoration.

#### Typography

| Use | Font | Source |
|---|---|---|
| **Display / data hero** | **Söhne Breit** or fallback **Geist** (variable) | Custom or [Vercel Geist](https://vercel.com/font) |
| **UI body** | **Inter** (variable, 100–900) | [Google Fonts](https://fonts.google.com/specimen/Inter) |
| **Monospace / splits / timers** | **JetBrains Mono** (variable) | [Google Fonts](https://fonts.google.com/specimen/JetBrains+Mono) |

Sizing (mobile baseline 16px):
- Display: 48/56 — Race time, key KPIs
- H1: 32/40 — Screen titles
- H2: 24/32 — Section headers
- Body: 16/24 — Default
- Caption: 13/18 — Labels, hints
- Mono-data: 14/20 tabular-nums — Splits, paces, weights

Always use `font-variant-numeric: tabular-nums` for numeric data so columns align.

#### Effects & Motion
- Hover/press: 180ms cubic-bezier(0.4, 0, 0.2, 1)
- Page transitions: 280ms shared-element where possible
- Data updates: 600ms ease-out morph (e.g., chart bars filling)
- Race-mode pulse: 1.2s pulse on next-station card
- Respect `prefers-reduced-motion`

#### Anti-patterns (Do NOT do)
- Emojis as data icons (use Lucide / custom SVG)
- Pure black `#000` background (kills depth) — use `#06070A`
- Saturated rainbow gradients (consumer-fitness aesthetic)
- More than 3 chart types on one screen
- Time-of-day greetings ("Good morning!" infantilizes serious athletes)
- Streak/gamification badges (we serve performance, not retention theatre)

---

### 7.2 Key Screens

> All sizes given at 390×844 (iPhone 14/15) baseline. Web/desktop are responsive.

#### Screen 1: Onboarding (5 steps, ~3 min)
```
Step 1 — Goal           [What's your next race? + target time slider]
Step 2 — History        [PRs: 5k, sled, wall balls, last Hyrox time]
Step 3 — Availability   [Days/week, hours/week, equipment access]
Step 4 — Integrations   [Garmin / Whoop / Apple / Strava connect]
Step 5 — Profile        [Weight, height, sex, age, DOB for plan calibration]
```
**Design:** One question per screen, large input affordance, swipeable, "skip" never disabled.
**Anti-pattern avoided:** Long form-style onboarding.

#### Screen 2: Today (default tab)
Vertical scroll, bento-style cards stacked:

1. **Race Countdown Card** — D-XX to next race, projected time vs goal, status dot (green/yellow/red)
2. **Today's Session Card** — Big block: session type, target intensity, duration, "Start" button (full-bleed Primary Orange)
3. **Recovery Tile + Strain Tile** (2-up grid) — Sleep score, HRV trend, yesterday's strain
4. **Fuel Today Card** — Macro rings, current/target, "Log meal" CTA
5. **Body Card** — Weekly avg weight delta, body fat trend sparkline
6. **What to Watch** — One AI insight per day ("Your run pace dropped 4% this week — likely cumulative fatigue, deload Friday")

#### Screen 3: Train > This Week
- **Top:** Week summary band (sessions completed, planned hours, weekly load score)
- **Middle:** 7 columns (M T W T F S S), each with stacked session pills (color = type: run blue, strength orange, brick purple, recovery green)
- **Bottom:** "Re-plan week" CTA — opens an explanation modal showing what changed and why

#### Screen 4: Session Detail (mid-workout)
- **Header:** Session name, target intensity zone, total time
- **Body:** Step-by-step block list (e.g., "Run 1km @ 4:30/km" → "Wall balls 30 reps @ 9kg" → "Rest 90s")
- **Bottom:** Live timer + current block highlighted + heart-rate ring (if watch connected) + Skip / Done / Note
- **Race-mode sibling:** Same shell but Hyrox-specific (8 runs + 8 stations + Roxzones)

#### Screen 5: Fuel > Today
- **Top:** 4 macro rings (kcal, P/C/F) with current/target — taps open detail
- **Middle:** Meal stack — Breakfast / Pre-WO / Post-WO / Lunch / Dinner / Snacks; each row shows summary; tap to expand or log
- **Side:** Today's targets adjusted up/down based on session intensity, flagged "↑ Brick day +50g carbs"

#### Screen 6: Body > Composition
- **Top:** Weight chart (90-day, weekly avg overlay)
- **Middle:** Body comp tiles — Fat %, Lean kg, Visceral (if DEXA) — each with trend arrow
- **Bottom:** Photo timeline (front/side/back, monthly), measurement log

#### Screen 7: Supplements > Stack
- **Top:** Today's schedule (timeline view — Creatine 6am, Caffeine 75min pre-WO, Magnesium 9pm)
- **Middle:** Active stack cards — each supplement with dose, evidence tier (T1/T2/T3 badge), adherence (% taken last 14d), and link to research
- **Bottom:** "Race week protocol" toggle that auto-switches doses 7–14 days out

#### Screen 8: Race > Race Mode (live during race)
- **Pre-start:** Lock screen with target time + first-segment pace
- **During:** Single dominant glance — Current segment (Run 3 of 8), Target pace, Actual pace, Banked time vs target, Next fuel cue ("Gel at end of Run 4")
- **Between segments:** Roxzone screen — fuel reminder + breathing protocol + next-station cue
- **Post:** Auto-debrief with chip-timer ingestion when official results post

#### Screen 9: Community > Leaderboards
- Filters: Age group / Sex / Goal time band / Region / Time period
- List view: rank, athlete (anonymous handle option), recent race time, follow CTA
- Detail: athlete profile (their permission-gated stats), shared workouts

#### Screen 10: Coach Marketplace
- Search by certification (Hyrox Performance Coach L1/L2), specialty, price, language, availability
- Coach profile cards: photo, credentials, sample plan, reviews, price/month, "Apply" CTA
- ROXENGINE Verified badge for coaches who have completed our integration certification

---

### 7.3 UX Principles

1. **Glanceability first.** The Today screen and Race Mode must be readable in 0.5s — large numerals, semantic color, minimal chrome.
2. **Show the math.** When the AI says "deload Friday," expose the reasoning behind it (HRV trend, RPE drift, week-load score). Athletes don't trust black boxes.
3. **Default to the next action.** Every screen has one obvious next CTA. Avoid choice paralysis.
4. **Quiet by default, loud when it matters.** Status alerts use Strain Red sparingly — overuse turns it into noise.
5. **Watch-first when possible.** Race mode, session timers, recovery glance — should all work on Apple Watch / Garmin / Wear OS with phone in pocket.
6. **Coach-visible, athlete-owned.** Coaches see athlete data via permission, never the other way round.
7. **Data sovereignty.** Athletes own their data; export to CSV/JSON in one tap.

---

## 8. Requirements

### 8.1 Must-Have (P0 — MVP, 0–9 months)

#### M1. Onboarding & Profile
- Multi-step onboarding (<5 min, 5 screens)
- Hyrox race history capture (last 3 race times + splits if available)
- Goal-time slider with feasibility check
- Integrations: Apple Health, Garmin Connect, Strava — at minimum

**Acceptance criteria:**
- Given a new user, when they complete onboarding, then a personalized 4–24 week plan is generated within 5 seconds.
- Given an Apple Health connection, when historical workouts exist, then the system imports the last 90 days within 30s.

#### M2. Training Plan & Sessions
- Adaptive 4-week rolling plan with weekly re-plan trigger (manual + auto)
- Session types: Z2 run, threshold, VO2 intervals, strength (full library), brick (Hyrox-specific), mobility, race simulation
- Live session player (timer, blocks, HR if connected)
- Manual workout log with structured input for Hyrox stations (sled load + distance, wall-ball reps + height + load, etc.)

**Acceptance criteria:**
- Given a missed session, when the user opens the app the next day, then the plan re-balances without losing peak phase logic.
- Given a session in progress, when the user pauses, then state persists across app kill/relaunch.

#### M3. Race-Time Predictor (v1)
- Inputs: PRs, recent training load, body weight, prior race results
- Outputs: Projected total time + 16-segment splits + 80% confidence interval
- Updates weekly + when significant new data lands

**Acceptance criteria:**
- Given ≥3 weeks of training data, when the predictor runs, then 80% of predictions fall within ±10% of actual race time.

#### M4. Nutrition (Basic)
- Daily macro targets (TDEE + activity-adjusted)
- Food log (barcode + database — license a USDA + branded foods set)
- Brick-day auto-adjustment of macros
- Hydration log (water + electrolytes)

#### M5. Body Composition
- Weight log (daily, weekly avg surfaced)
- Photo capture (front/side/back, gated by time, comparison view)
- Body fat % input (manual or import from BIA/DEXA)
- Trend charts

#### M6. Recovery
- Sleep import (Apple Health / Garmin / Whoop / Oura)
- HRV trend
- Subjective wellness (5-q daily)
- Plan adapts off recovery signals

#### M7. Race Mode (v1)
- Goal-time pacing screen
- Audio/haptic cues at split boundaries
- Post-race debrief with chip-timer ingestion (manual or via HYROX API if available)

#### M8. Account, Billing, Settings
- Email + Apple/Google sign-in
- Subscription via Stripe + App Store IAP
- Privacy controls (anonymize handle, export data, delete account)

---

### 8.2 Nice-to-Have (P1 — V2, 9–18 months)

- **N1. Supplement Stack module** with dosing, timing, evidence tier, Informed-Sport verification, race-week protocol switch
- **N2. Coach Marketplace** (two-sided — coach onboarding, athlete request, billing rev-share)
- **N3. Community & Squads** — Find athletes by goal time + city, private squad chat, shared training calendars
- **N4. Leaderboards** with age/gender/goal-time filters; integrate with Hyresult / HyroxDataLab feeds
- **N5. DEXA / lab-result ingestion** — PDF parse or manual structured input; bloodwork module
- **N6. AI Coach Chat** — Conversational interface to ask "should I do my Z2 run today?" with full athlete-state context
- **N7. Female athlete layer** — Cycle tracking, phase-aware periodization, iron/ferritin alerts
- **N8. Apple Watch / Wear OS app** — Glanceable session player + race mode
- **N9. Multi-language** — DE, FR, ES (top Hyrox markets after EN)
- **N10. Equipment partner integrations** — Concept2 Ergdata, SkiErg API, smart sleds (Hyrox Box, etc.)

---

### 8.3 Future Considerations (P2 — V3+, 18+ months)

- **F1. Cross-sport expansion** — Triathlon, marathon, OCR (Spartan/Tough Mudder); reposition as the hybrid-athlete OS
- **F2. Wearable hardware** — ROXENGINE-branded sweat-tested HR strap or pacing-cue armband
- **F3. Live events / virtual Hyrox** — Run a global virtual race series leveraging chip-less timing via wearable
- **F4. B2B / gym SaaS** — White-label for HYROX Training Clubs (~500+ globally), give them a coach dashboard + member onboarding
- **F5. Genomics + microbiome integration** — Premium personalization layer (regulatory caution required)
- **F6. Insurance / longevity partnerships** — Sell aggregated, anonymized athlete data as a health-positive cohort

---

## 9. Business Model

### 9.1 Pricing Tiers

| Tier | Price (USD) | Who | What you get |
|---|---|---|---|
| **Free** | $0 | Newcomers, evaluators | Onboarding, manual logging, 1 plan generation, read-only race predictor, community read access. No adaptive re-plan, no integrations beyond Apple Health, no nutrition logging. |
| **Pro** | **$14.99/mo or $119/yr** | Competitive amateurs (target ~70% of paid) | Full training engine, adaptive plans, all integrations, nutrition module, body comp, recovery, race mode, supplement stack, community participation |
| **Elite** | **$29.99/mo or $249/yr** | Aspiring pro / age-group podium (target ~25% of paid) | Everything in Pro + AI Coach Chat, female athlete layer, advanced analytics (lactate-aware models, station-by-station benchmarks vs cohort percentile), priority support, DEXA + lab parsing, custom periodization |
| **Coach** | **$49/mo per coach** + 15% rev share on marketplace bookings | Online coaches (~5% of paid users) | Coach dashboard, manage up to 20 athletes, plan templates, marketplace listing |
| **Team / Gym** | **$199–$499/mo per gym** | HYROX Training Clubs (V3) | White-label dashboard, up to 100 members, branded onboarding |

**Pricing anchors:** Whoop $30/mo, Future $200/mo, MacroFactor $6/mo, TrainingPeaks $20/mo, ROXFIT premium $10/mo. ROXENGINE Pro sits between MacroFactor and Whoop; Elite is half the price of a human coach.

### 9.2 Revenue Streams

1. **Subscription (primary, ~80% of revenue at maturity)** — Pro + Elite tiers
2. **Coach Marketplace rev share (~10%)** — 15% of $100–$400/mo coach engagements, with ROXENGINE collecting payment + handling chargebacks
3. **Affiliate commerce (~5%)** — Verified-clean supplement partnerships (Momentous, Thorne, Maurten), training gear (Nike Hyrox, PUMA, Reebok). Curated, evidence-gated.
4. **Sponsored content (~3%)** — Carefully placed, never in workouts. E.g., race-event partner banners, post-race recovery sponsor.
5. **B2B / Gym SaaS (~2% Year 1, growing to ~15% Year 3)** — HYROX Training Club partnerships

### 9.3 Unit Economics (Base case, Year 2)

- **CAC (paid acquisition):** $35 blended (ads $50, organic/referral $15)
- **ARPU (paid):** ~$160/yr blended (Pro/Elite mix)
- **Gross margin:** 78% (infra + content licensing + payment fees)
- **LTV @ 70% 12-month retention, 3-yr horizon:** ~$320
- **LTV/CAC:** 9.1× (very healthy; above 3× is good SaaS)
- **Payback period:** ~3 months

### 9.4 Go-to-Market

**Phase 1 — Wedge (Months 0–6):** Build cult-following among UK + DACH + US Hyrox communities. Influencer partnerships with mid-tier Hyrox athletes (10k–100k Instagram followers). Free tier as Trojan horse. Race-time predictor as the viral hook ("Find your real Hyrox time").

**Phase 2 — Race-tied launches (Months 6–18):** Activate at major Hyrox events (London, NY, Hamburg, Sydney) with on-site booths, free Pro trials for racers, deep coach partnerships. Sponsor 3–5 Elite 15 athletes for authentic positioning.

**Phase 3 — Platform (Months 18+):** Coach Marketplace + Gym SaaS. Partner negotiations with HYROX HQ for official integration (preferred: race result ingestion, athlete license verification, anti-doping supplement verification).

### 9.5 Market Size

- **TAM (2026):** ~1M active Hyrox athletes × $200 avg willing-to-spend = ~$200M
- **TAM (2028 estimate):** ~3–5M athletes (incl. cross-sport hybrid) × $250 = ~$750M–$1.25B
- **SAM (English-speaking, 2026):** ~$140M
- **SOM Year 3 target:** 5–8% SAM = $7–11M (conservative); 15% stretch = $20M+

### 9.6 Competitive Positioning

| Competitor | What they do well | Where we win |
|---|---|---|
| **HYROX Official App** | Race info, leaderboards, license mgmt | We do training, nutrition, body comp, race execution; partner on official data |
| **ROXFIT** | Hyrox-native tracker, AI assistant | Deeper training engine, nutrition + body comp integration, predictor accuracy |
| **TrainRox / HyRhythm** | Apple Watch UX | Full-platform breadth, web/desktop coach view |
| **Whoop / Oura** | Recovery | We use them as inputs; we don't compete on hardware |
| **MacroFactor / Carbon** | Nutrition adaptive TDEE | We embed equivalent logic with Hyrox session context |
| **TrainingPeaks / FITR** | Coach delivery | We are athlete-first, coach-secondary; coach features come V2 |
| **Future / Caliber** | 1:1 human coaching | We offer marketplace at lower price point + AI coaching layer |

**Defensibility moats:**
1. **Hyrox-specific dataset** — Race results + training data correlations no general fitness app has
2. **Race-time predictor accuracy** — Hardest single feature to copy; becomes our marketing engine
3. **Network effects** — Coach marketplace + community + leaderboards
4. **HYROX HQ partnership** — Pursue exclusive data integration (race results, license verification) as moat

---

## 10. Success Metrics

### 10.1 Leading Indicators (track from Day 1)

| Metric | Target (90-day) | Measurement |
|---|---|---|
| **New-user activation** (onboarding + 1 workout in 7d) | ≥60% | Cohort report, in-app event |
| **D1 / D7 / D30 retention** | 60% / 35% / 20% (Free); 80% / 65% / 55% (Pro) | Cohort analytics |
| **Weekly active users / monthly active** (stickiness) | ≥0.50 for Pro | DAU/MAU |
| **Workouts logged per active week (Pro)** | ≥4.5 | Event tracking |
| **Plan re-plan rate (auto + manual)** | ≥1/week per active Pro user | Engine telemetry |
| **Free → Pro conversion 30d / 90d** | 12% / 25% | Funnel |
| **Race-mode usage on race day (of users with upcoming race)** | ≥70% | Event tracking |

### 10.2 Lagging Indicators

| Metric | Target (12-month) | Measurement |
|---|---|---|
| **Race-time prediction accuracy (within ±5%)** | ≥70% | Post-race ingestion |
| **6-mo paid retention** | 70% | Stripe / IAP cohort |
| **NPS (Pro tier)** | ≥50 | In-app survey |
| **Support ticket / MAU** | ≤2% | Support tooling |
| **Coach marketplace GMV** | $500k Y1 / $5M Y2 | Marketplace tx data |
| **Annual Recurring Revenue (ARR)** | $1M Y1 / $8M Y2 / $20M Y3 | Finance |
| **Magic number / CAC payback** | <6 months | Finance |

---

## 11. Technical Architecture (Notes)

> Detailed engineering spec is a separate document; high-level here so PRD reflects feasibility.

- **Frontend mobile:** SwiftUI (iOS), Jetpack Compose (Android V2)
- **Frontend web/desktop:** Next.js (this repo) — coach view, athlete web companion; **Electron** wraps web for offline-capable desktop coach use (existing project foundation)
- **Backend:** Node.js + tRPC, PostgreSQL + TimescaleDB (time-series athlete data), Redis (sessions + queues)
- **AI/ML:** Python services (FastAPI) for Predictor, Brick Fueling Engine, AI Coach Chat. Models: gradient-boosted trees for predictor; LLM-backed coach (Claude Sonnet/Opus for Elite tier, smaller for Pro)
- **Integrations:** Apple HealthKit, Garmin Connect API, Whoop API, Strava API, Polar, Oura, Concept2; OAuth for all
- **Data:** Anonymized opt-in athlete dataset to train predictor over time; GDPR + CCPA compliant; data export in CSV/JSON
- **Observability:** Datadog + Sentry; product analytics via Amplitude or PostHog

---

## 12. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| **HYROX HQ launches competing official app** | Position as complement, not competitor; pursue partnership early; differentiate on AI coaching + nutrition that HYROX won't build |
| **Race-time predictor accuracy fails to ship** | Soft launch with conservative confidence intervals; expand dataset via free tier first; can degrade to "rules-based" if ML model under-performs |
| **Wearable API access blocked or rate-limited** | Multi-source ingestion (Apple Health as universal fallback); manual entry never disabled |
| **CAC blows out as channel matures** | Lean on community/influencer/event-tied GTM; race-time predictor as viral lever; defer paid acquisition until LTV proves |
| **Sport plateaus or shrinks (Hyrox bubble)** | V3 cross-sport expansion plan; hybrid-athlete framing is sport-agnostic |
| **Regulatory issues with supplement/nutrition advice** | Position as educational not medical; require disclaimers; integrate licensed dietitians for Elite tier |
| **Coach marketplace 2-sided cold start** | Recruit 50 vetted coaches pre-launch with free 6-month listing; auto-match athletes to coaches for first 6 months |

---

## 13. Open Questions

| # | Question | Owner | Blocking? |
|---|---|---|---|
| Q1 | Does HYROX HQ provide an official athlete-data API, or do we need to scrape Hyresult? | Partnerships/Legal | Blocking for V1 race ingestion |
| Q2 | Can we license race result data from Hyresult/HyroxDataLab? | Partnerships | Non-blocking; have fallback |
| Q3 | What ML accuracy threshold do we need before publishing the predictor publicly (±5%? ±10%?) | Data Science | Blocking |
| Q4 | Should the AI Coach Chat be Elite-only or upsell trigger on Pro? | Product/Pricing | Non-blocking; testable |
| Q5 | Do we build native Apple Watch in MVP or defer? | Engineering | Defer to V1.5 unless watch UX is the wedge |
| Q6 | Supplement affiliate revenue — exclusive partner (e.g., Momentous) or marketplace? | Business | Non-blocking |
| Q7 | Anti-doping verification — license Informed-Sport database or use NSF Certified for Sport? | Legal/Product | Blocking for Elite-tier supplement claim |
| Q8 | Coach onboarding gate — Hyrox Performance Coach cert required, or own bar? | Trust & Safety | Blocking before marketplace launch |
| Q9 | Female athlete cycle layer — partner with FitrWoman or build in-house? | Product/Engineering | Non-blocking; V2 |
| Q10 | Do we collect ethnicity/regional demographics for predictor fairness audit? | Legal/Data | Should resolve pre-launch |
| Q11 | Is the existing Next.js + Electron repo the right foundation for the web/desktop companion, or should we re-platform? | Engineering | Resolve in Tech Spec |

---

## 14. Timeline & Phasing

| Phase | Duration | Key Deliverables |
|---|---|---|
| **0. Discovery & Spec** | Now → +6 wk | This PRD signed off, Tech Spec, Design System v1, 30 athlete interviews |
| **1. MVP (P0)** | 6 wk → +9 mo | iOS + Web Pro tier, predictor v1, training engine, nutrition basics, race mode, recovery imports |
| **2. V2 (P1)** | +9 mo → +18 mo | Coach Marketplace, Community, Supplements, DEXA/labs, AI Coach Chat, female layer, Watch app |
| **3. V3 (P2)** | +18 mo → +30 mo | Cross-sport expansion, Gym SaaS, hardware exploration |

**Hard deadlines:**
- **2026 Hyrox Season 8 kick-off (Sep 2026):** MVP must be in App Store/Play before this date for season-long acquisition
- **2026 World Championships (June 2026, Stockholm):** Late MVP / soft launch event — high-density acquisition opportunity even with beta
- **Spring 2027 — Coach Marketplace live** for race-prep season (Sep 2027 onward)

---

## 15. Definition of Done (MVP)

- [ ] iOS app submitted to App Store + approved
- [ ] Responsive Web app live (athlete-facing read-only + Coach beta dashboard)
- [ ] Apple Health + Garmin + Strava + Whoop integrations live
- [ ] Onboarding completion rate ≥60% in last 14-day cohort
- [ ] Predictor MAE within ±10% on holdout set of 200 real races
- [ ] Stripe + App IAP live, plan tier toggles work
- [ ] Privacy policy, ToS, data export, account deletion all functioning
- [ ] Race Mode tested at 1 live Hyrox event with ≥20 athletes
- [ ] NPS survey infrastructure in place
- [ ] Logging, alerting, on-call rotation operational
- [ ] Support inbox staffed (in-app + email)

---

## 16. Appendix — Research Summary (Condensed)

Full research: see [research notes](./research-notes.md).

- **Sport:** Hyrox is fixed-format (8×1km run + 8 functional stations); race times 50–130 min; ~1M global athletes 2025/26; growing 50–100% YoY.
- **Athlete needs:** Hybrid training (Z2 + threshold + VO2 + strength + station-specific work); 5–25 hrs/wk; protein 1.6–2.2 g/kg; carbs 5–10 g/kg; sleep 7–9h.
- **Supplements (Tier 1):** Creatine 3–5g/day, caffeine 3–6 mg/kg pre, beta-alanine 3.2–6.4g/day, protein, electrolytes, vit D, omega-3.
- **Body comp:** Men 8–14% BF / Women 16–22% BF for competitive; DEXA every 8–16 wk; weekly avg weight more reliable than daily.
- **Recovery:** HRV trend > daily score; sleep extension 1–2 hr boosts performance; deload every 3–5 wk.
- **Pain points:** Fragmented tools (4–7 apps), generic plans, no Hyrox-specific benchmarks, pacing uncertainty, supplement confusion, brick-day fueling gap, expensive coaching.
- **Market gaps:** True all-in-one Hyrox-native platform, station-level intelligence, body-comp ↔ performance integration, mid-tier coaching, female athlete layer.

---

**End of PRD v1.0 — Open for review.**
