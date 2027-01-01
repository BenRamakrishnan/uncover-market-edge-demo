import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Landmark,
  FileCheck2,
  ChevronDown,
  Lock,
  GraduationCap,
  ShieldCheck,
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
import { IndiaMarketGlobe } from './IndiaMarketGlobe';
import { MARKET_EASE, RevealBlock } from './MotionPrimitives';

interface Props {
  onNavigate: (path: string) => void;
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

const HUB_TABS = [
  {
    id: 'cash',
    label: 'Cash Equity & Swing',
    slug: 'stock-cash',
    title: 'NSE Equity Cash & Positional Delivery',
    risk: 'High',
    cadence: '1–2 Calls / Day',
    horizon: 'Intraday / Positional',
    regularRate: '₹29,000* +GST / mo',
    premiumRate: '₹69,000* +GST / mo',
    image: './assets/images/hero-market-desk.webp',
    srcSet: './assets/images/hero-market-desk-800.webp 800w, ./assets/images/hero-market-desk.webp 1344w',
    alt: 'Sunlit institutional equity research desk overlooking glass financial district towers with candlestick charts',
    summary:
      'Stock selection and swing setups built around liquidity flows, clear entry zones, and predefined stop-loss discipline.',
    bullets: [
      'Stock selection with predefined entry and exit bands',
      'Portfolio alignment and position-sizing guidance',
      'Customised positional and BTST / STBT coverage',
    ],
  },
  {
    id: 'fno',
    label: 'Index & Stock F&O',
    slug: 'options',
    title: 'Futures & Options Greeks Research',
    risk: 'Very High',
    cadence: '1–2 Calls / Day',
    horizon: 'Intraday & Expiry Cycles',
    regularRate: 'From ₹35,555* +GST / mo',
    premiumRate: 'From ₹75,555* +GST / mo',
    image: './assets/images/desk-equities-charts.webp',
    srcSet: './assets/images/desk-equities-charts-800.webp 800w, ./assets/images/desk-equities-charts.webp 1344w',
    alt: 'Matte display showing candlestick price action, support and resistance bands, and volatility curves',
    summary:
      'Defined-risk futures and options setups factoring implied volatility regimes, Greeks decay, rollover timing, and live adjustments.',
    bullets: [
      'Defined-risk option spreads and Greeks framing',
      'Weekly and monthly expiry adjustment alerts',
      'Margin discipline on NSE index and stock futures',
    ],
  },
  {
    id: 'mcx',
    label: 'MCX Commodities & Energy',
    slug: 'commodity',
    title: 'Bullions, Base Metals & Energy',
    risk: 'Very High',
    cadence: '1–2 Calls / Day',
    horizon: 'Intraday / Positional',
    regularRate: '₹39,999* +GST / mo',
    premiumRate: '₹78,000* +GST / mo',
    image: './assets/images/desk-commodities-bullion.webp',
    srcSet: './assets/images/desk-commodities-bullion-800.webp 800w, ./assets/images/desk-commodities-bullion.webp 1344w',
    alt: 'Gold bullion bars, brushed copper ingot, and raw dark slate on travertine stone in natural light',
    summary:
      'Cross-exchange intelligence linking COMEX Gold/Silver, LME metals, OPEC+ Crude Oil, and US EIA inventories to MCX execution.',
    bullets: [
      'Gold & Silver macro and USD/INR correlation',
      'Copper, Aluminium, Zinc, Nickel, Lead & Tin coverage',
      'Crude Oil & Natural Gas inventory event alerts',
    ],
  },
  {
    id: 'hni',
    label: 'Private HNI & Mentorship',
    slug: 'hni',
    title: 'Dedicated HNI Desk & 1-on-1 Mentorship',
    risk: 'High',
    cadence: 'Priority Direct Desk',
    horizon: 'Multi-Asset Strategic',
    regularRate: 'Direct Relationship Desk',
    premiumRate: 'Quarterly Reviews + Coaching',
    image: './assets/images/desk-hni-advisory.webp',
    srcSet: './assets/images/desk-hni-advisory-800.webp 800w, ./assets/images/desk-hni-advisory.webp 1344w',
    alt: 'Private wealth advisory boardroom with warm walnut conference table and heritage green chairs',
    summary:
      'High-touch institutional coordination with direct analyst access, quarterly reviews, and four-stage personalised trading mentorship.',
    bullets: [
      'Dedicated Relationship Manager and priority desk',
      'Multi-asset coordination and tax-efficiency planning',
      'Four-stage 1-on-1 curriculum from mechanics to execution',
    ],
  },
];

export const HomeView: React.FC<Props> = ({ onNavigate, onSelectPlan }) => {
  const [activeHubId, setActiveHubId] = useState<string>('cash');
  const [serviceFilter, setServiceFilter] = useState<'all' | 'equities' | 'commodities' | 'hni'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeHub = HUB_TABS.find((t) => t.id === activeHubId) ?? HUB_TABS[0];
  const filteredServices =
    serviceFilter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === serviceFilter);

