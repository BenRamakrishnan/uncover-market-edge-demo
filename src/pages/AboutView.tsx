import React from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2, Award } from 'lucide-react';
import { FIRM_IDENTITY, ABOUT_PILLARS, CORE_STRENGTHS } from '../data/firmData';

interface Props {
  onNavigate: (path: string) => void;
}

export const AboutView: React.FC<Props> = ({ onNavigate }) => {
  return (
    <>
      <section className="band graph-canvas" style={{ padding: '56px 0' }}>
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1 className="hero-h1" style={{ marginTop: 12, maxWidth: '18ch' }}>
            Structured Market Research Built on <em>SEBI Discipline</em>.
          </h1>
          <p style={{ marginTop: 18, fontSize: 17.5, color: 'var(--ink-secondary)', maxWidth: '64ch', lineHeight: 1.65 }}>
            UncoverMarketEdge Research is a market research and analysis firm specialising in gathering and interpreting data about equities, derivatives, commodities, and sector dynamics — equipping clients to make disciplined, risk-managed decisions.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
            <span className="badge badge--forest">
              <ShieldCheck size={14} /> SEBI Reg: {FIRM_IDENTITY.sebiRegNo}
            </span>
            <span className="badge badge--brass">BSE Enlistment #{FIRM_IDENTITY.bseEnlistmentNo}</span>
            <span className="badge badge--forest">
              {FIRM_IDENTITY.baslStatus} · {FIRM_IDENTITY.nismStatus}
            </span>
          </div>
        </div>
      </section>

      <section className="band band--white">
        <div className="container split-2">
          <div className="ledger-card" style={{ padding: 28, background: 'var(--bg-paper)' }}>
            <div className="mono" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-forest)' }}>
              Principal &amp; Research Analyst Record
            </div>
            <h2 className="display-serif" style={{ fontSize: 28, fontWeight: 500, margin: '8px 0 6px' }}>
              {FIRM_IDENTITY.proprietorAndAnalyst}
            </h2>
            <div style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 18 }}>
              {FIRM_IDENTITY.analystCredentials}
            </div>
            <div style={{ display: 'grid', gap: 10, fontSize: 13.5, borderTop: '1px solid var(--rule)', paddingTop: 16 }}>
              <div>
                <span style={{ color: 'var(--ink-muted)' }}>SEBI Registered Entity:</span>{' '}
                <strong>{FIRM_IDENTITY.sebiEntityName}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--ink-muted)' }}>Brand &amp; Portal:</span>{' '}
                <strong>{FIRM_IDENTITY.legalEntityName}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--ink-muted)' }}>Registration Category:</span>{' '}
                <strong>{FIRM_IDENTITY.sebiCategory}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--ink-muted)' }}>Registered Office:</span>{' '}
                <span>{FIRM_IDENTITY.registeredAddress}</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="section-heading" style={{ fontSize: '2.1rem', marginTop: 0 }}>
              Why Choose <em>UncoverMarketEdge</em>
            </h2>
            <p style={{ marginTop: 14, color: 'var(--ink-secondary)', fontSize: 15.5, lineHeight: 1.7 }}>
              UncoverMarketEdge Research provides investment research and advisory services grounded in structured technical and fundamental workflows. Investments involve market risk, and past performance is never indicative of future results. Clients are encouraged to review all statutory disclosures carefully before subscribing.
            </p>

            <div style={{ marginTop: 22 }}>
              <div className="mono" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.09em', color: 'var(--ink-muted)', marginBottom: 10 }}>
                Six Core Capabilities
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
                {CORE_STRENGTHS.map((s) => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
                    <CheckCircle2 size={15} style={{ color: 'var(--accent-forest)', flexShrink: 0 }} />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div style={{ marginBottom: 28 }}>
            <span className="eyebrow">Practice Pillars</span>
            <h2 className="section-heading">Six Commitments Behind Every Report</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            {ABOUT_PILLARS.map((pillar) => (
              <div key={pillar.title} className="ledger-card" style={{ padding: 24 }}>
                <Award size={20} style={{ color: 'var(--accent-brass)', marginBottom: 10 }} />
                <h3 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 8px' }}>{pillar.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div
            className="ledger-card"
            style={{
              marginTop: 32,
              padding: 28,
              background: 'var(--bg-forest)',
              color: '#FFFFFF',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
            }}
          >
            <div>
              <h3 className="display-serif" style={{ fontSize: 28, fontWeight: 500, margin: 0 }}>
                Ready to Start Your Research Journey?
              </h3>
              <p style={{ margin: '6px 0 0', color: 'var(--ink-on-dark-muted)', fontSize: 14.5 }}>
                Explore our subscription tiers and select the segment aligned with your capital plan.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button type="button" className="btn btn--brass" onClick={() => onNavigate('/pricing')}>
                View Pricing <ArrowRight size={15} />
              </button>
              <button type="button" className="btn btn--outline-dark" onClick={() => onNavigate('/contact')}>
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
