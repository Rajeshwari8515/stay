import React from 'react';
import {
  MapPin,
  CreditCard,
  UserCheck,
  MessageSquare,
  BarChart3,
  Smartphone,
  FileSignature,
  Wrench,
  Layers,
  UtensilsCrossed
} from 'lucide-react';

export default function Features() {
  const featuresList = [
    {
      id: 1,
      title: 'AI Geo Attendance',
      desc: 'Verify and validate staff check-ins using smart GPS geo-fenced perimeters.',
      icon: <MapPin size={20} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 2,
      title: 'Online Rent Collection',
      desc: 'Set up Autopay, track pending balances, and collect rents with zero friction.',
      icon: <CreditCard size={20} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 3,
      title: 'Tenant Verification',
      desc: 'Real-time automated Government ID background checks and instant verification.',
      icon: <UserCheck size={20} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 4,
      title: 'WhatsApp Automation',
      desc: 'Automated receipt generation, invoice alerts, and custom reminders sent directly.',
      icon: <MessageSquare size={20} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 5,
      title: 'Smart Analytics Dashboard',
      desc: 'Predict occupancy trends, analyze cashflows, and generate instant P&L reports.',
      icon: <BarChart3 size={20} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 6,
      title: 'White-Label App',
      desc: 'Custom-branded tenant apps for iOS and Android under your property name.',
      icon: <Smartphone size={20} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 7,
      title: 'eSignature Support',
      desc: 'Generate, execute, and archive legally binding rental leases online.',
      icon: <FileSignature size={20} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 8,
      title: 'Maintenance Tracking',
      desc: 'Tenants raise tickets with QR codes. Auto-route task assigns to technicians.',
      icon: <Wrench size={20} style={{ color: 'var(--primary)' }} />
    },
    {
      id: 9,
      title: 'Multi-Branch Management',
      desc: 'Control all properties and staff profiles across multiple cities under one account.',
      icon: <Layers size={20} style={{ color: 'var(--primary)' }} />
    }
  ];

  return (
    <section
      id="features"
      className="light-section section-padding"
      style={{
        background: 'linear-gradient(180deg, #F3F5F2 0%, rgba(111,130,154,0.22) 100%)',
        borderBottom: '1px solid var(--border-light)',
        position: 'relative'
      }}
    >
      <div className="container">
        {/* Header Block */}
        <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <div className="badge badge-light" style={{ marginBottom: '1rem' }}>
            Core Ecosystem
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
            Why Enterprise Properties Choose Twite Stay
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              maxWidth: '620px',
              margin: '0 auto',
            }}
          >
            A powerful suite of modules built to eliminate manual paperwork, maximize occupancy, and unlock enterprise-level efficiency.
          </p>
        </div>

        {/* Features Card Slider Grid */}
        <div className="features-carousel-grid">
          {featuresList.map(feat => (
            <div
              key={feat.id}
              className="glass-card feat-card"
              style={{
                position: 'relative',
                padding: '2.25rem 1.75rem',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                background: 'linear-gradient(135deg, var(--card-bg), rgba(24, 50, 71, 0.02))',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid var(--border-light)',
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
                  transition: 'all 0.3s ease'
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
                  {feat.icon}
                </div>
              </div>

              {/* Title & Desc */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <h3
                  style={{
                    fontSize: '1.18rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {feat.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: '#183247',
                    lineHeight: 1.55,
                  }}
                >
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .features-carousel-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.65rem;
        }

        .feat-card {
          position: relative;
          overflow: hidden;
          border: 1.5px solid rgba(24, 50, 71, 0.28) !important;
          box-shadow: 0 16px 36px rgba(24, 50, 71, 0.12), inset 0 1px 0 rgba(255,255,255,0.82) !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        .feat-card::before {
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

        .feat-card:hover::before {
          opacity: 1;
        }

        .feat-card:hover {
          background: #F3F5F2 !important;
          transform: translateY(-8px);
          border-color: var(--primary) !important;
          box-shadow: 0 24px 54px rgba(24, 50, 71, 0.22), 0 0 0 4px rgba(158,178,197,0.22) !important;
        }

        .feat-card:hover .concentric-outer {
          border-color: rgba(24, 50, 71, 0.25) !important;
          background: rgba(24, 50, 71, 0.08) !important;
        }

        .feat-card:hover .concentric-inner {
          transform: scale(1.08) rotate(5deg) !important;
          background: linear-gradient(135deg, var(--primary), var(--secondary)) !important;
          border-color: transparent !important;
          box-shadow: 0 4px 12px rgba(24, 50, 71, 0.2) !important;
        }

        .feat-card:hover svg {
          color: #F3F5F2 !important;
        }

        @media (max-width: 768px) {
          .features-carousel-grid {
            display: flex;
            overflow-x: auto;
            padding-bottom: 2rem;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            gap: 1.25rem;
            -webkit-overflow-scrolling: touch;
          }
          
          .features-carousel-grid::-webkit-scrollbar {
            height: 6px;
          }
          
          .features-carousel-grid::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
          }

          .feat-card {
            flex: 0 0 280px;
            scroll-snap-align: start;
            background: rgba(255, 255, 255, 0.85) !important;
          }
        }
      `}</style>
    </section>
  );
}
