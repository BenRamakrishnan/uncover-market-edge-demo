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
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
              <div className="footer-seal">
                <img
                  src="./assets/logo-emblem.png"
                  alt="UncoverMarketEdge Research Logo"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.025em', color: '#FFFFFF', lineHeight: 1.15 }}>
                  UncoverMarket<span style={{ color: 'var(--accent-brass-bright)' }}>Edge</span> Research
                </div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--accent-brass-bright)', marginTop: 4 }}>
                  SEBI Reg. No.: {FIRM_IDENTITY.sebiRegNo} · BSE {FIRM_IDENTITY.bseEnlistmentNo}
                </div>
              </div>
            </div>

            <p style={{ fontSize: 13.5, lineHeight: 1.65, color: 'var(--ink-on-dark-muted)', margin: '0 0 18px', maxWidth: '42ch' }}>
              A SEBI-registered Research Analyst practice providing structured market intelligence and subscription research across equity, derivatives, commodity, and private HNI portfolios.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, color: 'var(--ink-on-dark-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <MapPin size={15} style={{ marginTop: 3, flexShrink: 0, color: 'var(--accent-brass-bright)' }} />
                <span>{FIRM_IDENTITY.registeredAddress}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                <Mail size={15} style={{ flexShrink: 0, color: 'var(--accent-brass-bright)' }} />
                <a href={`mailto:${FIRM_IDENTITY.supportEmail}`} style={{ color: '#FFFFFF' }}>
                  {FIRM_IDENTITY.supportEmail}
                </a>
                <span style={{ opacity: 0.5 }}>·</span>
                <a href={`mailto:${FIRM_IDENTITY.complianceEmail}`} style={{ color: '#FFFFFF' }}>
                  {FIRM_IDENTITY.complianceEmail}
                </a>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                <Phone size={15} style={{ flexShrink: 0, color: 'var(--accent-brass-bright)' }} />
                <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ color: '#FFFFFF' }}>
                  {FIRM_IDENTITY.phoneDisplay}
                </a>
                <span style={{ opacity: 0.6 }}>({FIRM_IDENTITY.businessHours[0]})</span>
              </div>
            </div>

            <div
              style={{
                marginTop: 18,
                padding: '10px 14px',
                borderRadius: 4,
                border: '1px solid var(--rule-on-dark)',
                background: 'rgba(255,255,255,0.04)',
                fontSize: 11.5,
                color: 'var(--ink-on-dark-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <ShieldCheck size={15} style={{ color: 'var(--accent-brass-bright)', flexShrink: 0 }} />
              <span className="mono">
                {FIRM_IDENTITY.sebiEntityName} (Prop. {FIRM_IDENTITY.proprietorAndAnalyst}) · {FIRM_IDENTITY.baslStatus} · {FIRM_IDENTITY.nismStatus}
              </span>
            </div>
          </div>

          <div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-brass-bright)', marginBottom: 14 }}>
              Research Desks
            </div>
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
            <div className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-brass-bright)', marginBottom: 14 }}>
              Practice &amp; Onboarding
            </div>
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
            <div className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-brass-bright)', marginBottom: 14 }}>
              Regulatory &amp; Legal
            </div>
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

            <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--rule-on-dark)', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <a
                href="https://scores.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 12.5, color: '#F2DFAC', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                SEBI SCORES Portal <ExternalLink size={12} />
              </a>
              <a
                href="https://smartodr.in/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 12.5, color: '#F2DFAC', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                SMART ODR Portal <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 42,
            paddingTop: 22,
            borderTop: '1px solid var(--rule-on-dark)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 16,
            fontSize: 12,
            color: 'var(--ink-on-dark-muted)',
          }}
        >
          <div>
            © 2026 {FIRM_IDENTITY.legalEntityName} · SEBI Research Analyst {FIRM_IDENTITY.sebiRegNo} ({FIRM_IDENTITY.sebiEntityName}). All rights reserved.
          </div>
          <div style={{ maxWidth: '64ch', lineHeight: 1.5 }}>
            {FIRM_IDENTITY.disclaimers.sidebar}
          </div>
        </div>
      </div>
    </footer>
  );
};
