import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ShieldCheck,
  ArrowRight,
  Landmark,
  FileCheck2,
  ChevronDown,
  Lock,
  GraduationCap,
} from 'lucide-react';
import {
  FIRM_IDENTITY,
  SERVICES,
  WHY_CHOOSE_US,
  BANK_DETAILS,
  FAQS,
  ESCALATION_MATRIX,
} from '../data/firmData';
import { PricingSection } from './PricingSection';
import { MARKET_EASE, RevealBlock } from './MotionPrimitives';

interface Props {
  onNavigate: (path: string) => void;
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

const SHOWCASE_DESKS = [
  {
    id: 'cash',
    pill: 'EQUITIES · STOCK CASH',
    deskTitle: 'Stock Cash & Positional',
    slug: 'stock-cash',
    category: 'NSE / BSE Equity Delivery',
    risk: 'High' as const,
    horizon: 'Intraday / Positional',
    cadence: '1–2 Calls / Day',
    delivery: 'SMS & Executive Desk',
    entryFee: '₹29,000* +GST / mo',
    summary:
      'Disciplined stock selection around liquidity structures, predefined entry bands, target ranges, and strict stop-loss invalidation levels.',
    curvePath: 'M 6 124 C 52 121, 90 108, 128 100 C 166 92, 198 68, 240 64 C 282 60, 316 40, 360 22',
    fillPath: 'M 6 124 C 52 121, 90 108, 128 100 C 166 92, 198 68, 240 64 C 282 60, 316 40, 360 22 L 360 144 L 6 144 Z',
    stopY: 112,
    targetY: 28,
  },
  {
    id: 'fno',
    pill: 'DERIVATIVES · NIFTY & STOCK F&O',
    deskTitle: 'Index & Stock Options',
    slug: 'options',
    category: 'NSE Futures & Options',
    risk: 'Very High' as const,
    horizon: 'Intraday & Expiry Cycles',
    cadence: '1–2 Calls / Day',
    delivery: 'Real-Time SMS / Executive',
    entryFee: '₹35,555* +GST / mo',
    summary:
      'Defined-risk futures and options structures incorporating Greeks sensitivity, weekly/monthly expiry momentum, and active adjustment discipline.',
    curvePath: 'M 6 118 C 48 112, 74 88, 114 94 C 154 100, 190 52, 236 48 C 282 44, 318 28, 360 18',
    fillPath: 'M 6 118 C 48 112, 74 88, 114 94 C 154 100, 190 52, 236 48 C 282 44, 318 28, 360 18 L 360 144 L 6 144 Z',
    stopY: 106,
    targetY: 24,
  },
  {
    id: 'mcx',
    pill: 'MCX COMMODITIES · HNI DESK',
    deskTitle: 'Commodities & Bullions',
    slug: 'commodity',
    category: 'Gold, Metals & Energy',
    risk: 'Very High' as const,
    horizon: 'Intraday / Positional',
    cadence: '1–2 Calls / Day',
    delivery: 'SMS & Executive Desk',
    entryFee: '₹39,999* +GST / mo',
    summary:
      'MCX & NCDEX research correlating COMEX Bullion, LME Base Metals, and Crude Oil EIA releases with structured rupee-adjusted risk zones.',
    curvePath: 'M 6 128 C 60 120, 96 114, 144 90 C 192 66, 226 74, 274 50 C 312 32, 338 26, 360 16',
    fillPath: 'M 6 128 C 60 120, 96 114, 144 90 C 192 66, 226 74, 274 50 C 312 32, 338 26, 360 16 L 360 144 L 6 144 Z',
    stopY: 114,
    targetY: 22,
  },
];

const STRATEGY_CARDS = [
  {
    slug: 'stock-cash',
    title: 'Equity Cash & Swing',
    tag: 'Cash · BTST',
    description:
      'Stock selection and positional swing workflows aligned around institutional liquidity bands and clear risk sizing.',
    meta: 'Intraday / Positional · 1–2 Calls/Day · High Risk',
    cta: 'Explore Stock Cash',
    path: 'M 0 46 Q 28 34 48 40 T 94 26 T 138 32 T 184 14 T 226 20 T 268 8',
  },
  {
    slug: 'options',
    title: 'Index & Stock F&O',
    tag: 'NSE F&O',
    description:
      'High-conviction NSE Futures and Options Greeks setups built around strict margin sizing and defined invalidation stops.',
    meta: 'Greeks & Expiry · 1–2 Calls/Day · Very High Risk',
    cta: 'Explore Derivatives',
    path: 'M 0 42 Q 34 44 64 30 T 118 28 T 168 16 T 214 18 T 268 6',
  },
  {
    slug: 'hni',
    title: 'MCX Metals & HNI',
    tag: 'MCX · HNI',
    description:
      'Multi-commodity bullions, base metals, and crude intelligence alongside direct Relationship Manager HNI coordination.',
    meta: 'MCX / NCDEX + Private HNI · Priority Research Desk',
    cta: 'Explore Commodities & HNI',
    path: 'M 0 48 C 60 44, 120 38, 178 24 C 216 15, 244 10, 268 6',
  },
];

export const HomeView: React.FC<Props> = ({ onNavigate, onSelectPlan }) => {
  const [activeDeskId, setActiveDeskId] = useState<string>('cash');
  const [serviceFilter, setServiceFilter] = useState<'all' | 'equities' | 'commodities' | 'hni'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeDesk = SHOWCASE_DESKS.find((d) => d.id === activeDeskId) ?? SHOWCASE_DESKS[0];
  const filteredServices =
    serviceFilter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === serviceFilter);

