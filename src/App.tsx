import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomeView } from './components/HomeView';
import { AboutView } from './pages/AboutView';
import { ServiceDetailView } from './pages/ServiceDetailView';
import { PricingView } from './pages/PricingView';
import { MentorshipView } from './pages/MentorshipView';
import { BankDetailsView } from './pages/BankDetailsView';
import { ConsentView } from './pages/ConsentView';
import { ContactView } from './pages/ContactView';
import { ComplianceLegalView, type ComplianceSectionId } from './pages/ComplianceLegalView';
import { MARKET_EASE } from './components/MotionPrimitives';
import { FIRM_IDENTITY, SERVICES } from './data/firmData';

const getInitialHashPath = (): string => {
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : '/';
};

const COMPLIANCE_ROUTES: ComplianceSectionId[] = [
  'investor-charter',
  'complaint-board',
  'grievance',
  'disclosure',
  'disclaimer',
  'privacy-policy',
  'terms-conditions',
  'refund-policy',
];

const COMPLIANCE_TITLES: Record<ComplianceSectionId, string> = {
  'investor-charter': 'Investor Charter & MITC',
  'complaint-board': 'Complaint Board',
  grievance: 'Grievance Redressal',
  disclosure: 'Regulatory & Conflict Disclosures',
  disclaimer: 'Statutory Disclaimer',
  'privacy-policy': 'Privacy Policy',
  'terms-conditions': 'Terms & Conditions',
  'refund-policy': 'Refund Policy',
};

const getPageTitle = (path: string): string => {
  const suffix = FIRM_IDENTITY.brandName;
  if (path === '/' || path === '') {
    return `${suffix} — SEBI Registered Market Research & Advisory (${FIRM_IDENTITY.sebiRegNo})`;
  }
  if (path === '/about') return `About Us — ${suffix}`;
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '').split('/')[0];
    const svc = SERVICES.find((s) => s.slug === slug);
    return svc ? `${svc.title} — ${suffix}` : `Research Services — ${suffix}`;
  }
  if (path === '/pricing' || path === '/pricing/regular') return `Regular Subscription Plans — ${suffix}`;
  if (path === '/pricing/premium') return `Premium Subscription Plans — ${suffix}`;
  if (path === '/mentorship') return `1-on-1 Market Mentorship — ${suffix}`;
  if (path === '/bank-details') return `Official Bank & UPI Details — ${suffix}`;
  if (path === '/consent') return `Client Consent & KYC Form — ${suffix}`;
  if (path === '/contact') return `Contact Advisory Desk — ${suffix}`;
  const cleanKey = path.replace(/^\//, '') as ComplianceSectionId;
  if (COMPLIANCE_ROUTES.includes(cleanKey)) return `${COMPLIANCE_TITLES[cleanKey]} — ${suffix}`;
  if (path === '/compliance') return `SEBI Compliance & Disclosures — ${suffix}`;
  return `Page Not Found — ${suffix}`;
};

export const App: React.FC = () => {
  const [path, setPath] = useState<string>(getInitialHashPath);
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedTier, setSelectedTier] = useState<'Regular' | 'Premium'>('Regular');

  useEffect(() => {
    const onHashChange = () => {
      setPath(getInitialHashPath());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(path);
  }, [path]);

  const navigate = useCallback((nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    window.location.hash = `#${normalized}`;
    setPath(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectPlan = useCallback(
    (serviceName: string, tier: 'Regular' | 'Premium') => {
      setSelectedService(serviceName);
      setSelectedTier(tier);
      navigate('/contact');
    },
    [navigate]
  );

  const renderPage = () => {
    if (path === '/' || path === '') {
      return <HomeView onNavigate={navigate} onSelectPlan={handleSelectPlan} />;
    }
    if (path === '/about') {
      return <AboutView onNavigate={navigate} />;
    }
    if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '').split('/')[0];
      const match = SERVICES.find((s) => s.slug === slug);
      if (match) {
        return <ServiceDetailView slug={match.slug} onNavigate={navigate} onSelectPlan={handleSelectPlan} />;
      }
    }
    if (path === '/pricing' || path === '/pricing/regular') {
      return <PricingView initialTier="regular" onNavigate={navigate} onSelectPlan={handleSelectPlan} />;
    }
    if (path === '/pricing/premium') {
      return <PricingView initialTier="premium" onNavigate={navigate} onSelectPlan={handleSelectPlan} />;
    }
    if (path === '/mentorship') {
      return <MentorshipView onSelectPlan={handleSelectPlan} />;
    }
    if (path === '/bank-details') {
      return <BankDetailsView onNavigate={navigate} />;
    }
    if (path === '/consent') {
      return <ConsentView />;
    }
    if (path === '/contact') {
      return <ContactView preselectedService={selectedService} preselectedTier={selectedTier} />;
    }
    const cleanKey = path.replace(/^\//, '') as ComplianceSectionId;
    if (COMPLIANCE_ROUTES.includes(cleanKey)) {
      return <ComplianceLegalView activeTab={cleanKey} onNavigate={navigate} />;
    }
    if (path === '/compliance') {
      return <ComplianceLegalView activeTab="investor-charter" onNavigate={navigate} />;
    }
    return (
      <section className="band band--white" style={{ padding: '72px 0' }}>
        <div className="container" style={{ maxWidth: 720, textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-forest)', marginBottom: 10 }}>
            404 · Route Not Found
          </div>
          <h1 className="hero-h1" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.4rem)' }}>
            We could not find that page.
          </h1>
          <p className="section-lead" style={{ margin: '12px auto 24px' }}>
            The link <span className="mono">{path}</span> does not match an active section. Choose a destination below to continue.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
            <button type="button" className="btn btn--primary" onClick={() => navigate('/')}>
              Return Home
            </button>
            <button type="button" className="btn btn--outline" onClick={() => navigate('/pricing/regular')}>
              View Pricing
            </button>
            <button type="button" className="btn btn--outline" onClick={() => navigate('/investor-charter')}>
              Investor Charter
            </button>
            <button type="button" className="btn btn--outline" onClick={() => navigate('/terms-conditions')}>
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </section>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader currentPath={path} onNavigate={navigate} />
        <main id="main-content" tabIndex={-1} style={{ flex: 1, outline: 'none' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={path}
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.92 }}
              transition={{ duration: 0.2, ease: MARKET_EASE }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
        <SiteFooter onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
};

export default App;
