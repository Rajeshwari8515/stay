import React from 'react';
import {
  Building2,
  Hotel,
  Users,
  Compass,
  UtensilsCrossed,
  GraduationCap,
  Home
} from 'lucide-react';

export default function Solutions() {
  const solutionsData = [
    {
      id: 1,
      title: 'PG Owners',
      desc: 'Automate admissions, collect rent on autopilot, verify Government IDs, and manage student attendance.',
      icon: <Building2 size={22} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 2,
      title: 'Hotels',
      desc: 'Coordinate unified check-in pipelines, guest digital folios, Yale smart keys, and split bills seamlessly.',
      icon: <Hotel size={22} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 3,
      title: 'Hostels',
      desc: 'Simplify bunk-bed configurations, set up curfew logs, coordinate cleaning rosters, and manage student profiles.',
      icon: <Users size={22} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 4,
      title: 'Co-Living Spaces',
      desc: 'Configure flexible eSignature leases, automate recurring AutoPay collections, and manage shared space logs.',
      icon: <Compass size={22} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 5,
      title: 'Restaurants & Cafes',
      desc: 'Coordinate digital kitchen tickets (KOT), publish custom QR menus, and operate split dining POS.',
      icon: <UtensilsCrossed size={22} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 6,
      title: 'Student Accommodation',
      desc: 'Set up parent payment gateways, curate warden alerts, log dining credits, and integrate college profiles.',
      icon: <GraduationCap size={22} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 7,
      title: 'Rental Properties',
      desc: 'Monitor individual apartment ledgers, track lease renewals, automate legal checks, and queue repairs.',
      icon: <Home size={22} style={{ color: 'var(--primary)' }} />
    }
  ];

  const infiniteSolutions = [...solutionsData, ...solutionsData, ...solutionsData];

  return (
    <section
      id="solutions"
      className="light-section section-padding"
      style={{
        borderBottom: '1px solid var(--border-light)',
        background: 'linear-gradient(180deg, #F3F5F2 0%, rgba(111,130,154,0.25) 100%)',
        zIndex: 2,
        overflow: 'hidden'
      }}
    >
      <div className="container">
        
        {/* Header Block */}
        <div className="solutions-heading" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge badge-light" style={{ marginBottom: '1rem' }}>
            Tailored Industry Solutions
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
            Built for Every Property Profile
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              maxWidth: '620px',
              margin: '0 auto',
            }}
          >
            A highly adaptable platform tailored specifically to address operational stay challenges across various property portfolios.
          </p>
        </div>

      </div>

      <div className="ticker-wrap" style={{ marginTop: '1.5rem' }}>
        <div className="ticker-content">
          {infiniteSolutions.map((sol, index) => (
            <div
              key={`${sol.id}-${index}`}
              className="light-glass-card sol-card"
              style={{
                width: '320px',
                borderRadius: '16px',
                padding: '2.25rem 1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                background: 'linear-gradient(135deg, var(--card-bg), rgba(24, 50, 71, 0.02))',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid var(--border-light)',
                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.01)',
                flexShrink: 0,
                textAlign: 'left'
              }}
            >
              {/* Concentric Circle Icon Container */}
              <div
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '50%',
                  background: 'rgba(24, 50, 71, 0.04)',
                  border: '1px solid rgba(24, 50, 71, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '5px',
                  flexShrink: 0,
                  transition: 'all 0.3s ease',
                  marginBottom: '0.1rem'
                }}
                className="concentric-outer"
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: 'linear-gradient(145deg, #F3F5F2, #6F829A)',
                    border: '1px solid rgba(24, 50, 71, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 8px 18px rgba(24, 50, 71, 0.14)'
                  }}
                  className="concentric-inner"
                >
                  {sol.icon}
                </div>
              </div>

              {/* Title & Desc */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {sol.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: '#183247',
                    lineHeight: 1.55
                  }}
                >
                  {sol.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .solutions-heading {
          max-width: 760px;
          margin-left: auto;
          margin-right: auto;
        }

        .ticker-wrap:hover .ticker-content {
          animation-play-state: paused;
        }

        .sol-card {
          position: relative;
          overflow: hidden;
          border: 1.5px solid rgba(24, 50, 71, 0.3) !important;
          box-shadow: 0 18px 40px rgba(24, 50, 71, 0.14), inset 0 1px 0 rgba(255,255,255,0.84) !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        .sol-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          opacity: 1;
          transition: opacity 0.3s ease;
          z-index: 2;
        }

        .sol-card:hover::before {
          opacity: 1;
        }

        .sol-card:hover {
          background: var(--bg-white) !important;
          transform: translateY(-6px) scale(1.02);
          border-color: var(--primary) !important;
          box-shadow: 0 24px 54px rgba(24, 50, 71, 0.22), 0 0 0 4px rgba(158,178,197,0.22) !important;
          z-index: 10;
        }

        .sol-card:hover .concentric-outer {
          border-color: rgba(24, 50, 71, 0.25) !important;
          background: rgba(24, 50, 71, 0.08) !important;
        }

        .sol-card:hover .concentric-inner {
          transform: scale(1.08) rotate(-5deg) !important;
          background: linear-gradient(135deg, var(--primary), var(--secondary)) !important;
          border-color: transparent !important;
          box-shadow: 0 4px 12px rgba(24, 50, 71, 0.2) !important;
        }

        .sol-card:hover svg {
          color: #F3F5F2 !important;
        }

      `}</style>
    </section>
  );
}