  return (
    <>
      {/* 1. CENTERED AIRY WHITE HERO + FLOATING RESEARCH DESK SHOWCASE */}
      <section className="hero-light-stage">
        <div className="container hero-center-stack">
          <motion.div
            initial={{ opacity: 0.94, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: MARKET_EASE }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <div className="hero-pill-badge">
              <ShieldCheck size={14} style={{ color: 'var(--accent-forest)' }} />
              <span className="mono" style={{ fontSize: 11.5, letterSpacing: '0.02em' }}>
                SEBI-REGISTERED RESEARCH ANALYST · {FIRM_IDENTITY.sebiRegNo} · BSE #{FIRM_IDENTITY.bseEnlistmentNo}
              </span>
            </div>

            <h1 className="hero-h1">
              Institutional Equity &amp; F&amp;O Research for Indian Traders.
            </h1>

            <p className="hero-lead-center">
              Data-backed stock cash, index derivatives, MCX commodities, and private HNI research — structured with defined entry, target, and stop-loss discipline across NSE &amp; BSE.
            </p>

            <div className="hero-actions-center">
              <button type="button" className="btn btn--primary btn--lg" onClick={() => onNavigate('/pricing')}>
                Explore Advisory Plans <ArrowRight size={16} />
              </button>
              <button type="button" className="btn btn--outline btn--lg" onClick={() => onNavigate('/investor-charter')}>
                Verify SEBI &amp; Bank Details
              </button>
            </div>

            <div className="hero-trust-caption">
              Registered Entity: <strong>{FIRM_IDENTITY.sebiEntityName}</strong> · Prop. {FIRM_IDENTITY.proprietorAndAnalyst} (IIT Kanpur) · {FIRM_IDENTITY.baslStatus} · {FIRM_IDENTITY.nismStatus}
            </div>
          </motion.div>

          {/* Reference-Inspired Floating Showcase Card */}
          <motion.div
            initial={{ opacity: 0.95, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.06, ease: MARKET_EASE }}
            className="hero-showcase-card"
          >
            <div className="showcase-tabs-bar" role="tablist" aria-label="Research Desk Showcase">
              {SHOWCASE_DESKS.map((desk) => {
                const isActive = desk.id === activeDeskId;
                return (
                  <button
                    key={desk.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDeskId(desk.id)}
                    className={`showcase-pill ${isActive ? 'showcase-pill--active' : ''}`}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: isActive ? 'var(--accent-forest)' : 'var(--accent-brass)',
                      }}
                    />
                    <span className="mono" style={{ fontSize: 11.5 }}>{desk.pill}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDesk.id}
                initial={{ opacity: 0.92 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.92 }}
                transition={{ duration: 0.18, ease: MARKET_EASE }}
                className="showcase-grid"
              >
                {/* Left Pane: Methodology Structure Diagram (Strictly non-fabricated illustration) */}
                <div className="showcase-chart-pane">
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--ink-primary)' }}>
                        {activeDesk.deskTitle} — Trade Structure Framework
                      </div>
                      <span className="badge badge--forest" style={{ fontSize: 11 }}>
                        Risk-Defined Model
                      </span>
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 4 }}>
                      {activeDesk.summary}
                    </div>
                  </div>

