import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FIRM_IDENTITY, SERVICES, CORE_STRENGTHS, WHY_CHOOSE_US } from '../data/firmData';
import { TradingViewTickerTape, TradingViewMarketChart } from './MarketLiveWidgets';
import { PricingSection } from './PricingSection';
import { MARKET_EASE, RevealBlock, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface Props {
  onNavigate: (path: string) => void;
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

const SERVICE_PHOTOS: Record<string, { src: string; srcSet: string; alt: string }> = {
  'stock-cash': {
    src: './assets/images/svc-stock-cash.webp',
    srcSet: './assets/images/svc-stock-cash-800.webp 800w, ./assets/images/svc-stock-cash.webp 1280w',
    alt: 'National Stock Exchange building exterior in Bandra-Kurla Complex Mumbai',
  },
  futures: {
    src: './assets/images/svc-futures.webp',
    srcSet: './assets/images/svc-futures-800.webp 800w, ./assets/images/svc-futures.webp 1280w',
    alt: 'Multi-screen institutional trading desk analyzing live market quotes and futures order books',
  },
  options: {
    src: './assets/images/svc-options.webp',
    srcSet: './assets/images/svc-options-800.webp 800w, ./assets/images/svc-options.webp 1280w',
    alt: 'Analyst notebook and structured setup journal for defined-risk options trading',
  },
  commodity: {
    src: './assets/images/svc-commodity.webp',
    srcSet: './assets/images/svc-commodity-800.webp 800w, ./assets/images/svc-commodity.webp 1280w',
    alt: 'Golden wheat grain harvest representing MCX and NCDEX commodity markets',
  },
  bullions: {
    src: './assets/images/svc-bullions.webp',
    srcSet: './assets/images/svc-bullions-800.webp 800w, ./assets/images/svc-bullions.webp 1280w',
    alt: 'Stacked investment-grade gold bullion bars for precious metals research',
  },
  'base-metals': {
    src: './assets/images/svc-base-metals.webp',
    srcSet: './assets/images/svc-base-metals-800.webp 800w, ./assets/images/svc-base-metals.webp 1280w',
    alt: 'Industrial metal electrolysis smelting facility for copper and aluminium supply research',
  },
  energy: {
    src: './assets/images/svc-energy.webp',
    srcSet: './assets/images/svc-energy-800.webp 800w, ./assets/images/svc-energy.webp 1280w',
    alt: 'Refinery towers and energy infrastructure along coastal port facility',
  },
  hni: {
    src: './assets/images/svc-hni.webp',
    srcSet: './assets/images/svc-hni-800.webp 800w, ./assets/images/svc-hni.webp 1280w',
    alt: 'Bright modern conference room for private High-Net-Worth portfolio reviews',
  },
};

export const HomeView: React.FC<Props> = ({ onNavigate, onSelectPlan }) => {
  const [serviceFilter, setServiceFilter] = useState<'all' | 'equities' | 'commodities' | 'hni'>('all');

  const filteredServices =
    serviceFilter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === serviceFilter);

  return (
    <>
      {/* 1. LIVE STREAMING INDIAN BENCHMARK & STOCK TICKER */}
      <TradingViewTickerTape />

      {/* 2. BALANCED FULL-WIDTH HERO SPLIT + LIVE INTERACTIVE MARKET CHART */}
      <section className="hero-light-stage">
        <div className="container hero-split-grid">
          <motion.div
            initial={{ opacity: 0.94, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: MARKET_EASE }}
          >
            <div className="hero-pill-badge">
              <ShieldCheck size={14} style={{ color: 'var(--accent-forest)' }} />
              <span className="mono" style={{ fontSize: 11.5 }}>
                MARKET RESEARCH &amp; ADVISORY · SEBI RA {FIRM_IDENTITY.sebiRegNo} · BSE #{FIRM_IDENTITY.bseEnlistmentNo}
              </span>
            </div>

            <h1 className="hero-h1">
              Applying Intelligent Market Research Solutions.
            </h1>

            <p className="hero-lead">
              Extraordinary results don&apos;t require extraordinary complexity. They require the right intelligence, delivered with precision across Equity Cash, Index F&amp;O, MCX Commodities &amp; Private HNI desks.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn--primary btn--lg" onClick={() => onNavigate('/contact')}>
                Get Started <ArrowRight size={16} className="arrow-nudge" />
              </button>
              <button
                type="button"
                className="btn btn--outline btn--lg"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Services
              </button>
            </div>

            <div className="hero-trust-caption">
              Registered Entity: <strong>{FIRM_IDENTITY.sebiEntityName}</strong> · Prop. {FIRM_IDENTITY.proprietorAndAnalyst} ({FIRM_IDENTITY.analystCredentials}) · {FIRM_IDENTITY.baslStatus} · {FIRM_IDENTITY.nismStatus}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.95, y: 16, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.52, delay: 0.08, ease: MARKET_EASE }}
          >
            <TradingViewMarketChart />
          </motion.div>
        </div>
      </section>

      {/* 3. FULL-WIDTH STATUTORY CREDENTIAL STRIP */}
      <section className="trust-metrics-section" aria-label="SEBI Regulatory Summary">
        <div className="container trust-metrics-grid">
          <div className="trust-metric-cell">
            <div className="trust-metric-value mono">{FIRM_IDENTITY.sebiRegNo}</div>
            <div className="trust-metric-label">SEBI Registered Research Analyst</div>
          </div>
          <div className="trust-metric-cell">
            <div className="trust-metric-value">BSE #{FIRM_IDENTITY.bseEnlistmentNo}</div>
            <div className="trust-metric-label">{FIRM_IDENTITY.baslStatus} · {FIRM_IDENTITY.nismStatus}</div>
          </div>
          <div className="trust-metric-cell">
            <div className="trust-metric-value">8 Covered Segments</div>
            <div className="trust-metric-label">Cash, Futures, Options, MCX &amp; HNI</div>
          </div>
          <div className="trust-metric-cell">
            <div className="trust-metric-value">Regular &amp; Premium</div>
            <div className="trust-metric-label">Fixed-Fee Research Subscriptions</div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT UNCOVERMARKETEDGE RESEARCH (Matches Original Homepage Section 1) */}
      <section className="band band--white">
        <div className="container split-2">
          <RevealBlock>
            <h2 className="section-heading">About UncoverMarketEdge Research</h2>
            <p className="section-lead">
              A market research and analysis firm specialising in gathering and interpreting market structure, institutional positioning, derivatives flows, and macro commodities — helping subscribers make informed decisions with defined stop-loss discipline.
            </p>
            <p style={{ marginTop: 12, fontSize: 15, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
              Led by IIT Kanpur alumnus <strong>{FIRM_IDENTITY.proprietorAndAnalyst}</strong> under SEBI Registration <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong> ({FIRM_IDENTITY.sebiEntityName}), our research combines quantitative analytical systems with strict compliance under SEBI (Research Analysts) Regulations, 2014.
            </p>

            <div className="principles-open-grid">
              {CORE_STRENGTHS.map((strength) => (
                <div key={strength} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500, color: 'var(--ink-primary)' }}>
                  <CheckCircle2 size={15} style={{ color: 'var(--accent-forest)', flexShrink: 0 }} />
                  <span>{strength}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('/about')}>
                About Firm <ArrowRight size={15} className="arrow-nudge" />
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/investor-charter')}>
                Investor Charter &amp; SEBI Disclosures
              </button>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06}>
            <figure className="photo-frame photo-frame--feature">
              <img
                src="./assets/images/home-office.webp"
                srcSet="./assets/images/home-office-800.webp 800w, ./assets/images/home-office.webp 1280w"
                sizes="(max-width: 900px) 100vw, 48vw"
                width={1280}
                height={800}
                loading="eager"
                decoding="sync"
                data-source="stand-in"
                data-subject="institutional-research-workspace"
                alt="Bright institutional research office with long worktables and collaborative seating"
              />
            </figure>
          </RevealBlock>
        </div>
      </section>

      {/* 5. OUR EXPERTISE & SERVICES (All 8 Authentic Segments, Distinct Real Photography Each) */}
      <section className="band band--paper" id="services">
        <div className="container">
          <RevealBlock>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 28 }}>
              <div style={{ maxWidth: 620 }}>
                <h2 className="section-heading">Our Expertise &amp; Services</h2>
                <p className="section-lead" style={{ marginTop: 8 }}>
                  Our research team delivers structured intelligence across all eight equity, derivatives, commodities, and HNI asset classes.
                </p>
              </div>

              <div className="filter-pills" role="group" aria-label="Filter Covered Services">
                {[
                  { id: 'all', label: 'All Segments (8)' },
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
          </RevealBlock>

          <StaggerGrid className="services-photo-grid" key={serviceFilter}>
            {filteredServices.map((svc) => {
              const photo = SERVICE_PHOTOS[svc.slug] ?? SERVICE_PHOTOS['stock-cash'];
              return (
                <StaggerItem key={svc.slug} className="service-photo-card">
                  <figure className="photo-frame photo-frame--feature">
                    <img
                      src={photo.src}
                      srcSet={photo.srcSet}
                      sizes="(max-width: 600px) 100vw, (max-width: 1120px) 48vw, 24vw"
                      width={1280}
                      height={800}
                      loading="eager"
                      decoding="sync"
                      data-source="editorial"
                      data-subject={svc.slug}
                      alt={photo.alt}
                    />
                  </figure>

                  <div className="service-photo-body">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-muted)' }}>
                          {svc.categoryLabel}
                        </span>
                        <span className={`badge ${svc.riskLevel === 'High' ? 'badge--high' : 'badge--very-high'}`} style={{ fontSize: 11, padding: '2px 8px' }}>
                          {svc.riskLevel} Risk
                        </span>
                      </div>

                      <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 8px', color: 'var(--ink-primary)', lineHeight: 1.25 }}>
                        {svc.title}
                      </h3>

                      <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                        {svc.summary}
                      </p>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--rule)', marginBottom: 12, fontSize: 12.5 }}>
                        <span style={{ color: 'var(--ink-muted)' }}>Entry Tier</span>
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--accent-forest)' }}>{svc.startingPrice}</span>
                      </div>

                      <button
                        type="button"
                        className="btn btn--soft btn--sm"
                        style={{ width: '100%', justifyContent: 'space-between' }}
                        onClick={() => onNavigate(`/services/${svc.slug}`)}
                      >
                        <span>Learn More</span>
                        <ArrowRight size={14} className="arrow-nudge" />
                      </button>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. PRICING PLANS (Regular & Premium Tiers) */}
      <section className="band band--white" id="pricing">
        <div className="container">
          <RevealBlock>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 26 }}>
              <div>
                <h2 className="section-heading">Subscription Pricing Plans</h2>
                <p className="section-lead" style={{ marginTop: 8 }}>
                  Flat subscription fees across Regular (SMS delivery) and Premium (Direct Chat &amp; Voice) segments. Zero commissions or profit sharing.
                </p>
              </div>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/bank-details')}>
                Verify Company Bank &amp; UPI Details
              </button>
            </div>
          </RevealBlock>

          <PricingSection onSelectPlan={onSelectPlan} />
        </div>
      </section>

      {/* 7. WHY CHOOSE US / STRENGTHS & VALUE PROPOSITION (Matches Original Homepage Section 3) */}
      <section className="band band--paper">
        <div className="container">
          <RevealBlock>
            <div style={{ marginBottom: 28 }}>
              <h2 className="section-heading">Strengths &amp; Value Proposition</h2>
              <p className="section-lead" style={{ marginTop: 8 }}>
                We combine deep multi-asset market expertise with disciplined technical and fundamental frameworks to deliver clear, actionable research.
              </p>
            </div>
          </RevealBlock>

          <StaggerGrid className="strengths-grid">
            {WHY_CHOOSE_US.map((item) => (
              <StaggerItem key={item.num} className="strength-card">
                <div className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent-forest)', marginBottom: 10 }}>
                  {item.num}
                </div>
                <h3 style={{ fontSize: 17.5, fontWeight: 700, margin: '0 0 8px', color: 'var(--ink-primary)' }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 8. CLOSING CTA BAND (Matches Original Homepage Final CTA Band) */}
      <section className="band band--white">
        <div className="container">
          <RevealBlock>
            <div
              className="ledger-card"
              style={{
                padding: '34px 36px',
                background: 'var(--bg-forest-soft)',
                borderColor: 'rgba(13, 68, 51, 0.2)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div style={{ maxWidth: '62ch' }}>
                <h2 className="section-heading" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.05rem)' }}>
                  Ready to Make Smarter Market Decisions?
                </h2>
                <p style={{ margin: '8px 0 0', fontSize: 15, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  Speak with our team today, complete your digital KYC consent under SEBI Registration <span className="mono" style={{ fontWeight: 600 }}>{FIRM_IDENTITY.sebiRegNo}</span>, and select the research plan aligned with your trading horizon.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button type="button" className="btn btn--primary btn--lg" onClick={() => onNavigate('/contact')}>
                  Contact Us Today <ArrowRight size={16} className="arrow-nudge" />
                </button>
                <button type="button" className="btn btn--outline btn--lg" onClick={() => onNavigate('/pricing')}>
                  View Pricing
                </button>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
};
