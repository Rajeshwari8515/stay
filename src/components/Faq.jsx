import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      question: 'What is Twite Stay and who is it built for?',
      answer: 'Twite Stay is an AI-powered, all-in-one accommodation and property management platform. It is engineered specifically to modernize PGs, Hostels, Hotels, Co-Living Spaces, Student Accommodations, Rental Properties, and in-house cafes/restaurants. It consolidates admissions, rent collection, geo-attendance, analytics, and complaints in one centralized hub.'
    },
    {
      question: 'How long does the setup and migration process take?',
      answer: 'Setup is remarkably fast. Typically, our migration specialists import your current tenant Excel sheets, configure room allocations, and sync payment UPI gateways within 24 hours. Free staff training, onboarding checklists, and admin panel sync are included in every setup.'
    },
    {
      question: 'Does the platform integrate with accounting ledgers and GST filing?',
      answer: 'Yes! Twite Stay features end-to-end accounting registers, automatic GST compliant invoice calculations, expense trackers, and direct bank account payout reconciliations. It is built to coordinate financial audits and tax filings with zero manual calculator errors.'
    },
    {
      question: 'Can we publish a white-label mobile app under our own brand?',
      answer: 'Absolutely. Gold plan users receive a fully customized tenant and manager application published on the Apple App Store and Google Play Store under their own brand, logo, assets, and colours, entirely free of Twite Stay references.'
    },
    {
      question: 'How does the AI Geo-Attendance verify staff shifts?',
      answer: 'Our attendance system uses geo-fencing GPS trackers. Housekeepers, supervisors, and kitchen staff check in on their mobile phones; our neural engine verifies their GPS coordinates against your branch boundary limits to prevent proxy logs and ensure real-time site presence.'
    },
    {
      question: 'Is there multi-branch and franchise network support?',
      answer: 'Yes. Our platform scales from single rentals to national co-living aggregators. Admin dashboards coordinate branches, curate aggregated cashflows, log regional staff rosters, and toggle solution access depending on location.'
    }
  ];

  const handleToggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="section-padding"
      style={{
        background: 'var(--bg-subtle-blue)',
        borderBottom: '1px solid var(--border-light)',
        position: 'relative'
      }}
    >
      <div className="container">
        {/* Header Block */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge badge-light" style={{ marginBottom: '1rem' }}>
            FAQ Guide
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.6rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: '1rem',
              color: 'var(--text-primary)'
            }}
          >
            Frequently Answered Inquiries
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              maxWidth: '620px',
              margin: '0 auto',
            }}
          >
            Find quick answers regarding onboarding pipelines, API integrations, payouts, and white-label capabilities.
          </p>
        </div>

        {/* Accordions List Column */}
        <div
          style={{
            maxWidth: '750px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem'
          }}
        >
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-card faq-accordion-item"
                style={{
                  borderRadius: '8px',
                  border: isOpen ? '1px solid var(--primary)' : '1px solid var(--border-light)',
                  background: isOpen ? 'rgba(250, 249, 246, 0.95)' : 'var(--card-bg)',
                  overflow: 'hidden',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.01)'
                }}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => handleToggle(idx)}
                  style={{
                    width: '100%',
                    padding: '1.25rem 1.5rem',
                    background: 'transparent',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    gap: '12px'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <HelpCircle size={16} style={{ color: isOpen ? 'var(--primary)' : 'var(--text-muted)', flexShrink: 0 }} />
                    {faq.question}
                  </span>

                  <span
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '4px',
                      background: isOpen ? 'var(--primary)' : 'rgba(17, 24, 39, 0.05)',
                      color: isOpen ? '#F3F5F2' : 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.25s ease',
                      flexShrink: 0
                    }}
                  >
                    {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                  </span>
                </button>

                {/* Accordion Content Panel */}
                <div
                  style={{
                    maxHeight: isOpen ? '280px' : '0px',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      padding: '0 1.5rem 1.25rem 2.6rem',
                      fontSize: '0.92rem',
                      lineHeight: 1.6,
                      color: 'var(--text-secondary)',
                      borderTop: '1px solid var(--border-light)'
                    }}
                  >
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
