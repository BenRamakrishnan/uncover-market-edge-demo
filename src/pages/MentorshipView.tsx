import React from 'react';
import { GraduationCap, CheckCircle2 } from 'lucide-react';
import { MENTORSHIP_HIGHLIGHTS, MENTORSHIP_MODULES } from '../data/firmData';

interface Props {
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

export const MentorshipView: React.FC<Props> = ({ onSelectPlan }) => {
  return (
    <>
      <section className="band band--white" style={{ padding: '52px 0' }}>
        <div className="container split-2">
          <div>
            <h1 className="hero-h1">
              One-on-One Market Mentorship Program
            </h1>
            <p className="section-lead" style={{ marginTop: 16 }}>
              Master the markets with personalised, one-on-one guidance from our research analysts. Build repeatable execution rules, disciplined position sizing, and structured market judgment.
            </p>
            <div style={{ marginTop: 24 }}>
              <button type="button" className="btn btn--primary" onClick={() => onSelectPlan('Mentorship Program', 'Premium')}>
                <GraduationCap size={17} /> Apply for Mentorship
              </button>
            </div>
          </div>

          <figure className="photo-frame photo-frame--feature">
            <img
              src="./assets/images/desk-hni-advisory.webp"
              srcSet="./assets/images/desk-hni-advisory-800.webp 800w, ./assets/images/desk-hni-advisory.webp 1344w"
              sizes="(max-width: 900px) 100vw, 48vw"
              width={1344}
              height={756}
              loading="eager"
              decoding="async"
              data-source="commissioned"
              data-subject="mentorship-advisory-room"
              alt="Sunlit private advisory conference room for personalised one-on-one market mentorship"
            />
          </figure>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <h2 className="section-heading">Four Pillars of Structured Training</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            {MENTORSHIP_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="ledger-card" style={{ padding: 24 }}>
                <CheckCircle2 size={20} style={{ color: 'var(--accent-forest)', marginBottom: 10 }} />
                <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <h2 className="section-heading">Four-Stage Analytical Syllabus</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
            {MENTORSHIP_MODULES.map((mod) => (
              <div key={mod.code} className="ledger-card" style={{ padding: 26, background: 'var(--bg-paper)' }}>
                <div className="mono" style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent-brass)' }}>
                  Stage {mod.code}
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 700, margin: '8px 0 10px' }}>{mod.title}</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  {mod.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
