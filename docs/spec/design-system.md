# ROXENGINE — Design System v1

Companion to [ROXENGINE-PRD.md](./ROXENGINE-PRD.md). Generated with `ui-ux-pro-max`, then overridden for the athletic data-app context.

---

## 1. Brand Voice

**One sentence:** *Built for athletes who measure everything that matters and ignore everything that doesn't.*

**Tone words:** Focused. Direct. Evidence-based. Confident, never cocky. Quiet by default, loud when it matters.

**What we are NOT:**
- ❌ Hype-bro CrossFit motivational ("CRUSH IT")
- ❌ Soft consumer wellness ("Hey friend! 🌱")
- ❌ Generic SaaS neutral ("Welcome to your dashboard")
- ❌ Gamification theatre ("You earned a streak badge!")

**What we ARE:**
- ✅ "Projected time: 1:24:33. Confidence: ±2.1%."
- ✅ "HRV trending down 3 days. Tomorrow's threshold session moved to Friday."
- ✅ "Sled-pull split was 12% slower than December. 4-week protocol added."

---

## 2. Visual Identity

### 2.1 Style Direction

**Primary:** Dark-first Minimalism + Tactical Data Density
**Secondary touches:** Bento-grid composition (Today screen); subtle glassmorphism (race-mode overlays, modals); monospaced data wherever numbers compare row-to-row.

**Reference set:** Whoop dashboards (data prioritization), Linear (premium dark UI craft), Strava (athletic credibility), MacroFactor (analytical legibility), Apple Fitness rings (clarity of state).

**Deliberate violations of generic guidance:**
- We use dark mode by default. Justified: athletes train at dawn/dusk, race indoors under stage lighting, and the reference category (Whoop, Strava night, Apple Fitness) sets the expectation. Light mode is offered as an opt-in.
- Heavy use of monospaced numerals — counter to "use one font" guidance — because column-aligned data is the product.

---

### 2.2 Color System

#### Surface Scale (Dark)
| Token | Hex | Use |
|---|---|---|
| `--surface-0` | `#06070A` | App background (true near-black, not pure black) |
| `--surface-1` | `#0F1115` | Cards, sheets, default content surface |
| `--surface-2` | `#171A22` | Modals, popovers, raised surfaces |
| `--surface-3` | `#22262F` | Hover, pressed states |
| `--border` | `#2A2F3A` | Hairlines, dividers |

#### Text Scale
| Token | Hex | Contrast vs `--surface-1` |
|---|---|---|
| `--text-hi` | `#F4F5F7` | 16.8:1 ✅ AAA |
| `--text-mid` | `#A8AEBC` | 8.4:1 ✅ AAA |
| `--text-lo` | `#5B6275` | 4.6:1 ✅ AA |

#### Brand & Semantic
| Token | Hex | Purpose |
|---|---|---|
| `--primary` | `#FF5A1F` | **Power Orange** — Primary CTA, hero data, race mode |
| `--primary-glow` | `#FF7A3D` | Hover, gradient stops, glow effects |
| `--primary-deep` | `#C9430F` | Pressed, darker brand contexts |
| `--accent-perf` | `#22D3A0` | **Performance Green** — on-target, "good" zone |
| `--accent-caution` | `#F5C84A` | **Watch Yellow** — caution, near-limit |
| `--accent-strain` | `#E6394A` | **Strain Red** — high intensity, alerts |
| `--accent-recovery` | `#5B8DEF` | **Recovery Blue** — sleep, HRV, restore |

#### Rationale
**Power Orange** as primary signals heat + intensity (echoes Strava's competitive energy, Whoop's strain band) without being a pure alarm color. The four semantic accents map cleanly to athlete states (Performance / Caution / Strain / Recovery) so charts use color as data, not decoration. A chart that uses only these four colors is automatically semantically meaningful.

#### Light Mode (V1.5 optional)
| Token | Hex |
|---|---|
| `--surface-0` | `#F7F8FA` |
| `--surface-1` | `#FFFFFF` |
| `--surface-2` | `#EEF1F5` |
| `--text-hi` | `#0B0E14` |
| `--text-mid` | `#4A5161` |
| `--text-lo` | `#8A91A3` |

