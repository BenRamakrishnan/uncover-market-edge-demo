---
name: "UncoverMarketEdge Research"
description: "SEBI-registered multi-asset Indian equity, derivatives, commodity, and HNI market research hub built on a crisp light-paper institutional design system."
colors:
  heritage-forest: "#0D4433"
  heritage-forest-hover: "#082D22"
  heritage-forest-soft: "#EAF2EE"
  bullion-brass: "#966F1D"
  bullion-brass-bright: "#C59B38"
  bullion-brass-soft: "#FBF6EA"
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
    fontSize: "clamp(2.1rem, 4.1vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.09
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 2.9vw, 2.35rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.028em"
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
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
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

<!-- impeccable:design-map -->
Name: UncoverMarketEdge Research
Colors: primary: heritage-forest #0D4433; secondary: bullion-brass #966F1D; neutral: pure-surface #FFFFFF; semantic: very-high-crimson #96261A; neutral: mineral-paper #F7F8F7 (+1 more in the sidecar)
Fonts: Manrope (display, headline, title, body); JetBrains Mono (mono); Source Serif 4 (serif-accent)
Type sizes: display clamp(2.1rem, 4.1vw, 3.25rem), headline clamp(1.75rem, 2.9vw, 2.35rem), title 1.125rem, body 1rem, mono 0.8125rem, serif-accent 1.125rem
Spacing: xs 8px, sm 12px, md 18px, lg 24px, xl 36px, band 68px
Radius: sm 8px, md 12px, lg 16px, pill 999px
North Star: "The Institutional Light Desk"
Rules:
- The Brand Ink Separation Rule. Reserve Saturated Heritage Forest (`#0D4433`) strictly for interactive controls, active states, SVG curve paths, and verified compliance callouts, keeping at least 90 percent of viewport pixels neutral white or mineral stone.
- The Honest Illustration Rule. Never render green trend lines or dashboard cards with invented rupee P&L, AUM, or CAGR percentages; label structural methodology graphics transparently as illustrative models.
Elevation:
- Standard Card Shadow: 0 2px 10px rgba(17, 22, 19, 0.035)
- Hero Showcase Shadow: 0 18px 46px rgba(13, 68, 51, 0.07), 0 4px 14px rgba(17, 22, 19, 0.04)
- Featured Pricing Shadow: 0 14px 36px rgba(13, 68, 51, 0.10)
Don't:
- Don't introduce cobalt/electric blue (`#2563EB`), purple, or glowing dark terminal themes from external SaaS references.
- Don't fabricate CAGR percentages, AUM totals, active subscriber counts, or past win rates anywhere in UI copy or SVG graphics.
- Don't stack uppercase eyebrow kickers above section headings or drop opacity to `0` on unscrolled viewport headings.
- Don't allow risk badges or entry fees to wrap vertically on mobile (`white-space: nowrap` stays enforced on `.badge` and tabular fee columns).
Do:
- Do use pure white (`#FFFFFF`) and mineral stone (`#F7F8F7`) surfaces with `1px solid #E4E8E5` hairlines across pages and sub-routes.
- Do keep every risk classification (`High`, `Very High`), SEBI Registration (`INH000026859`), BSE Enlistment (`7134`), and `+18% GST` notice legible next to fee numbers.
- Do format monetary figures, dates, and account codes (`259650174842`, `INDB0000145`) using `JetBrains Mono` with `tabular-nums`.
- (+1 more)
Components (8): Buttons, Badges, Pricing Cards, Form Inputs, Navigation & Footer, Primary Button, Outline Button, Soft Surface Button
Map: public/assets/logo-emblem.png
Map: public/assets/images/hero-market-desk.webp
Map: public/assets/images/desk-equities-charts.webp
Map: public/assets/images/desk-commodities-bullion.webp
Map: public/assets/images/desk-hni-advisory.webp
Full: .impeccable/design-full.md (read a section when you need its detail)
