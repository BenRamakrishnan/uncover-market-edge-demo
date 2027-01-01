# Design System — UncoverMarketEdge Research

## Visual World & Palette
- **Direction:** Crisp White Institutional Indian Market Research Hub (`Persuade` centered showcase landing & fixed-fee plan cards + `Operate` KYC consent & bank verification workflows), inspired by the clarity and light atmosphere of the supplied layout reference while anchored 100% in UncoverMarketEdge Research's authentic brand colors.
- **Color Palette (Strictly Applied to Light Canvas):**
  - Primary canvas: Pure surface white (`#FFFFFF`), soft mineral tint (`#F7F8F7`), and light stone footer (`#F4F6F5`), accented by whisper-soft emerald/brass radial washes on the opening hero stage.
  - Ink tokens: `#111613` primary ink, `#424D47` secondary copy, `#5C6861` captions/muted text (`>=4.5:1` AA/AAA contrast on light surfaces).
  - Brand accents: Heritage Forest (`#0D4433` primary action, active tabs, step badges, featured tier borders & top pill, `#082D22` hover, `#EAF2EE` soft wash) paired with Bullion Brass (`#966F1D` / `#C59B38` emblem highlights).
- **Zero-Fabrication & Anti-Slop Discipline:** Zero invented AUM/CAGR/win-rate figures, zero competitor branding or cobalt-blue accents, zero decorative CSS grid lines, zero generic emoji icons, and clear labeling on illustrative methodology diagrams.

## Typography
- **Display & UI Sans:** `Manrope` (self-hosted WOFF2 variable font, `400–700`, `-0.03em` display tracking, `text-wrap: balance`, `16px` body floor).
- **Tabular Figures & Regulatory IDs:** `JetBrains Mono` (self-hosted WOFF2, strictly for SEBI Registration `INH000026859`, BSE `#7134`, account/IFSC/UPI numbers, and INR pricing).
- **Signature Accent Serif:** `Source Serif 4` reserved for the digital signature input inside Client Consent & KYC.

## Hero Centerpiece & Motion Choreography
- **Floating Research Showcase Card:** Centered 2-column showcase card inside the luminous hero stage with interactive segment pills (`Equities · Stock Cash`, `Derivatives · Nifty & Stock F&O`, `MCX Commodities · HNI Desk`), illustrative risk-defined target/stop-loss SVG curve, and verified desk parameter panel (`Horizon`, `Cadence`, `Delivery`, `Risk Level`, `Regular Plan`).
- **Four-Tier Section Rhythm:** Hero Showcase -> Floating 4-Column Regulatory Verification Bar -> 3-Column Strategy Style Cards + Filterable 8-Segment Ledger -> 4-Step Horizontal Numbered Timeline -> Fixed-Fee Subscription Cards (Regular SMS / Premium Executive with `MOST POPULAR` highlight & 18% GST preview) -> Principal Methodology & Research Photography -> Verified Banking & 4-Tier Grievance Cards -> FAQ Split & Crisp Light Footer.
- **Motion System (`framer-motion`):** Global `<MotionConfig reducedMotion="user">`, weighted `cubic-bezier(0.22, 1, 0.36, 1)` transitions (`0.16s–0.42s`), shared `layoutId="pricing-tier-pill"`, and visible default headings for reliable viewport painting.

## Brand & Commissioned Imagery Assets
- **Brand Emblem:** Official circular magnifying-glass logo (`public/assets/logo.jpg`, transparent PNG `public/assets/logo-emblem.png`, `public/favicon.ico`).
- **Commissioned Daylight Imagery (`public/assets/images/*.webp`):** Natural light `.webp` files (`hero-market-desk.webp`, `desk-equities-charts.webp`, `desk-commodities-bullion.webp`, `desk-hni-advisory.webp` + `-800.webp` responsive sets).
