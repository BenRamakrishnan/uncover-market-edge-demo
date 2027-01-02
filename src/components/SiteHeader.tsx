import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, Phone, Mail, AlertTriangle } from 'lucide-react';
import { FIRM_IDENTITY, SERVICES } from '../data/firmData';
import { ServiceIcon } from './ServiceIcon';
import { MARKET_EASE } from './MotionPrimitives';

interface Props {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const COMPLIANCE_LINKS = [
  { label: 'Investor Charter & MITC', path: '/investor-charter' },
  { label: 'Complaint Board', path: '/complaint-board' },
  { label: 'Grievance Redressal', path: '/grievance' },
  { label: 'Disclosure & Conflicts', path: '/disclosure' },
  { label: 'Disclaimer', path: '/disclaimer' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-conditions' },
  { label: 'Refund Policy', path: '/refund-policy' },
];

export const SiteHeader: React.FC<Props> = ({ currentPath, onNavigate }) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileComplianceOpen, setMobileComplianceOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);
  const mobileFirstLinkRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setPricingOpen(false);
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => mobileFirstLinkRef.current?.focus(), 60);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
        setPricingOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const wasMobileOpen = mobileOpen;
        setServicesOpen(false);
        setPricingOpen(false);
        setMobileOpen(false);
        if (wasMobileOpen) mobileBtnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [mobileOpen]);

  const handleHeaderBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setServicesOpen(false);
      setPricingOpen(false);
    }
  };

  const go = (path: string) => {
    setServicesOpen(false);
    setPricingOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileComplianceOpen(false);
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

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="mobile-drawer-backdrop"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      <header className="site-header" ref={dropdownRef} onBlur={handleHeaderBlur}>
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
            <button
              type="button"
              onClick={() => go('/')}
              className={`nav-link ${currentPath === '/' ? 'nav-link--active' : ''}`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => go('/about')}
              className={`nav-link ${currentPath === '/about' ? 'nav-link--active' : ''}`}
            >
              About Us
            </button>

            <div className="nav-item">
              <button
                type="button"
                onClick={() => {
                  setServicesOpen((o) => !o);
                  setPricingOpen(false);
                }}
                className={`nav-link ${currentPath.startsWith('/services') ? 'nav-link--active' : ''}`}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
              >
                Services <ChevronDown size={14} />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: MARKET_EASE }}
                    className="nav-dropdown nav-dropdown--services"
                    role="menu"
                  >
                    <div style={{ padding: '4px 10px 8px', borderBottom: '1px solid var(--rule)', marginBottom: 6 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)' }}>
                        Eight Covered Market Segments
                      </div>
                    </div>
                    <div className="nav-dropdown-grid">
                      {SERVICES.map((svc) => (
                        <button
                          key={svc.slug}
                          type="button"
                          onClick={() => go(`/services/${svc.slug}`)}
                          className="nav-dropdown-item"
                          role="menuitem"
                        >
                          <span style={{ color: 'var(--accent-forest)', marginTop: 2, flexShrink: 0 }}>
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
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="nav-item">
              <button
                type="button"
                onClick={() => {
                  setPricingOpen((o) => !o);
                  setServicesOpen(false);
                }}
                className={`nav-link ${currentPath.startsWith('/pricing') ? 'nav-link--active' : ''}`}
                aria-expanded={pricingOpen}
                aria-haspopup="menu"
              >
                Pricing <ChevronDown size={14} />
              </button>

              <AnimatePresence>
                {pricingOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: MARKET_EASE }}
                    className="nav-dropdown"
                    style={{ width: 250 }}
                    role="menu"
                  >
                    <button type="button" onClick={() => go('/pricing/regular')} className="nav-dropdown-item" role="menuitem">
                      <span>
                        <span style={{ display: 'block', fontSize: 13.5, fontWeight: 600, color: 'var(--ink-primary)' }}>
                          Regular Plans
                        </span>
                        <span style={{ display: 'block', fontSize: 11.5, color: 'var(--ink-muted)' }}>
                          SMS research delivery (Monthly–Half Yearly)
                        </span>
                      </span>
                    </button>
                    <button type="button" onClick={() => go('/pricing/premium')} className="nav-dropdown-item" role="menuitem">
                      <span>
                        <span style={{ display: 'block', fontSize: 13.5, fontWeight: 600, color: 'var(--ink-primary)' }}>
                          Premium Plans
                        </span>
                        <span style={{ display: 'block', fontSize: 11.5, color: 'var(--ink-muted)' }}>
                          Direct Chat &amp; Voice with Executive
                        </span>
                      </span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => go('/mentorship')}
              className={`nav-link ${currentPath === '/mentorship' ? 'nav-link--active' : ''}`}
            >
              Mentorship Program
            </button>

            <button
              type="button"
              onClick={() => go('/bank-details')}
              className={`nav-link ${currentPath === '/bank-details' ? 'nav-link--active' : ''}`}
            >
              Bank Details
            </button>
          </nav>

          <div className="header-actions">
            <button type="button" onClick={() => go('/consent')} className="btn btn--outline btn--sm">
              Consent KYC
            </button>
            <button type="button" onClick={() => go('/contact')} className="btn btn--primary btn--sm">
              Contact Us
            </button>
            <button
              ref={mobileBtnRef}
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((m) => !m)}
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: MARKET_EASE }}
              className="mobile-drawer"
              role="dialog"
              aria-label="Mobile Navigation"
            >
              <button ref={mobileFirstLinkRef} type="button" className="mobile-drawer-link" onClick={() => go('/')}>
                Home
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/about')}>
                About Us
              </button>

              <button
                type="button"
                className="mobile-drawer-link"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((o) => !o)}
              >
                <span>Services (8 Segments)</span>
                <ChevronDown
                  size={16}
                  style={{
                    transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 160ms ease',
                  }}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mobile-drawer-sublist">
                  {SERVICES.map((svc) => (
                    <button
                      key={svc.slug}
                      type="button"
                      className="mobile-drawer-sublink"
                      onClick={() => go(`/services/${svc.slug}`)}
                    >
                      <span style={{ color: 'var(--accent-forest)', display: 'inline-flex', flexShrink: 0 }}>
                        <ServiceIcon name={svc.iconName} size={15} />
                      </span>
                      <span>{svc.title}</span>
                    </button>
                  ))}
                </div>
              )}

              <button type="button" className="mobile-drawer-link" onClick={() => go('/pricing/regular')}>
                Regular Pricing (SMS)
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/pricing/premium')}>
                Premium Pricing
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/mentorship')}>
                Mentorship Program
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/bank-details')}>
                Bank Details
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => go('/consent')}>
                Consent KYC Form
              </button>

              <button
                type="button"
                className="mobile-drawer-link"
                aria-expanded={mobileComplianceOpen}
                onClick={() => setMobileComplianceOpen((o) => !o)}
              >
                <span>SEBI Compliance &amp; Legal</span>
                <ChevronDown
                  size={16}
                  style={{
                    transform: mobileComplianceOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 160ms ease',
                  }}
                />
              </button>
              {mobileComplianceOpen && (
                <div className="mobile-drawer-sublist">
                  {COMPLIANCE_LINKS.map((item) => (
                    <button
                      key={item.path}
                      type="button"
                      className="mobile-drawer-sublink"
                      onClick={() => go(item.path)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}

              <div style={{ marginTop: 12 }}>
                <button type="button" className="btn btn--primary" style={{ width: '100%' }} onClick={() => go('/contact')}>
                  Contact Us
                </button>
              </div>

              <div className="mobile-drawer-contact">
                <a href={`mailto:${FIRM_IDENTITY.supportEmail}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 36 }}>
                  <Mail size={14} style={{ color: 'var(--accent-forest)' }} />
                  <span>{FIRM_IDENTITY.supportEmail}</span>
                </a>
                <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 36, fontWeight: 600 }}>
                  <Phone size={14} style={{ color: 'var(--accent-forest)' }} />
                  <span>{FIRM_IDENTITY.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