---

### 2.3 Typography

| Use | Font | Source | Weight range |
|---|---|---|---|
| **Display / data hero** | **Geist Variable** (fallback: Inter) | [vercel.com/font](https://vercel.com/font) | 400–900 |
| **UI body** | **Inter Variable** | [Google Fonts](https://fonts.google.com/specimen/Inter) | 100–900 |
| **Mono data / splits / timers** | **JetBrains Mono Variable** | [Google Fonts](https://fonts.google.com/specimen/JetBrains+Mono) | 100–800 |

#### Type Scale (mobile baseline 16px = 1rem)
| Token | Size / Line | Use |
|---|---|---|
| `display-xl` | 64/72 | Race time display (race mode only) |
| `display-lg` | 48/56 | Today screen KPI hero |
| `display-md` | 32/40 | Section hero numbers |
| `h1` | 32/40 | Screen titles |
| `h2` | 24/32 | Section headers |
| `h3` | 20/28 | Card titles |
| `body-lg` | 17/26 | Important body |
| `body` | 16/24 | Default |
| `body-sm` | 14/20 | Compact contexts |
| `caption` | 13/18 | Labels, hints |
| `overline` | 11/14, +0.08em letter-spacing, uppercase | Section eyebrows |
| `mono-data` | 14/20 tabular-nums | Splits, paces, weights, time |
| `mono-data-lg` | 18/24 tabular-nums | Featured numeric data |

**Always** apply `font-variant-numeric: tabular-nums` on numeric tokens — columns must align.

---

### 2.4 Spacing & Layout

| Token | px | Rem |
|---|---|---|
| `space-1` | 4 | 0.25 |
| `space-2` | 8 | 0.5 |
| `space-3` | 12 | 0.75 |
| `space-4` | 16 | 1 |
| `space-5` | 24 | 1.5 |
| `space-6` | 32 | 2 |
| `space-8` | 48 | 3 |
| `space-10` | 64 | 4 |

**Grid:** 4-pt baseline grid throughout. Mobile container: 16 px gutter. Desktop max width: 1280 px with 24 px gutter.

**Breakpoints:**
- Mobile: 375 / 390 / 414 (default)
- Tablet: 768
- Desktop: 1024 / 1280 / 1440

---

### 2.5 Radii & Borders

| Token | px |
|---|---|
| `radius-sm` | 6 |
| `radius-md` | 10 |
| `radius-lg` | 14 |
| `radius-xl` | 20 |
| `radius-pill` | 9999 |

**Hairlines:** 1px `--border` for most dividers. Cards never use heavy borders — rely on surface elevation contrast.

---

### 2.6 Elevation & Effects

| Token | Definition |
|---|---|
| `shadow-1` | `0 1px 2px rgba(0,0,0,0.4)` — subtle separation |
| `shadow-2` | `0 8px 24px rgba(0,0,0,0.5)` — modals, sheets |
| `shadow-3` | `0 20px 60px rgba(0,0,0,0.6)` — race mode overlays |
| `glow-primary` | `0 0 24px rgba(255,90,31,0.35)` — race mode hero |

**Glassmorphism (limited):** `backdrop-filter: blur(24px); background: rgba(15,17,21,0.72); border: 1px solid rgba(255,255,255,0.06);` — used only on race-mode overlays and bottom sheets, never on default content.

**Motion timing:**
| Token | Duration | Easing |
|---|---|---|
| `motion-fast` | 120ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `motion-base` | 180ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `motion-medium` | 280ms | `cubic-bezier(0.32, 0.72, 0, 1)` |
| `motion-slow` | 600ms | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `motion-pulse` | 1200ms infinite | ease-in-out (race-mode next-station) |

Respect `prefers-reduced-motion: reduce` — disable pulse, shorten transitions to 80ms.

---

## 3. Components (Atomic Inventory)

### 3.1 Buttons
- **Primary** — Filled Power Orange, white text, 48px tap target on mobile
- **Secondary** — Outlined `--border`, `--text-hi` text
- **Ghost** — Text-only, hover shows `--surface-3` background
- **Destructive** — Filled Strain Red
- **Icon-only** — 44×44 minimum tap target

States: default → hover → pressed → disabled → loading. All have visible focus ring (2px Primary Glow outset).

### 3.2 Cards
- Default: `--surface-1` background, 1px `--border`, `radius-lg`, padding `space-5`
- Interactive (Today cards): `cursor-pointer`, hover shifts to `--surface-2`, 180ms
- Featured (race countdown): subtle gradient overlay `linear-gradient(135deg, transparent 40%, rgba(255,90,31,0.06) 100%)`

### 3.3 Data Tiles
The atomic unit of the Today screen and dashboard contexts.
```
┌──────────────────────────┐
│ overline label           │
│ display-md   trend↑      │
│ mono-data secondary      │
└──────────────────────────┘
```
- Overline label color: `--text-lo`
- Hero number: `--text-hi`
- Trend icon: semantic color from accent set

### 3.4 Charts
**Stack:** Recharts (web) + Swift Charts (iOS). 3-chart limit per screen.

**Chart types in system:**
- Line + area (time-series: weight, HRV, pace)
- Bar (weekly volume, splits)
- Stacked area (training load by session type)
- Ring/arc (macros, recovery score)
- Heatmap (calendar load, station-by-station percentile)
- Scatter (predictor confidence cloud)

**Chart rules:**
- Always tabular-num for axis labels
- Always include a "what does this mean?" affordance for first-time view
- Semantic colors only — no rainbow palettes

### 3.5 Forms & Inputs
- Inputs: `--surface-2` background, 1px `--border`, focus = 2px Primary Glow
- Sliders: track is `--surface-3`, fill is `--primary`, thumb 24px tap target
- Toggles: iOS-style, fill `--accent-perf` when on
- Date/time: native pickers on iOS; Radix on web

### 3.6 Navigation
- **Mobile:** Bottom tab bar (Today / Train / Fuel / Body / More). Tab labels mono-data 11px.
- **Desktop:** Left rail navigation, collapsible to icons
- **Race Mode:** No navigation chrome — single-purpose UI

### 3.7 Icons
**Library:** Lucide (default) + custom 24-icon Hyrox station set (SkiErg, Sled Push, Sled Pull, Burpee, Row, Farmers, Lunge, Wall Ball, Run, plus race/lab/fuel set).

**Rules:**
- Stroke 1.75 (not 2 — too heavy for dense screens)
- 20px default, 24px primary touch
- Color inherits from text token unless semantic

---

## 4. Pre-Delivery Checklist

- [ ] No emojis as data icons (use Lucide / custom SVG)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Focus rings visible on all keyboard-navigable elements (2px Primary Glow)
- [ ] Hover/press states with 180ms transitions
- [ ] Dark contrast: `--text-hi` on `--surface-1` ≥ 4.5:1 (we're at 16:1 ✅)
- [ ] All numbers use `tabular-nums`
- [ ] `prefers-reduced-motion` respected
- [ ] Tap targets ≥ 44×44 on mobile
- [ ] Responsive checked at 375 / 768 / 1024 / 1440
- [ ] Race Mode tested at arm's length (race-day glance)
- [ ] Color is never the only semantic signal (always paired with icon or text)
- [ ] Loading states for all async surfaces
- [ ] Empty states with clear next action
- [ ] Error states with recovery path

---

## 5. Anti-Patterns (Hard NOs)

| Anti-pattern | Why we reject it |
|---|---|
| Pure black `#000` background | Kills depth; use `#06070A` |
| Time-of-day greetings ("Good morning!") | Infantilizes serious athletes |
| Streak badges / gamification theatre | We serve performance, not retention games |
| Toast notification spam | Athletes are in sessions; notifications must be earned |
| More than 3 chart types per screen | Cognitive overload |
| Saturated rainbow gradients | Consumer-fitness aesthetic; reject |
| Auto-playing video on landing | Performance + bandwidth waste |
| Modal-stacked forms | Use full-screen flows on mobile |
| "We've sent you an email" without context | Always say what happens next |
| Animated tab transitions over 300ms | Feels sluggish in a tracking app |
| Generic stock fitness photos | Use real Hyrox imagery or none |
