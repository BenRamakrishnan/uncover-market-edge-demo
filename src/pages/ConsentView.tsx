import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, FileCheck2 } from 'lucide-react';
import { FIRM_IDENTITY } from '../data/firmData';

export const ConsentView: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [pan, setPan] = useState('');
  const [email, setEmail] = useState('');
  const [signature, setSignature] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptKyc, setAcceptKyc] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const panTrim = pan.trim().toUpperCase();
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panTrim)) {
      setError('Please enter a valid 10-character PAN number (e.g., ABCDE1234F).');
      return;
    }
    if (!acceptTerms || !acceptKyc) {
      setError('Both Terms & Conditions acceptance and KYC consent checkboxes are required.');
      return;
    }
    setError(null);
    const refId = `UME-KYC-${Date.now().toString().slice(-6)}`;
    setSubmittedRef(refId);
  };

  return (
    <>
      <section className="band" style={{ padding: '48px 0 36px' }}>
        <div className="container">
          <h1 className="hero-h1">
            Client Consent &amp; KYC Form
          </h1>
          <p style={{ marginTop: 12, color: 'var(--ink-secondary)', fontSize: 15.5 }}>
            {FIRM_IDENTITY.brandName} ({FIRM_IDENTITY.sebiEntityName}) · Registration No.:{' '}
            <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong>
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container split-2 split-2--top consent-split">
          {/* Embedded Terms & Conditions */}
          <div id="statutory-terms" className="ledger-card consent-terms-col" style={{ padding: 28, background: 'var(--bg-paper)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <ShieldCheck size={18} style={{ color: 'var(--accent-forest)' }} />
              <span className="mono" style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.09em', color: 'var(--accent-forest)' }}>
                Parties &amp; Statutory Terms
              </span>
            </div>

            <div style={{ fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.7, display: 'grid', gap: 14 }}>
              <p style={{ margin: 0 }}>
                <strong>i. Research Analyst:</strong> {FIRM_IDENTITY.brandName} ({FIRM_IDENTITY.sebiEntityName}), a SEBI Registered Research Analyst holding Registration No. <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong> (BSE Enlistment No. <strong className="mono">{FIRM_IDENTITY.bseEnlistmentNo}</strong>), with its registered office at {FIRM_IDENTITY.registeredAddress}, hereinafter referred to as the &ldquo;Research Analyst&rdquo; or &ldquo;RA&rdquo;.
              </p>
              <p style={{ margin: 0 }}>
                <strong>ii. Client:</strong> The individual or entity subscribing to or availing research services provided by the Research Analyst, hereinafter referred to as the &ldquo;Client.&rdquo;
              </p>
              <p style={{ margin: 0 }}>
                <strong>1. Scope of Services:</strong> The Research Analyst shall provide research and recommendations on securities, commodities, and other financial instruments as per the chosen subscription plan. The recommendations are purely based on technical and fundamental analysis and do not guarantee any specific returns.
              </p>
              <p style={{ margin: 0 }}>
                <strong>2. Risk Acknowledgment:</strong> {FIRM_IDENTITY.disclaimers.topbar} The Client acknowledges that trading and investing involve significant risk, and the Client is solely responsible for their financial decisions.
              </p>
            </div>
          </div>

          {/* Interactive Digital Consent Form */}
          <div className="ledger-card consent-form-col" style={{ padding: 30 }}>
            {submittedRef ? (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--sem-gain)', fontWeight: 700, fontSize: 18 }}>
                  <CheckCircle2 size={22} /> Consent Preview Recorded (Demo Mode)
                </div>
                <p style={{ marginTop: 12, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  Thank you, <strong>{fullName}</strong>. In a live production deployment, your signed consent and KYC initiation payload would now be routed securely to the RA compliance vault.
                </p>
                <div className="mono" style={{ padding: 14, background: 'var(--bg-paper)', border: '1px solid var(--rule)', borderRadius: 4, fontSize: 12.5, marginTop: 14 }}>
                  <div>Reference ID: {submittedRef}</div>
                  <div>PAN Verified Format: {pan.toUpperCase()}</div>
                  <div>Digital Signatory: {signature}</div>
                  <div>SEBI RA Record: {FIRM_IDENTITY.sebiRegNo}</div>
                </div>
                <button
                  type="button"
                  className="btn btn--outline"
                  style={{ marginTop: 18 }}
                  onClick={() => setSubmittedRef(null)}
                >
                  Reset / Edit Consent Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <FileCheck2 size={18} style={{ color: 'var(--accent-forest)', flexShrink: 0, marginTop: 4 }} />
                    <h2 style={{ fontSize: 19, fontWeight: 600, margin: 0, lineHeight: 1.25 }}>Digital KYC &amp; Consent Execution</h2>
                  </div>
                  <button
                    type="button"
                    className="mobile-only-inline"
                    onClick={() => document.getElementById('statutory-terms')?.scrollIntoView({ behavior: 'smooth' })}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      width: 'fit-content',
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: 'var(--accent-forest)',
                      cursor: 'pointer',
                    }}
                  >
                    Read statutory terms ↓
                  </button>
                </div>

                {error && (
                  <div style={{ padding: '10px 14px', background: 'var(--sem-very-high-bg)', color: 'var(--sem-very-high)', fontSize: 13.5, borderRadius: 4 }}>
                    {error}
                  </div>
                )}

                <div className="form-field">
                  <label className="form-label" htmlFor="consent-name">
                    Full Name (As per Aadhaar) *
                  </label>
                  <input
                    id="consent-name"
                    type="text"
                    required
                    className="form-input"
                    placeholder="Rahul Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div className="field-grid-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="consent-dob">
                      Date of Birth *
                    </label>
                    <input
                      id="consent-dob"
                      type="date"
                      required
                      className="form-input"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consent-pan">
                      PAN Number *
                    </label>
                    <input
                      id="consent-pan"
                      type="text"
                      required
                      maxLength={10}
                      className="form-input mono"
                      placeholder="ABCDE1234F"
                      value={pan}
                      onChange={(e) => setPan(e.target.value.toUpperCase())}
                    />
                  </div>
                </div>

                <div className="field-grid-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="consent-phone">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="consent-phone"
                      type="tel"
                      required
                      className="form-input"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consent-email">
                      Email ID *
                    </label>
                    <input
                      id="consent-email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="rahul@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="consent-sign">
                    Your Signature (Type Full Name) *
                  </label>
                  <input
                    id="consent-sign"
                    type="text"
                    required
                    className="form-input display-serif"
                    style={{ fontSize: 18 }}
                    placeholder="Type full legal name as digital signature"
                    value={signature}
                    onChange={(e) => setSignature(e.target.value)}
                  />
                </div>

                <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13.5, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    style={{ marginTop: 3, accentColor: 'var(--bg-forest)' }}
                  />
                  <span>I accept the Terms and Conditions and acknowledge SEBI market risk disclosures.</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13.5, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={acceptKyc}
                    onChange={(e) => setAcceptKyc(e.target.checked)}
                    style={{ marginTop: 3, accentColor: 'var(--bg-forest)' }}
                  />
                  <span>I provide my explicit consent to initiate research services and fetch my KYC details.</span>
                </label>

                <button type="submit" className="btn btn--primary" style={{ marginTop: 4 }}>
                  Submit Client Consent
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
