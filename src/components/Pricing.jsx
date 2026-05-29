import { useState } from 'react';
import { Check, Info, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'yearly'
  const [expandedPlan, setExpandedPlan] = useState(null); // null | id of plan

  const plans = [
    {
      id: 'silver',
      badge: 'Silver',
      popular: true,
      title: 'Silver Plan',
      desc: 'Essential automation for smaller accommodation teams that need payments, tenant records, and daily operations in one place.',
      priceMonthly: 2499,
      priceYearly: 24999,
      bestFor: 'Small PGs & Hostels',
      capacity: 'Up to 50 Beds',
      features: [
        'Tenant Management',
        'Room/Bed Allocation',
        'Rent Tracking',
        'Online Rent Collection',
        'AutoPay Collection',
        'Visitor Management',
        'Complaint Management',
        'Maintenance Management',
        'Tenant Verification',
        'Basic Accounting',
        'Full Accounting System (Basic)'
      ],
      hiddenFeatures: [
        'Analytics Dashboard',
        'Occupancy Reports',
        'Workflow Automation',
        'AI Geo Attendance',
        'Staff Tracking',
        'Shift Scheduling',
        'Multi-Property Management',
        'AI Reports',
        'Priority Support'
      ]
    },
    {
      id: 'gold',
      badge: 'Gold',
      title: 'Gold Plan',
      desc: 'Advanced control for hotels and multi-property businesses that need analytics, workforce visibility, and automation at scale.',
      priceMonthly: 5999,
      priceYearly: 59999,
      bestFor: 'Hotels & Multi-Property Businesses',
      capacity: 'Up to 300 Beds',
      features: [
        'Tenant Management',
        'Room/Bed Allocation',
        'Rent Tracking',
        'Online Rent Collection',
        'AutoPay Collection',
        'Visitor Management',
        'Complaint Management',
        'Maintenance Management',
        'Tenant Verification',
        'Basic Accounting',
        'Full Accounting System',
        'Analytics Dashboard',
        'Occupancy Reports',
        'Workflow Automation',
        'AI Geo Attendance',
        'Staff Tracking',
        'Shift Scheduling',
        'Multi-Property Management',
        'AI Reports',
        'Priority Support'
      ],
      hiddenFeatures: []
    }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const toggleExpand = (planId) => {
    setExpandedPlan(expandedPlan === planId ? null : planId);
  };

  return (
    <section
      id="pricing"
      className="bg-subtle-section section-padding"
      style={{
        background: 'var(--bg-subtle-blue)',
        borderBottom: '1px solid var(--border-light)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        
        {/* Header Block */}
        <div className="pricing-heading" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge badge-light" style={{ marginBottom: '1rem' }}>
            Flexible SaaS Pricing
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.6rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: '1rem',
              color: '#F7F8F4'
            }}
          >
            Transparent Plans for Every Scale
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'rgba(247,248,244,0.84)',
              maxWidth: '620px',
              margin: '0 auto',
              marginBottom: '2rem'
            }}
          >
            Choose a plan that matches your property size. Switch or cancel at any time with zero termination penalties.
          </p>

          {/* Monthly / Yearly Billing Cycle Selector Toggle */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: '#F3F5F2',
              border: '1px solid var(--border-light)',
              borderRadius: '6px',
              padding: '3px',
              marginBottom: '1.5rem',
              boxShadow: '0 4px 10px rgba(0,0,0,0.01)'
            }}
          >
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem 1.25rem',
                borderRadius: '4px',
                fontSize: '0.88rem',
                fontWeight: 600,
                transition: 'all 0.25s ease',
                background: billingCycle === 'monthly' ? 'var(--dark-accent)' : 'transparent',
                color: billingCycle === 'monthly' ? '#F3F5F2' : 'var(--text-secondary)',
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              style={{
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem 1.25rem',
                borderRadius: '4px',
                fontSize: '0.88rem',
                fontWeight: 600,
                transition: 'all 0.25s ease',
                background: billingCycle === 'yearly' ? 'var(--dark-accent)' : 'transparent',
                color: billingCycle === 'yearly' ? '#F3F5F2' : 'var(--text-secondary)',
              }}
            >
              Annually
            </button>
          </div>
        </div>

        {/* Ambient Backlight Glow */}
        <div
          style={{
            position: 'absolute',
            top: '55%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '400px',
            borderRadius: '50%',
            background: 'rgba(24, 50, 71, 0.14)',
            filter: 'blur(100px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />

        {/* Bento pricing cards layout */}
        <div className="pricing-bento-grid" style={{ position: 'relative', zIndex: 1 }}>
          {plans.map((plan) => {
            const isSilver = plan.popular;
            const activePrice = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly;

            return (
              <div
                key={plan.id}
                className={`pricing-bento-card ${isSilver ? 'highlighted' : ''}`}
                style={{
                  borderRadius: '16px',
                  padding: '2.5rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  background: isSilver ? 'rgba(250, 249, 246, 0.95)' : 'var(--card-bg)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: isSilver ? '1.5px solid var(--primary)' : '1px solid var(--border-light)',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative'
                }}
              >
                {/* Popular Badge */}
                {isSilver && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-13px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: 'var(--primary)',
                      padding: '4px 14px',
                      borderRadius: '30px',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#F3F5F2',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      boxShadow: '0 4px 10px rgba(24, 50, 71, 0.2)'
                    }}
                  >
                    <Sparkles size={11} fill="#F3F5F2" />
                    Most Popular
                  </div>
                )}

                {/* Plan Metadata */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      background: 'rgba(158, 178, 197, 0.4)',
                      border: '1px solid rgba(24, 50, 71, 0.15)',
                      padding: '3px 10px',
                      borderRadius: '30px',
                      color: 'var(--text-primary)',
                      display: 'inline-block',
                      marginBottom: '0.65rem'
                    }}
                  >
                    {plan.badge}
                  </span>
                  <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                    {plan.title}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, marginTop: '0.2rem' }}>
                    Best For: {plan.bestFor}
                  </p>
                </div>

                {/* Price */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.25rem' }}>
                  <span style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                    {formatPrice(activePrice)}
                  </span>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>

                <p style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 800, marginBottom: '1rem' }}>
                  {plan.capacity}
                </p>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1.75rem', minHeight: '66px' }}>
                  {plan.desc}
                </p>

                {/* CTA Button */}
                <a
                  href="#contact"
                  className="btn-glowing"
                  style={{
                    width: '100%',
                    padding: '0.85rem',
                    fontSize: '0.95rem',
                    marginBottom: '1.75rem',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    textAlign: 'center'
                  }}
                >
                  Select Plan
                </a>

                {/* Included Features list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1 }}>
                  <p style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                    Included Features:
                  </p>
                  
                  {plan.features.slice(0, 5).map((feat, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <Check size={14} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>{feat}</span>
                    </div>
                  ))}

                  {/* Expandable list */}
                  {expandedPlan === plan.id && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.1rem' }}>
                      {plan.features.slice(5).map((feat, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                          <Check size={14} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>{feat}</span>
                        </div>
                      ))}

                      {plan.hiddenFeatures.map((feat, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', opacity: 0.4 }}>
                          <Info size={13} style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.35, textDecoration: 'line-through' }}>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* View All Features Button */}
                  {(plan.features.length > 5 || plan.hiddenFeatures.length > 0) && (
                    <button
                      onClick={() => toggleExpand(plan.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: isSilver ? '#FFFFFF' : 'var(--primary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        marginTop: '0.75rem',
                        alignSelf: 'flex-start',
                        padding: '4px 0'
                      }}
                    >
                      {expandedPlan === plan.id ? (
                        <>
                          Show Less <ChevronUp size={14} />
                        </>
                      ) : (
                        <>
                          View All {plan.features.length + plan.hiddenFeatures.length} Features <ChevronDown size={14} />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        @keyframes pulseGlow {
          0% {
            box-shadow: 0 10px 30px rgba(24, 50, 71, 0.04), 0 0 0 0 rgba(24, 50, 71, 0.2);
          }
          70% {
            box-shadow: 0 20px 45px rgba(24, 50, 71, 0.08), 0 0 0 10px rgba(24, 50, 71, 0);
          }
          100% {
            box-shadow: 0 10px 30px rgba(24, 50, 71, 0.04), 0 0 0 0 rgba(24, 50, 71, 0);
          }
        }

        .pricing-bento-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2rem;
          max-width: 820px;
          margin: 3rem auto 0;
          align-items: stretch;
        }

        .pricing-bento-card {
          position: relative;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          transform-style: preserve-3d;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.015), 0 1px 3px rgba(0, 0, 0, 0.01) !important;
        }

        .pricing-bento-card:hover {
          background: var(--bg-white) !important;
          transform: translateY(-8px) scale(1.01);
          border-color: var(--primary) !important;
          box-shadow: 0 25px 50px rgba(24, 50, 71, 0.18), 0 0 18px rgba(24, 50, 71, 0.12) !important;
        }

        .pricing-bento-card.highlighted {
          transform: scale(1.045);
          animation: pulseGlow 3s infinite;
          outline: 1px solid rgba(243, 245, 242, 0.55);
          outline-offset: -7px;
        }

        .pricing-bento-card.highlighted::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(180deg, rgba(243,245,242,0.16), transparent 36%);
          pointer-events: none;
          z-index: 0;
        }

        .pricing-bento-card.highlighted > * {
          position: relative;
          z-index: 1;
        }

        .pricing-bento-card.highlighted:hover {
          transform: translateY(-8px) scale(1.05) !important;
          animation: none !important;
          box-shadow: 0 30px 60px rgba(24, 50, 71, 0.22), 0 0 25px rgba(24, 50, 71, 0.15) !important;
        }

        @media (max-width: 991px) {
          .pricing-bento-grid {
            grid-template-columns: 1fr !important;
            max-width: 450px !important;
            gap: 2.5rem !important;
          }
          
          .pricing-bento-card {
            background: rgba(243, 245, 242, 0.92) !important;
            border-color: rgba(24, 50, 71, 0.15) !important;
          }

          .pricing-bento-card.highlighted {
            transform: none !important;
            border-color: var(--primary) !important;
            animation: none !important;
          }

          .pricing-bento-card.highlighted:hover, .pricing-bento-card:hover {
            transform: translateY(-8px) !important;
          }
        }
      `}</style>
    </section>
  );
}
