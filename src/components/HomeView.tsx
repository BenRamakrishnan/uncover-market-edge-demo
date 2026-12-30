import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Landmark,
  FileCheck2,
  ChevronDown,
  Lock,
  GraduationCap,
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

interface Props {
  onNavigate: (path: string) => void;
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

const TERMINAL_TABS = [
  {
    id: 'cash',
    label: 'Cash Equity',
    slug: 'stock-cash',
    title: 'Stock Cash Subscription (Equity / Delivery)',
    risk: 'High',
    cadence: '1–2 Calls / Day',
    horizon: 'Intraday / Positional',
    regularRate: '₹29,000*',
    regularSub: '+GST / Monthly',
    premiumRate: '₹69,000*',
    premiumSub: '+GST / Monthly',
    highlights: ['Stock Selection', 'Entry & Exit Stop-Loss', 'Portfolio Management', 'Customised Strategies'],
  },
  {
    id: 'fno',
    label: 'F&O Desk',
    slug: 'options',
    title: 'Stock & Index Futures / Options',
    risk: 'Very High',
    cadence: '1–2 Calls / Day',
    horizon: 'Intraday / Positional',
    regularRate: '₹35,555*',
    regularSub: '+GST / Monthly',
    premiumRate: '₹75,555*',
    premiumSub: '+GST / Monthly',
    highlights: ['Greeks & Volatility Analysis', 'Defined Risk Trades', 'Rollover Advisory', 'Adjustment Guidance'],
  },
  {
    id: 'mcx',
    label: 'MCX & Metals',
    slug: 'commodity',
    title: 'Commodity, Bullions, Base Metals & Energy',
    risk: 'Very High',
    cadence: '1–2 Calls / Day',
    horizon: 'Intraday / Positional',
    regularRate: '₹39,999*',
    regularSub: '+GST / Monthly',
    premiumRate: '₹78,000*',
    premiumSub: '+GST / Monthly',
    highlights: ['MCX / NCDEX Calls', 'LME & COMEX Tracking', 'OPEC & EIA Inventory Alerts', 'Currency Correlation'],
  },
  {
    id: 'hni',
    label: 'HNI & Mentor',
    slug: 'hni',
    title: 'Private HNI Advisory & 1-on-1 Mentorship',
    risk: 'High',
    cadence: 'Priority Direct Desk',
    horizon: 'Multi-Asset Strategic',
    regularRate: 'Direct Desk',
    regularSub: 'Dedicated RM',
    premiumRate: 'Quarterly',
    premiumSub: 'Portfolio Reviews',
    highlights: ['Dedicated Relationship Manager', 'Direct Analyst Access', 'Multi-Asset Strategy', 'Tax Efficiency Planning'],
  },
];

export const HomeView: React.FC<Props> = ({ onNavigate, onSelectPlan }) => {
  const [activeTabId, setActiveTabId] = useState<string>('cash');
  const [serviceFilter, setServiceFilter] = useState<'all' | 'equities' | 'commodities' | 'hni'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeTerminal = TERMINAL_TABS.find((t) => t.id === activeTabId) ?? TERMINAL_TABS[0];
  const filteredServices =
    serviceFilter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === serviceFilter);

