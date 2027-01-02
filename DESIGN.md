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

<!-- impeccable:design-map -->
Name: UncoverMarketEdge Research
Colors: primary: heritage-forest #0D4433; secondary: bullion-brass #966F1D; neutral: pure-surface #FFFFFF; semantic: very-high-crimson #96261A; primary: heritage-forest-deep #072219 (+2 more in the sidecar)
Fonts: Manrope (display, service-h1, headline, cta-headline, metric, title, body, body-compact, nav, caption, micro, pill-micro, tiny); JetBrains Mono (mono); Source Serif 4 (serif-accent)
Type sizes: display clamp(2.1rem, 3.85vw, 3.2rem), service-h1 clamp(1.85rem, 3vw, 2.4rem), headline clamp(1.75rem, 2.9vw, 2.35rem), cta-headline clamp(1.5rem, 2.5vw, 2.05rem), metric 21px (+10 more in the frontmatter)
Spacing: xs 8px, sm 12px, md 18px, lg 24px, xl 36px, band 68px
Radius: sm 8px, md 12px, lg 16px, pill 999px
North Star: "The Institutional Light Desk"
Rules:
- The Brand Ink Separation Rule. Reserve Saturated Heritage Forest (`#0D4433`) strictly for interactive controls, active states, live area-chart strokes, and verified compliance callouts, keeping at least 90 percent of viewport pixels neutral white or mineral stone.
- The Honest Live-Feed Rule. Show only verified live TradingView streams (`BSE:SENSEX`, `BSE:BANK`, `BSE:IT`, `BSE:RELIANCE`, `BSE:HDFCBANK`, `BSE:TCS`, `BSE:ICICIBANK`, `BSE:INFY`, `BSE:SBIN`, `TVC:GOLD`, `TVC:SILVER`, `TVC:USOIL`); never fabricate AUM, CAGR percentages, or w...
Elevation:
- Standard Card Shadow: 0 2px 10px rgba(17, 22, 19, 0.035)
- Hero Showcase Shadow: 0 18px 46px rgba(13, 68, 51, 0.07), 0 4px 14px rgba(17, 22, 19, 0.04)
- Featured Pricing Shadow: 0 14px 36px rgba(13, 68, 51, 0.10)
Don't:
- Don't introduce cobalt/electric blue (`#2563EB`), purple, or glowing dark terminal themes from external SaaS references.
- Don't fabricate CAGR percentages, AUM totals, active subscriber counts, or past win rates anywhere in UI copy or graphics.
- Don't reuse the same stock photo across multiple research segments or add extra unrequested landing bands not present on the official site.
- Don't allow risk badges or entry fees to wrap vertically on mobile (`white-space: nowrap` stays enforced on `.badge` and tabular fee columns).
Do:
- Do use pure white (`#FFFFFF`) and mineral stone (`#F7F8F7`) surfaces with `1px solid #E4E8E5` hairlines across all routes inside the `1360px` grid.
- Do keep every risk classification (`High`, `Very High`), SEBI Registration (`INH000026859`), BSE Enlistment (`7134`), and `+18% GST` notice legible next to fee numbers.
- (+2 more)
Components (4): Buttons, Primary Button, Outline Button, Soft Surface Button
Map: public/assets/logo-emblem.png
Map: public/assets/images/
Full: .impeccable/design-full.md (read a section when you need its detail)
