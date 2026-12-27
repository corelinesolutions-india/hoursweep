# Hoursweep — DESIGN.md

## 1. Subject, Audience, Job
- **Subject:** Hoursweep (`https://hoursweep.vercel.app`) — a 100% browser-side worldwide World Clock, Time Zone Converter, and Meeting Overlap Planner powered by native IANA `Intl.DateTimeFormat`.
- **Audience:** Remote teams, distributed engineers, product managers, founders, travelers, and families coordinating across North America, Europe, India, APAC, and Latin America.
- **Job:** Convert any time across multiple cities, spot sane working-hours overlaps at a glance, copy a formatted invite or `.ics` calendar file, and export a clean 1200×630 PNG overlap card in under 3 seconds.

## 2. Mode per Surface
- **Operate (Tool pages):** Precision, restraint, tactile meridian ribbon, zero clutter.
- **Read (/about, /privacy, below-fold reference tables & FAQs):** Comfortable 65ch measure, clear scannable tables, zero filler.

## 3. Token Plan
- `--canvas: #F7F1E3` (Warm Sunlit Parchment-Sand)
- `--surface: #FFFDF8` (Crisp Flight-Card Ivory)
- `--border: #DDD3BF` (Chart Sand)
- `--primary: #162B5C` (Deep Celestial Ultramarine — CTA & night band; `#FFFDF8` ink, contrast > 12:1)
- `--amber: #C96A14` (Solar Amber — meridian hairline scrubber & dawn/dusk accent)
- `--amber-ink: #8F4808` (High-contrast dark amber text on light surfaces)
- `--dawn-bg: #FDE7C8` / `--dawn-ink: #7C3A06` (Dawn/Dusk cells)
- `--pine: #156B45` / `--pine-bg: #E6F4EC` (Working-hours overlap highlight)
- `--ink: #151B28` | `--ink-muted: #4A5568`
- **Type:** `Red Hat Display` (700) for display/H1/brand; `Golos Text` (400/500/600/700) for UI & body; `Azeret Mono` (500/600) for tabular clock & UTC numerals. All self-hosted WOFF2.

## 4. Layout & Signature Element
- **Signature Object:** Stacked **24-Hour Celestial Meridian Ribbon** per city (Deep Ultramarine night, Soft Solar Amber dawn/dusk, Crisp Ivory day, Overlap Pine working-hours top bar) swept synchronously by a **Solar-Amber Hairline Scrubber** with pointer drag, cell click, and keyboard arrow support.
- **Desktop (1440px):** 56px top bar → compact H1 + 1-line subtitle → Primary Action Bar (Snap to Now / Find Best Overlap + Copy Invite, Download .ics, Download PNG, Share Link + 12h/24h & Date Stepper) → Stacked 24-Hour Celestial Meridian Ribbon → Custom 85+ City Search Adder & Saved Boards → Page-specific reference table / FAQ.
- **Mobile (375px / 320px):** 56px header with 44px Menu button → compact H1 → wrapping Primary Action Bar (CTA bottom <= 340px) → Meridian Ribbon with internal `overflow-x: auto` track so page `scrollWidth <= innerWidth`.

## 5. Uniqueness Review
- Distinct from Sites #1–#16: warm sunlit parchment-sand + deep celestial ultramarine + solar amber + overlap pine; Red Hat Display + Golos Text + Azeret Mono; aviation/celestial meridian chart metaphor; zero native `<select>` or `<input type="range|date|time|color">`.
