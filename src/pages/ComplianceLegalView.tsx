import React from 'react';
import { ExternalLink, ShieldCheck, AlertTriangle } from 'lucide-react';
import { FIRM_IDENTITY, ESCALATION_MATRIX, COMPLAINT_BOARD_TEMPLATE } from '../data/firmData';

export type ComplianceSectionId =
  | 'investor-charter'
  | 'complaint-board'
  | 'grievance'
  | 'disclosure'
  | 'disclaimer'
  | 'privacy-policy'
  | 'terms-conditions'
  | 'refund-policy';

interface Props {
  activeTab: ComplianceSectionId;
  onNavigate: (path: string) => void;
}

const TABS: { id: ComplianceSectionId; label: string }[] = [
  { id: 'investor-charter', label: 'Investor Charter & MITC' },
  { id: 'complaint-board', label: 'Complaint Board' },
  { id: 'grievance', label: 'Grievance Redressal' },
  { id: 'disclosure', label: 'Disclosures' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'terms-conditions', label: 'Terms & Conditions' },
  { id: 'refund-policy', label: 'Refund Policy' },
];

export const ComplianceLegalView: React.FC<Props> = ({ activeTab, onNavigate }) => {
  return (
    <>
      <section className="band" style={{ padding: '44px 0 32px' }}>
        <div className="container">
          <h1 className="hero-h1">
            SEBI Compliance &amp; Disclosures
          </h1>
          <p className="section-lead">
            Complete statutory governance for {FIRM_IDENTITY.brandName} ({FIRM_IDENTITY.sebiEntityName} · SEBI Reg. No. <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong> · BSE Enlistment <strong className="mono">{FIRM_IDENTITY.bseEnlistmentNo}</strong>).
          </p>

          <div className="filter-pills" style={{ marginTop: 20 }}>
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onNavigate(`/${t.id}`)}
                className={`filter-pill ${activeTab === t.id ? 'filter-pill--active' : ''}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          {activeTab === 'investor-charter' && (
            <div style={{ display: 'grid', gap: 24 }}>
              <div className="ledger-card" style={{ padding: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <ShieldCheck size={18} style={{ color: 'var(--accent-forest)' }} />
                  <span className="mono" style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.09em', color: 'var(--accent-forest)' }}>
                    SEBI Research Analyst Investor Charter (Standard Format)
                  </span>
                </div>
                <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 14px' }}>
                  Vision, Mission &amp; Investor Responsibilities
                </h2>
                <div style={{ display: 'grid', gap: 14, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                  <p style={{ margin: 0 }}>
                    <strong>Vision &amp; Mission:</strong> Empower investors with research-backed insights, transparency, and regulatory safety so every market participant can act with informed judgment.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Business Transacted by the Research Analyst:</strong> Publishing unbiased research reports grounded in documented methodology; maintaining independence from issuers; disclosing material conflicts of interest; adhering to SEBI advertising codes; and updating mandatory complaint redressal tables by the 7th of each succeeding month.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Do&apos;s for Investors:</strong> Always deal exclusively with SEBI-registered Research Analysts ({FIRM_IDENTITY.sebiRegNo}); verify credentials on the official SEBI / BSE RAASB portal (BSE Enlistment {FIRM_IDENTITY.bseEnlistmentNo}); remit fees strictly through verified Company banking channels; and read all disclaimers carefully.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Don&apos;ts for Investors:</strong> Never share demat/trading credentials or OTPs; never fall for guaranteed or assured-return schemes; and never remit fees to personal savings accounts or personal UPI handles.
                  </p>
                </div>
              </div>

              <div className="ledger-card" style={{ padding: 28, background: 'var(--bg-paper)' }}>
                <div className="mono" style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.09em', color: 'var(--accent-brass)', marginBottom: 8 }}>
                  Most Important Terms &amp; Conditions (MITC)
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 600, margin: '0 0 12px' }}>Key Terms Governing Subscription Services</h3>
                <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  <li>All research recommendations are non-discretionary analytical views and carry no assurance or guarantee of returns.</li>
                  <li>Client KYC and digital Consent Form execution are mandatory prior to activation of research delivery.</li>
                  <li>All subscription fees are payable strictly into the Company Current Account ({BANK_DETAILS_INLINE}) or Company UPI ID; cash payments are prohibited.</li>
                  <li>Disputes or grievances may be escalated via the 4-tier matrix to Compliance ({FIRM_IDENTITY.complianceEmail}), SEBI SCORES, and SMART ODR.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'complaint-board' && (
            <div style={{ display: 'grid', gap: 24 }}>
              <div className="ledger-card" style={{ padding: 24, background: 'var(--accent-brass-soft)', borderColor: 'rgba(156,116,32,0.35)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: 'var(--accent-brass-deep)' }}>
                  <AlertTriangle size={16} /> Statutory Monthly Disclosure Template (SEBI RA Format)
                </div>
                <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--accent-brass-note)' }}>
                  Per SEBI guidelines, Research Analysts publish updated monthly investor complaint metrics latest by the 7th of each succeeding month. Baseline zero-state template shown below for live RA verification before deployment.
                </p>
              </div>

              <div>
                <div className="data-table-wrap complaint-table-desktop">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Sr.</th>
                        <th>Received From</th>
                        <th>Pending Last Month</th>
                        <th>Received</th>
                        <th>Resolved*</th>
                        <th>Total Pending#</th>
                        <th>Pending &gt; 3 Months</th>
                        <th>Avg Resolution (Days)^</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPLAINT_BOARD_TEMPLATE.map((row, idx) => (
                        <tr key={row.source}>
                          <td className="mono">{idx + 1}</td>
                          <td style={{ fontWeight: 500 }}>{row.source}</td>
                          <td className="mono">{row.pendingPrev}</td>
                          <td className="mono">{row.received}</td>
                          <td className="mono">{row.resolved}</td>
                          <td className="mono">{row.totalPending}</td>
                          <td className="mono">{row.pendingOver3M}</td>
                          <td className="mono">{row.avgDays}</td>
                        </tr>
                      ))}
                      <tr style={{ background: 'var(--bg-paper)', fontWeight: 600 }}>
                        <td />
                        <td>Grand Total</td>
                        <td className="mono">0</td>
                        <td className="mono">0</td>
                        <td className="mono">0</td>
                        <td className="mono">0</td>
                        <td className="mono">0</td>
                        <td className="mono">0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="complaint-cards-mobile" aria-label="Monthly Complaint Summary Cards">
                  {COMPLAINT_BOARD_TEMPLATE.map((row, idx) => (
                    <div key={row.source} className="complaint-mobile-card">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink-primary)' }}>{row.source}</div>
                        <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>#{idx + 1}</span>
                      </div>
                      <div className="complaint-mobile-metrics">
                        <div>
                          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Pending Last Month</div>
                          <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{row.pendingPrev}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Received</div>
                          <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{row.received}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Resolved*</div>
                          <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{row.resolved}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Total Pending#</div>
                          <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{row.totalPending}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Pending &gt; 3 Months</div>
                          <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{row.pendingOver3M}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Avg Resolution (Days)^</div>
                          <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{row.avgDays}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="complaint-mobile-card complaint-mobile-card--total">
                    <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink-primary)' }}>Grand Total</div>
                    <div className="complaint-mobile-metrics">
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Pending Last Month</div>
                        <div className="mono" style={{ fontSize: 14, fontWeight: 700 }}>0</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Received</div>
                        <div className="mono" style={{ fontSize: 14, fontWeight: 700 }}>0</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Resolved*</div>
                        <div className="mono" style={{ fontSize: 14, fontWeight: 700 }}>0</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Total Pending#</div>
                        <div className="mono" style={{ fontSize: 14, fontWeight: 700 }}>0</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Pending &gt; 3 Months</div>
                        <div className="mono" style={{ fontSize: 14, fontWeight: 700 }}>0</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Avg Resolution (Days)^</div>
                        <div className="mono" style={{ fontSize: 14, fontWeight: 700 }}>0</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="complaint-footnotes">
                  <div><strong>*</strong> Includes complaints of previous months resolved in the current month.</div>
                  <div><strong>#</strong> Includes total complaints pending as on the last day of the month.</div>
                  <div><strong>^</strong> Average resolution time is the total time taken to resolve each complaint (in days) during the current month.</div>
                </div>
              </div>

              <div className="ledger-card" style={{ padding: 24 }}>
                <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 10px' }}>Register a New Complaint</h2>
                <p style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--ink-secondary)' }}>
                  To register a complaint, email <a href={`mailto:${FIRM_IDENTITY.supportEmail}`} className="mono" style={{ fontWeight: 600, color: 'var(--accent-forest)' }}>{FIRM_IDENTITY.supportEmail}</a> or call <a href={FIRM_IDENTITY.phoneHref} className="mono" style={{ fontWeight: 600, color: 'var(--accent-forest)' }}>{FIRM_IDENTITY.phoneDisplay}</a> with your Client ID and issue details. Our team issues a ticket within 24–48 business hours.
                </p>
                <button type="button" className="btn btn--outline btn--sm" onClick={() => onNavigate('/grievance')}>
                  View Full 4-Step Grievance Redressal Process
                </button>
              </div>
            </div>
          )}

          {activeTab === 'grievance' && (
            <div style={{ display: 'grid', gap: 16 }}>
              {ESCALATION_MATRIX.map((step) => (
                <div key={step.step} className="ledger-card" style={{ padding: 24 }}>
                  <div className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-forest)' }}>
                    {step.step}
                  </div>
                  <h2 style={{ fontSize: 19, fontWeight: 600, margin: '6px 0 8px' }}>{step.role}</h2>
                  <p style={{ margin: '0 0 10px', fontSize: 14.5, color: 'var(--ink-secondary)' }}>{step.detail}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingTop: 10, borderTop: '1px solid var(--rule)' }}>
                    <span className="mono" style={{ fontSize: 13, fontWeight: 600 }}>{step.contact}</span>
                    <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{step.sla}</span>
                  </div>
                  {step.externalUrl && (
                    <a
                      href={step.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline btn--sm"
                      style={{ marginTop: 14 }}
                    >
                      Open Official Portal <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'disclosure' && (
            <div className="ledger-card" style={{ padding: 30, display: 'grid', gap: 18 }}>
              <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>Regulatory &amp; Conflict Disclosures</h2>
              <div>
                <h3 style={{ fontSize: 16.5, margin: '0 0 6px' }}>1. Regulatory Status</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                  {FIRM_IDENTITY.brandName} ({FIRM_IDENTITY.sebiEntityName}, Prop. {FIRM_IDENTITY.proprietorAndAnalyst}) is a SEBI-registered Research Analyst holding Registration No. <strong className="mono">{FIRM_IDENTITY.sebiRegNo}</strong> and BSE Enlistment No. <strong className="mono">{FIRM_IDENTITY.bseEnlistmentNo}</strong>, operating in compliance with SEBI (Research Analysts) Regulations, 2014. The brand portal operates under {FIRM_IDENTITY.legalEntityName}, while statutory research registration and banking remain under the registered entity {FIRM_IDENTITY.sebiEntityName}.
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: 16.5, margin: '0 0 6px' }}>2. Analyst Financial Holdings</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                  The Research Analyst or associates may or may not hold personal financial positions in recommended securities; any material conflict or ownership exceeding regulatory thresholds is disclosed explicitly alongside each report or call.
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: 16.5, margin: '0 0 6px' }}>3. Independence &amp; Remuneration</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                  UncoverMarketEdge Research receives zero compensation, brokerage commission, or promotional fees from any subject company covered in its research. Primary revenue derives solely from transparent client research subscriptions.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'disclaimer' && (
            <div className="ledger-card" style={{ padding: 30, display: 'grid', gap: 16 }}>
              <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>Statutory SEBI Disclaimer</h2>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                {FIRM_IDENTITY.disclaimers.topbar} {FIRM_IDENTITY.disclaimers.sidebar}
              </p>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                {FIRM_IDENTITY.disclaimers.illustration} All content published on this website or in educational sessions is strictly for research and informational purposes under SEBI (Research Analysts) Regulations, 2014.
              </p>
            </div>
          )}

          {activeTab === 'privacy-policy' && (
            <div className="ledger-card" style={{ padding: 30, display: 'grid', gap: 14 }}>
              <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>Privacy Policy</h2>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                {FIRM_IDENTITY.legalEntityName} respects client confidentiality. Personal identification, PAN, and contact details collected during KYC onboarding or subscription inquiries will never be sold or rented to third parties without explicit consent and are used solely to deliver subscribed research services and statutory compliance reporting.
              </p>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                By submitting a consultation or consent request, clients authorize contact via telephone, SMS, WhatsApp, or email regarding their requested research services in accordance with regulatory norms.
              </p>
            </div>
          )}

          {activeTab === 'terms-conditions' && (
            <div className="ledger-card" style={{ padding: 30, display: 'grid', gap: 14 }}>
              <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>Terms &amp; Conditions</h2>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                Access to research services of {FIRM_IDENTITY.brandName} ({FIRM_IDENTITY.sebiEntityName}) is governed by applicable Indian law and SEBI (Research Analysts) Regulations, 2014. While reasonable care is exercised in preparing research intelligence, market conditions fluctuate rapidly and no warranty of timeliness or profit is implied.
              </p>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                NRIs and foreign nationals must independently verify jurisdictional eligibility prior to subscribing. All disputes are subject to jurisdiction in Delhi, India, and applicable SEBI ODR mechanisms.
              </p>
            </div>
          )}

          {activeTab === 'refund-policy' && (
            <div className="ledger-card" style={{ padding: 30, display: 'grid', gap: 14 }}>
              <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>Refund &amp; Cancellation Policy</h2>
              <div style={{ padding: 16, background: 'var(--sem-very-high-bg)', border: '1px solid rgba(154,41,28,0.25)', borderRadius: 4, color: 'var(--sem-very-high)', fontWeight: 600, fontSize: 14.5 }}>
                All sales are final. There will be NO refunds or cancellations once a subscription is activated.
              </div>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                Prospective clients are encouraged to review all plan parameters, segment risk ratings, and Terms &amp; Conditions carefully prior to subscribing. The sole exception is an accidental duplicate payment for the same subscription invoice, which is refunded via the original banking channel within 7 to 10 working days after verification at <span className="mono">{FIRM_IDENTITY.supportEmail}</span>.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

const BANK_DETAILS_INLINE = 'IndusInd Bank Current Account 259650174842 · IFSC INDB0000145';
