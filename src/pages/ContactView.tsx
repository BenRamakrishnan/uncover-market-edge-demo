import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, ChevronDown, Send, Info } from 'lucide-react';
import { FIRM_IDENTITY, SERVICES, FAQS } from '../data/firmData';

interface Props {
  preselectedService?: string;
  preselectedTier?: 'Regular' | 'Premium';
}

type ContactErrors = Partial<Record<'firstName' | 'lastName' | 'email' | 'phone' | 'serviceInterest' | 'message' | 'ackRisk', string>>;

const CONTACT_FIELD_IDS: Record<keyof ContactErrors, string> = {
  firstName: 'c-fname',
  lastName: 'c-lname',
  email: 'c-email',
  phone: 'c-phone',
  serviceInterest: 'c-service',
  message: 'c-msg',
  ackRisk: 'c-risk',
};

export const ContactView: React.FC<Props> = ({ preselectedService = '', preselectedTier = 'Regular' }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceInterest, setServiceInterest] = useState(preselectedService);
  const [preferredPlan, setPreferredPlan] = useState<'Regular' | 'Premium'>(preselectedTier);
  const [message, setMessage] = useState('');
  const [ackRisk, setAckRisk] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (preselectedService) setServiceInterest(preselectedService);
    if (preselectedTier) setPreferredPlan(preselectedTier);
  }, [preselectedService, preselectedTier]);

  const clearFieldError = (field: keyof ContactErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: ContactErrors = {};
    if (firstName.trim().length < 2) errs.firstName = 'Enter your first name.';
    if (lastName.trim().length < 1) errs.lastName = 'Enter your last name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = 'Enter a valid email address.';
    if (phone.replace(/\D/g, '').length < 10) errs.phone = 'Enter a valid phone number (at least 10 digits).';
    if (!serviceInterest) errs.serviceInterest = 'Select a service of interest.';
    if (message.trim().length < 10) errs.message = 'Share at least 10 characters about your requirement.';
    if (!ackRisk) errs.ackRisk = 'Please acknowledge the SEBI market risk disclosure before sending.';

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      const firstKey = (Object.keys(CONTACT_FIELD_IDS) as (keyof ContactErrors)[]).find((k) => errs[k]);
      if (firstKey) document.getElementById(CONTACT_FIELD_IDS[firstKey])?.focus();
      return;
    }

    setFieldErrors({});
    setSent(true);
  };

  return (
    <>
      <section className="band" style={{ padding: '48px 0 36px' }}>
        <div className="container">
          <h1 className="hero-h1">
            Speak With Our Advisory Desk
          </h1>
          <p className="section-lead">
            We typically respond within one business day. Reach out for segment guidance, subscription transitions, or institutional HNI onboarding.
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container split-2 split-2--top">
          <div className="ledger-card" style={{ padding: 30 }}>
            {sent ? (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--sem-gain)', fontWeight: 700, fontSize: 18 }}>
                  <CheckCircle2 size={22} /> Inquiry Prepared (Demo Preview)
                </div>
                <p style={{ marginTop: 12, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  Thank you, <strong>{firstName} {lastName}</strong>. Your inquiry for <strong>{serviceInterest || 'General Inquiry'}</strong> ({preferredPlan} Plan) is validated. For immediate direct assistance on the live firm desk, call{' '}
                  <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ color: 'var(--accent-forest)', fontWeight: 600 }}>
                    {FIRM_IDENTITY.phoneDisplay}
                  </a>{' '}
                  or write to <span className="mono">{FIRM_IDENTITY.supportEmail}</span>.
                </p>
                <button type="button" className="btn btn--outline" style={{ marginTop: 14 }} onClick={() => setSent(false)}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h2 style={{ fontSize: 20, fontWeight: 600, margin: '0 0 2px' }}>Send Us a Message</h2>

                <div className="demo-notice-banner" role="note">
                  <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Demo Preview:</strong> Messages are validated locally and not sent to a server. Call{' '}
                    <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ fontWeight: 600, color: 'inherit' }}>
                      {FIRM_IDENTITY.phoneDisplay}
                    </a>{' '}
                    for live enquiries.
                  </span>
                </div>

                <div className="field-grid-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-fname">First Name *</label>
                    <input
                      id="c-fname"
                      type="text"
                      autoComplete="given-name"
                      aria-invalid={!!fieldErrors.firstName}
                      aria-describedby={fieldErrors.firstName ? 'c-fname-err' : undefined}
                      className={`form-input ${fieldErrors.firstName ? 'form-input--error' : ''}`}
                      placeholder="Rahul"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        clearFieldError('firstName');
                      }}
                    />
                    {fieldErrors.firstName && (
                      <span id="c-fname-err" className="form-error" role="alert">{fieldErrors.firstName}</span>
                    )}
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-lname">Last Name *</label>
                    <input
                      id="c-lname"
                      type="text"
                      autoComplete="family-name"
                      aria-invalid={!!fieldErrors.lastName}
                      aria-describedby={fieldErrors.lastName ? 'c-lname-err' : undefined}
                      className={`form-input ${fieldErrors.lastName ? 'form-input--error' : ''}`}
                      placeholder="Sharma"
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        clearFieldError('lastName');
                      }}
                    />
                    {fieldErrors.lastName && (
                      <span id="c-lname-err" className="form-error" role="alert">{fieldErrors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="field-grid-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-email">Email Address *</label>
                    <input
                      id="c-email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={!!fieldErrors.email}
                      aria-describedby={fieldErrors.email ? 'c-email-err' : undefined}
                      className={`form-input ${fieldErrors.email ? 'form-input--error' : ''}`}
                      placeholder="rahul@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                    />
                    {fieldErrors.email && (
                      <span id="c-email-err" className="form-error" role="alert">{fieldErrors.email}</span>
                    )}
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-phone">Phone Number *</label>
                    <input
                      id="c-phone"
                      type="tel"
                      autoComplete="tel"
                      aria-invalid={!!fieldErrors.phone}
                      aria-describedby={fieldErrors.phone ? 'c-phone-err' : undefined}
                      className={`form-input ${fieldErrors.phone ? 'form-input--error' : ''}`}
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearFieldError('phone');
                      }}
                    />
                    {fieldErrors.phone && (
                      <span id="c-phone-err" className="form-error" role="alert">{fieldErrors.phone}</span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="c-service">Service of Interest *</label>
                  <select
                    id="c-service"
                    aria-invalid={!!fieldErrors.serviceInterest}
                    aria-describedby={fieldErrors.serviceInterest ? 'c-service-err' : undefined}
                    className={`form-input ${fieldErrors.serviceInterest ? 'form-input--error' : ''}`}
                    value={serviceInterest}
                    onChange={(e) => {
                      setServiceInterest(e.target.value);
                      clearFieldError('serviceInterest');
                    }}
                  >
                    <option value="">Select a service…</option>
                    {SERVICES.map((svc) => (
                      <option key={svc.slug} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="Mentorship Program">Mentorship Program</option>
                    <option value="Dynamic Service">Dynamic Service (BTST / STBT / Swing)</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                  {fieldErrors.serviceInterest && (
                    <span id="c-service-err" className="form-error" role="alert">{fieldErrors.serviceInterest}</span>
                  )}
                </div>

                <div className="form-field">
                  <span className="form-label">Preferred Plan</span>
                  <div style={{ display: 'flex', gap: 20 }}>
                    {(['Regular', 'Premium'] as const).map((tier) => (
                      <label key={tier} className="radio-row">
                        <input
                          type="radio"
                          name="preferredPlan"
                          checked={preferredPlan === tier}
                          onChange={() => setPreferredPlan(tier)}
                        />
                        <span>{tier}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-field">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <label className="form-label" htmlFor="c-msg">Message *</label>
                    <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                      {message.length} / 500
                    </span>
                  </div>
                  <textarea
                    id="c-msg"
                    rows={4}
                    maxLength={500}
                    aria-invalid={!!fieldErrors.message}
                    aria-describedby={fieldErrors.message ? 'c-msg-err' : undefined}
                    className={`form-input ${fieldErrors.message ? 'form-input--error' : ''}`}
                    placeholder="Share your trading horizon, preferred market segment, or query…"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearFieldError('message');
                    }}
                  />
                  {fieldErrors.message && (
                    <span id="c-msg-err" className="form-error" role="alert">{fieldErrors.message}</span>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <label className="check-row" htmlFor="c-risk">
                    <input
                      id="c-risk"
                      type="checkbox"
                      checked={ackRisk}
                      aria-invalid={!!fieldErrors.ackRisk}
                      aria-describedby={fieldErrors.ackRisk ? 'c-risk-err' : undefined}
                      onChange={(e) => {
                        setAckRisk(e.target.checked);
                        clearFieldError('ackRisk');
                      }}
                    />
                    <span>
                      I understand that investments in securities markets are subject to market risks and I have read all related documents carefully.
                    </span>
                  </label>
                  {fieldErrors.ackRisk && (
                    <span id="c-risk-err" className="form-error" role="alert">{fieldErrors.ackRisk}</span>
                  )}
                </div>

                <button type="submit" className="btn btn--primary">
                  <Send size={15} /> Send Message
                </button>
              </form>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="ledger-card" style={{ padding: 26, background: 'var(--bg-paper)' }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 16px' }}>Direct Desk Channels</h2>
              <div style={{ display: 'grid', gap: 14, fontSize: 14 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <Phone size={16} style={{ color: 'var(--accent-forest)', marginTop: 3 }} />
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Phone Desk</div>
                    <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ fontWeight: 600 }}>
                      {FIRM_IDENTITY.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <Mail size={16} style={{ color: 'var(--accent-forest)', marginTop: 3 }} />
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Support &amp; Compliance Emails</div>
                    <div>
                      Support: <a href={`mailto:${FIRM_IDENTITY.supportEmail}`} className="mono" style={{ fontWeight: 600 }}>{FIRM_IDENTITY.supportEmail}</a>
                    </div>
                    <div>
                      Compliance: <a href={`mailto:${FIRM_IDENTITY.complianceEmail}`} className="mono" style={{ fontWeight: 600 }}>{FIRM_IDENTITY.complianceEmail}</a>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <Clock size={16} style={{ color: 'var(--accent-forest)', marginTop: 3 }} />
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Business Hours</div>
                    {FIRM_IDENTITY.businessHours.map((h) => (
                      <div key={h} className="mono" style={{ fontSize: 13 }}>{h}</div>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <MapPin size={16} style={{ color: 'var(--accent-forest)', marginTop: 3 }} />
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Registered Office</div>
                    <div>{FIRM_IDENTITY.registeredAddress}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="ledger-card" style={{ padding: '16px 24px' }}>
              <div className="mono" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-forest)', marginBottom: 4 }}>
                Frequently Asked Questions
              </div>
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="accordion-item">
                    <button
                      type="button"
                      className="accordion-trigger"
                      style={{ fontSize: 14.5, padding: '14px 0' }}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={16} style={{ flexShrink: 0, transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                    </button>
                    {isOpen && <div className="accordion-body" style={{ fontSize: 13.5 }}>{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
