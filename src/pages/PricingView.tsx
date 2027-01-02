import React from 'react';
import { PricingSection } from '../components/PricingSection';
import { FIRM_IDENTITY } from '../data/firmData';

interface Props {
  initialTier: 'regular' | 'premium';
  onNavigate: (path: string) => void;
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

export const PricingView: React.FC<Props> = ({ initialTier, onNavigate, onSelectPlan }) => {
  return (
    <>
      <section className="band" style={{ padding: '48px 0 40px' }}>
        <div className="container">
          <div className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 12 }}>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--accent-forest)' }}
            >
              Home
            </button>{' '}
            / Subscription Plans
          </div>
          <h1 className="hero-h1" style={{ marginTop: 8 }}>
            Research Subscription Plans
          </h1>
          <p className="section-lead">
            Choose the plan aligned with your trading segment. Every tier includes SEBI-registered research ({FIRM_IDENTITY.sebiRegNo}) with clear entry, exit, and stop-loss levels.
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <h2 className="sr-only">Subscription Tier Comparison</h2>
          <PricingSection
            initialTier={initialTier}
            onTierChange={(next) => onNavigate(`/pricing/${next}`)}
            onSelectPlan={onSelectPlan}
          />

          <div
            className="ledger-card"
            style={{
              marginTop: 28,
              padding: 20,
              background: 'var(--bg-paper)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', maxWidth: '68ch' }}>
              <strong>Payment Verification Reminder:</strong> Before initiating NEFT, RTGS, IMPS, or UPI payment, confirm our official Company Current Account details and submit your digital KYC Consent Form.
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/bank-details')}>
                Bank Details
              </button>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => onNavigate('/consent')}>
                Client Consent Form
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
