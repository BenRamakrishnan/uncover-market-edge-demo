---
name: "UncoverMarketEdge Research"
description: "SEBI-registered multi-asset Indian equity, derivatives, commodity, and HNI market research hub built on a crisp light-paper institutional design system."
colors:
  heritage-forest: "#0D4433"
  heritage-forest-hover: "#082D22"
  heritage-forest-deep: "#072219"
  heritage-forest-soft: "#EAF2EE"
  bullion-brass: "#966F1D"
  bullion-brass-text: "#7F5D14"
  bullion-brass-bright: "#C59B38"
  bullion-brass-soft: "#FBF6EA"
  brass-deep-ink: "#6B4D0C"
  brass-note-ink: "#5A4311"
  fraud-maroon: "#611910"
  pure-surface: "#FFFFFF"
  mineral-paper: "#F7F8F7"
  stone-band: "#EFF2F0"
  stone-deep: "#DFE5E1"
  stone-footer: "#F4F6F5"
  ink-primary: "#111613"
  ink-secondary: "#424D47"
  ink-muted: "#5C6861"
  ink-on-dark: "#F7F8F7"
  ink-on-dark-muted: "#C6D5CD"
  rule-hairline: "#E4E8E5"
  rule-strong: "#CBD3CD"
  gain-green: "#126A41"
  gain-bg: "#E8F4EE"
  high-amber: "#964412"
  high-bg: "#FDF2EA"
  very-high-crimson: "#96261A"
  very-high-bg: "#FCECE9"
