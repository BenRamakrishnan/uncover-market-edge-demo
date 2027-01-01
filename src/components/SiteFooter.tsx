import React from 'react';
import { MapPin, Mail, Phone, ExternalLink, ShieldCheck } from 'lucide-react';
import { FIRM_IDENTITY, SERVICES } from '../data/firmData';

interface Props {
  onNavigate: (path: string) => void;
}

export const SiteFooter: React.FC<Props> = ({ onNavigate }) => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div className="footer-seal">
                <img
                  src="./assets/logo-emblem.png"
                  alt="UncoverMarketEdge Research Logo"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.025em', color: 'var(--ink-primary)', lineHeight: 1.15 }}>
                  UncoverMarket<span style={{ color: 'var(--accent-brass)' }}>Edge</span> Research
                </div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--accent-forest)', marginTop: 3 }}>
                  SEBI Reg. No.: {FIRM_IDENTITY.sebiRegNo} · BSE {FIRM_IDENTITY.bseEnlistmentNo}
                </div>
              </div>
            </div>

            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-secondary)', margin: '0 0 14px', maxWidth: '40ch' }}>
              SEBI-registered Research Analyst practice delivering structured multi-asset market intelligence across Indian equities, derivatives, commodities, and HNI mandates.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 7 }}>
                <MapPin size={14} style={{ marginTop: 3, flexShrink: 0, color: 'var(--accent-forest)' }} />
                <span>{FIRM_IDENTITY.registeredAddress}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 7 }}>
                <Mail size={14} style={{ flexShrink: 0, color: 'var(--accent-forest)' }} />
                <a href={`mailto:${FIRM_IDENTITY.supportEmail}`} style={{ color: 'var(--ink-primary)', fontWeight: 500 }}>
                  {FIRM_IDENTITY.supportEmail}
                </a>
                <span style={{ opacity: 0.45 }}>·</span>
                <a href={`mailto:${FIRM_IDENTITY.complianceEmail}`} style={{ color: 'var(--ink-primary)', fontWeight: 500 }}>
                  {FIRM_IDENTITY.complianceEmail}
                </a>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 7 }}>
                <Phone size={14} style={{ flexShrink: 0, color: 'var(--accent-forest)' }} />
                <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>
                  {FIRM_IDENTITY.phoneDisplay}
                </a>
                <span style={{ color: 'var(--ink-muted)' }}>({FIRM_IDENTITY.businessHours[0]})</span>
              </div>
            </div>

            <div
              style={{
                marginTop: 14,
                padding: '8px 12px',
                borderRadius: 8,
                border: '1px solid var(--rule)',
                background: 'var(--bg-surface)',
                fontSize: 11.5,
                color: 'var(--ink-secondary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <ShieldCheck size={14} style={{ color: 'var(--accent-forest)', flexShrink: 0 }} />
              <span className="mono">
                {FIRM_IDENTITY.sebiEntityName} (Prop. {FIRM_IDENTITY.proprietorAndAnalyst}) · {FIRM_IDENTITY.baslStatus} · {FIRM_IDENTITY.nismStatus}
              </span>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Research Desks</div>
            {SERVICES.map((svc) => (
              <button
                key={svc.slug}
                type="button"
                className="footer-link"
                onClick={() => onNavigate(`/services/${svc.slug}`)}
              >
                {svc.shortTitle}
              </button>
            ))}
          </div>

          <div>
            <div className="footer-col-title">Company &amp; Onboarding</div>
            {[
              { label: 'About Us', path: '/about' },
              { label: 'Regular Pricing (SMS)', path: '/pricing/regular' },
              { label: 'Premium Executive Desk', path: '/pricing/premium' },
              { label: '1-on-1 Mentorship', path: '/mentorship' },
              { label: 'Official Bank & UPI Details', path: '/bank-details' },
              { label: 'Client Consent & KYC', path: '/consent' },
              { label: 'Contact & Consultation', path: '/contact' },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                className="footer-link"
                onClick={() => onNavigate(item.path)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div>
            <div className="footer-col-title">Legal &amp; Compliance</div>
            {[
              { label: 'Investor Charter & MITC', path: '/investor-charter' },
              { label: 'Complaint Board', path: '/complaint-board' },
              { label: 'Grievance Redressal', path: '/grievance' },
              { label: 'Disclosure & Conflicts', path: '/disclosure' },
              { label: 'Disclaimer', path: '/disclaimer' },
              { label: 'Privacy Policy', path: '/privacy-policy' },
              { label: 'Terms & Conditions', path: '/terms-conditions' },
              { label: 'Refund Policy', path: '/refund-policy' },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                className="footer-link"
                onClick={() => onNavigate(item.path)}
              >
                {item.label}
              </button>
            ))}

            <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--rule)', display: 'flex', flexDirection: 'column', gap: 5 }}>
              <a
                href="https://scores.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent-forest)', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                SEBI SCORES Portal <ExternalLink size={12} />
              </a>
              <a
                href="https://smartodr.in/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent-forest)', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                SMART ODR Portal <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 34,
            paddingTop: 20,
            borderTop: '1px solid var(--rule)',
            textAlign: 'center',
            fontSize: 11.5,
            color: 'var(--ink-muted)',
            lineHeight: 1.6,
          }}
        >
          <div style={{ maxWidth: '105ch', margin: '0 auto 6px' }}>
            SEBI Registration No.: <span className="mono">{FIRM_IDENTITY.sebiRegNo}</span> | BSE Enlistment No.: <span className="mono">{FIRM_IDENTITY.bseEnlistmentNo}</span> | Registered Name: {FIRM_IDENTITY.sebiEntityName} (Prop. {FIRM_IDENTITY.proprietorAndAnalyst}) | {FIRM_IDENTITY.disclaimers.topbar}
          </div>
          <div style={{ maxWidth: '105ch', margin: '0 auto' }}>
            {FIRM_IDENTITY.disclaimers.sidebar} · © 2026 {FIRM_IDENTITY.legalEntityName}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
