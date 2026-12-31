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
      return <ServiceDetailView slug={slug} onNavigate={navigate} onSelectPlan={handleSelectPlan} />;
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
    return <HomeView onNavigate={navigate} onSelectPlan={handleSelectPlan} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <SiteHeader currentPath={path} onNavigate={navigate} />
        <main style={{ flex: 1 }}>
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
