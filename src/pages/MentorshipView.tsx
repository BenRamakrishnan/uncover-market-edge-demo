import React from 'react';
import { ArrowRight, GraduationCap, CheckCircle2 } from 'lucide-react';
import { MENTORSHIP_HIGHLIGHTS, MENTORSHIP_MODULES } from '../data/firmData';

interface Props {
  onSelectPlan: (serviceName: string, tier: 'Regular' | 'Premium') => void;
}

export const MentorshipView: React.FC<Props> = ({ onSelectPlan }) => {
  return (
    <>
      <section className="band graph-canvas" style={{ padding: '52px 0' }}>
        <div className="container">
          <span className="eyebrow">Premium Offering</span>
          <h1 className="hero-h1" style={{ marginTop: 12 }}>
            One-on-One <em>Mentorship Program</em>
          </h1>
          <p style={{ marginTop: 16, fontSize: 17, color: 'var(--ink-secondary)', maxWidth: '60ch', lineHeight: 1.65 }}>
            Master the markets with personalised, one-on-one guidance from our experienced analysts. Build repeatable execution rules, disciplined risk sizing, and structural edge.
          </p>
          <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button type="button" className="btn btn--primary" onClick={() => onSelectPlan('Mentorship Program', 'Premium')}>
              <GraduationCap size={17} /> Apply for Mentorship <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <span className="eyebrow">Why Choose Our Mentorship</span>
            <h2 className="section-heading">Four Pillars of Structured Training</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            {MENTORSHIP_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="ledger-card" style={{ padding: 24 }}>
                <CheckCircle2 size={20} style={{ color: 'var(--accent-forest)', marginBottom: 10 }} />
                <h3 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 8px' }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <span className="eyebrow">Program Curriculum</span>
            <h2 className="section-heading">Four-Stage Analytical Syllabus</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
            {MENTORSHIP_MODULES.map((mod) => (
              <div key={mod.code} className="ledger-card" style={{ padding: 26 }}>
                <div className="mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-brass)' }}>
                  MODULE {mod.code}
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 600, margin: '8px 0 10px' }}>{mod.title}</h3>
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
