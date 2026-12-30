import React, { useState } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { REGULAR_PLANS, PREMIUM_PLANS, FIRM_IDENTITY } from '../data/firmData';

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
          marginBottom: 22,
        }}
      >
        <div
          role="tablist"
          aria-label="Subscription Tier"
          style={{
            display: 'inline-flex',
            border: '1px solid var(--rule-strong)',
            borderRadius: 4,
            background: 'var(--bg-surface)',
            padding: 3,
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={tier === 'regular'}
            onClick={() => setTier('regular')}
            style={{
              padding: '9px 18px',
              borderRadius: 3,
              border: 'none',
              cursor: 'pointer',
              fontSize: 13.5,
              fontWeight: 600,
              background: tier === 'regular' ? 'var(--bg-forest)' : 'transparent',
              color: tier === 'regular' ? '#FFFFFF' : 'var(--ink-secondary)',
            }}
          >
            Regular (Basic) · SMS Delivery
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tier === 'premium'}
            onClick={() => setTier('premium')}
            style={{
              padding: '9px 18px',
              borderRadius: 3,
              border: 'none',
              cursor: 'pointer',
              fontSize: 13.5,
              fontWeight: 600,
              background: tier === 'premium' ? 'var(--bg-forest)' : 'transparent',
              color: tier === 'premium' ? '#FFFFFF' : 'var(--ink-secondary)',
            }}
          >
            Premium · Executive Chat &amp; Voice
          </button>
        </div>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 14px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--rule)',
            borderRadius: 4,
            fontSize: 13,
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
          marginBottom: 18,
          background: tier === 'premium' ? 'var(--accent-brass-soft)' : 'var(--bg-forest-soft)',
          borderColor: tier === 'premium' ? 'rgba(156, 116, 32, 0.35)' : 'rgba(13, 68, 51, 0.22)',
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

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Research Segment</th>
              <th>Risk</th>
              <th>Horizon &amp; Delivery</th>
              <th>Monthly {showGstEstimate ? '(incl. GST)' : '(* +GST)'}</th>
              <th>Quarterly {showGstEstimate ? '(incl. GST)' : '(* +GST)'}</th>
              <th>Half Yearly {showGstEstimate ? '(incl. GST)' : '(* +GST)'}</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((row) => (
              <tr key={`${tier}-${row.service}`}>
                <td>
                  <div style={{ fontWeight: 600, color: 'var(--ink-primary)', fontSize: 15 }}>
                    {row.service}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                    {row.subtitle} · {row.callsPerDay}
                  </div>
                </td>
                <td>
                  <span className={`badge ${row.risk === 'High' ? 'badge--high' : 'badge--very-high'}`}>
                    {row.risk}
                  </span>
                </td>
                <td>
                  <div style={{ fontSize: 13.5, fontWeight: 500 }}>{row.duration}</div>
                  <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                    {row.delivery}
                  </div>
                </td>
                <td className="mono" style={{ fontWeight: 600, fontSize: 15, color: 'var(--ink-primary)' }}>
                  {formatINR(row.monthly, showGstEstimate)}
                  {!showGstEstimate && row.monthly !== null && (
                    <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 400 }}>* +GST</span>
                  )}
                </td>
                <td className="mono" style={{ fontWeight: 600, fontSize: 15, color: 'var(--ink-primary)' }}>
                  {formatINR(row.quarterly, showGstEstimate)}
                  {!showGstEstimate && row.quarterly !== null && (
                    <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 400 }}>* +GST</span>
                  )}
                </td>
                <td className="mono" style={{ fontWeight: 600, fontSize: 15, color: 'var(--ink-primary)' }}>
                  {formatINR(row.halfYearly, showGstEstimate)}
                  {!showGstEstimate && row.halfYearly !== null && (
                    <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 400 }}>* +GST</span>
                  )}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    style={{ padding: '7px 11px', fontSize: 12.5 }}
                    onClick={() => onSelectPlan(row.service, tier === 'regular' ? 'Regular' : 'Premium')}
                  >
                    Enquire <ArrowRight size={13} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        style={{
          marginTop: 14,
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
          * Subject to regulatory limits and guidelines prescribed by SEBI (Research Analysts) Regulations, 2014. All sales are governed by our non-refundable policy post-activation.
        </span>
        <span className="mono">{FIRM_IDENTITY.sebiRegNo}</span>
      </div>
    </div>
  );
};