  return (
    <>
      {/* 1. OPENING HORIZON — Deep Heritage Forest + Unboxed Rotating India Market Globe */}
      <section className="hero-forest-stage">
        <div className="container hero-grid">
          <motion.div
            initial={{ opacity: 0.94, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: MARKET_EASE }}
          >
            <div className="hero-credential-line hero-credential-line--on-dark">
              SEBI Registered Research Analyst · {FIRM_IDENTITY.sebiRegNo} · BSE {FIRM_IDENTITY.bseEnlistmentNo}
            </div>

            <h1 className="hero-h1 hero-h1--on-dark">
              Market intelligence for disciplined Indian traders.
            </h1>

            <p className="hero-lead hero-lead--on-dark">
              Actionable equity cash, index F&amp;O, MCX commodity, and private HNI research — structured with defined entry, target, and stop-loss levels.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn--brass" onClick={() => onNavigate('/pricing')}>
                Explore Advisory Plans
              </button>
              <button type="button" className="hero-link-secondary" onClick={() => onNavigate('/investor-charter')}>
                Verify SEBI Registration
              </button>
            </div>

            <p className="hero-footnote">
              Registered under {FIRM_IDENTITY.sebiEntityName} (Prop. {FIRM_IDENTITY.proprietorAndAnalyst}, {FIRM_IDENTITY.sebiRegNo}, BSE {FIRM_IDENTITY.bseEnlistmentNo}). {FIRM_IDENTITY.disclaimers.sidebar}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.94, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: MARKET_EASE }}
          >
            <IndiaMarketGlobe />
          </motion.div>
        </div>
      </section>

      {/* 2. STATUTORY KPI BAR & EXCHANGE STRIP */}
      <section className="kpi-strip" aria-label="Regulatory Verification Summary">
        <div className="container kpi-grid">
          <div className="kpi-cell">
            <div className="kpi-value">{FIRM_IDENTITY.sebiRegNo}</div>
            <div className="kpi-label">SEBI Registered Research Analyst</div>
          </div>
          <div className="kpi-cell">
            <div className="kpi-value">BSE #{FIRM_IDENTITY.bseEnlistmentNo}</div>
            <div className="kpi-label">BASL Member &amp; NISM Certified</div>
          </div>
          <div className="kpi-cell">
            <div className="kpi-value">8 Market Desks</div>
            <div className="kpi-label">Equities, F&amp;O, MCX &amp; Private HNI</div>
          </div>
          <div className="kpi-cell">
            <div className="kpi-value">24–48 Hrs</div>
            <div className="kpi-label">Support Desk Response SLA</div>
          </div>
        </div>
      </section>

      <div className="exchange-rail">
        <div className="container exchange-rail-inner">
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)' }}>
            Covered Exchanges &amp; Segments
          </span>
          <div className="exchange-rail-items">
            <span>NSE Cash</span>
            <span style={{ opacity: 0.35 }}>·</span>
            <span>NSE F&amp;O</span>
            <span style={{ opacity: 0.35 }}>·</span>
            <span>BSE</span>
            <span style={{ opacity: 0.35 }}>·</span>
            <span>MCX Bullions</span>
            <span style={{ opacity: 0.35 }}>·</span>
            <span>MCX Base Metals</span>
            <span style={{ opacity: 0.35 }}>·</span>
            <span>MCX Energy</span>
            <span style={{ opacity: 0.35 }}>·</span>
            <span>NCDEX</span>
            <span style={{ opacity: 0.35 }}>·</span>
            <span>HNI Mandates</span>
          </div>
        </div>
      </div>

      {/* 3. TRADEZELLA-INSPIRED TABBED RESEARCH HUB (Open Editorial Layout) */}
      <section className="band band--white">
        <div className="container">
          <RevealBlock>
            <div style={{ maxWidth: '62ch', marginBottom: 24 }}>
              <h2 className="section-heading">Four core disciplines. One research desk.</h2>
              <p className="section-lead">
                Inspect each covered market workflow, delivery cadence, and subscription fee tier side by side.
              </p>
            </div>
          </RevealBlock>

          <div className="hub-tabs" role="tablist" aria-label="Research Disciplines">
            {HUB_TABS.map((tab) => {
              const active = tab.id === activeHubId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveHubId(tab.id)}
                  className={`hub-tab-btn ${active ? 'hub-tab-btn--active' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="research-hub-tab"
                      transition={{ duration: 0.24, ease: MARKET_EASE }}
                      className="hub-tab-bg"
                    />
                  )}
                  <span className="hub-tab-label">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeHub.id}
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.9, y: -4 }}
              transition={{ duration: 0.22, ease: MARKET_EASE }}
              className="hub-open-split"
            >
              <div>
                <h3 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 10px', lineHeight: 1.2 }}>
                  {activeHub.title}
                </h3>
                <p style={{ margin: '0 0 18px', fontSize: 15.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  {activeHub.summary}
                </p>

                <div style={{ display: 'grid', gap: 9 }}>
                  {activeHub.bullets.map((b) => (
                    <div key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, fontSize: 14, color: 'var(--ink-primary)' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--accent-forest)', marginTop: 3, flexShrink: 0 }} />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <div className="spec-rows">
                  <div className="spec-row">
                    <span style={{ color: 'var(--ink-muted)' }}>Risk classification</span>
                    <span className={`badge ${activeHub.risk === 'High' ? 'badge--high' : 'badge--very-high'}`}>
                      {activeHub.risk}
                    </span>
                  </div>
                  <div className="spec-row">
                    <span style={{ color: 'var(--ink-muted)' }}>Horizon &amp; frequency</span>
                    <span style={{ fontWeight: 600 }}>{activeHub.horizon} · {activeHub.cadence}</span>
                  </div>
                  <div className="spec-row">
                    <span style={{ color: 'var(--ink-muted)' }}>Regular (SMS)</span>
                    <span className="mono" style={{ fontWeight: 600 }}>{activeHub.regularRate}</span>
                  </div>
                  <div className="spec-row">
                    <span style={{ color: 'var(--ink-muted)' }}>Premium Executive Desk</span>
                    <span className="mono" style={{ fontWeight: 600, color: 'var(--accent-forest)' }}>{activeHub.premiumRate}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" className="btn btn--primary" onClick={() => onNavigate(`/services/${activeHub.slug}`)}>
                    Inspect Desk Dossier
                  </button>
                  <button type="button" className="btn btn--outline" onClick={() => onSelectPlan(activeHub.title, 'Regular')}>
                    Enquire Now
                  </button>
                </div>
              </div>

              <figure className="photo-frame photo-frame--wide">
                <img
                  src={activeHub.image}
                  srcSet={activeHub.srcSet}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  width={1344}
                  height={756}
                  loading="eager"
                  decoding="async"
                  data-source="commissioned"
                  data-subject={activeHub.id}
                  alt={activeHub.alt}
                />
              </figure>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. OPEN 3-STEP ONBOARDING & EXECUTION WORKFLOW (No nested boxes) */}
      <section className="band band--paper">
        <div className="container">
          <RevealBlock>
            <div style={{ maxWidth: '60ch', marginBottom: 32 }}>
              <h2 className="section-heading">How advisory onboarding and delivery work</h2>
              <p className="section-lead">
                Every subscription follows a clear regulatory sequence prior to trade alert activation.
              </p>
            </div>
          </RevealBlock>

          <div className="steps-open-grid">
            <div className="step-column">
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--accent-forest)', marginBottom: 6 }}>
                1. KYC &amp; digital consent
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 10px' }}>
                Verify identity and SEBI terms
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                Complete PAN format validation, Aadhaar-matched name signature, and mandatory SEBI risk disclosures online before onboarding.
              </p>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/consent')}>
                Open Consent Form
              </button>
            </div>

            <div className="step-column">
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--accent-forest)', marginBottom: 6 }}>
                2. Corporate settlement
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 10px' }}>
                Pay strictly to Company Current Account
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                Remit subscription fees exclusively via NEFT, RTGS, IMPS, or Company UPI (<span className="mono">{BANK_DETAILS.upiId}</span>) to {BANK_DETAILS.accountHolder}.
              </p>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/bank-details')}>
                Verify Bank Details
              </button>
            </div>

            <div className="step-column">
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--accent-forest)', marginBottom: 6 }}>
                3. Defined setup alerts
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 10px' }}>
                Receive entry, target &amp; stop-loss levels
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                Receive 1–2 researched calls daily via SMS (Regular) or direct executive voice/chat (Premium) with explicit risk limits.
              </p>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/pricing')}>
                Compare Plan Tiers
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FTMO-INSPIRED ALIGNED SUBSCRIPTION TIER MATRIX */}
      <section className="band band--white">
        <div className="container">
          <RevealBlock>
            <div style={{ maxWidth: '62ch', marginBottom: 26 }}>
              <h2 className="section-heading">Subscription fee and tier comparison</h2>
              <p className="section-lead">
                Compare Regular (SMS) and Premium (Dedicated Executive Chat &amp; Voice) segments side by side across risk profile, horizon, and billing tenure.
              </p>
            </div>
          </RevealBlock>

          <PricingSection onSelectPlan={onSelectPlan} />
        </div>
      </section>

      {/* 6. FILTERABLE 8-SEGMENT LEDGER TABLE (Replaces 8 repetitive boxes) */}
      <section className="band band--paper" id="services">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 24 }}>
            <div style={{ maxWidth: 540 }}>
              <h2 className="section-heading">All eight covered research segments</h2>
              <p className="section-lead" style={{ marginTop: 8 }}>
                Filter by asset class to review risk classification, horizon, entry tier, and full scope.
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
                    <td style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>
                      {svc.title}
                    </td>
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
      </section>

      {/* 7. PRINCIPAL CREDENTIALS, PRACTICE PRINCIPLES & MENTORSHIP */}
      <section className="band band--white">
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
                  <h3 style={{ fontSize: 16.5, fontWeight: 700, margin: '0 0 6px', color: 'var(--ink-primary)' }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('/mentorship')}>
                <GraduationCap size={17} /> Four-Stage Mentorship Program
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/about')}>
                Practice Profile
              </button>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06} style={{ paddingTop: 8 }}>
            <figure className="photo-frame photo-frame--feature">
              <img
                src="./assets/images/desk-equities-charts.webp"
                srcSet="./assets/images/desk-equities-charts-800.webp 800w, ./assets/images/desk-equities-charts.webp 1344w"
                sizes="(max-width: 900px) 100vw, 48vw"
                width={1344}
                height={756}
                loading="eager"
                decoding="async"
                data-source="commissioned"
                data-subject="technical-price-action-charts"
                alt="Technical market analysis display showing candlestick price action, support and resistance zones, and printed research sheets"
              />
            </figure>
          </RevealBlock>
        </div>
      </section>

      {/* 8. VERIFIED CORPORATE BANKING & 4-TIER SEBI REDRESSAL BAND (Open Ruled Columns) */}
      <section className="band band--forest">
        <div className="container">
          <div style={{ maxWidth: '64ch', marginBottom: 34 }}>
            <h2 className="section-heading" style={{ color: '#FFFFFF' }}>
              Verified settlement banking and SEBI grievance redressal
            </h2>
            <p style={{ marginTop: 12, color: 'var(--ink-on-dark-muted)', fontSize: 15.5, lineHeight: 1.65 }}>
              Never remit fees to any personal savings account or individual UPI. Verify every transaction exclusively against our official Company Current Account and complete digital KYC consent prior to activation.
            </p>
          </div>

          <div className="split-2">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <Landmark size={20} style={{ color: 'var(--accent-brass-bright)' }} />
                <span style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>Official Settlement Account</span>
              </div>

              <div style={{ display: 'grid', gap: 12, fontSize: 14, borderTop: '1px solid var(--rule-on-dark)', paddingTop: 14 }}>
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
                      paddingBottom: 12,
                      borderBottom: '1px solid var(--rule-on-dark)',
                    }}
                  >
                    <span style={{ color: 'var(--ink-on-dark-muted)' }}>{item.k}</span>
                    <span className={item.mono ? 'mono' : ''} style={{ fontWeight: 600, color: '#FFFFFF', textAlign: 'right' }}>
                      {item.v}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn btn--brass btn--sm" onClick={() => onNavigate('/bank-details')}>
                  <Lock size={14} /> Verify Bank &amp; UPI
                </button>
                <button type="button" className="btn btn--outline-dark btn--sm" onClick={() => onNavigate('/consent')}>
                  <FileCheck2 size={14} /> Complete KYC Consent
                </button>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <ShieldCheck size={20} style={{ color: 'var(--accent-brass-bright)' }} />
                <span style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>Four-Tier Grievance Escalation</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, borderTop: '1px solid var(--rule-on-dark)', paddingTop: 14 }}>
                {ESCALATION_MATRIX.map((step) => (
                  <div key={step.step} style={{ paddingBottom: 12, borderBottom: '1px solid var(--rule-on-dark)' }}>
                    <div style={{ fontSize: 13, color: 'var(--accent-brass-bright)', fontWeight: 700 }}>
                      {step.step} — {step.role}
                    </div>
                    <div style={{ fontSize: 14, color: '#FFFFFF', marginTop: 4, fontWeight: 500 }}>{step.contact}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-on-dark-muted)', marginTop: 2 }}>{step.sla}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn btn--outline-dark btn--sm" onClick={() => onNavigate('/investor-charter')}>
                  Investor Charter &amp; MITC
                </button>
                <button type="button" className="btn btn--outline-dark btn--sm" onClick={() => onNavigate('/complaint-board')}>
                  Monthly Complaint Board
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQs & CONSULTATION CLOSE */}
      <section className="band band--white">
        <div className="container split-2">
          <div>
            <h2 className="section-heading">Clarity before subscribing</h2>
            <p className="section-lead">
              Direct answers covering SEBI registration verification, plan transitions, market risk disclosures, and covered exchanges.
            </p>
            <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('/contact')}>
                Book Consultation
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/pricing')}>
                Compare Plans
              </button>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--rule)' }}>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="accordion-item">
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
