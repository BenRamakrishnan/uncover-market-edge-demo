import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, FileCheck2, Info } from 'lucide-react';
import { FIRM_IDENTITY } from '../data/firmData';

type FieldErrors = Partial<Record<'fullName' | 'dob' | 'pan' | 'phone' | 'email' | 'signature' | 'acceptTerms' | 'acceptKyc', string>>;

const FIELD_IDS: Record<keyof FieldErrors, string> = {
  fullName: 'consent-name',
  dob: 'consent-dob',
  pan: 'consent-pan',
  phone: 'consent-phone',
  email: 'consent-email',
  signature: 'consent-sign',
  acceptTerms: 'consent-terms',
  acceptKyc: 'consent-kyc',
};

export const ConsentView: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [pan, setPan] = useState('');
  const [email, setEmail] = useState('');
  const [signature, setSignature] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptKyc, setAcceptKyc] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: FieldErrors = {};
    const nameTrim = fullName.trim();
    const panTrim = pan.trim().toUpperCase();
    const digits = phone.replace(/\D/g, '');
    const emailTrim = email.trim();
    const sigTrim = signature.trim();

    if (nameTrim.length < 2) {
      errs.fullName = 'Enter your full name as printed on Aadhaar.';
    }
    if (!dob) {
      errs.dob = 'Select your date of birth.';
    } else if (dob > new Date().toISOString().slice(0, 10)) {
      errs.dob = 'Date of birth cannot be in the future.';
    }
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panTrim)) {
      errs.pan = 'Enter a valid 10-character PAN (e.g., ABCDE1234F).';
    }
    if (digits.length < 10) {
      errs.phone = 'Enter a valid mobile / WhatsApp number (at least 10 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      errs.email = 'Enter a valid email address (e.g., name@example.com).';
    }
    if (sigTrim.length < 2) {
      errs.signature = 'Type your full legal name to sign.';
    } else if (nameTrim.length >= 2 && sigTrim.toLowerCase() !== nameTrim.toLowerCase()) {
      errs.signature = 'Digital signature must match the Full Name entered above.';
    }
    if (!acceptTerms) {
      errs.acceptTerms = 'Please accept the Terms & Conditions and SEBI risk disclosures.';
    }
    if (!acceptKyc) {
      errs.acceptKyc = 'Please provide explicit consent to initiate research services and KYC.';
    }

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      const firstKey = (Object.keys(FIELD_IDS) as (keyof FieldErrors)[]).find((k) => errs[k]);
      if (firstKey) document.getElementById(FIELD_IDS[firstKey])?.focus();
      return;
    }

    setFieldErrors({});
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
                <div className="mono" style={{ padding: 14, background: 'var(--bg-paper)', border: '1px solid var(--rule)', borderRadius: 8, fontSize: 12.5, marginTop: 14 }}>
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
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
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

                <div className="demo-notice-banner" role="note">
                  <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Demo Preview Only:</strong> Do not enter real sensitive documents. Form entries stay in your browser and are not transmitted to SEBI or any server.
                  </span>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="consent-name">
                    Full Name (As per Aadhaar) *
                  </label>
                  <input
                    id="consent-name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={!!fieldErrors.fullName}
                    aria-describedby={fieldErrors.fullName ? 'consent-name-err' : undefined}
                    className={`form-input ${fieldErrors.fullName ? 'form-input--error' : ''}`}
                    placeholder="Rahul Sharma"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      clearFieldError('fullName');
                    }}
                  />
                  {fieldErrors.fullName && (
                    <span id="consent-name-err" className="form-error" role="alert">
                      {fieldErrors.fullName}
                    </span>
                  )}
                </div>

                <div className="field-grid-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="consent-dob">
                      Date of Birth *
                    </label>
                    <input
                      id="consent-dob"
                      type="date"
                      autoComplete="bday"
                      aria-invalid={!!fieldErrors.dob}
                      aria-describedby={fieldErrors.dob ? 'consent-dob-err' : undefined}
                      className={`form-input ${fieldErrors.dob ? 'form-input--error' : ''}`}
                      value={dob}
                      onChange={(e) => {
                        setDob(e.target.value);
                        clearFieldError('dob');
                      }}
                    />
                    {fieldErrors.dob && (
                      <span id="consent-dob-err" className="form-error" role="alert">
                        {fieldErrors.dob}
                      </span>
                    )}
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consent-pan">
                      PAN Number *
                    </label>
                    <input
                      id="consent-pan"
                      type="text"
                      maxLength={10}
                      autoComplete="off"
                      aria-invalid={!!fieldErrors.pan}
                      aria-describedby={fieldErrors.pan ? 'consent-pan-err' : 'consent-pan-hint'}
                      className={`form-input mono ${fieldErrors.pan ? 'form-input--error' : ''}`}
                      placeholder="ABCDE1234F"
                      value={pan}
                      onChange={(e) => {
                        setPan(e.target.value.toUpperCase());
                        clearFieldError('pan');
                      }}
                    />
                    {fieldErrors.pan ? (
                      <span id="consent-pan-err" className="form-error" role="alert">
                        {fieldErrors.pan}
                      </span>
                    ) : (
                      <span id="consent-pan-hint" className="form-hint">
                        Format: 5 letters, 4 digits, 1 letter
                      </span>
                    )}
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
                      autoComplete="tel"
                      aria-invalid={!!fieldErrors.phone}
                      aria-describedby={fieldErrors.phone ? 'consent-phone-err' : undefined}
                      className={`form-input ${fieldErrors.phone ? 'form-input--error' : ''}`}
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearFieldError('phone');
                      }}
                    />
                    {fieldErrors.phone && (
                      <span id="consent-phone-err" className="form-error" role="alert">
                        {fieldErrors.phone}
                      </span>
                    )}
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consent-email">
                      Email ID *
                    </label>
                    <input
                      id="consent-email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={!!fieldErrors.email}
                      aria-describedby={fieldErrors.email ? 'consent-email-err' : undefined}
                      className={`form-input ${fieldErrors.email ? 'form-input--error' : ''}`}
                      placeholder="rahul@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                    />
                    {fieldErrors.email && (
                      <span id="consent-email-err" className="form-error" role="alert">
                        {fieldErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="consent-sign">
                    Your Signature (Type Full Name) *
                  </label>
                  <input
                    id="consent-sign"
                    type="text"
                    aria-invalid={!!fieldErrors.signature}
                    aria-describedby={fieldErrors.signature ? 'consent-sign-err' : undefined}
                    className={`form-input display-serif ${fieldErrors.signature ? 'form-input--error' : ''}`}
                    style={{ fontSize: 18 }}
                    placeholder="Type full legal name as digital signature"
                    value={signature}
                    onChange={(e) => {
                      setSignature(e.target.value);
                      clearFieldError('signature');
                    }}
                  />
                  {fieldErrors.signature && (
                    <span id="consent-sign-err" className="form-error" role="alert">
                      {fieldErrors.signature}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <label className="check-row" htmlFor="consent-terms">
                    <input
                      id="consent-terms"
                      type="checkbox"
                      checked={acceptTerms}
                      aria-invalid={!!fieldErrors.acceptTerms}
                      aria-describedby={fieldErrors.acceptTerms ? 'consent-terms-err' : undefined}
                      onChange={(e) => {
                        setAcceptTerms(e.target.checked);
                        clearFieldError('acceptTerms');
                      }}
                    />
                    <span>I accept the Terms and Conditions and acknowledge SEBI market risk disclosures.</span>
                  </label>
                  {fieldErrors.acceptTerms && (
                    <span id="consent-terms-err" className="form-error" role="alert">
                      {fieldErrors.acceptTerms}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <label className="check-row" htmlFor="consent-kyc">
                    <input
                      id="consent-kyc"
                      type="checkbox"
                      checked={acceptKyc}
                      aria-invalid={!!fieldErrors.acceptKyc}
                      aria-describedby={fieldErrors.acceptKyc ? 'consent-kyc-err' : undefined}
                      onChange={(e) => {
                        setAcceptKyc(e.target.checked);
                        clearFieldError('acceptKyc');
                      }}
                    />
                    <span>I provide my explicit consent to initiate research services and fetch my KYC details.</span>
                  </label>
                  {fieldErrors.acceptKyc && (
                    <span id="consent-kyc-err" className="form-error" role="alert">
                      {fieldErrors.acceptKyc}
                    </span>
                  )}
                </div>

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
