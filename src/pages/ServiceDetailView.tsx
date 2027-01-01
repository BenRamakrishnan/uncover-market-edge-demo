import React from 'react';
import { CheckCircle2, Phone, ShieldCheck, AlertTriangle } from 'lucide-react';
import { SERVICES, FIRM_IDENTITY } from '../data/firmData';
import { ServiceIcon } from '../components/ServiceIcon';

interface Props {
  slug: string;
  onNavigate: (path: string) => void;
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

const getSegmentPhoto = (slug: string) => {
  const photos: Record<string, { src: string; srcSet: string; alt: string }> = {
    'stock-cash': {
      src: './assets/images/svc-stock-cash.webp',
      srcSet: './assets/images/svc-stock-cash-800.webp 800w, ./assets/images/svc-stock-cash.webp 1280w',
      alt: 'National Stock Exchange building exterior in Bandra-Kurla Complex Mumbai',
    },
    futures: {
      src: './assets/images/svc-futures.webp',
      srcSet: './assets/images/svc-futures-800.webp 800w, ./assets/images/svc-futures.webp 1280w',
      alt: 'Multi-screen institutional derivatives desk displaying live index and equity futures',
    },
    options: {
      src: './assets/images/svc-options.webp',
      srcSet: './assets/images/svc-options-800.webp 800w, ./assets/images/svc-options.webp 1280w',
      alt: 'Structured research journal and setup plan for options Greeks and expiry strategies',
    },
    commodity: {
      src: './assets/images/svc-commodity.webp',
      srcSet: './assets/images/svc-commodity-800.webp 800w, ./assets/images/svc-commodity.webp 1280w',
      alt: 'Golden wheat grain harvest representing MCX and NCDEX commodity research',
    },
    bullions: {
      src: './assets/images/svc-bullions.webp',
      srcSet: './assets/images/svc-bullions-800.webp 800w, ./assets/images/svc-bullions.webp 1280w',
      alt: 'Stacked investment-grade gold bullion bars representing precious metals advisory',
    },
    'base-metals': {
      src: './assets/images/svc-base-metals.webp',
      srcSet: './assets/images/svc-base-metals-800.webp 800w, ./assets/images/svc-base-metals.webp 1280w',
      alt: 'Industrial metal smelting and refining facility representing base metals research',
    },
    energy: {
      src: './assets/images/svc-energy.webp',
      srcSet: './assets/images/svc-energy-800.webp 800w, ./assets/images/svc-energy.webp 1280w',
      alt: 'Refinery towers and energy storage facility for Crude Oil and Natural Gas research',
    },
    hni: {
      src: './assets/images/svc-hni.webp',
      srcSet: './assets/images/svc-hni-800.webp 800w, ./assets/images/svc-hni.webp 1280w',
      alt: 'Sunlit architectural boardroom for dedicated HNI wealth advisory consultations',
    },
  };
  return photos[slug] ?? photos['stock-cash'];
};

export const ServiceDetailView: React.FC<Props> = ({ slug, onNavigate, onSelectPlan }) => {
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
  const photo = getSegmentPhoto(service.slug);

  return (
    <section className="band" style={{ padding: '44px 0 72px' }}>
      <div className="container">
        <div className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 16 }}>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--accent-forest)' }}
          >
            Home
          </button>{' '}
          / Services / <span style={{ color: 'var(--ink-primary)' }}>{service.title}</span>
        </div>

        <div className="service-detail-layout">
          <div className="ledger-card" style={{ padding: '32px 30px' }}>
            <figure className="photo-frame photo-frame--wide" style={{ marginBottom: 24 }}>
              <img
                src={photo.src}
                srcSet={photo.srcSet}
                sizes="(max-width: 900px) 100vw, 62vw"
                width={1344}
                height={756}
                loading="eager"
                decoding="async"
                data-source="commissioned"
                data-subject={service.slug}
                alt={photo.alt}
              />
            </figure>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 6,
                    background: 'var(--bg-forest-soft)',
                    color: 'var(--accent-forest)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ServiceIcon name={service.iconName} size={23} />
                </span>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent-forest)' }}>
                    {service.categoryLabel}
                  </div>
                  <h1 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.4rem)', fontWeight: 700, letterSpacing: '-0.025em', margin: 0, lineHeight: 1.15 }}>
                    {service.title}
                  </h1>
                </div>
              </div>

              <span className={`badge ${service.riskLevel === 'High' ? 'badge--high' : 'badge--very-high'}`}>
                Risk Level: {service.riskLevel}
              </span>
            </div>

            <p style={{ marginTop: 18, fontSize: 16, lineHeight: 1.7, color: 'var(--ink-secondary)' }}>
              {service.summary}
            </p>

            <div
              style={{
                marginTop: 22,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: 12,
                padding: 16,
                background: 'var(--bg-paper)',
                border: '1px solid var(--rule)',
                borderRadius: 6,
              }}
            >
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Horizon</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginTop: 3 }}>{service.horizon}</div>
              </div>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Cadence</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginTop: 3 }}>{service.cadence}</div>
              </div>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Entry Tier</div>
                <div className="mono" style={{ fontWeight: 600, fontSize: 14, marginTop: 3, color: 'var(--accent-forest)' }}>
                  {service.startingPrice}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 28 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 14px' }}>
                This Service Typically Includes:
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
                {service.highlights.map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 9,
                      padding: '11px 14px',
                      border: '1px solid var(--rule)',
                      borderRadius: 6,
                      background: 'var(--bg-surface)',
                      fontSize: 14,
                      fontWeight: 500,
                    }}
                  >
                    <CheckCircle2 size={16} style={{ color: 'var(--accent-forest)', marginTop: 2, flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                marginTop: 26,
                padding: '14px 16px',
                background: 'var(--sem-very-high-bg)',
                border: '1px solid rgba(150, 38, 26, 0.25)',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                fontSize: 13.5,
                color: 'var(--sem-very-high)',
              }}
            >
              <AlertTriangle size={17} style={{ marginTop: 2, flexShrink: 0 }} />
              <span>{FIRM_IDENTITY.disclaimers.topbar}</span>
            </div>

            <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onSelectPlan(service.title, 'Regular')}
              >
                Enquire About This Service
              </button>
              <button type="button" className="btn btn--outline" onClick={() => onNavigate('/pricing')}>
                Compare Regular vs Premium Pricing
              </button>
            </div>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="ledger-card" style={{ padding: 22, background: 'var(--bg-forest-soft)', borderColor: 'rgba(13, 68, 51, 0.2)', color: 'var(--ink-primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <ShieldCheck size={18} style={{ color: 'var(--accent-forest)' }} />
                <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-forest)' }}>
                  SEBI Details
                </span>
              </div>
              <div style={{ display: 'grid', gap: 10, fontSize: 13.5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(13, 68, 51, 0.14)', paddingBottom: 8 }}>
                  <span style={{ color: 'var(--ink-secondary)' }}>Reg. No.</span>
                  <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(13, 68, 51, 0.14)', paddingBottom: 8 }}>
                  <span style={{ color: 'var(--ink-secondary)' }}>Type</span>
                  <strong>Research Analyst</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(13, 68, 51, 0.14)', paddingBottom: 8 }}>
                  <span style={{ color: 'var(--ink-secondary)' }}>BSE Enlistment</span>
                  <strong className="mono">{FIRM_IDENTITY.bseEnlistmentNo}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--ink-secondary)' }}>Membership</span>
                  <strong>{FIRM_IDENTITY.baslStatus}</strong>
                </div>
              </div>
              <p style={{ margin: '14px 0 0', fontSize: 11.5, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                {FIRM_IDENTITY.disclaimers.sidebar}
              </p>
            </div>

            <div className="ledger-card" style={{ padding: 20 }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 12 }}>
                All Eight Research Segments
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {SERVICES.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onNavigate(`/services/${item.slug}`)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '9px 11px',
                      borderRadius: 6,
                      border: '1px solid',
                      borderColor: item.slug === service.slug ? 'var(--accent-forest)' : 'transparent',
                      background: item.slug === service.slug ? 'var(--bg-forest-soft)' : 'transparent',
                      fontWeight: item.slug === service.slug ? 700 : 500,
                      fontSize: 13.5,
                      color: item.slug === service.slug ? 'var(--accent-forest)' : 'var(--ink-secondary)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span>{item.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="ledger-card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Need Assistance?</div>
              <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                Speak directly with our advisory desk during market hours.
              </p>
              <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 600, color: 'var(--accent-forest)', marginBottom: 14 }}>
                <Phone size={15} /> {FIRM_IDENTITY.phoneDisplay}
              </a>
              <button type="button" className="btn btn--outline btn--sm" style={{ width: '100%' }} onClick={() => onNavigate('/contact')}>
                Contact Desk
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
