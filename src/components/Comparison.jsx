import React from 'react';
import { Check, X, Sparkles, Crown } from 'lucide-react';

export default function Comparison() {
  const planHeaders = [
    {
      title: 'Silver',
      subtitle: 'Small PGs & Hostels',
      icon: Sparkles,
      className: 'silver'
    },
    {
      title: 'Gold',
      subtitle: 'Hotels & Multi-Property',
      icon: Crown,
      className: 'gold'
    }
  ];

  const comparisonCategories = [
    {
      category: 'Plan Scope',
      features: [
        { name: 'Best For', silver: 'Small PGs & Hostels', gold: 'Hotels & Multi-Property Businesses' },
        { name: 'Bed Capacity', silver: 'Up to 50 Beds', gold: 'Up to 300 Beds' }
      ]
    },
    {
      category: 'Core Operations',
      features: [
        { name: 'Tenant Management', silver: true, gold: true },
        { name: 'Room/Bed Allocation', silver: true, gold: true },
        { name: 'Rent Tracking', silver: true, gold: true },
        { name: 'Visitor Management', silver: true, gold: true },
        { name: 'Complaint Management', silver: true, gold: true },
        { name: 'Maintenance Management', silver: true, gold: true },
        { name: 'Tenant Verification', silver: true, gold: true }
      ]
    },
    {
      category: 'Payments & Accounting',
      features: [
        { name: 'Online Rent Collection', silver: true, gold: true },
        { name: 'AutoPay Collection', silver: true, gold: true },
        { name: 'Basic Accounting', silver: 'Basic', gold: true },
        { name: 'Full Accounting System', silver: 'Basic', gold: true }
      ]
    },
    {
      category: 'Analytics & Automation',
      features: [
        { name: 'Analytics Dashboard', silver: false, gold: true },
        { name: 'Occupancy Reports', silver: false, gold: true },
        { name: 'Workflow Automation', silver: false, gold: true },
        { name: 'AI Reports', silver: false, gold: true }
      ]
    },
    {
      category: 'Staff & Multi-Property',
      features: [
        { name: 'AI Geo Attendance', silver: false, gold: true },
        { name: 'Staff Tracking', silver: false, gold: true },
        { name: 'Shift Scheduling', silver: false, gold: true },
        { name: 'Multi-Property Management', silver: false, gold: true },
        { name: 'Priority Support', silver: false, gold: true }
      ]
    }
  ];

  const renderComparisonCell = (value) => {
    if (value === true) {
      return <Check size={16} style={{ color: '#10b981' }} />;
    }

    if (value === false) {
      return <X size={16} className="comparison-unavailable-icon" />;
    }

    if (value === 'Basic') {
      return <span className="comparison-basic-label">Basic</span>;
    }

    return value;
  };

  return (
    <section
      id="comparison"
      className="light-section section-padding"
      style={{
        borderBottom: '1px solid var(--border-light)',
        background: 'var(--bg-white)',
        zIndex: 2,
      }}
    >
      <div className="container">
        
        {/* Header Block */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge comparison-title-badge" style={{ marginBottom: '1rem' }}>
            Feature Comparison
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.6rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1.2,
              marginBottom: '1rem',
            }}
          >
            Compare Without the Headache
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              maxWidth: '620px',
              margin: '0 auto',
            }}
          >
            Review and compare plan scopes side-by-side. Scroll down or sideways to explore the full checklist.
          </p>
        </div>

        {/* Double-Sticky Scroll Window Panel */}
        <div 
          className="table-scroll-container" 
          style={{ 
            maxHeight: '440px', /* Scroll down vertical window */
            overflowY: 'auto', 
            overflowX: 'auto', /* Scroll sideways horizontal window */
            width: '100%', 
            borderRadius: '8px', 
            border: '1px solid var(--border-light)', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.015)',
            position: 'relative'
          }}
        >
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              textAlign: 'left',
              background: '#F3F5F2',
              fontSize: '0.92rem',
              minWidth: '820px'
            }}
          >
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-light)' }}>
                {/* Sticky Left AND Sticky Top Corner Cell */}
                <th 
                  className="sticky-corner" 
                  style={{ 
                    padding: '1.25rem 1.5rem', 
                    fontWeight: 800, 
                    fontFamily: 'var(--font-heading)', 
                    width: '30%', 
                    position: 'sticky', 
                    left: 0, 
                    top: 0, 
                    background: '#E8EEF3',
                    color: '#183247',
                    zIndex: 4, 
                    borderRight: '1px solid rgba(24, 50, 71, 0.14)',
                    borderBottom: '2px solid var(--border-light)'
                  }}
                >
                  Features Overview
                </th>
                
                {/* Sticky Top Headers */}
                {planHeaders.map((plan, idx) => {
                  const Icon = plan.icon;

                  return (
                  <th 
                    key={idx}
                    className={`plan-head plan-head-${plan.className}`}
                    style={{ 
                      padding: '1rem 1.25rem', 
                      fontFamily: 'var(--font-heading)', 
                      width: '35%',
                      position: 'sticky',
                      top: 0,
                      zIndex: 3,
                      borderBottom: '2px solid var(--border-light)'
                    }}
                  >
                    <div className="plan-head-card">
                      <span className="plan-head-icon">
                        <Icon size={16} />
                      </span>
                      <span className="plan-head-copy">
                        <span className="plan-head-title">{plan.title}</span>
                        <span className="plan-head-subtitle">{plan.subtitle}</span>
                      </span>
                    </div>
                  </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {comparisonCategories.map((cat, catIdx) => (
                <React.Fragment key={catIdx}>
                  {/* Category Title Row (Sticky Left for horizontal scroll) */}
                  <tr className="comparison-category-row" style={{ background: '#6F829A', borderBottom: '1px solid var(--border-light)' }}>
                    <td
                      colSpan={3}
                      style={{
                        padding: '0.85rem 1.5rem',
                        fontWeight: 800,
                        color: '#F3F5F2',
                        fontSize: '0.8rem',
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        background: '#6F829A',
                        position: 'relative',
                        zIndex: 1
                      }}
                    >
                      {cat.category}
                    </td>
                  </tr>

                  {/* Individual Feature Rows */}
                  {cat.features.map((feat, featIdx) => (
                    <tr
                      key={featIdx}
                      className="comparison-row"
                      style={{
                        borderBottom: '1px solid var(--border-light)',
                        transition: 'background 0.2s ease',
                      }}
                    >
                      {/* Sticky First Column */}
                      <td 
                        className="sticky-col td-label" 
                        style={{ 
                          padding: '1.15rem 1.5rem', 
                          fontWeight: 600, 
                          color: 'var(--text-primary)',
                          position: 'sticky',
                          left: 0,
                          background: '#F3F5F2',
                          zIndex: 1,
                          borderRight: '1px solid var(--border-light)'
                        }}
                      >
                        {feat.name}
                      </td>
                      
                      {/* Silver Check */}
                      <td style={{ padding: '1.15rem 1.5rem', color: 'var(--text-primary)', fontWeight: 600, background: 'rgba(24, 50, 71, 0.02)' }}>
                        {renderComparisonCell(feat.silver)}
                      </td>

                      {/* Gold Check */}
                      <td style={{ padding: '1.15rem 1.5rem', color: 'var(--text-secondary)' }}>
                        {renderComparisonCell(feat.gold)}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .table-scroll-container {
          scrollbar-color: #183247 rgba(111, 130, 154, 0.25);
        }
        .comparison-title-badge {
          background: #183247;
          color: #F3F5F2;
          border-color: rgba(24, 50, 71, 0.18);
          box-shadow: 0 12px 28px rgba(24, 50, 71, 0.16);
        }
        .table-scroll-container table {
          table-layout: fixed;
        }
        .table-scroll-container th,
        .table-scroll-container td {
          vertical-align: top;
          white-space: normal;
          overflow-wrap: anywhere;
        }
        .comparison-row:hover {
          background: rgba(24, 50, 71, 0.06) !important;
        }
        .comparison-row:hover .sticky-col {
          background: #F3F5F2 !important;
        }
        .plan-head {
          color: #F3F5F2;
          overflow: visible;
          transition: filter 0.32s ease, box-shadow 0.32s ease;
        }
        .plan-head-silver {
          background: radial-gradient(circle at 50% 0%, rgba(255,255,255,0.45), transparent 42%), linear-gradient(145deg, #405d7a 0%, #93a8bb 58%, #e8eef1 100%);
          box-shadow: inset 1px 0 rgba(255,255,255,0.22), 0 0 28px rgba(111,130,154,0.34);
        }
        .plan-head-gold {
          background: radial-gradient(circle at 50% 0%, rgba(255,247,207,0.55), transparent 44%), linear-gradient(145deg, #61430f 0%, #c38a22 52%, #f1cf72 100%);
          box-shadow: inset 1px 0 rgba(255,255,255,0.22), 0 0 32px rgba(215,123,37,0.32);
        }
        .plan-head-card {
          min-height: 64px;
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 0.65rem;
          align-items: center;
          position: relative;
          padding: 0.75rem 0.8rem;
          border: 1px solid rgba(255,255,255,0.28);
          border-radius: 8px;
          background: rgba(11,29,50,0.18);
          box-shadow: inset 0 1px rgba(255,255,255,0.26), 0 12px 24px rgba(11,29,50,0.22);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.32s ease, background 0.32s ease, box-shadow 0.32s ease;
        }
        .plan-head-icon {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          background: rgba(255,255,255,0.18);
          box-shadow: inset 0 1px rgba(255,255,255,0.32), 0 8px 18px rgba(11,29,50,0.2);
        }
        .plan-head-copy {
          display: flex;
          flex-direction: column;
          gap: 0.12rem;
          min-width: 0;
        }
        .plan-head-title {
          font-size: 1.08rem;
          font-weight: 900;
          line-height: 1;
          letter-spacing: 0;
          text-shadow: 0 1px 12px rgba(0,0,0,0.28);
        }
        .plan-head-subtitle {
          font-family: var(--font-body);
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          opacity: 0.86;
        }
        .plan-head:hover {
          filter: saturate(1.12) brightness(1.04);
        }
        .plan-head:hover .plan-head-card {
          transform: translateY(-3px) scale(1.015);
          border-color: rgba(255,255,255,0.54);
          background: rgba(11,29,50,0.28);
          box-shadow: inset 0 1px rgba(255,255,255,0.38), 0 18px 34px rgba(11,29,50,0.32);
        }
        .plan-head-silver:hover .plan-head-card {
          box-shadow: inset 0 1px rgba(255,255,255,0.42), 0 18px 38px rgba(64,93,122,0.36), 0 0 0 4px rgba(232,238,241,0.24), 0 0 32px rgba(147,168,187,0.34);
        }
        .plan-head-gold:hover .plan-head-card {
          box-shadow: inset 0 1px rgba(255,255,255,0.42), 0 18px 38px rgba(97,67,15,0.38), 0 0 0 4px rgba(241,207,114,0.22), 0 0 34px rgba(215,123,37,0.34);
        }
        .comparison-unavailable-icon {
          color: #ef4444;
          opacity: 0.86;
        }
        .comparison-basic-label {
          display: inline-flex;
          align-items: center;
          min-height: 24px;
          padding: 0.2rem 0.55rem;
          border-radius: 999px;
          color: #183247;
          background: rgba(147, 168, 187, 0.22);
          border: 1px solid rgba(24, 50, 71, 0.16);
          font-size: 0.76rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        @media (max-width: 760px) {
          .table-scroll-container {
            max-height: 520px !important;
            border-radius: 14px !important;
          }
          .table-scroll-container table {
            min-width: 760px !important;
            font-size: 0.84rem !important;
          }
          .table-scroll-container th,
          .table-scroll-container td {
            padding: 0.95rem 1rem !important;
          }
          .sticky-corner,
          .sticky-col {
            position: static !important;
          }
          .plan-head-card {
            min-height: 58px;
            padding: 0.65rem;
          }
          .plan-head-title {
            font-size: 0.98rem;
          }
        }
      `}</style>
    </section>
  );
}
