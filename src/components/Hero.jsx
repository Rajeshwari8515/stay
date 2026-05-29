import React from 'react';
import {
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function Hero() {
  const stayTypes = [
    'Hotels',
    'PGs',
    'Hostels',
    'Rental Apartments',
    'Restaurants',
    'B&Bs',
    'Co-Living Spaces',
    'Student Accommodations'
  ];

  return (
    <section id="home" className="hero-reference-section">
      <div className="hero-reference-content">
        <div className="hero-market-marquee" aria-label="Twite Stay property types">
          <div className="hero-market-track">
            {[0, 1].map((groupIndex) => (
              <div
                className="hero-market-group"
                key={groupIndex}
                aria-hidden={groupIndex === 1}
              >
                {stayTypes.map((item) => (
                  <span className="hero-market-pill" key={`${item}-${groupIndex}`}>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="badge hero-badge">
          <Sparkles size={16} />
          All-in-one stay management platform
        </div>

        <h1>
          AI-Powered Accommodation <br />
          <span>& Property Management</span>
        </h1>

        <p>
          Twite Stay orchestrates PGs, hotels, restaurants, B&Bs, and rental properties from tenant onboarding to smart attendance, rent collection, analytics, and automation.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="btn-glowing">
            Request Demo
            <ArrowRight size={20} />
          </a>
          <a href="#features" className="btn-secondary-glowing">
            Explore Features
            <ArrowRight size={20} />
          </a>
        </div>
      </div>

      <style>{`
        .hero-reference-section {
          min-height: 100svh;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: 135px 5vw 7rem;
          background: url("/TwiteStay_bg.png") 70% calc(100% + 26px) / cover no-repeat;
          border-bottom: 1px solid rgba(42, 58, 73, 0.18);
          isolation: isolate;
        }

        .hero-reference-section::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 0;
          background:
            linear-gradient(90deg,
              rgba(247, 248, 244, 0.96) 0%,
              rgba(247, 248, 244, 0.94) 16%,
              rgba(247, 248, 244, 0.74) 32%,
              rgba(247, 248, 244, 0.3) 50%,
              rgba(247, 248, 244, 0.05) 68%,
              rgba(10, 22, 34, 0) 100%),
            radial-gradient(ellipse at 16% 52%, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.72) 30%, rgba(255,255,255,0) 64%),
            linear-gradient(180deg, rgba(247,248,244,0.04), rgba(7,17,29,0.07));
          pointer-events: none;
        }

        .hero-reference-section::after {
          content: '';
          position: absolute;
          inset: auto 0 0;
          height: 30%;
          z-index: 0;
          background: linear-gradient(180deg, transparent, rgba(6, 18, 30, 0.28));
          pointer-events: none;
        }

        .hero-reference-content {
          width: min(610px, 100%);
          position: relative;
          z-index: 2;
        }

        .hero-reference-content::before {
          content: '';
          position: absolute;
          inset: -2.4rem -2.8rem -2.7rem -3.2rem;
          z-index: -1;
          background:
            radial-gradient(ellipse at 24% 48%, rgba(255,255,255,0.9), rgba(255,255,255,0.66) 40%, rgba(255,255,255,0) 76%),
            linear-gradient(90deg, rgba(247,248,244,0.72), rgba(247,248,244,0.22), transparent);
          filter: blur(16px);
        }

        .hero-market-marquee {
          width: 100vw;
          margin-left: calc(-1 * 5vw);
          margin-bottom: 1rem;
          padding: 0.38rem 0;
          overflow: hidden;
          border-block: 1px solid rgba(247,248,244,0.54);
          background:
            linear-gradient(135deg, rgba(11,29,50,1) 0%, rgba(18,43,65,0.99) 48%, rgba(47,73,95,0.98) 100%);
          box-shadow:
            0 22px 46px rgba(11,29,50,0.42),
            0 0 0 1px rgba(215,123,37,0.34) inset,
            inset 0 1px rgba(255,255,255,0.2),
            inset 0 -1px rgba(215,123,37,0.2);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
        }

        .hero-market-track {
          width: max-content;
          display: flex;
          align-items: center;
          animation: heroMarquee 34s linear infinite;
        }

        .hero-market-marquee:hover .hero-market-track {
          animation-play-state: paused;
        }

        .hero-market-group {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding-inline: 0.75rem 3rem;
        }

        .hero-market-pill {
          min-height: 40px;
          display: inline-flex;
          align-items: center;
          padding: 0.58rem 0.95rem;
          border: 1px solid rgba(247,248,244,0.62);
          border-radius: 999px;
          color: #F7F8F4;
          background: rgba(247,248,244,0.2);
          box-shadow:
            inset 0 1px rgba(255,255,255,0.3),
            0 8px 18px rgba(3,10,18,0.3);
          font-size: 0.84rem;
          font-weight: 850;
          line-height: 1;
          white-space: nowrap;
          transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        .hero-market-pill:hover {
          transform: translateY(-2px);
          border-color: rgba(241,207,114,0.7);
          background: linear-gradient(145deg, rgba(241,207,114,0.24), rgba(255,255,255,0.12));
          box-shadow: inset 0 1px rgba(255,255,255,0.32), 0 14px 28px rgba(3,10,18,0.34), 0 0 0 3px rgba(241,207,114,0.16);
        }

        @keyframes heroMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .hero-badge {
          background: rgba(247,248,244,0.78);
          border-color: rgba(34, 52, 70, 0.2);
          color: var(--ink);
          box-shadow: 0 12px 34px rgba(24,50,71,0.12), inset 0 1px 0 rgba(255,255,255,0.95);
          margin-bottom: 1.6rem;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .hero-badge svg {
          color: var(--accent-slate);
        }

        .hero-reference-content h1 {
          margin: 0 0 1.55rem;
          color: var(--ink);
          font-size: clamp(2.75rem, 4.1vw, 4.55rem);
          font-weight: 900;
          line-height: 1.03;
          max-width: 600px;
          text-shadow: 0 1px 0 rgba(255,255,255,0.82);
        }

        .hero-reference-content h1 span {
          color: var(--accent-slate);
          display: inline-block;
        }

        .hero-reference-content > p {
          max-width: 520px;
          color: rgba(12, 27, 43, 0.86);
          font-size: clamp(1rem, 1.15vw, 1.13rem);
          line-height: 1.72;
          margin: 0 0 2.25rem;
          font-weight: 600;
          text-shadow: 0 1px 0 rgba(255,255,255,0.78);
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1.1rem;
        }

        .hero-actions a {
          min-width: 170px;
          padding: 1.05rem 1.45rem;
          gap: .7rem;
          justify-content: space-between;
          border-radius: 8px;
        }

        @media (max-width: 1100px) {
          .hero-reference-section {
            padding-bottom: 6rem;
          }
        }

        @media (max-width: 760px) {
          .hero-reference-section {
            padding: 112px 1.25rem 4.25rem;
            align-items: flex-start;
            background-position: 72% calc(100% + 16px);
            min-height: auto;
          }

          .hero-reference-section::before {
            background:
              linear-gradient(180deg, rgba(247,248,244,1) 0%, rgba(247,248,244,0.97) 46%, rgba(247,248,244,0.58) 100%),
              linear-gradient(90deg, rgba(247,248,244,0.98), rgba(247,248,244,0.26) 82%);
          }

          .hero-reference-content::before {
            inset: -1.2rem -1rem -1.4rem -1rem;
            filter: blur(8px);
          }

          .hero-market-marquee {
            width: 100%;
            margin-left: 0;
            margin-bottom: 0.95rem;
            border-radius: 999px;
          }

          .hero-market-track {
            animation-duration: 28s;
          }

          .hero-market-group {
            gap: 0.7rem;
            padding-inline: 0.55rem 2rem;
          }

          .hero-market-pill {
            min-height: 36px;
            padding: 0.52rem 0.78rem;
            font-size: 0.78rem;
          }

          .hero-reference-content h1 {
            font-size: clamp(2.45rem, 12vw, 3.6rem);
          }

          .hero-actions a {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
