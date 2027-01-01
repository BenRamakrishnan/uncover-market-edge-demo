import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, ShieldCheck, Phone, Mail, AlertTriangle } from 'lucide-react';
import { FIRM_IDENTITY, SERVICES } from '../data/firmData';
import { ServiceIcon } from './ServiceIcon';
import { MARKET_EASE } from './MotionPrimitives';

interface Props {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const SiteHeader: React.FC<Props> = ({ currentPath, onNavigate }) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [complianceOpen, setComplianceOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
        setComplianceOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setComplianceOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const go = (path: string) => {
    setServicesOpen(false);
    setComplianceOpen(false);
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <div className="top-statutory-bar">
        <div className="container top-statutory-inner">
          <div className="top-statutory-warning">
            <AlertTriangle size={13} strokeWidth={2} style={{ color: 'var(--accent-brass)', flexShrink: 0 }} />
            <span>{FIRM_IDENTITY.disclaimers.topbar}</span>
          </div>
          <div className="top-statutory-meta">
            <span className="mono" style={{ fontSize: 11.5 }}>
              SEBI RA: {FIRM_IDENTITY.sebiRegNo} · BSE {FIRM_IDENTITY.bseEnlistmentNo}
            </span>
            <a href={`mailto:${FIRM_IDENTITY.supportEmail}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Mail size={13} style={{ flexShrink: 0 }} /> <span>{FIRM_IDENTITY.supportEmail}</span>
            </a>
            <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Phone size={13} style={{ flexShrink: 0 }} /> <span>{FIRM_IDENTITY.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header" ref={dropdownRef}>
        <div className="container header-inner">
          <button
            type="button"
            onClick={() => go('/')}
            className="brand-lockup"
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
            aria-label="UncoverMarketEdge Research Home"
          >
            <img
              src="./assets/logo-emblem.png"
              alt="UncoverMarketEdge Research Official Emblem"
              className="brand-emblem"
            />
            <span className="brand-wordmark">
              <span className="brand-title">
                {FIRM_IDENTITY.navbarBrandLead}
                <span>{FIRM_IDENTITY.navbarBrandAccent}</span>
              </span>
              <span className="brand-subtitle">
                SEBI RA · {FIRM_IDENTITY.sebiRegNo}
              </span>
            </span>
          </button>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            <div className="nav-item">
              <button
                type="button"
                onClick={() => {
                  setServicesOpen((o) => !o);
                  setComplianceOpen(false);
                }}
                className={`nav-link ${currentPath.startsWith('/services') ? 'nav-link--active' : ''}`}
                aria-expanded={servicesOpen}
              >
                Strategies &amp; Desks <ChevronDown size={14} />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: MARKET_EASE }}
                    className="nav-dropdown"
                    role="menu"
                  >
                    <div style={{ padding: '6px 10px 8px', borderBottom: '1px solid var(--rule)', marginBottom: 4 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)' }}>
                        Eight Market Segments
                      </div>
                    </div>
                    {SERVICES.map((svc) => (
                      <button
                        key={svc.slug}
                        type="button"
                        onClick={() => go(`/services/${svc.slug}`)}
                        className="nav-dropdown-item"
                        role="menuitem"
                      >
                        <span style={{ color: 'var(--accent-forest)', marginTop: 2 }}>
                          <ServiceIcon name={svc.iconName} size={17} />
                        </span>
                        <span>
                          <span style={{ display: 'block', fontSize: 13.5, fontWeight: 600, color: 'var(--ink-primary)' }}>
                            {svc.title}
                          </span>
                          <span style={{ display: 'block', fontSize: 11.5, color: 'var(--ink-muted)' }}>
                            {svc.categoryLabel} · Risk: {svc.riskLevel}
                          </span>
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => go('/pricing')}
              className={`nav-link ${currentPath.startsWith('/pricing') ? 'nav-link--active' : ''}`}
            >
              Pricing
            </button>

            <button
              type="button"
              onClick={() => go('/mentorship')}
              className={`nav-link ${currentPath === '/mentorship' ? 'nav-link--active' : ''}`}
            >
              Mentorship
            </button>

            <div className="nav-item">
              <button
                type="button"
                onClick={() => {
                  setComplianceOpen((o) => !o);
                  setServicesOpen(false);
                }}
                className={`nav-link ${
                  ['/compliance', '/complaint-board', '/investor-charter', '/grievance', '/disclosure', '/disclaimer', '/privacy-policy', '/terms-conditions', '/refund-policy'].includes(
                    currentPath
                  )
                    ? 'nav-link--active'
                    : ''
                }`}
                aria-expanded={complianceOpen}
              >
                Compliance <ChevronDown size={14} />
              </button>

              <AnimatePresence>
                {complianceOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: MARKET_EASE }}
                    className="nav-dropdown"
                    style={{ width: 280 }}
                    role="menu"
                  >
                    {[
                      { label: 'Investor Charter & MITC', path: '/investor-charter', sub: 'SEBI RA statutory charter & terms' },
                      { label: 'Complaint Board & Data', path: '/complaint-board', sub: 'Monthly & annual SEBI ledger' },
                      { label: 'Grievance Redressal', path: '/grievance', sub: '4-Step escalation + SCORES / ODR' },
                      { label: 'Disclosures & Disclaimers', path: '/disclosure', sub: 'RA conflicts & standard warnings' },
                      { label: 'Official Bank & UPI Details', path: '/bank-details', sub: 'IndusInd Bank Current Account' },
                      { label: 'Client Consent & KYC', path: '/consent', sub: 'Digital onboarding agreement' },
                    ].map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => go(item.path)}
                        className="nav-dropdown-item"
                        role="menuitem"
                      >
                        <ShieldCheck size={16} style={{ color: 'var(--accent-forest)', marginTop: 2, flexShrink: 0 }} />
                        <span>
                          <span style={{ display: 'block', fontSize: 13.5, fontWeight: 600, color: 'var(--ink-primary)' }}>
                            {item.label}
                          </span>
                          <span style={{ display: 'block', fontSize: 11.5, color: 'var(--ink-muted)' }}>
                            {item.sub}
                          </span>
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => go('/bank-details')}
              className={`nav-link ${currentPath === '/bank-details' ? 'nav-link--active' : ''}`}
            >
              Bank Details
            </button>

            <button
              type="button"
              onClick={() => go('/about')}
              className={`nav-link ${currentPath === '/about' ? 'nav-link--active' : ''}`}
            >
              About Us
            </button>
          </nav>

          <div className="header-actions">
            <button type="button" onClick={() => go('/consent')} className="btn btn--outline btn--sm">
              Client KYC
            </button>
            <button type="button" onClick={() => go('/contact')} className="btn btn--primary btn--sm">
              Consult Desk
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((m) => !m)}
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: MARKET_EASE }}
              className="mobile-drawer"
              role="dialog"
              aria-label="Mobile Navigation"
            >
              <button type="button" className="mobile-drawer-link" onClick={() => go('/')}>
                Overview
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/about')}>
                About Us
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/services/stock-cash')}>
                Strategies &amp; All 8 Segments
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/pricing')}>
                Pricing Plans (Regular &amp; Premium)
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/mentorship')}>
                1-on-1 Mentorship Program
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/bank-details')}>
                Official Bank &amp; UPI Details
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/consent')}>
                Client Consent &amp; KYC Form
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/investor-charter')}>
                Investor Charter, Complaint Board &amp; Legal
              </button>
              <div style={{ marginTop: 12, display: 'flex', gap: 10 }}>
                <button type="button" className="btn btn--primary" style={{ width: '100%' }} onClick={() => go('/contact')}>
                  Book Consultation
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
