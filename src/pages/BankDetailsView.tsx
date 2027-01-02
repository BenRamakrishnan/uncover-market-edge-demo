import React, { useState } from 'react';
import { Copy, Check, AlertTriangle, Landmark, ShieldCheck } from 'lucide-react';
import { BANK_DETAILS, FIRM_IDENTITY } from '../data/firmData';

interface Props {
  onNavigate: (path: string) => void;
}

export const BankDetailsView: React.FC<Props> = ({ onNavigate }) => {
  const [copyStatus, setCopyStatus] = useState<{ key: string; state: 'ok' | 'error'; label: string } | null>(null);

  const copyText = async (key: string, label: string, value: string) => {
    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(value);
        copied = true;
      } else {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      copied = false;
    }

    setCopyStatus({ key, state: copied ? 'ok' : 'error', label });
    window.setTimeout(() => {
      setCopyStatus((cur) => (cur?.key === key ? null : cur));
    }, 2400);
  };

  const rows = [
    { key: 'holder', label: 'Account Holder Name', value: BANK_DETAILS.accountHolder, copyable: true },
    { key: 'bank', label: 'Bank Name & Account Type', value: `${BANK_DETAILS.bankName} — ${BANK_DETAILS.accountType}`, copyable: false },
    { key: 'acct', label: 'Account Number', value: BANK_DETAILS.accountNumber, copyable: true, mono: true },
    { key: 'ifsc', label: 'IFSC Code', value: BANK_DETAILS.ifscCode, copyable: true, mono: true },
    { key: 'branch', label: 'Home Branch', value: BANK_DETAILS.homeBranch, copyable: false },
    { key: 'upi', label: 'Official Company UPI ID', value: BANK_DETAILS.upiId, copyable: true, mono: true },
  ];

  return (
    <>
      <section className="band" style={{ padding: '48px 0 36px' }}>
        <div className="container">
          <h1 className="hero-h1">
            Official Company Bank &amp; UPI Details
          </h1>
          <p className="section-lead">
            All subscription fees for {FIRM_IDENTITY.brandName} ({FIRM_IDENTITY.sebiRegNo}) must be remitted exclusively to our verified Corporate Current Account or official Company UPI ID below.
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container split-2 split-2--top">
          <div>
            <div
              className="ledger-card"
              style={{
                padding: 20,
                background: 'var(--sem-very-high-bg)',
                borderColor: 'rgba(154, 41, 28, 0.3)',
                marginBottom: 20,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--sem-very-high)', fontWeight: 700, fontSize: 14.5, marginBottom: 6 }}>
                <AlertTriangle size={17} /> Fraud Protection Notice
              </div>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--sem-very-high-dark)' }}>
                {BANK_DETAILS.notice}
              </p>
            </div>

            <div className="ledger-card" style={{ padding: 26 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18, paddingBottom: 14, borderBottom: '1px solid var(--rule)' }}>
                <Landmark size={20} style={{ color: 'var(--accent-forest)' }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 16 }}>{BANK_DETAILS.bankName}</div>
                  <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                    Official {BANK_DETAILS.accountType} · {FIRM_IDENTITY.sebiRegNo}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {rows.map((row) => (
                  <div
                    key={row.key}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      paddingBottom: 12,
                      borderBottom: '1px solid var(--bg-stone)',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{row.label}</div>
                      <div className={row.mono ? 'mono' : ''} style={{ fontSize: 15.5, fontWeight: 600, color: 'var(--ink-primary)', marginTop: 2 }}>
                        {row.value}
                      </div>
                    </div>
                    {row.copyable && (
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() => copyText(row.key, row.label, row.value)}
                      >
                        {copyStatus?.key === row.key && copyStatus.state === 'ok' ? (
                          <>
                            <Check size={13} style={{ color: 'var(--sem-gain)' }} /> Copied
                          </>
                        ) : copyStatus?.key === row.key && copyStatus.state === 'error' ? (
                          <span style={{ color: 'var(--sem-very-high)' }}>Select manually</span>
                        ) : (
                          <>
                            <Copy size={13} /> Copy
                          </>
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="sr-only" aria-live="polite">
                {copyStatus?.state === 'ok'
                  ? `Copied ${copyStatus.label} to clipboard.`
                  : copyStatus?.state === 'error'
                    ? `Copy failed for ${copyStatus.label}; please select and copy manually.`
                    : ''}
              </div>
            </div>
          </div>

          <div className="sticky-side-col" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="ledger-card" style={{ padding: 26, background: 'var(--bg-paper)' }}>
              <div className="mono" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-forest)', marginBottom: 8 }}>
                Transfer Timings &amp; Confirmation
              </div>
              <h2 style={{ fontSize: 19, fontWeight: 600, margin: '0 0 10px' }}>NEFT / RTGS / IMPS Guidelines</h2>
              <p style={{ margin: '0 0 16px', fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                {BANK_DETAILS.transferTimingNote}
              </p>
              <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)', borderTop: '1px solid var(--rule)', paddingTop: 14 }}>
                <div>
                  Confirmation Email:{' '}
                  <a href={`mailto:${FIRM_IDENTITY.supportEmail}`} className="mono" style={{ color: 'var(--accent-forest)', fontWeight: 600 }}>
                    {FIRM_IDENTITY.supportEmail}
                  </a>
                </div>
                <div style={{ marginTop: 6 }}>
                  Verification Desk:{' '}
                  <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ color: 'var(--accent-forest)', fontWeight: 600 }}>
                    {FIRM_IDENTITY.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="ledger-card" style={{ padding: 26 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <ShieldCheck size={18} style={{ color: 'var(--accent-forest)' }} />
                <span style={{ fontWeight: 600, fontSize: 16 }}>Mandatory KYC &amp; Consent Before Activation</span>
              </div>
              <p style={{ margin: '0 0 18px', fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Per SEBI Research Analyst guidelines, services are activated only after digital client consent and KYC verification are completed.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn btn--primary" onClick={() => onNavigate('/consent')}>
                  Open Client Consent Form
                </button>
                <button type="button" className="btn btn--outline" onClick={() => onNavigate('/refund-policy')}>
                  Read Refund Policy
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
