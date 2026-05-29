import { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  ReceiptText,
  Smartphone
} from 'lucide-react';

export default function AddOns() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2, rootMargin: '-8% 0px -8% 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const addOnsData = [
    {
      title: 'Expense Management',
      icon: ReceiptText,
      description: 'Track operating spend, approvals, and property-level costs from one focused workspace.',
      features: ['Staff Salary', 'Repairs', 'Groceries', 'Maintenance Expenses']
    },
    {
      title: 'Housekeeping Management',
      icon: ClipboardList,
      description: 'Coordinate room readiness, cleaning status, and staff assignments with live operational clarity.',
      features: ['Cleaning Status', 'Room Readiness', 'Staff Assignment']
    },
    {
      title: 'AI Occupancy Insights',
      icon: BarChart3,
      description: 'Surface occupancy patterns, revenue signals, and vacancy trends with AI-assisted insights.',
      features: ['Best Occupancy Months', 'Frequent Vacancies', 'Revenue Trends']
    },
    {
      title: 'Dedicated White-Label App',
      icon: Smartphone,
      description: 'Launch a branded tenant app experience tailored to your property and guest workflows.',
      features: ['Custom Tenant Mobile App', 'Brand Logo & Identity', 'Personalized User Experience']
    }
  ];

  return (
    <section
      id="addons"
      ref={sectionRef}
      className="addons-showcase-section section-padding"
      style={{
        background: 'linear-gradient(145deg, #E8EEF3 0%, #B9C8D5 52%, #F3F5F2 100%)',
        borderBottom: '1px solid var(--border-light)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="addons-showcase-ambient addons-showcase-ambient-left" />
      <div className="addons-showcase-ambient addons-showcase-ambient-right" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="addons-showcase-heading" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge badge-light" style={{ marginBottom: '1rem' }}>
            Premium Add-Ons
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.7rem)',
              fontWeight: 900,
              lineHeight: 1.12,
              marginBottom: '1rem',
              color: '#F7F8F4',
              textShadow: '0 3px 18px rgba(7,24,39,0.38)'
            }}
          >
            Enterprise Extensions for High-Performance Properties
          </h2>
          <p
            style={{
              fontSize: '1.03rem',
              color: 'rgba(247,248,244,0.9)',
              fontWeight: 700,
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.65
            }}
          >
            Add specialized workflows to your platform with premium operational modules built for scale.
          </p>
        </div>

        <div className="addons-showcase-grid">
          {addOnsData.map((addon, index) => {
            const Icon = addon.icon;

            return (
              <article
                key={addon.title}
                className={`addon-tile ${isVisible ? 'is-visible' : ''}`}
                style={{
                  '--addon-delay': `${index * 120}ms`,
                  '--entry-x': ['-58px', '24px', '-18px', '58px'][index],
                  '--entry-y': ['34px', '-46px', '52px', '-30px'][index],
                  '--tile-accent': ['#405D7A', '#D77B25', '#5C7A3D', '#6D8096'][index]
                }}
              >
                <div className="addon-tile-core">
                  <div className="addon-icon-shell">
                    <Icon size={28} strokeWidth={2.15} />
                  </div>
                  <h3>{addon.title}</h3>
                </div>

                <div className="addon-tile-content">
                  <p>{addon.description}</p>
                  <ul>
                    {addon.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={15} strokeWidth={2.5} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .addons-showcase-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 16% 18%, rgba(247,248,244,0.22), transparent 25%),
            radial-gradient(circle at 84% 20%, rgba(215,123,37,0.16), transparent 25%),
            linear-gradient(180deg, rgba(8,22,35,0.04), rgba(255,255,255,0.03));
          pointer-events: none;
        }

        .addons-showcase-section::after {
          content: '';
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(24,50,71,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(24,50,71,0.08) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, transparent, #000 18%, #000 75%, transparent);
          pointer-events: none;
        }

        .addons-showcase-ambient {
          position: absolute;
          border-radius: 999px;
          filter: blur(76px);
          opacity: 0.16;
          pointer-events: none;
        }

        .addons-showcase-ambient-left {
          width: 360px;
          height: 360px;
          top: 12%;
          left: -110px;
          background: #F7F8F4;
        }

        .addons-showcase-ambient-right {
          width: 320px;
          height: 320px;
          right: -90px;
          bottom: 8%;
          background: #D77B25;
        }

        .addons-showcase-heading {
          max-width: 760px;
          margin-left: auto;
          margin-right: auto;
        }

        .addons-showcase-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.1rem;
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          align-items: start;
          perspective: 1200px;
        }

        .addon-tile {
          position: relative;
          height: 300px;
          padding: 1.35rem;
          overflow: hidden;
          isolation: isolate;
          border-radius: 18px;
          color: #0B1D32;
          background: rgba(255,255,255,0.96);
          border: 1.5px solid color-mix(in srgb, var(--tile-accent) 62%, rgba(11,29,50,0.16));
          box-shadow:
            0 22px 48px rgba(11,29,50,0.18),
            0 0 0 1px color-mix(in srgb, var(--tile-accent) 18%, transparent),
            0 0 0 1px rgba(255,255,255,0.72) inset;
          opacity: 0;
          transform: translate3d(var(--entry-x), var(--entry-y), 0) scale(0.92) rotateX(7deg);
          filter: blur(10px);
          transition:
            opacity 760ms ease-out var(--addon-delay),
            transform 860ms cubic-bezier(0.16, 1, 0.3, 1) var(--addon-delay),
            filter 860ms cubic-bezier(0.16, 1, 0.3, 1) var(--addon-delay),
            border-color 520ms ease,
            box-shadow 520ms ease;
          will-change: transform, opacity, filter;
        }

        .addon-tile::before {
          content: '';
          position: absolute;
          width: 32rem;
          height: 32rem;
          left: 50%;
          top: 50%;
          border-radius: 999px;
          background: var(--tile-accent);
          opacity: 0;
          transform: translate(-50%, -50%) scale(0.08);
          transition:
            transform 640ms cubic-bezier(0.16, 1, 0.3, 1),
            opacity 280ms ease;
          z-index: 0;
        }

        .addon-tile::after {
          content: '';
          position: absolute;
          inset: 1px;
          border-radius: inherit;
          background:
            linear-gradient(145deg, rgba(255,255,255,0.26), transparent 44%, rgba(11,29,50,0.04));
          pointer-events: none;
          z-index: 1;
        }

        .addon-tile.is-visible {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1) rotateX(0);
          filter: blur(0);
        }

        .addon-tile:hover {
          transform: translateY(-8px) scale(1.012);
          filter: saturate(1.02);
          border-color: var(--tile-accent);
          box-shadow:
            0 30px 78px rgba(11,29,50,0.24),
            0 0 0 4px rgba(255,255,255,0.22),
            inset 0 1px 0 rgba(255,255,255,0.96);
        }

        .addon-tile:hover::before {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }

        .addon-tile-core {
          position: absolute;
          inset: 1.35rem;
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.1rem;
          text-align: center;
          opacity: 1;
          transform: translateY(0) scale(1);
          transition:
            opacity 240ms ease,
            transform 360ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .addon-tile:hover .addon-tile-core {
          opacity: 1;
          gap: 0;
          transform: translateY(-95px) scale(0.96);
          transition-delay: 170ms;
        }

        .addon-icon-shell {
          width: 58px;
          height: 58px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          color: #F7F8F4;
          background: var(--tile-accent);
          border: 1.5px solid color-mix(in srgb, var(--tile-accent) 48%, #FFFFFF);
          box-shadow:
            0 14px 28px rgba(11,29,50,0.14),
            0 0 0 1px color-mix(in srgb, var(--tile-accent) 55%, #0B1D32),
            0 0 0 4px color-mix(in srgb, var(--tile-accent) 16%, transparent),
            inset 0 1px 0 rgba(255,255,255,0.22);
          transition:
            transform 420ms cubic-bezier(0.16, 1, 0.3, 1),
            background 360ms ease,
            color 360ms ease,
            opacity 260ms ease,
            border-color 360ms ease,
            box-shadow 360ms ease;
        }

        .addon-tile:hover .addon-icon-shell {
          opacity: 0;
          transform: translateY(-10px) scale(0.72);
        }

        .addon-tile h3 {
          margin: 0;
          color: #0B1D32;
          font-size: clamp(1.02rem, 1.28vw, 1.22rem);
          line-height: 1.12;
          font-weight: 900;
          text-wrap: balance;
          text-shadow: none;
          transition: color 260ms ease, transform 360ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .addon-tile:hover h3 {
          color: #FFFFFF;
          transform: translateY(-2px);
        }

        .addon-tile-content {
          position: absolute;
          inset: 1.25rem;
          z-index: 2;
          display: grid;
          align-content: start;
          gap: 0.9rem;
          padding-top: 5.85rem;
          opacity: 0;
          transform: translateY(18px);
          transition:
            opacity 340ms ease,
            transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
        }

        .addon-tile:hover .addon-tile-content {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 360ms;
        }

        .addon-tile-content p {
          margin: 0;
          color: rgba(255,255,255,0.92);
          font-size: 0.78rem;
          line-height: 1.55;
          font-weight: 650;
        }

        .addon-tile-content ul {
          display: grid;
          gap: 0.52rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .addon-tile-content li {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          color: rgba(255,255,255,0.96);
          font-size: 0.77rem;
          font-weight: 780;
          line-height: 1.3;
        }

        .addon-tile-content li svg {
          flex: 0 0 auto;
          color: rgba(255,255,255,0.9);
        }

        @media (max-width: 1100px) {
          .addons-showcase-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            width: min(900px, calc(100vw - 2rem));
            max-width: 780px;
          }
        }

        @media (min-width: 1280px) {
          .addons-showcase-grid {
            max-width: 1360px;
          }
        }

        @media (max-width: 560px) {
          .addons-showcase-grid {
            grid-template-columns: 1fr;
            gap: 1.35rem;
          }

          .addon-tile,
          .addon-tile:hover {
            height: 315px;
            min-height: 315px;
          }

          .addon-tile-content {
            inset: 1.25rem;
          }
        }
      `}</style>
    </section>
  );
}
