import React from 'react';
import { ShieldCheck, CheckCircle2, Award } from 'lucide-react';
import { FIRM_IDENTITY, ABOUT_PILLARS, CORE_STRENGTHS } from '../data/firmData';

interface Props {
  onNavigate: (path: string) => void;
}

export const AboutView: React.FC<Props> = ({ onNavigate }) => {
  return (
    <>
      <section className="band band--white" style={{ padding: '52px 0' }}>
        <div className="container split-2">
          <div>
            <h1 className="hero-h1">
              Structured Market Research Built on SEBI Discipline.
            </h1>
            <p className="section-lead" style={{ marginTop: 18 }}>
              UncoverMarketEdge Research is a market research and analysis firm specialising in equities, derivatives, commodities, and sector intelligence — equipping subscribers to act with documented risk limits.
            </p>
            <div style={{ marginTop: 18, fontSize: 13.5, color: 'var(--accent-forest)', fontWeight: 600 }}>
              <ShieldCheck size={15} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }} />
              <span className="mono">
                {FIRM_IDENTITY.sebiRegNo} · BSE #{FIRM_IDENTITY.bseEnlistmentNo} · {FIRM_IDENTITY.baslStatus} · {FIRM_IDENTITY.nismStatus}
              </span>
            </div>
          </div>

          <figure className="photo-frame photo-frame--feature">
            <img
              src="./assets/images/hero-market-desk.webp"
              srcSet="./assets/images/hero-market-desk-800.webp 800w, ./assets/images/hero-market-desk.webp 1344w"
              sizes="(max-width: 900px) 100vw, 48vw"
              width={1344}
              height={756}
              loading="eager"
              decoding="async"
              data-source="commissioned"
              data-subject="institutional-research-desk"
              alt="Sunlit Indian market research workstation overlooking modern glass financial district towers"
            />
          </figure>
        </div>
      </section>

      <section className="band">
        <div className="container split-2">
          <div className="ledger-card" style={{ padding: 28 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-forest)' }}>
              Principal &amp; Research Analyst Record
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', margin: '8px 0 6px' }}>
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
            <h2 className="section-heading" style={{ fontSize: '2.1rem' }}>
              Why Choose UncoverMarketEdge
            </h2>
            <p style={{ marginTop: 14, color: 'var(--ink-secondary)', fontSize: 15.5, lineHeight: 1.7 }}>
              UncoverMarketEdge Research delivers investment research grounded in structured technical and fundamental workflows. Securities investments carry market risk, and past performance never guarantees future outcomes. Clients are advised to review all statutory disclosures carefully prior to subscribing.
            </p>

            <div style={{ marginTop: 22 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-primary)', marginBottom: 10 }}>
                Six Core Firm Capabilities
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

      <section className="band band--white">
        <div className="container">
          <div style={{ marginBottom: 28 }}>
            <h2 className="section-heading">Six Commitments Behind Every Report</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            {ABOUT_PILLARS.map((pillar) => (
              <div key={pillar.title} className="ledger-card" style={{ padding: 24, background: 'var(--bg-paper)' }}>
                <Award size={20} style={{ color: 'var(--accent-brass)', marginBottom: 10 }} />
                <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>{pillar.title}</h3>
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
              background: 'var(--bg-forest-soft)',
              borderColor: 'rgba(13, 68, 51, 0.22)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
            }}
          >
            <div>
              <h3 style={{ fontSize: 23, fontWeight: 700, letterSpacing: '-0.02em', margin: 0, color: 'var(--ink-primary)' }}>
                Ready to Start Your Research Journey?
              </h3>
              <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)', fontSize: 14.5 }}>
                Explore our subscription tiers and select the segment aligned with your capital horizon.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button type="button" className="btn btn--primary" onClick={() => onNavigate('/pricing')}>
                View Pricing
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/contact')}>
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