typography:
  display:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(2.1rem, 3.85vw, 3.2rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.032em"
  service-h1:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.85rem, 3vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 2.9vw, 2.35rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.028em"
  cta-headline:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.5rem, 2.5vw, 2.05rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  metric:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body-compact:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  nav:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  caption:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0em"
  micro:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.02em"
  pill-micro:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "10.5px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
  tiny:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "9.5px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.04em"
  serif-accent:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "24px"
  xl: "36px"
  band: "68px"
components:
  button-primary:
    backgroundColor: "{colors.heritage-forest}"
    textColor: "{colors.pure-surface}"
    rounded: "{rounded.sm}"
    padding: "11px 22px"
  button-primary-hover:
    backgroundColor: "{colors.heritage-forest-hover}"
    textColor: "{colors.pure-surface}"
    rounded: "{rounded.sm}"
    padding: "11px 22px"
  button-outline:
    backgroundColor: "{colors.pure-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "11px 22px"
  button-soft:
    backgroundColor: "{colors.mineral-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "11px 22px"
  badge-forest:
    backgroundColor: "{colors.heritage-forest-soft}"
    textColor: "{colors.heritage-forest}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  badge-high:
    backgroundColor: "{colors.high-bg}"
    textColor: "{colors.high-amber}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  badge-very-high:
    backgroundColor: "{colors.very-high-bg}"
    textColor: "{colors.very-high-crimson}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  card-ledger:
    backgroundColor: "{colors.pure-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "24px"
  card-pricing-popular:
    backgroundColor: "{colors.pure-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "26px 22px 22px"
  input-field:
    backgroundColor: "{colors.pure-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 13px"
---

# Design System: UncoverMarketEdge Research

## Overview

**Creative North Star: "The Institutional Light Desk"**

UncoverMarketEdge Research pairs a full-width daylight institutional canvas (`1360px` working measure) with disciplined regulatory clarity so active Indian equity, derivatives, MCX commodity, and private HNI investors can monitor real BSE/TVC streams alongside plans, risk profiles, SEBI credentials (`INH000026859`, BSE Enlistment `7134`), and official corporate payment channels without speculative visual clutter. Primary surface warmth gives way to pure white workstations anchored by whisper-soft mineral alternating bands, letting real market photography, live BSE/commodity ticker telemetry, and tabular rupee pricing lead.

The visual identity rejects external competitor blue palettes, dark terminal glow effects, decorative purple/neon gradients, stacked eyebrow kickers, and synthetic performance claims. Every interface element inherits directly from the firm's black-and-gold magnifying glass emblem and deep forest brand authority while staying approachable in high-contrast daylight.

**Key Characteristics:**
- Pure white opening canvas (`#FFFFFF`) accented solely by subtle forest and bullion-brass hero washes (`rgba(13, 68, 51, 0.055)` and `rgba(197, 155, 56, 0.065)`).
- Strict separation between UI sans (`Manrope`) for hierarchy and monospace (`JetBrains Mono`) strictly for regulatory IDs, IFSC/account numbers, and INR pricing.
- Open 1px hairline boundaries (`#E4E8E5`) paired with focused emerald/brass actions (`#0D4433` and `#966F1D`) and honest risk labeling (`High` and `Very High`).

## Colors

Light canvas restraint preserves high legibility (`>=4.5:1` WCAG AA/AAA across every text role) while keeping Heritage Forest and Bullion Brass unmistakably tied to UncoverMarketEdge Research.

### Primary
- **Heritage Forest** (`#0D4433`): Primary call-to-action buttons, active tabs, featured pricing card borders and `MOST POPULAR` pill, focus rings, and interactive chart strokes.
- **Deep Forest & Closing Wash** (`#082D22`, `#072219`): Hover fill state on primary CTA buttons and deep forest accent accents.
- **Forest Mist** (`#EAF2EE`): Soft tint background for forest status badges, active live pills, and highlight panels on service detail routes.

### Secondary
- **Bullion Brass** (`#966F1D`): Brand wordmark `Edge` accent, top statutory warning icon, advisory footer disclaimers, and stop-loss threshold chart lines.
- **Bright Brass** (`#C59B38`): Circular footer seal border accent and brass CTA highlights.
- **Warm Gold Wash & Compliance Callouts** (`#FBF6EA`, `#6B4D0C`, `#5A4311`): Statutory advisory banners and disclosure callouts.

### Neutral & Semantic
- **Pure Surface** (`#FFFFFF`): Primary ground for hero, cards, pricing containers, data tables, and form inputs.
- **Mineral Paper** (`#F7F8F7`): Top statutory strip, table header rows, chart header/footer strips, and alternating page bands.
- **Stone Band & Deep Stone** (`#EFF2F0`, `#DFE5E1`): Image frames and subtle divider states.
- **Stone Footer** (`#F4F6F5`): Clean light footer ground closing the page smoothly.
- **Obsidian Forest Ink** (`#111613`, `#424D47`, `#5C6861`): Primary headings, body copy, and secondary metadata captions.
- **Hairline Rules** (`#E4E8E5`, `#CBD3CD`): Subtle dividers and interactive button/input strokes.
- **Risk Semantics** (`#126A41` / `#E8F4EE`, `#964412` / `#FDF2EA`, `#96261A` / `#FCECE9`, `#611910`): Live pulse states, `High` risk pills, `Very High` risk pills, and fraud warning notices.

### Named Rules
**The Brand Ink Separation Rule.** Reserve Saturated Heritage Forest (`#0D4433`) strictly for interactive controls, active states, live area-chart strokes, and verified compliance callouts, keeping at least 90 percent of viewport pixels neutral white or mineral stone.
**The Honest Live-Feed Rule.** Show only verified live TradingView streams (`BSE:SENSEX`, `BSE:BANK`, `BSE:IT`, `BSE:RELIANCE`, `BSE:HDFCBANK`, `BSE:TCS`, `BSE:ICICIBANK`, `BSE:INFY`, `BSE:SBIN`, `TVC:GOLD`, `TVC:SILVER`, `TVC:USOIL`); never fabricate AUM, CAGR percentages, or win rates.

## Typography

**Display / Body / Label-Mono Fonts:** Self-hosted `Manrope` variable WOFF2 (`400`–`700`) leads display headings and body copy, paired with `JetBrains Mono` strictly for statutory IDs (`INH000026859`, `BSE #7134`), banking strings, and rupee pricing, plus `Source Serif 4` reserved for client digital signatures on KYC consent forms.

### Hierarchy
- **Display** (`700`, `clamp(2.1rem, 3.85vw, 3.2rem)`, `1.08` line-height, `-0.032em` tracking): Landing hero title paired beside the live market chart viewport.
- **Service H1** (`700`, `clamp(1.85rem, 3vw, 2.4rem)`, `1.14` line-height, `-0.028em` tracking): Service and secondary page H1 headings.
- **Headline & Closing CTA** (`700`, `clamp(1.75rem, 2.9vw, 2.35rem)` / `clamp(1.5rem, 2.5vw, 2.05rem)`): Section titles across white and paper bands.
- **Title & Metric** (`700`, `1.125rem` / `21px`): Strategy cards, pricing tier headers, trust metrics, and side panel titles.
- **Body & Compact Body** (`400`–`500`, `1rem` / `14.5px`, `1.6` / `1.55` line-height): Lead descriptions and table/card prose capped around `58ch`–`64ch`.
- **Mono, Caption & Micro** (`600`, `9.5px`–`14px`, `tabular-nums`): Price values, quarterly/half-yearly columns, ticker metadata, IFSC/account numbers, and PAN inputs.

## Layout & Motion

Content fills a crisp `1360px` container (`--container-max: 1360px`, `24px` horizontal gutters on desktop/tablet, `16px` under `640px`), spanning five streamlined homepage bands faithful to the original website structure (`Hero Split + Live Ticker/Chart + 4-col SEBI Trust Strip`, `About UncoverMarketEdge Research`, `Our Expertise & Services` 4×2 grid, `Subscription Pricing Plans` 4-column tier grid with GST estimator, and `Strengths & Value Proposition` 4-column grid + closing CTA). Responsive column shifts occur at `1120px`, `1080px`, `1020px`, `960px`, `900px`, `820px`, `640px`, `520px`, and `480px`.

Weighted GPU motion uses `MARKET_EASE [0.16, 1, 0.3, 1]` via `RevealBlock`, `StaggerGrid`, and `StaggerItem`, subtle `.photo-frame img` zoom (`1.045`), `.service-photo-card` / `.strength-card` lifts, `.live-pulse-dot` ring animation, and `prefers-reduced-motion` safety.

## Elevation & Depth

Surfaces separate primarily through light tonal shifts (`#FFFFFF` vs `#F7F8F7`) and crisp `1px` borders (`#E4E8E5`), reserving shadows strictly for focal depth layers:
- **Standard Card Shadow** (`0 2px 10px rgba(17, 22, 19, 0.035)`): Pricing, ledger, compliance, and service cards.
- **Hero Showcase Shadow** (`0 18px 46px rgba(13, 68, 51, 0.07), 0 4px 14px rgba(17, 22, 19, 0.04)`): Centerpiece white Live Benchmark & Commodity Chart card (`height: 410px` desktop, `330px` mobile) inside the hero split.
- **Featured Pricing Shadow** (`0 14px 36px rgba(13, 68, 51, 0.10)`): Paired with `2px solid #0D4433` border on the `MOST POPULAR` `Stock / Index Options` tier.

## Shapes

Three stepped radii define the visual geometry without overly soft bubbling: `8px` (`--radius-sm`) for buttons, form inputs, and navigation links; `12px` (`--radius-md`) for ledger panels, service photo cards, photography frames (`16:9` / `16:10`), data tables, and trust metrics bars; `16px` (`--radius-lg`) for the live hero chart viewport and pricing tier cards; and `999px` (`--radius-pill`) for status badges, filter pills, and top hero credentials.

## Components

- **Buttons:** Tactile horizontal pills (`8px` radius, `14px` bold `Manrope`, `11px 22px` desktop padding, `0.985` scale press state). Primary CTA fills `#0D4433` (hover `#082D22`), secondary outline swaps stroke/text to `#0D4433` on `#F7F8F7`, soft fills transition from `#F7F8F7` to `#EAF2EE`.
- **Badges & Live Feed:** Compact horizontal pills (`999px` radius, `12px` / `600`, `white-space: nowrap`) mapped strictly to risk (`badge--forest`, `badge--high`, `badge--very-high`) or `.live-feed-pill`.
- **Live Market Ticker & Hero Chart Card:** Full-width `48px` `.tv-ticker-bar` hosting `TradingViewTickerTape` with an alpha gradient edge mask (`#111613`), paired with the `TradingViewMarketChart` card (`100%` inner container resolution inside fixed `410px` / `330px` `.hero-chart-viewport`).
- **Distinct Photographic Service Cards & Pricing Cards:** Eight unique `1280w`/`800w` `.webp` market and commodity images (`svc-stock-cash`, `svc-futures`, `svc-options`, `svc-commodity`, `svc-bullions`, `svc-base-metals`, `svc-energy`, `svc-hni`) paired cleanly with four equal-height subscription tier cards.
- **Form Inputs, Navigation & Footer:** Crisp `10px 13px` fields (`1px solid #CBD3CD`), sticky light header holding [public/assets/logo-emblem.png](public/assets/logo-emblem.png), and `#F4F6F5` footer with SCORES/SMART ODR links.

## Do's and Don'ts

### Do:
- **Do** use pure white (`#FFFFFF`) and mineral stone (`#F7F8F7`) surfaces with `1px solid #E4E8E5` hairlines across all routes inside the `1360px` grid.
- **Do** keep every risk classification (`High`, `Very High`), SEBI Registration (`INH000026859`), BSE Enlistment (`7134`), and `+18% GST` notice legible next to fee numbers.
- **Do** format monetary figures, dates, and account codes (`259650174842`, `INDB0000145`) using `JetBrains Mono` with `tabular-nums`.
- **Do** maintain distinct, real photography across all 11 WebP image sets in [public/assets/images/](public/assets/images/) (`home-office`, `about-bkc`, `mentorship-desk`, `svc-stock-cash`, `svc-futures`, `svc-options`, `svc-commodity`, `svc-bullions`, `svc-base-metals`, `svc-energy`, `svc-hni`) with crisp borders and zero AI repetition.

### Don't:
- **Don't** introduce cobalt/electric blue (`#2563EB`), purple, or glowing dark terminal themes from external SaaS references.
- **Don't** fabricate CAGR percentages, AUM totals, active subscriber counts, or past win rates anywhere in UI copy or graphics.
- **Don't** reuse the same stock photo across multiple research segments or add extra unrequested landing bands not present on the official site.
- **Don't** allow risk badges or entry fees to wrap vertically on mobile (`white-space: nowrap` stays enforced on `.badge` and tabular fee columns).
