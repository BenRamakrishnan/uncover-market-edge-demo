# Design System — UncoverMarketEdge Research

## Visual World & Palette
- **Direction:** Institutional Indian Trader-First Research Terminal & Private-Wealth Broadsheet (`Persuade` landing & comparison matrix + `Operate` bank/KYC consent workflows).
- **Color Palette (Strictly Preserved Brand System):**
  - Warm limestone paper (`#F7F6F2`), crisp surface white (`#FFFFFF`), alternating stone band (`#ECEAE3`), and deep heritage forest green hero & compliance surfaces (`#0B3326` / `#072219`).
  - Ink tokens: `#111613`, `#37403B`, `#59635D`, on-dark `#F7F6F2` and `#BFD0C6`.
  - Brand accents: Heritage forest `#0D4433`, antique bullion brass `#966F1D` / `#C59B38` harmonized directly to the official black-and-gold magnifying glass emblem.
- **Anti-Slop Constraints Enforced:** Zero external competitor color schemes, zero purple/indigo/cyan gradients, zero decorative CSS grid backgrounds, zero stacked eyebrow kickers above headings, zero decorative headline italics, and zero OS emoji icons.

## Typography
- **Display Serif:** `Source Serif 4` (self-hosted WOFF2 variable font, upright `500–600`, `-0.025em` tracking, `text-wrap: balance`).
- **Body & UI Sans:** `Manrope` (self-hosted WOFF2 variable font, `400–700`, `16px` body floor, `45–70ch` prose measure).
- **Tabular Figures & Identifiers:** `JetBrains Mono` (self-hosted WOFF2, strictly for SEBI Registration `INH000026859`, BSE `7134`, IFSC, account numbers, and rupee schedules).

## Hero Centerpiece & Motion Choreography
- **India Market Globe (`IndiaMarketGlobe` via `cobe` v2):** Interactive WebGL dot-matrix globe centered on Mumbai (`19.08° N, 72.88° E`) and Delhi (`28.61° N, 77.21° E`) with animated exchange correlation arcs (GIFT City, London LME, New York COMEX, Singapore, Dubai), pointer-drag rotation, offscreen `IntersectionObserver` pausing, static WebGL/SVG fallback under `prefers-reduced-motion`, and zero-clutter HUD hub switches.
- **Trader-First Architecture:** Deep Heritage Forest hero with instant segment taxonomy chips, TradeZella-inspired Tabbed Research Hub switching commissioned market imagery, FTMO-inspired 3-Step Execution Flow and aligned multi-tier Pricing Comparison Matrix with shared `layoutId` controls.
- **Motion System (`framer-motion`):** Global `<MotionConfig reducedMotion="user">`, weighted `cubic-bezier(0.22, 1, 0.36, 1)` arrivals (`0.16s–0.48s`), zero bounce curves, and animated header/drawer transitions.

## Photography & Brand Assets
- **Brand Emblem:** Original circular logo (`assets/logo.jpg`) and crisp transparent emblem (`assets/logo-emblem.png`) + `favicon.ico`.
- **Commissioned Daylight Imagery (`public/assets/images/*.webp`):** Unified natural daylight architectural & still-life WebP assets with `800w` / `1344w` `srcSet` (`hero-market-desk.webp`, `desk-equities-charts.webp`, `desk-commodities-bullion.webp`, `desk-hni-advisory.webp`).
