import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  Landmark,
  FileCheck2,
  ChevronDown,
  Lock,
  GraduationCap,
  Activity,
} from 'lucide-react';
import {
  FIRM_IDENTITY,
  SERVICES,
  CORE_STRENGTHS,
  WHY_CHOOSE_US,
  MENTORSHIP_MODULES,
  BANK_DETAILS,
  FAQS,
  ESCALATION_MATRIX,
} from '../data/firmData';
import { PricingSection } from './PricingSection';
import { IndiaMarketGlobe } from './IndiaMarketGlobe';
import { MARKET_EASE, RevealBlock, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface Props {
  onNavigate: (path: string) => void;
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

const HUB_TABS = [
  {
    id: 'cash',
    label: 'Cash Equity & Swing',
    slug: 'stock-cash',
    title: 'NSE Equity Cash & Positional Delivery Research',
    risk: 'High',
    cadence: '1–2 Calls / Day',
    horizon: 'Intraday / Positional',
    regularRate: '₹29,000* +GST / mo',
    premiumRate: '₹69,000* +GST / mo',
    image: './assets/images/hero-market-desk.webp',
    srcSet: './assets/images/hero-market-desk-800.webp 800w, ./assets/images/hero-market-desk.webp 1344w',
    alt: 'Sunlit institutional equity research desk overlooking glass financial district towers with candlestick charts',
    summary:
      'Disciplined stock selection and swing/delivery setups grounded in price structure, liquidity flow, and defined stop-loss ceilings.',
    bullets: [
      'Stock selection with pre-defined entry & exit bands',
      'Portfolio alignment & capital-sizing guidance',
      'Customised positional & BTST / STBT strategies',
      'Dedicated executive voice/chat support in Premium',
    ],
  },
  {
    id: 'fno',
    label: 'Index & Stock F&O',
    slug: 'options',
    title: 'Index & Stock Futures and Options Greeks Desk',
    risk: 'Very High',
    cadence: '1–2 Calls / Day',
    horizon: 'Intraday & Expiry Cycles',
    regularRate: 'From ₹35,555* +GST / mo',
    premiumRate: 'From ₹75,555* +GST / mo',
    image: './assets/images/desk-equities-charts.webp',
    srcSet: './assets/images/desk-equities-charts-800.webp 800w, ./assets/images/desk-equities-charts.webp 1344w',
    alt: 'Matte wide display showing candlestick price action, support and resistance bands, and volatility curves',
    summary:
      'Structured futures and options strategy design balancing implied volatility regimes, Greeks risk, rollover tracking, and live adjustments.',
    bullets: [
      'Defined-risk spreads & options Greeks framing',
      'Weekly and monthly expiry adjustment alerts',
      'Leverage & margin discipline on index futures',
      'Real-time volatility and momentum confirmation',
    ],
  },
  {
    id: 'mcx',
    label: 'MCX Bullions & Energy',
    slug: 'commodity',
    title: 'Commodities, Bullions, Base Metals & Energy',
    risk: 'Very High',
    cadence: '1–2 Calls / Day',
    horizon: 'Intraday / Positional',
    regularRate: '₹39,999* +GST / mo',
    premiumRate: '₹78,000* +GST / mo',
    image: './assets/images/desk-commodities-bullion.webp',
    srcSet: './assets/images/desk-commodities-bullion-800.webp 800w, ./assets/images/desk-commodities-bullion.webp 1344w',
    alt: 'Gold bullion bars, brushed copper ingot, and raw dark slate on travertine stone in natural light',
    summary:
      'Cross-exchange intelligence connecting COMEX Gold/Silver, LME Base Metals, OPEC+ Crude Oil, and Natural Gas to MCX/NCDEX execution.',
    bullets: [
      'Gold & Silver safe-haven and INR correlation analysis',
      'Copper, Aluminium, Zinc, Nickel, Lead & Tin coverage',
      'Crude Oil & Natural Gas EIA / OPEC+ event alerts',
      'Margin and seasonal supply-demand risk framing',
    ],
  },
  {
    id: 'hni',
    label: 'Private HNI & Mentorship',
    slug: 'hni',
    title: 'Dedicated HNI Mandate & One-on-One Mentorship',
    risk: 'High',
    cadence: 'Priority Direct Desk',
    horizon: 'Multi-Asset Strategic',
    regularRate: 'Direct Relationship Desk',
    premiumRate: 'Quarterly Reviews + Coaching',
    image: './assets/images/desk-hni-advisory.webp',
    srcSet: './assets/images/desk-hni-advisory-800.webp 800w, ./assets/images/desk-hni-advisory.webp 1344w',
    alt: 'Private wealth advisory boardroom with warm walnut conference table and heritage green chairs',
    summary:
      'High-touch institutional coordination with direct analyst access, quarterly portfolio audits, and a 4-stage personalised trading mentorship curriculum.',
    bullets: [
      'Dedicated Relationship Manager & priority analyst desk',
      'Multi-asset coordination & tax-efficiency planning',
      'Quarterly portfolio reviews & risk calibration',
      '4-stage 1-on-1 training from mechanics to execution',
    ],
  },
];

const HERO_TAXONOMY = [
  { label: 'Stock Cash', slug: 'stock-cash' },
  { label: 'Index Futures', slug: 'futures' },
  { label: 'Options Greeks', slug: 'options' },
  { label: 'MCX Commodity', slug: 'commodity' },
  { label: 'Bullions', slug: 'bullions' },
  { label: 'Base Metals', slug: 'base-metals' },
  { label: 'Energy Desk', slug: 'energy' },
  { label: 'HNI Advisory', slug: 'hni' },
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
      {/* 1. HERO — Deep Heritage Forest Stage + Rotating India Stock Market Globe + TradeZella Taxonomy */}
      <section className="hero-forest-stage">
        <div className="container hero-grid">
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: MARKET_EASE }}
          >
            <div className="hero-credential-line hero-credential-line--on-dark">
              SEBI Registered Research Analyst · {FIRM_IDENTITY.sebiRegNo} · BSE Enlistment {FIRM_IDENTITY.bseEnlistmentNo}
            </div>

            <h1 className="hero-h1 hero-h1--on-dark">
              Institutional Market Research Built for Indian Traders.
            </h1>

            <p className="hero-lead hero-lead--on-dark">
              Actionable research across NSE equities, index derivatives, MCX commodities, and private HNI portfolios — engineered around defined entry levels, risk limits, and full SEBI transparency.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn--brass" onClick={() => onNavigate('/pricing')}>
                Explore Advisory Plans
              </button>
              <button type="button" className="btn btn--outline-dark" onClick={() => onNavigate('/investor-charter')}>
                Verify SEBI Credentials
              </button>
              <button type="button" className="btn btn--outline-dark" onClick={() => onNavigate('/contact')}>
                Speak With Desk
              </button>
            </div>

            <div className="hero-taxonomy-wrap">
              <div className="mono" style={{ fontSize: 11, color: '#E8C97A', fontWeight: 600 }}>
                EIGHT COVERED RESEARCH SEGMENTS
              </div>
              <div className="hero-taxonomy-pills">
                {HERO_TAXONOMY.map((chip) => (
                  <button
                    key={chip.slug}
                    type="button"
                    onClick={() => onNavigate(`/services/${chip.slug}`)}
                    className="hero-taxonomy-pill"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="hero-footnote hero-footnote--on-dark">
              <span className="mono" style={{ fontWeight: 600, color: '#E8C97A' }}>[1]</span>{' '}
              Registered as {FIRM_IDENTITY.sebiEntityName} (Prop. {FIRM_IDENTITY.proprietorAndAnalyst}, {FIRM_IDENTITY.sebiRegNo}, BSE {FIRM_IDENTITY.bseEnlistmentNo}). {FIRM_IDENTITY.disclaimers.sidebar}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.94, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.08, ease: MARKET_EASE }}
          >
            <IndiaMarketGlobe />
          </motion.div>
        </div>
      </section>

      {/* 2. STATUTORY KPI BAR & COVERED EXCHANGE RAIL */}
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
            <div className="kpi-label">Equities, F&amp;O, MCX, Bullions, Metals, Energy, HNI</div>
          </div>
          <div className="kpi-cell">
            <div className="kpi-value">24–48 Hrs</div>
            <div className="kpi-label">Support Desk Initial Acknowledgement</div>
          </div>
        </div>
      </section>

      <div className="exchange-rail">
        <div className="container exchange-rail-inner">
          <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-muted)' }}>
            EXCHANGES &amp; DESKS MONITORED
          </span>
          <div className="exchange-rail-items">
            <span>NSE CASH</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>NSE F&amp;O</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>BSE</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>MCX BULLIONS</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>MCX BASE METALS</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>MCX ENERGY</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>NCDEX</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>PRIVATE HNI</span>
          </div>
        </div>
      </div>

      {/* 3. TRADEZELLA-INSPIRED TABBED RESEARCH HUB + BESPOKE PHOTOGRAPHY */}
      <section className="band">
        <div className="container">
          <RevealBlock>
            <div style={{ maxWidth: '64ch', marginBottom: 24 }}>
              <h2 className="section-heading">Four Core Disciplines. One Research Desk.</h2>
              <p className="section-lead">
                Inspect each covered market workflow, delivery model, and starting subscription fee side by side.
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
              initial={{ opacity: 0.88, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.88, y: -6 }}
              transition={{ duration: 0.22, ease: MARKET_EASE }}
              className="hub-panel"
            >
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <span className={`badge ${activeHub.risk === 'High' ? 'badge--high' : 'badge--very-high'}`}>
                    Risk: {activeHub.risk}
                  </span>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    {activeHub.horizon} · {activeHub.cadence}
                  </span>
                </div>

                <h3 className="display-serif" style={{ fontSize: 28, fontWeight: 600, margin: '0 0 10px', lineHeight: 1.18 }}>
                  {activeHub.title}
                </h3>
                <p style={{ margin: '0 0 18px', fontSize: 15, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  {activeHub.summary}
                </p>

                <div style={{ display: 'grid', gap: 9, marginBottom: 20 }}>
                  {activeHub.bullets.map((b) => (
                    <div key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, fontSize: 14, color: 'var(--ink-primary)' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--accent-forest)', marginTop: 3, flexShrink: 0 }} />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                    padding: 14,
                    background: 'var(--bg-paper)',
                    border: '1px solid var(--rule)',
                    borderRadius: 6,
                    marginBottom: 20,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Regular (SMS)</div>
                    <div className="mono" style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--ink-primary)', marginTop: 2 }}>
                      {activeHub.regularRate}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Premium Desk</div>
                    <div className="mono" style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--accent-forest)', marginTop: 2 }}>
                      {activeHub.premiumRate}
                    </div>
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
                  sizes="(max-width: 900px) 100vw, 48vw"
                  width={1344}
                  height={756}
                  loading="lazy"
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

      {/* 4. FTMO-INSPIRED 3-STEP ONBOARDING & EXECUTION WORKFLOW */}
      <section className="band band--white">
        <div className="container">
          <RevealBlock>
            <div style={{ maxWidth: '64ch', marginBottom: 28 }}>
              <h2 className="section-heading">How Advisory Onboarding &amp; Execution Works</h2>
              <p className="section-lead">
                Every subscription follows a verified three-step regulatory path before calls are activated.
              </p>
            </div>
          </RevealBlock>

          <StaggerGrid className="steps-flow-grid">
            <StaggerItem>
              <div className="step-card" style={{ height: '100%' }}>
                <div>
                  <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-forest)', marginBottom: 8 }}>
                    STEP 01 · COMPLIANCE &amp; KYC
                  </div>
                  <h3 style={{ fontSize: 19.5, fontWeight: 700, margin: '0 0 8px' }}>
                    Execute Digital Consent &amp; PAN Check
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                    Review SEBI terms, acknowledge risk disclosures, and validate your PAN and Aadhaar-matched signature prior to onboarding.
                  </p>
                </div>
                <div className="step-card-proof">
                  <div style={{ fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>Mandatory Pre-Activation Checklist</div>
                  <div style={{ display: 'grid', gap: 6, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                    <div>✓ SEBI Reg. {FIRM_IDENTITY.sebiRegNo} Terms Accepted</div>
                    <div>✓ 10-Digit PAN &amp; DOB Validated</div>
                    <div>✓ Risk Disclosure Signed</div>
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="step-card" style={{ height: '100%' }}>
                <div>
                  <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-forest)', marginBottom: 8 }}>
                    STEP 02 · CORPORATE SETTLEMENT
                  </div>
                  <h3 style={{ fontSize: 19.5, fontWeight: 700, margin: '0 0 8px' }}>
                    Select Tier &amp; Remit Strictly to Current Account
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                    Choose Regular (SMS) or Premium (Executive Voice/Chat) and remit exclusively to our verified IndusInd Bank Current Account or Company UPI.
                  </p>
                </div>
                <div className="step-card-proof">
                  <div style={{ fontWeight: 700, fontSize: 12.5, marginBottom: 6 }}>Verified Banking Channel Only</div>
                  <div className="mono" style={{ fontSize: 12, color: 'var(--ink-primary)' }}>
                    IndusInd Bank · {BANK_DETAILS.accountNumber}
                  </div>
                  <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                    IFSC: {BANK_DETAILS.ifscCode} · UPI: {BANK_DETAILS.upiId}
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="step-card" style={{ height: '100%' }}>
                <div>
                  <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-forest)', marginBottom: 8 }}>
                    STEP 03 · STRUCTURED TRADE LEVELS
                  </div>
                  <h3 style={{ fontSize: 19.5, fontWeight: 700, margin: '0 0 8px' }}>
                    Receive Defined Entry, Target &amp; Stop-Loss Alerts
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                    Receive 1–2 focused market calls per day via SMS or Executive Desk with explicit risk bounds and live adjustment tracking.
                  </p>
                </div>
                <div className="step-card-proof">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 700, fontSize: 12.5, marginBottom: 6 }}>
                    <span>Standard Setup Structure</span>
                    <Activity size={14} style={{ color: 'var(--accent-forest)' }} />
                  </div>
                  <div className="mono" style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
                    Entry Zone · Target Band · Strict Stop-Loss
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 3 }}>
                    Illustrative alert structure — zero guaranteed returns.
                  </div>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 5. FTMO-INSPIRED ALIGNED SUBSCRIPTION TIER MATRIX */}
      <section className="band">
        <div className="container">
          <RevealBlock>
            <div style={{ maxWidth: '64ch', marginBottom: 26 }}>
              <h2 className="section-heading">Subscription Fee &amp; Tier Comparison Matrix</h2>
              <p className="section-lead">
                Compare Regular (SMS) and Premium (Dedicated Executive Chat &amp; Voice) segments side by side across risk profile, horizon, and billing duration.
              </p>
            </div>
          </RevealBlock>

          <PricingSection onSelectPlan={onSelectPlan} />
        </div>
      </section>

      {/* 6. PRINCIPAL CREDENTIALS & INSTITUTIONAL THESIS + TECHNICAL CHARTS PHOTO */}
      <section className="band band--white">
        <div className="container split-2">
          <RevealBlock>
            <h2 className="section-heading">
              Research Grounded in Methodology and Regulatory Accountability.
            </h2>
            <p className="section-lead">
              {FIRM_IDENTITY.brandName} interprets equity, derivatives, commodity, and macroeconomic market flows to equip serious market participants with documented entry, exit, and stop-loss framing.
            </p>
            <p style={{ marginTop: 14, color: 'var(--ink-secondary)', fontSize: 15.5, lineHeight: 1.7 }}>
              Operating under SEBI Registration <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong> ({FIRM_IDENTITY.sebiEntityName}, led by IIT Kanpur alumnus &amp; Research Analyst <strong>{FIRM_IDENTITY.proprietorAndAnalyst}</strong>), every client subscription runs through mandatory digital KYC consent and verified banking settlement.
            </p>

            <div className="pillars-grid" style={{ marginTop: 26 }}>
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.title} className="pillar-cell">
                  <h3 style={{ fontSize: 16.5, fontWeight: 700, margin: '0 0 6px', color: 'var(--ink-primary)' }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </RevealBlock>

          <RevealBlock delay={0.08} style={{ display: 'flex', flexDirection: 'column', gap: 18, paddingTop: 10 }}>
            <figure className="photo-frame photo-frame--feature">
              <img
                src="./assets/images/desk-equities-charts.webp"
                srcSet="./assets/images/desk-equities-charts-800.webp 800w, ./assets/images/desk-equities-charts.webp 1344w"
                sizes="(max-width: 900px) 100vw, 48vw"
                width={1344}
                height={756}
                loading="lazy"
                decoding="async"
                data-source="commissioned"
                data-subject="technical-price-action-charts"
                alt="Technical market analysis display showing candlestick price action, support and resistance zones, and printed research sheets"
              />
              <figcaption className="photo-caption">
                <span>Technical price-action structure, risk boundaries, and multi-timeframe screening.</span>
                <span className="mono">{FIRM_IDENTITY.sebiRegNo}</span>
              </figcaption>
            </figure>

            <div className="ledger-card" style={{ padding: 22, background: 'var(--bg-paper)' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-primary)', marginBottom: 12 }}>
                Six Core Firm Capabilities
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '8px 14px' }}>
                {CORE_STRENGTHS.map((strength) => (
                  <div key={strength} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--accent-forest)', flexShrink: 0 }} />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16 }}>
                <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/about')}>
                  Read Full Practice Profile
                </button>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 7. FILTERABLE 8-SEGMENT RESEARCH DIRECTORY */}
      <section className="band" id="services">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 26 }}>
            <div style={{ maxWidth: 520 }}>
              <h2 className="section-heading">All Eight Research Subscriptions</h2>
              <p className="section-lead" style={{ marginTop: 8 }}>
                Filter by asset segment to inspect risk classifications, delivery cadence, and detailed scope.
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

          <StaggerGrid className="services-grid">
            {filteredServices.map((svc) => (
              <StaggerItem key={svc.slug}>
                <article className="service-card">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-forest)' }}>
                        {svc.categoryLabel}
                      </span>
                      <span className={`badge ${svc.riskLevel === 'High' ? 'badge--high' : 'badge--very-high'}`}>
                        {svc.riskLevel} Risk
                      </span>
                    </div>

                    <h3 style={{ fontSize: 18.5, fontWeight: 700, margin: '0 0 8px', color: 'var(--ink-primary)', lineHeight: 1.25 }}>
                      {svc.title}
                    </h3>
                    <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-secondary)', margin: '0 0 14px' }}>
                      {svc.summary}
                    </p>

                    <ul style={{ margin: '0 0 16px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>
                      {svc.highlights.slice(0, 4).map((bullet) => (
                        <li key={bullet} style={{ fontSize: 12.5, color: 'var(--ink-secondary)', display: 'flex', alignItems: 'center', gap: 7 }}>
                          <span style={{ color: 'var(--accent-forest)', fontWeight: 700 }}>·</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ paddingTop: 14, borderTop: '1px solid var(--rule)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-primary)' }}>
                      {svc.startingPrice}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/services/${svc.slug}`)}
                      className="btn btn--outline btn--sm"
                    >
                      View Scope
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 8. ONE-ON-ONE MARKET MENTORSHIP ACADEMY (Sequential Stages 01–04) */}
      <section className="band band--white">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 18, marginBottom: 26 }}>
            <div>
              <h2 className="section-heading">Four-Stage Market Mentorship Syllabus</h2>
              <p className="section-lead" style={{ marginTop: 10 }}>
                Master technical structure, options Greeks, and execution discipline through progressive one-on-one sessions.
              </p>
            </div>
            <button type="button" className="btn btn--primary" onClick={() => onNavigate('/mentorship')}>
              <GraduationCap size={17} /> Explore Mentorship Program
            </button>
          </div>

          <StaggerGrid style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {MENTORSHIP_MODULES.map((mod) => (
              <StaggerItem key={mod.code}>
                <div className="ledger-card" style={{ padding: 24, background: 'var(--bg-paper)', height: '100%' }}>
                  <div className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-brass)' }}>
                    Stage {mod.code}
                  </div>
                  <h3 style={{ fontSize: 17.5, fontWeight: 700, margin: '8px 0 8px', color: 'var(--ink-primary)' }}>
                    {mod.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
                    {mod.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. VERIFIED CORPORATE BANKING & 4-TIER SEBI REDRESSAL BAND */}
      <section className="band band--forest">
        <div className="container">
          <RevealBlock>
            <div style={{ maxWidth: '64ch', marginBottom: 30 }}>
              <h2 className="section-heading" style={{ color: '#FFFFFF' }}>
                Verified Settlement Banking and SEBI Grievance Redressal
              </h2>
              <p style={{ marginTop: 12, color: 'var(--ink-on-dark-muted)', fontSize: 15.5, lineHeight: 1.65 }}>
                Never remit fees to any personal savings account or unauthorised individual. Verify payment exclusively against our Company Current Account and execute digital KYC consent prior to service activation.
              </p>
            </div>
          </RevealBlock>

          <div className="split-2">
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--rule-on-dark)',
                borderRadius: 12,
                padding: 28,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Landmark size={20} style={{ color: 'var(--accent-brass-bright)' }} />
                  <span style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF' }}>Official Settlement Account</span>
                </div>
                <span className="mono" style={{ fontSize: 11.5, color: '#F2DFAC', border: '1px solid rgba(242,223,172,0.32)', padding: '3px 8px', borderRadius: 4 }}>
                  Current Account
                </span>
              </div>

              <div style={{ display: 'grid', gap: 12, fontSize: 14 }}>
                {[
                  { k: 'Account Holder', v: BANK_DETAILS.accountHolder },
                  { k: 'Bank & Branch', v: `${BANK_DETAILS.bankName} · ${BANK_DETAILS.homeBranch}` },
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
                      paddingBottom: 10,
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

              <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn btn--brass btn--sm" onClick={() => onNavigate('/bank-details')}>
                  <Lock size={14} /> Verify Bank &amp; UPI
                </button>
                <button type="button" className="btn btn--outline-dark btn--sm" onClick={() => onNavigate('/consent')}>
                  <FileCheck2 size={14} /> Complete KYC Consent
                </button>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--rule-on-dark)',
                borderRadius: 12,
                padding: 28,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <span style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF' }}>Four-Tier Grievance Escalation</span>
                <ShieldCheck size={18} style={{ color: 'var(--accent-brass-bright)' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {ESCALATION_MATRIX.map((step) => (
                  <div key={step.step} style={{ paddingBottom: 12, borderBottom: '1px solid var(--rule-on-dark)' }}>
                    <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent-brass-bright)', fontWeight: 600 }}>
                      {step.step} · {step.role}
                    </div>
                    <div style={{ fontSize: 13.5, color: '#FFFFFF', marginTop: 4, fontWeight: 500 }}>{step.contact}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-on-dark-muted)', marginTop: 2 }}>{step.sla}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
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

      {/* 10. FAQs & CONSULTATION CLOSE */}
      <section className="band band--white">
        <div className="container split-2">
          <div>
            <h2 className="section-heading">Clarity Before Subscribing</h2>
            <p className="section-lead">
              Direct answers covering SEBI registration verification, plan transitions, market risk disclosures, and covered exchanges.
            </p>

            <div className="ledger-card" style={{ padding: 26, marginTop: 24, background: 'var(--bg-paper)' }}>
              <h3 className="display-serif" style={{ fontSize: 25, fontWeight: 600, margin: '0 0 8px' }}>
                Consult Our Research Desk
              </h3>
              <p style={{ margin: '0 0 18px', fontSize: 14.5, color: 'var(--ink-secondary)' }}>
                Align a Regular, Premium, or HNI research plan with your capital horizon and risk profile.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn btn--primary" onClick={() => onNavigate('/contact')}>
                  Book Consultation
                </button>
                <button type="button" className="btn btn--outline" onClick={() => onNavigate('/pricing')}>
                  Compare Plans
                </button>
              </div>
            </div>
          </div>

          <div className="ledger-card" style={{ padding: '6px 24px' }}>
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
