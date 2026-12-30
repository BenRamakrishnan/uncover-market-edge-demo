import React, { useState } from 'react';
import {
  ArrowRight,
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
import { ServiceIcon } from './ServiceIcon';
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
      {/* 1. HERO — Editorial Graph-Paper Broadsheet + Interactive Coverage Terminal */}
      <section className="hero-section graph-canvas">
        <div className="container hero-grid">
          <div>
            <div className="hero-trust-pills">
              <span className="badge badge--forest">
                <ShieldCheck size={13} /> SEBI Reg: {FIRM_IDENTITY.sebiRegNo}
              </span>
              <span className="badge badge--brass">BSE Enlistment: {FIRM_IDENTITY.bseEnlistmentNo}</span>
              <span className="badge badge--forest">
                {FIRM_IDENTITY.baslStatus} · {FIRM_IDENTITY.nismStatus}
              </span>
            </div>

            <h1 className="hero-h1">
              Applying Intelligent <em>Market Research</em> Solutions.
            </h1>

            <p className="hero-lead">
              Extraordinary results don&apos;t require extraordinary complexity. They require the right intelligence, delivered with precision across equities, derivatives, commodities, and private HNI portfolios.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('/pricing')}>
                Explore Advisory Plans <ArrowRight size={16} />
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
              SEBI Registration <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong> ({FIRM_IDENTITY.sebiEntityName} · Research Analyst: {FIRM_IDENTITY.proprietorAndAnalyst}, BSE {FIRM_IDENTITY.bseEnlistmentNo}). {FIRM_IDENTITY.disclaimers.sidebar}
            </p>
          </div>

          {/* Right Column: Interactive Segment Coverage & Rate Terminal */}
          <aside className="terminal-card" aria-label="Research Segment Explorer">
            <div className="terminal-header">
              <div>
                <div className="mono" style={{ fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-brass-bright)' }}>
                  Multi-Asset Research Matrix
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                  Verified Coverage &amp; Fee Schedule
                </div>
              </div>
              <span className="mono" style={{ fontSize: 11, padding: '4px 8px', borderRadius: 2, background: 'rgba(255,255,255,0.1)', color: '#F2DFAC' }}>
                {FIRM_IDENTITY.sebiRegNo}
              </span>
            </div>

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
                  <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                    ACTIVE SEGMENT DESK
                  </div>
                  <h2 style={{ fontSize: 18, fontWeight: 600, margin: '4px 0 0', color: 'var(--ink-primary)' }}>
                    {activeTerminal.title}
                  </h2>
                </div>
                <span className={`badge ${activeTerminal.risk === 'High' ? 'badge--high' : 'badge--very-high'}`}>
                  Risk: {activeTerminal.risk}
                </span>
              </div>

              <div className="terminal-metrics-row">
                <div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                    Regular (SMS)
                  </div>
                  <div className="mono" style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink-primary)', marginTop: 3 }}>
                    {activeTerminal.regularRate}
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                    {activeTerminal.regularSub}
                  </div>
                </div>
                <div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                    Premium Desk
                  </div>
                  <div className="mono" style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-forest)', marginTop: 3 }}>
                    {activeTerminal.premiumRate}
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                    {activeTerminal.premiumSub}
                  </div>
                </div>
                <div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                    Frequency
                  </div>
                  <div className="mono" style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-primary)', marginTop: 3 }}>
                    {activeTerminal.cadence}
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                    {activeTerminal.horizon}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <div className="mono" style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 8 }}>
                  Core Deliverables ({activeTerminal.horizon})
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 12px' }}>
                  {activeTerminal.highlights.map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--ink-secondary)' }}>
                      <CheckCircle2 size={14} style={{ color: 'var(--accent-forest)', flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  marginTop: 18,
                  paddingTop: 14,
                  borderTop: '1px solid var(--rule)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                  * Subject to SEBI RA guidelines &amp; KYC consent
                </span>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => onNavigate(`/services/${activeTerminal.slug}`)}
                >
                  Full Scope <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. CREDIBILITY & REGULATORY KPI BAR */}
      <section className="kpi-strip" aria-label="Regulatory and Operational Key Figures">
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
            <div className="kpi-label">Cash, F&amp;O, MCX, Bullions, Metals, Energy, HNI</div>
          </div>
          <div className="kpi-cell">
            <div className="kpi-value">24–48 Hrs</div>
            <div className="kpi-label">Dedicated Support &amp; Grievance Desk</div>
          </div>
        </div>
      </section>

      {/* 3. INSTITUTIONAL MANDATE TICKER */}
      <div className="principle-ticker">
        <div className="container principle-ticker-list">
          <span>Institutional-Grade Research</span>
          <span style={{ color: 'var(--accent-brass-bright)' }}>·</span>
          <span>High-Conviction Trade Setups</span>
          <span style={{ color: 'var(--accent-brass-bright)' }}>·</span>
          <span>Risk-First Capital Protection</span>
          <span style={{ color: 'var(--accent-brass-bright)' }}>·</span>
          <span>Actionable Market Intelligence</span>
        </div>
      </div>

      {/* 4. ABOUT & WHY CHOOSE US (Marcellus / Capitalmind Split + 1px Hairline Grid) */}
      <section className="band band--white">
        <div className="container split-2">
          <div>
            <span className="eyebrow">Institutional Thesis</span>
            <h2 className="section-heading">
              Discipline, Clarity, and <em>Regulatory Integrity</em>.
            </h2>
            <p style={{ marginTop: 18, color: 'var(--ink-secondary)', fontSize: 16, lineHeight: 1.7 }}>
              {FIRM_IDENTITY.brandName} is a market research and analysis practice specialising in gathering and interpreting data about markets, sectors, competitors, and macroeconomic trends — helping traders and investors make structured, informed decisions.
            </p>
            <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5, lineHeight: 1.7 }}>
              Operating under SEBI Registration <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong> ({FIRM_IDENTITY.sebiEntityName}, led by IIT Kanpur alumnus &amp; Research Analyst <strong>{FIRM_IDENTITY.proprietorAndAnalyst}</strong>), every recommendation pairs clear entry, target, and stop-loss framing with documented disclosures.
            </p>

            <div style={{ marginTop: 22 }}>
              <div className="mono" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--ink-muted)', marginBottom: 10 }}>
                Core Strengths
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px' }}>
                {CORE_STRENGTHS.map((strength) => (
                  <div key={strength} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 500, color: 'var(--ink-primary)' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-brass)', flexShrink: 0 }} />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 26, display: 'flex', gap: 12 }}>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/about')}>
                About Our Practice <ArrowRight size={15} />
              </button>
            </div>
          </div>

          <div className="pillars-grid">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.num} className="pillar-cell">
                <div className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-brass)' }}>
                  {item.num}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 600, margin: '8px 0 8px', color: 'var(--ink-primary)' }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 8-SEGMENT RESEARCH SERVICES MATRIX (Filterable like Wright Research) */}
      <section className="band" id="services">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, marginBottom: 28 }}>
            <div>
              <span className="eyebrow">Specialized Research Desks</span>
              <h2 className="section-heading">
                Eight Disciplined <em>Market Segments</em>.
              </h2>
            </div>

            <div className="filter-pills" role="group" aria-label="Filter Research Desks">
              {[
                { id: 'all', label: 'All Segments (8)' },
                { id: 'equities', label: 'Equities & Derivatives' },
                { id: 'commodities', label: 'Commodities & Metals' },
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
              <article key={svc.slug} className="service-card">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 14 }}>
                    <span
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 4,
                        background: 'var(--bg-forest-soft)',
                        color: 'var(--accent-forest)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(13, 68, 51, 0.16)',
                      }}
                    >
                      <ServiceIcon name={svc.iconName} size={20} />
                    </span>
                    <span className={`badge ${svc.riskLevel === 'High' ? 'badge--high' : 'badge--very-high'}`}>
                      {svc.riskLevel} Risk
                    </span>
                  </div>

                  <div className="mono" style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-muted)' }}>
                    {svc.categoryLabel}
                  </div>
                  <h3 style={{ fontSize: 18.5, fontWeight: 600, margin: '4px 0 8px', color: 'var(--ink-primary)', lineHeight: 1.25 }}>
                    {svc.title}
                  </h3>
                  <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--ink-secondary)', margin: '0 0 14px' }}>
                    {svc.summary}
                  </p>

                  <ul style={{ margin: '0 0 16px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {svc.highlights.slice(0, 4).map((bullet) => (
                      <li key={bullet} style={{ fontSize: 12.5, color: 'var(--ink-secondary)', display: 'flex', alignItems: 'center', gap: 7 }}>
                        <span style={{ color: 'var(--accent-forest)', fontWeight: 700 }}>—</span>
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
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      fontSize: 13,
                      fontWeight: 600,
                      color: 'var(--accent-forest)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      cursor: 'pointer',
                    }}
                  >
                    Details <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRANSPARENT SUBSCRIPTION LEDGER */}
      <section className="band band--white">
        <div className="container">
          <div style={{ maxWidth: '64ch', marginBottom: 28 }}>
            <span className="eyebrow">Subscription Schedule</span>
            <h2 className="section-heading">
              Transparent <em>Fee Architecture</em>.
            </h2>
            <p style={{ marginTop: 14, color: 'var(--ink-secondary)', fontSize: 15.5 }}>
              Choose the plan aligned with your trading segment and delivery preference. Every subscription includes SEBI-registered research with explicit entry, exit, and stop-loss framing.
            </p>
          </div>

          <PricingSection onSelectPlan={onSelectPlan} />
        </div>
      </section>

      {/* 7. 1-ON-1 MENTORSHIP ACADEMY */}
      <section className="band">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 18, marginBottom: 28 }}>
            <div>
              <span className="eyebrow">Educational Offering</span>
              <h2 className="section-heading">
                One-on-One Market <em>Mentorship</em>.
              </h2>
              <p style={{ marginTop: 12, color: 'var(--ink-secondary)', maxWidth: '60ch', fontSize: 15.5 }}>
                Master the markets with personalized, one-on-one guidance from our experienced analysts — structured across four progressive modules from market mechanics to live execution psychology.
              </p>
            </div>
            <button type="button" className="btn btn--primary" onClick={() => onNavigate('/mentorship')}>
              <GraduationCap size={17} /> View Full Curriculum
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            {MENTORSHIP_MODULES.map((mod) => (
              <div key={mod.code} className="ledger-card" style={{ padding: 24 }}>
                <div className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-brass)' }}>
                  MODULE {mod.code}
                </div>
                <h3 style={{ fontSize: 17.5, fontWeight: 600, margin: '8px 0 8px', color: 'var(--ink-primary)' }}>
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

      {/* 8. HERITAGE FOREST BAND — Payment Safety, Bank Verification & SEBI Grievance Architecture */}
      <section className="band band--forest">
        <div className="container">
          <div style={{ maxWidth: '64ch', marginBottom: 32 }}>
            <span className="eyebrow eyebrow--dark">Client Protection &amp; Compliance</span>
            <h2 className="section-heading" style={{ color: '#FFFFFF' }}>
              Verified Banking Channels &amp; <em style={{ color: 'var(--accent-brass-bright)' }}>SEBI Redressal</em>.
            </h2>
            <p style={{ marginTop: 12, color: 'var(--ink-on-dark-muted)', fontSize: 15.5 }}>
              Never remit fees to any personal savings account or unauthorised individual. Verify every payment exclusively against our Company Current Account and complete digital KYC consent prior to activation.
            </p>
          </div>

          <div className="split-2">
            {/* Official Bank Card */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--rule-on-dark)',
                borderRadius: 4,
                padding: 28,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Landmark size={20} style={{ color: 'var(--accent-brass-bright)' }} />
                  <span style={{ fontSize: 17, fontWeight: 600, color: '#FFFFFF' }}>Official Settlement Account</span>
                </div>
                <span className="mono" style={{ fontSize: 11, color: '#F2DFAC', border: '1px solid rgba(242,223,172,0.3)', padding: '3px 8px', borderRadius: 2 }}>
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
                  <Lock size={14} /> Verify &amp; Copy Bank Details
                </button>
                <button type="button" className="btn btn--outline-dark btn--sm" onClick={() => onNavigate('/consent')}>
                  <FileCheck2 size={14} /> Complete KYC Consent
                </button>
              </div>
            </div>

            {/* Escalation Matrix Summary */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--rule-on-dark)',
                borderRadius: 4,
                padding: 28,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <span style={{ fontSize: 17, fontWeight: 600, color: '#FFFFFF' }}>4-Tier Grievance Escalation</span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--accent-brass-bright)' }}>
                  SEBI SCORES &amp; ODR
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {ESCALATION_MATRIX.map((step) => (
                  <div key={step.step} style={{ paddingBottom: 12, borderBottom: '1px solid var(--rule-on-dark)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <span className="mono" style={{ fontSize: 11.5, color: 'var(--accent-brass-bright)', fontWeight: 600 }}>
                        {step.step} · {step.role}
                      </span>
                    </div>
                    <div style={{ fontSize: 13.5, color: '#FFFFFF', marginTop: 4, fontWeight: 500 }}>{step.contact}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-on-dark-muted)', marginTop: 2 }}>{step.sla}</div>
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

      {/* 9. FAQs + FINAL CONSULTATION CTA */}
      <section className="band band--white">
        <div className="container split-2">
          <div>
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section-heading">
              Clarity Before You <em>Subscribe</em>.
            </h2>
            <p style={{ marginTop: 14, color: 'var(--ink-secondary)', fontSize: 15 }}>
              Key regulatory, onboarding, and service-level answers for prospective clients evaluating UncoverMarketEdge Research.
            </p>

            <div className="ledger-card" style={{ padding: 24, marginTop: 24, background: 'var(--bg-paper)' }}>
              <div className="mono" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-forest)' }}>
                Ready to Get Started?
              </div>
              <h3 className="display-serif" style={{ fontSize: 26, fontWeight: 500, margin: '8px 0 8px' }}>
                Speak With Our Research Desk
              </h3>
              <p style={{ margin: '0 0 18px', fontSize: 14, color: 'var(--ink-secondary)' }}>
                Contact our advisors to align a subscription tier or mentorship module with your market horizon and risk profile.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn btn--primary" onClick={() => onNavigate('/contact')}>
                  Contact Us Today <ArrowRight size={15} />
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