                  <div style={{ margin: '6px 0 2px' }}>
                    <svg
                      viewBox="0 0 366 150"
                      role="img"
                      aria-label={`Illustrative structured entry, target, and stop-loss model for ${activeDesk.deskTitle}`}
                      style={{ width: '100%', height: 152, display: 'block' }}
                    >
                      <defs>
                        <linearGradient id={`grad-${activeDesk.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0D4433" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#0D4433" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>

                      {/* Target Threshold Line */}
                      <line
                        x1="6"
                        y1={activeDesk.targetY}
                        x2="360"
                        y2={activeDesk.targetY}
                        stroke="#0D4433"
                        strokeOpacity="0.28"
                        strokeDasharray="4 4"
                      />
                      <text x="8" y={activeDesk.targetY - 5} fontSize="9.5" fill="#0D4433" fontWeight="600">
                        Defined Target Zone
                      </text>

                      {/* Stop-Loss Invalidation Line */}
                      <line
                        x1="6"
                        y1={activeDesk.stopY}
                        x2="360"
                        y2={activeDesk.stopY}
                        stroke="#966F1D"
                        strokeOpacity="0.38"
                        strokeDasharray="3 4"
                      />
                      <text x="8" y={activeDesk.stopY + 12} fontSize="9.5" fill="#966F1D" fontWeight="600">
                        Stop-Loss Invalidation Floor
                      </text>

                      <path d={activeDesk.fillPath} fill={`url(#grad-${activeDesk.id})`} />
                      <path
                        d={activeDesk.curvePath}
                        fill="none"
                        stroke="#0D4433"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                    Illustrative trade framing diagram only · Past outcomes do not indicate future returns.
                  </div>
                </div>

                {/* Right Pane: Verified Desk Parameters */}
                <div className="showcase-side-pane">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.07em', color: 'var(--ink-muted)', fontWeight: 600 }}>
                        COVERED DESK SPEC
                      </span>
                      <span className="badge badge--forest" style={{ fontSize: 10.5, padding: '2px 8px' }}>
                        SEBI {FIRM_IDENTITY.sebiRegNo}
                      </span>
                    </div>

                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ink-primary)', marginTop: 8 }}>
                      {activeDesk.deskTitle}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                      {activeDesk.category}
                    </div>

                    <div style={{ marginTop: 14, display: 'grid', gap: 9, fontSize: 13, borderTop: '1px solid var(--rule)', paddingTop: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ color: 'var(--ink-muted)' }}>Risk Level</span>
                        <span className={`badge ${activeDesk.risk === 'High' ? 'badge--high' : 'badge--very-high'}`} style={{ fontSize: 11, padding: '2px 9px' }}>
                          {activeDesk.risk}
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ color: 'var(--ink-muted)' }}>Horizon</span>
                        <span style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{activeDesk.horizon}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ color: 'var(--ink-muted)' }}>Cadence</span>
                        <span className="mono" style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{activeDesk.cadence}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ color: 'var(--ink-muted)' }}>Delivery</span>
                        <span style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{activeDesk.delivery}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ color: 'var(--ink-muted)' }}>Regular Plan</span>
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--accent-forest)' }}>{activeDesk.entryFee}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn--soft btn--sm"
                    style={{ width: '100%', justifyContent: 'space-between' }}
                    onClick={() => onNavigate(`/services/${activeDesk.slug}`)}
                  >
                    <span>Inspect Desk Dossier</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="showcase-footer-bar">
              <span>
                <strong>Verified Coverage:</strong> NSE Cash · NSE F&amp;O · BSE · MCX Bullions · Base Metals · Energy · NCDEX
              </span>
              <span className="mono" style={{ color: 'var(--accent-forest)', fontWeight: 600 }}>
                Settlement A/c: {BANK_DETAILS.accountNumber} ({BANK_DETAILS.ifscCode})
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. 4-COLUMN REGULATORY VERIFICATION BAR (Floating Card directly under Hero) */}
      <section className="trust-metrics-section" aria-label="Regulatory Verification Summary">
        <div className="container">
          <div className="trust-metrics-card">
            <div className="trust-metric-cell">
              <div className="trust-metric-value mono">{FIRM_IDENTITY.sebiRegNo}</div>
              <div className="trust-metric-label">SEBI Registered Research Analyst</div>
            </div>
            <div className="trust-metric-cell">
              <div className="trust-metric-value">BSE #{FIRM_IDENTITY.bseEnlistmentNo}</div>
              <div className="trust-metric-label">BASL Member &amp; NISM Certified</div>
            </div>
            <div className="trust-metric-cell">
              <div className="trust-metric-value">8 Market Desks</div>
              <div className="trust-metric-label">Equities, F&amp;O, MCX &amp; Private HNI</div>
            </div>
            <div className="trust-metric-cell">
              <div className="trust-metric-value">24–48 Hrs</div>
              <div className="trust-metric-label">Desk &amp; Grievance SLA</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ADVISORY STRATEGIES & COVERED SEGMENTS (3-Column Reference Cards + Filterable 8-Segment Directory) */}
      <section className="band band--white" id="services">
        <div className="container">
          <RevealBlock>
            <div className="section-header-center">
              <h2 className="section-heading">Advisory Desks Tailored to Your Trading Style</h2>
              <p className="section-lead">
                Rigorous research workflows, clear entry-target-stop frameworks, and multi-asset execution guidance.
              </p>
            </div>
          </RevealBlock>

          <div className="strategy-cards-grid">
            {STRATEGY_CARDS.map((card, idx) => (
              <div key={card.slug} className="strategy-card">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: 'var(--ink-primary)' }}>
                      {card.title}
                    </h3>
                    <span className="badge badge--neutral">{card.tag}</span>
                  </div>
                  <p style={{ margin: '10px 0 12px', fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                    {card.description}
                  </p>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)', fontWeight: 500 }}>
                    {card.meta}
                  </div>
                </div>

                <div style={{ margin: '6px 0 2px' }}>
                  <svg viewBox="0 0 268 56" preserveAspectRatio="none" role="presentation" style={{ width: '100%', height: 54, display: 'block' }}>
                    <defs>
                      <linearGradient id={`mini-grad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0D4433" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#0D4433" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d={`${card.path} L 268 56 L 0 56 Z`} fill={`url(#mini-grad-${idx})`} />
                    <path d={card.path} fill="none" stroke="#0D4433" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--rule)', paddingTop: 10 }}>
                  <button
                    type="button"
                    className="strategy-card-action"
                    onClick={() => onNavigate(`/services/${card.slug}`)}
                  >
                    {card.cta} <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Complete 8-Segment Ledger Filterable Directory */}
          <div style={{ marginTop: 48 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 18 }}>
              <div>
                <h3 style={{ fontSize: 21, fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>
                  All eight covered research segments
                </h3>
                <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--ink-secondary)' }}>
                  Inspect individual risk ratings, asset coverage, and base subscription tiers across NSE, BSE &amp; MCX.
                </p>
              </div>

              <div className="filter-pills" role="group" aria-label="Filter Research Segments">
                {[
                  { id: 'all', label: 'All (8)' },
                  { id: 'equities', label: 'Equities & F&O' },
                  { id: 'commodities', label: 'Commodities' },
                  { id: 'hni', label: 'Private HNI' },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setServiceFilter(pill.id as typeof serviceFilter)}
                    className={`filter-pill ${serviceFilter === pill.id ? 'filter-pill--active' : ''}`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Segment</th>
                    <th className="hide-mobile">Category</th>
                    <th className="hide-mobile">Key Coverage</th>
                    <th>Risk Level</th>
                    <th className="hide-sm">Entry Tier</th>
                    <th style={{ textAlign: 'right' }}>Dossier</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredServices.map((svc) => (
                    <tr key={svc.slug}>
                      <td style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>{svc.title}</td>
                      <td className="hide-mobile" style={{ color: 'var(--ink-secondary)', whiteSpace: 'nowrap' }}>
                        {svc.categoryLabel}
                      </td>
                      <td className="hide-mobile" style={{ color: 'var(--ink-secondary)', fontSize: 13.5, maxWidth: 340 }}>
                        {svc.highlights.slice(0, 3).join(' · ')}
                      </td>
                      <td>
                        <span className={`badge ${svc.riskLevel === 'High' ? 'badge--high' : 'badge--very-high'}`}>
                          {svc.riskLevel}
                        </span>
                      </td>
                      <td className="mono hide-sm" style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap' }}>
                        {svc.startingPrice}
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/services/${svc.slug}`)}
                          className="btn btn--outline btn--sm"
                        >
                          View Scope
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-STEP HORIZONTAL ONBOARDING WORKFLOW (Reference Numbered Timeline) */}
      <section className="band band--paper">
        <div className="container">
          <RevealBlock>
            <div className="section-header-center">
              <h2 className="section-heading">Get Started in 4 Verified Steps</h2>
              <p className="section-lead">
                Mandatory SEBI KYC verification and official Company settlement prior to research activation.
              </p>
            </div>
          </RevealBlock>

          <div className="steps-timeline">
            {[
              {
                num: '01',
                title: 'Complete PAN & KYC Consent',
                desc: 'Verify PAN format, Aadhaar-matched name signature, and statutory disclosures online.',
                action: 'Open Consent Form',
                path: '/consent',
              },
              {
                num: '02',
                title: 'Choose Segment & Plan',
                desc: 'Select Regular (SMS) or Premium (Executive Desk) subscription across NSE, BSE or MCX.',
                action: 'Compare Plans',
                path: '/pricing',
              },
              {
                num: '03',
                title: 'Remit to Company Account',
                desc: `Pay strictly to ${BANK_DETAILS.bankName} A/c ${BANK_DETAILS.accountNumber} or ${BANK_DETAILS.upiId}.`,
                action: 'Verify Bank Details',
                path: '/bank-details',
              },
              {
                num: '04',
                title: 'Receive Research Alerts',
                desc: 'Access 1–2 structured daily calls with explicit entry, target & stop-loss thresholds.',
                action: 'Book Consultation',
                path: '/contact',
              },
            ].map((step) => (
              <div key={step.num} className="timeline-step">
                <div className="timeline-badge">{step.num}</div>
                <h3 style={{ fontSize: 15.5, fontWeight: 700, margin: '0 0 6px', color: 'var(--ink-primary)' }}>
                  {step.title}
                </h3>
                <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.55, maxWidth: '28ch' }}>
                  {step.desc}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(step.path)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: 'var(--accent-forest)',
                    cursor: 'pointer',
                  }}
                >
                  {step.action} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRANSPARENT FIXED-FEE SUBSCRIPTION PLANS (Reference Highlighted Card Grid) */}
      <section className="band band--white">
        <div className="container">
          <RevealBlock>
            <div className="section-header-center" style={{ marginBottom: 26 }}>
              <h2 className="section-heading">Transparent, Fixed-Fee Subscription Plans</h2>
              <p className="section-lead">
                Flat subscription fees. Zero commissions. Zero profit sharing. Strict SEBI Research Analyst compliance.
              </p>
            </div>
          </RevealBlock>

          <PricingSection onSelectPlan={onSelectPlan} />
        </div>
      </section>

      {/* 6. PRINCIPAL CREDENTIALS, PRACTICE PRINCIPLES & COMMISSIONED RESEARCH PHOTOGRAPHY */}
      <section className="band band--paper">
        <div className="container split-2">
          <RevealBlock>
            <h2 className="section-heading">
              Research grounded in methodology and SEBI accountability.
            </h2>
            <p className="section-lead">
              {FIRM_IDENTITY.brandName} operates under SEBI Registration <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong> ({FIRM_IDENTITY.sebiEntityName}), led by IIT Kanpur alumnus and Research Analyst <strong>{FIRM_IDENTITY.proprietorAndAnalyst}</strong>.
            </p>

            <div className="principles-open-grid">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.title}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 5px', color: 'var(--ink-primary)' }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('/mentorship')}>
                <GraduationCap size={17} /> Four-Stage Mentorship Program
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/about')}>
                Practice Profile
              </button>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.05} style={{ paddingTop: 6 }}>
            <figure className="photo-frame photo-frame--feature">
              <img
                src="./assets/images/hero-market-desk.webp"
                srcSet="./assets/images/hero-market-desk-800.webp 800w, ./assets/images/hero-market-desk.webp 1344w"
                sizes="(max-width: 900px) 100vw, 48vw"
                width={1344}
                height={756}
                loading="eager"
                decoding="sync"
                data-source="commissioned"
                data-subject="institutional-research-desk"
                alt="Sunlit Indian market research workstation overlooking modern financial district towers"
              />
            </figure>
          </RevealBlock>
        </div>
      </section>

      {/* 7. VERIFIED CORPORATE BANKING & 4-TIER SEBI GRIEVANCE REDRESSAL (Clean White Cards on Soft Stone) */}
      <section className="band band--white">
        <div className="container">
          <div className="section-header-center" style={{ marginBottom: 34 }}>
            <h2 className="section-heading">Verified Settlement Banking &amp; Grievance Redressal</h2>
            <p className="section-lead">
              Never remit subscription fees to any personal savings account or individual UPI. Verify every transaction strictly against our Company Current Account before completing KYC consent.
            </p>
          </div>

          <div className="split-2">
            <div className="ledger-card" style={{ padding: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <Landmark size={19} style={{ color: 'var(--accent-forest)' }} />
                <span style={{ fontSize: 17.5, fontWeight: 700, color: 'var(--ink-primary)' }}>Official Settlement Account</span>
              </div>

              <div style={{ display: 'grid', gap: 12, fontSize: 13.5, borderTop: '1px solid var(--rule)', paddingTop: 14 }}>
                {[
                  { k: 'Account Holder', v: BANK_DETAILS.accountHolder },
                  { k: 'Bank & Branch', v: `${BANK_DETAILS.bankName} · ${BANK_DETAILS.homeBranch} (${BANK_DETAILS.accountType})` },
                  { k: 'Account Number', v: BANK_DETAILS.accountNumber, mono: true },
                  { k: 'IFSC Code', v: BANK_DETAILS.ifscCode, mono: true },
                  { k: 'Company UPI ID', v: BANK_DETAILS.upiId, mono: true },
                ].map((item) => (
                  <div
                    key={item.k}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                      paddingBottom: 11,
                      borderBottom: '1px solid var(--rule)',
                    }}
                  >
                    <span style={{ color: 'var(--ink-muted)' }}>{item.k}</span>
                    <span className={item.mono ? 'mono' : ''} style={{ fontWeight: 600, color: 'var(--ink-primary)', textAlign: 'right' }}>
                      {item.v}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn btn--primary btn--sm" onClick={() => onNavigate('/bank-details')}>
                  <Lock size={14} /> Verify Bank &amp; UPI
                </button>
                <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/consent')}>
                  <FileCheck2 size={14} /> Complete KYC Consent
                </button>
              </div>
            </div>

            <div className="ledger-card" style={{ padding: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <ShieldCheck size={19} style={{ color: 'var(--accent-forest)' }} />
                <span style={{ fontSize: 17.5, fontWeight: 700, color: 'var(--ink-primary)' }}>Four-Tier Grievance Escalation</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 13, borderTop: '1px solid var(--rule)', paddingTop: 14 }}>
                {ESCALATION_MATRIX.map((step) => (
                  <div key={step.step} style={{ paddingBottom: 11, borderBottom: '1px solid var(--rule)' }}>
                    <div style={{ fontSize: 12.5, color: 'var(--accent-forest)', fontWeight: 700 }}>
                      {step.step} — {step.role}
                    </div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink-primary)', marginTop: 3, fontWeight: 500 }}>{step.contact}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 2 }}>{step.sla}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn btn--soft btn--sm" onClick={() => onNavigate('/investor-charter')}>
                  Investor Charter &amp; MITC
                </button>
                <button type="button" className="btn btn--soft btn--sm" onClick={() => onNavigate('/complaint-board')}>
                  Monthly Complaint Board
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQs & CONSULTATION CLOSE */}
      <section className="band band--paper">
        <div className="container split-2">
          <div>
            <h2 className="section-heading">Clarity before subscribing</h2>
            <p className="section-lead">
              Direct answers covering SEBI registration verification, plan transitions, market risk disclosures, and covered exchanges.
            </p>
            <div className="faq-cta-row" style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('/contact')}>
                Book Consultation
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/pricing')}>
                Compare Plans
              </button>
            </div>
          </div>

          <div className="ledger-card" style={{ padding: '6px 20px' }}>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="accordion-item" style={idx === FAQS.length - 1 ? { borderBottom: 'none' } : undefined}>
                  <button
                    type="button"
                    className="accordion-trigger"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 160ms ease',
                      }}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18, ease: MARKET_EASE }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="accordion-body">{item.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
