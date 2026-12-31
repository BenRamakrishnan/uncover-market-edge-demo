import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Info, ShieldAlert, Clock, PhoneCall, Layers, Calendar } from 'lucide-react';
import { REGULAR_PLANS, PREMIUM_PLANS, FIRM_IDENTITY } from '../data/firmData';
import { MARKET_EASE } from './MotionPrimitives';

interface Props {
  initialTier?: 'regular' | 'premium';
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

const formatINR = (amount: number | null, includeGstEstimate: boolean): string => {
  if (amount === null) return '—';
  const finalAmount = includeGstEstimate ? Math.round(amount * 1.18) : amount;
  return `₹${finalAmount.toLocaleString('en-IN')}`;
};

export const PricingSection: React.FC<Props> = ({ initialTier = 'regular', onSelectPlan }) => {
  const [tier, setTier] = useState<'regular' | 'premium'>(initialTier);
  const [showGstEstimate, setShowGstEstimate] = useState(false);

  const plans = tier === 'regular' ? REGULAR_PLANS : PREMIUM_PLANS;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          marginBottom: 20,
        }}
      >
        <div
          role="tablist"
          aria-label="Subscription Tier"
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            border: '1px solid var(--rule-strong)',
            borderRadius: 6,
            background: 'var(--bg-surface)',
            overflow: 'hidden',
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
                onClick={() => setTier(item.id)}
                style={{
                  position: 'relative',
                  padding: '10px 18px',
                  border: 'none',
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
                      background: 'var(--bg-forest)',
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
            padding: '9px 14px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--rule)',
            borderRadius: 6,
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={showGstEstimate}
            onChange={(e) => setShowGstEstimate(e.target.checked)}
            style={{ accentColor: 'var(--bg-forest)', width: 15, height: 15 }}
          />
          <span>Preview estimated total incl. 18% GST</span>
        </label>
      </div>

      <div
        className="ledger-card"
        style={{
          padding: '16px 20px',
          marginBottom: 22,
          background: tier === 'premium' ? 'var(--accent-brass-soft)' : 'var(--bg-forest-soft)',
          borderColor: tier === 'premium' ? 'rgba(150, 111, 29, 0.35)' : 'rgba(13, 68, 51, 0.22)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ fontSize: 14, color: 'var(--ink-primary)', fontWeight: 500 }}>
          {tier === 'regular' ? (
            <>
              <strong>Regular (Basic) Tier:</strong> Entry-level research plans across major NSE &amp; MCX segments with real-time SMS alerts and disciplined stop-loss levels.
            </>
          ) : (
            <>
              <strong>Premium Desk Tier:</strong> Enhanced intraday &amp; dynamic BTST/STBT coverage with direct Chat &amp; Voice assistance from a dedicated executive.
            </>
          )}
        </div>
        <span className="badge badge--forest">
          <Check size={12} /> 1–2 Calls / Day
        </span>
      </div>

      {/* Desktop FTMO-Inspired Aligned Comparison Matrix */}
      <div className="ftmo-matrix-scroll">
        <div
          className="ftmo-matrix-grid"
          style={{ '--tier-cols': plans.length } as React.CSSProperties}
        >
          <div className="ftmo-labels-col" aria-hidden="true">
            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-muted)' }}>
              PLAN PARAMETERS
            </div>
            <div className="ftmo-metric-label">
              <ShieldAlert size={15} style={{ color: 'var(--accent-forest)' }} />
              <span>Risk Profile</span>
            </div>
            <div className="ftmo-metric-label">
              <Clock size={15} style={{ color: 'var(--accent-forest)' }} />
              <span>Trade Horizon</span>
            </div>
            <div className="ftmo-metric-label">
              <Layers size={15} style={{ color: 'var(--accent-forest)' }} />
              <span>Call Frequency</span>
            </div>
            <div className="ftmo-metric-label">
              <PhoneCall size={15} style={{ color: 'var(--accent-forest)' }} />
              <span>Delivery Mode</span>
            </div>
            <div className="ftmo-metric-label">
              <Calendar size={15} style={{ color: 'var(--accent-forest)' }} />
              <span>Monthly {showGstEstimate ? '(incl. GST)' : '(* +GST)'}</span>
            </div>
            <div className="ftmo-metric-label">
              <Calendar size={15} style={{ color: 'var(--accent-forest)' }} />
              <span>Quarterly {showGstEstimate ? '(incl. GST)' : '(* +GST)'}</span>
            </div>
            <div className="ftmo-metric-label" style={{ borderBottom: 'none' }}>
              <Calendar size={15} style={{ color: 'var(--accent-forest)' }} />
              <span>Half Yearly {showGstEstimate ? '(incl. GST)' : '(* +GST)'}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>SEBI Reg. {FIRM_IDENTITY.sebiRegNo}</div>
          </div>

          {plans.map((row) => {
            const isFeatured = row.service.includes('Options');
            return (
              <div
                key={`${tier}-${row.service}`}
                className={`ftmo-tier-card ${isFeatured ? 'ftmo-tier-card--featured' : ''}`}
              >
                <div className="ftmo-tier-head">
                  {isFeatured && (
                    <span
                      className="mono"
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: 'var(--accent-brass-bright)',
                        marginBottom: 4,
                      }}
                    >
                      POPULAR DESK
                    </span>
                  )}
                  <div style={{ fontWeight: 700, fontSize: 15.5, lineHeight: 1.25 }}>
                    {row.service}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      marginTop: 4,
                      color: isFeatured ? 'var(--ink-on-dark-muted)' : 'var(--ink-muted)',
                    }}
                  >
                    {row.subtitle}
                  </div>
                </div>

                <div className="ftmo-tier-cell">
                  <span
                    className={`badge ${row.risk === 'High' ? 'badge--high' : 'badge--very-high'}`}
                    style={
                      isFeatured
                        ? {
                            background: 'rgba(255, 255, 255, 0.12)',
                            color: '#F2DFAC',
                            borderColor: 'rgba(242, 223, 172, 0.3)',
                          }
                        : undefined
                    }
                  >
                    {row.risk}
                  </span>
                </div>

                <div className="ftmo-tier-cell" style={{ fontWeight: 500 }}>
                  {row.duration}
                </div>

                <div className="ftmo-tier-cell mono" style={{ fontSize: 13 }}>
                  {row.callsPerDay}
                </div>

                <div className="ftmo-tier-cell" style={{ fontSize: 12.5 }}>
                  {row.delivery}
                </div>

                <div className="ftmo-tier-cell mono" style={{ fontWeight: 700, fontSize: 15.5 }}>
                  {formatINR(row.monthly, showGstEstimate)}
                  {!showGstEstimate && row.monthly !== null && (
                    <span style={{ fontSize: 11, opacity: 0.72, marginLeft: 3 }}>*</span>
                  )}
                </div>

                <div className="ftmo-tier-cell mono" style={{ fontWeight: 600, fontSize: 14.5 }}>
                  {formatINR(row.quarterly, showGstEstimate)}
                  {!showGstEstimate && row.quarterly !== null && (
                    <span style={{ fontSize: 11, opacity: 0.72, marginLeft: 3 }}>*</span>
                  )}
                </div>

                <div className="ftmo-tier-cell mono" style={{ fontWeight: 600, fontSize: 14.5, borderBottom: 'none' }}>
                  {formatINR(row.halfYearly, showGstEstimate)}
                  {!showGstEstimate && row.halfYearly !== null && (
                    <span style={{ fontSize: 11, opacity: 0.72, marginLeft: 3 }}>*</span>
                  )}
                </div>

                <div className="ftmo-tier-footer">
                  <button
                    type="button"
                    className={`btn btn--sm ${isFeatured ? 'btn--brass' : 'btn--primary'}`}
                    style={{ width: '100%' }}
                    onClick={() => onSelectPlan(row.service, tier === 'regular' ? 'Regular' : 'Premium')}
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tablet & Mobile Clean Card Grid */}
      <div className="ftmo-mobile-cards">
        {plans.map((row) => {
          const isFeatured = row.service.includes('Options');
          return (
            <div
              key={`mob-${tier}-${row.service}`}
              className="ledger-card"
              style={{
                padding: 20,
                background: isFeatured ? 'var(--bg-forest)' : 'var(--bg-surface)',
                color: isFeatured ? '#FFFFFF' : 'var(--ink-primary)',
                borderColor: isFeatured ? 'var(--accent-brass-bright)' : 'var(--rule)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 17 }}>{row.service}</div>
                    <div style={{ fontSize: 12.5, color: isFeatured ? 'var(--ink-on-dark-muted)' : 'var(--ink-muted)' }}>
                      {row.subtitle} · {row.delivery}
                    </div>
                  </div>
                  <span
                    className={`badge ${row.risk === 'High' ? 'badge--high' : 'badge--very-high'}`}
                    style={
                      isFeatured
                        ? {
                            background: 'rgba(255, 255, 255, 0.12)',
                            color: '#F2DFAC',
                            borderColor: 'rgba(242, 223, 172, 0.3)',
                          }
                        : undefined
                    }
                  >
                    {row.risk}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 16, paddingTop: 14, borderTop: isFeatured ? '1px solid var(--rule-on-dark)' : '1px solid var(--rule)' }}>
                  <div>
                    <div style={{ fontSize: 11, opacity: 0.75 }}>Monthly</div>
                    <div className="mono" style={{ fontWeight: 700, fontSize: 14 }}>
                      {formatINR(row.monthly, showGstEstimate)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, opacity: 0.75 }}>Quarterly</div>
                    <div className="mono" style={{ fontWeight: 700, fontSize: 14 }}>
                      {formatINR(row.quarterly, showGstEstimate)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, opacity: 0.75 }}>Half Yearly</div>
                    <div className="mono" style={{ fontWeight: 700, fontSize: 14 }}>
                      {formatINR(row.halfYearly, showGstEstimate)}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className={`btn btn--sm ${isFeatured ? 'btn--brass' : 'btn--primary'}`}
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
          marginTop: 16,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          fontSize: 12.5,
          color: 'var(--ink-muted)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Info size={14} style={{ color: 'var(--accent-brass)' }} />
          * Subject to regulatory limits and guidelines prescribed by SEBI (Research Analysts) Regulations, 2014. Prices exclude 18% GST unless preview toggle is enabled.
        </span>
        <span className="mono">{FIRM_IDENTITY.sebiRegNo}</span>
      </div>
    </div>
  );
};
