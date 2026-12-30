import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, ChevronDown, Send } from 'lucide-react';
import { FIRM_IDENTITY, SERVICES, FAQS } from '../data/firmData';

interface Props {
  preselectedService?: string;
  preselectedTier?: 'Regular' | 'Premium';
}

export const ContactView: React.FC<Props> = ({ preselectedService = '', preselectedTier = 'Regular' }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceInterest, setServiceInterest] = useState(preselectedService);
  const [preferredPlan, setPreferredPlan] = useState<'Regular' | 'Premium'>(preselectedTier);
  const [message, setMessage] = useState('');
  const [ackRisk, setAckRisk] = useState(false);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (preselectedService) setServiceInterest(preselectedService);
    if (preselectedTier) setPreferredPlan(preselectedTier);
  }, [preselectedService, preselectedTier]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ackRisk) return;
    setSent(true);
  };

  return (
    <>
      <section className="band graph-canvas" style={{ padding: '48px 0 36px' }}>
        <div className="container">
          <span className="eyebrow">Consultation Desk</span>
          <h1 className="hero-h1" style={{ marginTop: 10 }}>
            Speak With Our <em>Advisory Team</em>
          </h1>
          <p style={{ marginTop: 12, color: 'var(--ink-secondary)', maxWidth: '60ch', fontSize: 16 }}>
            We typically respond within one business day. Reach out for segment guidance, subscription transitions, or institutional HNI onboarding.
          </p>
        </div>
      </section>

      <section className="band band--white">
        <div className="container split-2">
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
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h2 style={{ fontSize: 20, fontWeight: 600, margin: '0 0 4px' }}>Send Us a Message</h2>

                <div className="field-grid-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-fname">First Name *</label>
                    <input
                      id="c-fname"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Rahul"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-lname">Last Name *</label>
                    <input
                      id="c-lname"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Sharma"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field-grid-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-email">Email Address *</label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="rahul@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-phone">Phone Number *</label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      className="form-input"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="c-service">Service of Interest *</label>
                  <select
                    id="c-service"
                    required
                    className="form-input"
                    value={serviceInterest}
                    onChange={(e) => setServiceInterest(e.target.value)}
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
                </div>

                <div className="form-field">
                  <span className="form-label">Preferred Plan</span>
                  <div style={{ display: 'flex', gap: 18 }}>
                    {(['Regular', 'Premium'] as const).map((tier) => (
                      <label key={tier} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14, cursor: 'pointer' }}>
                        <input
                          type="radio"
                          name="preferredPlan"
                          checked={preferredPlan === tier}
                          onChange={() => setPreferredPlan(tier)}
                          style={{ accentColor: 'var(--bg-forest)' }}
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
                    required
                    className="form-input"
                    placeholder="Share your trading horizon, preferred market segment, or query…"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: 'var(--ink-secondary)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    required
                    checked={ackRisk}
                    onChange={(e) => setAckRisk(e.target.checked)}
                    style={{ marginTop: 3, accentColor: 'var(--bg-forest)' }}
                  />
                  <span>
                    I understand that investments in securities markets are subject to market risks and I have read all related documents carefully.
                  </span>
                </label>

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
