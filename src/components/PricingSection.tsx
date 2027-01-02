import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { REGULAR_PLANS, PREMIUM_PLANS, FIRM_IDENTITY } from '../data/firmData';
import { MARKET_EASE } from './MotionPrimitives';

interface Props {
  initialTier?: 'regular' | 'premium';
  onTierChange?: (next: 'regular' | 'premium') => void;
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

const formatINR = (amount: number | null, includeGstEstimate: boolean): string => {
  if (amount === null) return '—';
  const finalAmount = includeGstEstimate ? Math.round(amount * 1.18) : amount;
  return `₹${finalAmount.toLocaleString('en-IN')}`;
};

export const PricingSection: React.FC<Props> = ({ initialTier = 'regular', onTierChange, onSelectPlan }) => {
  const [tier, setTier] = useState<'regular' | 'premium'>(initialTier);
  const [showGstEstimate, setShowGstEstimate] = useState(false);

  useEffect(() => {
    setTier(initialTier);
  }, [initialTier]);

  const plans = tier === 'regular' ? REGULAR_PLANS : PREMIUM_PLANS;

  const handleTierSwitch = (next: 'regular' | 'premium') => {
    setTier(next);
    onTierChange?.(next);
  };

  return (
    <div>
      {/* Centered Controls matching Reference Minimalist Filter Style */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          marginBottom: 34,
        }}
      >
        <div
          role="tablist"
          aria-label="Subscription Tier"
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            padding: 4,
            border: '1px solid var(--rule)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-paper)',
          }}
        >
          {(
            [
              { id: 'regular', label: 'Regular (Basic) · SMS Delivery' },
              { id: 'premium', label: 'Premium · Executive Chat & Voice' },
            ] as const
          ).map((item) => {
            const active = tier === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTierSwitch(item.id)}
                style={{
                  position: 'relative',
                  padding: '9px 18px',
                  border: 'none',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontSize: 13.5,
                  fontWeight: 600,
                  background: 'transparent',
                  color: active ? '#FFFFFF' : 'var(--ink-secondary)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="pricing-tier-pill"
                    transition={{ duration: 0.24, ease: MARKET_EASE }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 6,
                      background: 'var(--accent-forest)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
              </button>
            );
          })}
        </div>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 14px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--rule)',
            borderRadius: 'var(--radius-pill)',
            fontSize: 12.5,
            fontWeight: 500,
            color: 'var(--ink-secondary)',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={showGstEstimate}
            onChange={(e) => setShowGstEstimate(e.target.checked)}
            style={{ accentColor: 'var(--accent-forest)', width: 14, height: 14 }}
          />
          <span>Preview estimated total incl. 18% GST</span>
        </label>
      </div>

      {/* Reference-Inspired Clean White Pricing Cards */}
      <div
        className={
          plans.length > 4
            ? 'pricing-cards-grid pricing-cards-grid--premium'
            : 'pricing-cards-grid'
        }
      >
        {plans.map((row) => {
          const isPopular = row.service === 'Stock / Index Options';
          return (
            <div
              key={`${tier}-${row.service}`}
              className={`pricing-card ${isPopular ? 'pricing-card--popular' : ''}`}
            >
              {isPopular && <span className="popular-pill">MOST POPULAR</span>}

              <div>
                <div className="pricing-card-head">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <h3 style={{ fontSize: 16.5, fontWeight: 700, margin: 0, color: 'var(--ink-primary)', lineHeight: 1.25 }}>
                      {row.service}
                    </h3>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 3 }}>
                    {row.subtitle}
                  </div>
                </div>

                <div style={{ marginTop: 18, paddingBottom: 14, borderBottom: '1px solid var(--rule)' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span className="mono" style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--ink-primary)' }}>
                      {formatINR(row.monthly, showGstEstimate)}
                    </span>
                    <span style={{ fontSize: 13, color: 'var(--ink-muted)', fontWeight: 500 }}>
                      {!showGstEstimate ? '* / mo' : ' / mo'}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 4 }}>
                    {showGstEstimate ? 'Estimated monthly total incl. 18% GST' : 'Base fee per month (+GST applicable)'}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12, paddingBottom: 14, borderBottom: '1px solid var(--rule)' }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Quarterly</div>
                    <div className="mono" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-primary)' }}>
                      {formatINR(row.quarterly, showGstEstimate)}
                      {!showGstEstimate && row.quarterly !== null ? '*' : ''}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Half Yearly</div>
                    <div className="mono" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-primary)' }}>
                      {formatINR(row.halfYearly, showGstEstimate)}
                      {!showGstEstimate && row.halfYearly !== null ? '*' : ''}
                    </div>
                  </div>
                </div>

                <ul
                  style={{
                    listStyle: 'none',
                    margin: '16px 0 0',
                    padding: 0,
                    display: 'grid',
                    gap: 9,
                    fontSize: 13,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Check size={14} style={{ color: 'var(--accent-forest)', flexShrink: 0 }} />
                    <span>{row.callsPerDay} / Day Research Alerts</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Check size={14} style={{ color: 'var(--accent-forest)', flexShrink: 0 }} />
                    <span>Horizon: {row.duration}</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Check size={14} style={{ color: 'var(--accent-forest)', flexShrink: 0 }} />
                    <span>Delivery: {row.delivery}</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Check size={14} style={{ color: 'var(--accent-forest)', flexShrink: 0 }} />
                    <span>
                      Risk Profile:{' '}
                      <strong style={{ color: row.risk === 'High' ? 'var(--sem-high)' : 'var(--sem-very-high)' }}>
                        {row.risk}
                      </strong>
                    </span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                className={`btn ${isPopular ? 'btn--primary' : 'btn--soft'}`}
                style={{ width: '100%' }}
                onClick={() => onSelectPlan(row.service, tier === 'regular' ? 'Regular' : 'Premium')}
              >
                Enquire Now
              </button>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 18,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          fontSize: 12.5,
          color: 'var(--ink-muted)',
          textAlign: 'center',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Info size={14} style={{ color: 'var(--accent-brass)' }} />
          * Flat subscription fee subject to guidelines under SEBI (Research Analysts) Regulations, 2014 ({FIRM_IDENTITY.sebiRegNo}). {showGstEstimate ? 'GST estimate shown at 18%.' : 'Taxes (+18% GST) apply as statutory.'}
        </span>
      </div>
    </div>
  );
};