  return (
    <>
      {/* 1. OPENING PANORAMA — Architectural Stock-Market Workstation + Live Coverage Matrix */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="hero-credential-line">
              SEBI Registered Research Analyst · {FIRM_IDENTITY.sebiRegNo} · BSE Enlistment {FIRM_IDENTITY.bseEnlistmentNo}
            </div>

            <h1 className="hero-h1">
              Intelligent Market Research for Disciplined Indian Investors.
            </h1>

            <p className="hero-lead">
              Actionable research across Indian equities, index derivatives, MCX commodities, and private HNI mandates — delivered with defined entry, target, and stop-loss levels under strict SEBI compliance.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('/pricing')}>
                Explore Advisory Plans
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/investor-charter')}>
                Verify SEBI Credentials
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/contact')}>
                Speak With Desk
              </button>
            </div>

            <p className="hero-footnote">
              <span className="mono" style={{ fontWeight: 600, color: 'var(--accent-forest)' }}>[1]</span>{' '}
              Registered as {FIRM_IDENTITY.sebiEntityName} (Prop. {FIRM_IDENTITY.proprietorAndAnalyst}, {FIRM_IDENTITY.sebiRegNo}, BSE {FIRM_IDENTITY.bseEnlistmentNo}). {FIRM_IDENTITY.disclaimers.sidebar}
            </p>
          </div>

          <div className="hero-visual-stack">
            <figure className="photo-frame photo-frame--hero">
              <img
                src="./assets/images/hero-market-desk.webp"
                srcSet="./assets/images/hero-market-desk-800.webp 800w, ./assets/images/hero-market-desk.webp 1344w"
                sizes="(max-width: 960px) 100vw, 50vw"
                width={1344}
                height={756}
                fetchPriority="high"
                data-source="commissioned"
                data-subject="equity-research-desk"
                alt="Sunlit Indian equity research workstation showing dual candlestick analysis screens overlooking modern glass financial district towers"
              />
            </figure>

            <aside className="terminal-card" aria-label="Research Segment Quick Lookup">
              <div className="terminal-tabs" role="tablist">
                {TERMINAL_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={tab.id === activeTabId}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`terminal-tab ${tab.id === activeTabId ? 'terminal-tab--active' : ''}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="terminal-body">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0, color: 'var(--ink-primary)' }}>
                      {activeTerminal.title}
                    </h2>
                    <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 2 }}>
                      {activeTerminal.horizon} · {activeTerminal.cadence}
                    </div>
                  </div>
                  <span className={`badge ${activeTerminal.risk === 'High' ? 'badge--high' : 'badge--very-high'}`}>
                    Risk: {activeTerminal.risk}
                  </span>
                </div>

                <div className="terminal-metrics-row">
                  <div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Regular (SMS)</div>
                    <div className="mono" style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink-primary)', marginTop: 2 }}>
                      {activeTerminal.regularRate}
                    </div>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                      {activeTerminal.regularSub}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Premium Desk</div>
                    <div className="mono" style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-forest)', marginTop: 2 }}>
                      {activeTerminal.premiumRate}
                    </div>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                      {activeTerminal.premiumSub}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => onNavigate(`/services/${activeTerminal.slug}`)}
                    >
                      Inspect Scope
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. STATUTORY CREDENTIAL & EXCHANGE LEDGER STRIP */}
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

      {/* 3. PRINCIPAL CREDENTIALS & INSTITUTIONAL THESIS + TECHNICAL RESEARCH PHOTO */}
      <section className="band band--white">
        <div className="container split-2">
          <div>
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
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, paddingTop: 10 }}>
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
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 14px' }}>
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
          </div>
        </div>
      </section>

      {/* 4. FEATURED ASSET CLASSES — Photographic Discipline Showcase (Feature + Diptych) */}
      <section className="band">
        <div className="container">
          <div style={{ marginBottom: 28 }}>
            <h2 className="section-heading">Asset Classes Covered Across Indian Exchanges</h2>
            <p className="section-lead">
              Dedicated research coverage across NSE cash equities, index &amp; stock derivatives, MCX bullions/metals/energy, and bespoke HNI portfolio coordination.
            </p>
          </div>

          <div className="showcase-diptych" style={{ marginTop: 0 }}>
            <article className="ledger-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <figure className="photo-frame" style={{ border: 'none', borderRadius: 0, aspectRatio: '16 / 9' }}>
                <img
                  src="./assets/images/desk-commodities-bullion.webp"
                  srcSet="./assets/images/desk-commodities-bullion-800.webp 800w, ./assets/images/desk-commodities-bullion.webp 1344w"
                  sizes="(max-width: 820px) 100vw, 48vw"
                  width={1344}
                  height={756}
                  loading="lazy"
                  decoding="async"
                  data-source="commissioned"
                  data-subject="mcx-bullions-and-metals"
                  alt="Gold bullion bars, brushed copper ingot, and raw dark slate on travertine representing MCX bullions, base metals, and energy research"
                />
              </figure>
              <div style={{ padding: 26, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: 21, fontWeight: 700, margin: '0 0 8px' }}>
                    MCX Commodities, Bullions, Base Metals &amp; Energy
                  </h3>
                  <p style={{ margin: '0 0 16px', fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                    Global COMEX, LME, OPEC+, and US inventory correlation applied to Gold, Silver, Copper, Aluminium, Zinc, Nickel, Lead, Tin, Crude Oil, and Natural Gas setups.
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/services/commodity')}>
                    Commodity MCX
                  </button>
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/services/bullions')}>
                    Bullions
                  </button>
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/services/base-metals')}>
                    Base Metals
                  </button>
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/services/energy')}>
                    Energy
                  </button>
                </div>
              </div>
            </article>

            <article className="ledger-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <figure className="photo-frame" style={{ border: 'none', borderRadius: 0, aspectRatio: '16 / 9' }}>
                <img
                  src="./assets/images/desk-hni-advisory.webp"
                  srcSet="./assets/images/desk-hni-advisory-800.webp 800w, ./assets/images/desk-hni-advisory.webp 1344w"
                  sizes="(max-width: 820px) 100vw, 48vw"
                  width={1344}
                  height={756}
                  loading="lazy"
                  decoding="async"
                  data-source="commissioned"
                  data-subject="hni-advisory-conference-room"
                  alt="Sunlit private wealth advisory boardroom with walnut table and heritage green leather chairs for HNI strategy and one-on-one mentorship"
                />
              </figure>
              <div style={{ padding: 26, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: 21, fontWeight: 700, margin: '0 0 8px' }}>
                    Private HNI Desk &amp; One-on-One Mentorship
                  </h3>
                  <p style={{ margin: '0 0 16px', fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                    Dedicated relationship coordination, quarterly portfolio reviews, direct analyst access, and personalised 4-module market mentorship from mechanics to live execution psychology.
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => onNavigate('/services/hni')}>
                    HNI Advisory Desk
                  </button>
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/mentorship')}>
                    Mentorship Curriculum
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. FILTERABLE 8-SEGMENT RESEARCH DIRECTORY */}
      <section className="band band--white" id="services">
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

          <div className="services-grid">
            {filteredServices.map((svc) => (
              <article key={svc.slug} className="service-card" style={{ background: 'var(--bg-paper)' }}>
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
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRANSPARENT SUBSCRIPTION PRICING SCHEDULE */}
      <section className="band">
        <div className="container">
          <div style={{ maxWidth: '64ch', marginBottom: 26 }}>
            <h2 className="section-heading">Subscription Fee Architecture</h2>
            <p className="section-lead">
              Compare Regular (SMS) and Premium (Dedicated Executive Chat &amp; Voice) subscriptions. Every plan specifies duration, call count, and mandatory risk level.
            </p>
          </div>

          <PricingSection onSelectPlan={onSelectPlan} />
        </div>
      </section>

      {/* 7. ONE-ON-ONE MARKET MENTORSHIP CURRICULUM (Sequential 01–04) */}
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

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {MENTORSHIP_MODULES.map((mod) => (
              <div key={mod.code} className="ledger-card" style={{ padding: 24, background: 'var(--bg-paper)' }}>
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
            ))}
          </div>
        </div>
      </section>

      {/* 8. VERIFIED CORPORATE BANKING & 4-TIER SEBI REDRESSAL BAND */}
      <section className="band band--forest">
        <div className="container">
          <div style={{ maxWidth: '64ch', marginBottom: 30 }}>
            <h2 className="section-heading" style={{ color: '#FFFFFF' }}>
              Verified Settlement Banking and SEBI Grievance Redressal
            </h2>
            <p style={{ marginTop: 12, color: 'var(--ink-on-dark-muted)', fontSize: 15.5, lineHeight: 1.65 }}>
              Never remit fees to any personal savings account or unauthorised individual. Verify payment exclusively against our Company Current Account and execute digital KYC consent prior to service activation.
            </p>
          </div>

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

      {/* 9. FAQs & CONSULTATION CLOSE */}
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
                  {isOpen && <div className="accordion-body">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
