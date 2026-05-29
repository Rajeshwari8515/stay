import { useState } from 'react';
import Logo from './Logo';
import { Send, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const [newsLetterEmail, setNewsLetterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsLetterEmail) return;
    setNewsletterSent(true);
    setNewsLetterEmail('');
  };

  return (
    <footer
      id="contact"
      style={{
        background: '#183247',
        padding: '5rem 0 2rem',
        borderTop: '1px solid var(--border-light)',
        color: 'var(--text-secondary)',
        position: 'relative'
      }}
    >
      <div className="container">
        {/* Main Columns Grid */}
        <div className="footer-grid-layout" style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.9fr 1.25fr', gap: '2.5rem', marginBottom: '4rem', alignItems: 'start' }}>

          {/* Logo & Tagline Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Logo size={36} />
            <p style={{ fontSize: '0.88rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
              "Managing Stays, Made Easy." <br />
              Autonomous, AI-Powered SaaS infrastructure coordinating real-estate operations seamlessly.
            </p>
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '0.5rem' }}>
              {[
                { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>, href: 'https://x.com' },
                { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>, href: 'https://linkedin.com' },
                { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011 13.92 13.92 0 0 0 10.166 0 .075.075 0 0 1 .078.012c.12.097.246.195.373.289a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" /></svg>, href: 'https://discord.com' }
              ].map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(17, 24, 39, 0.04)',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-secondary)',
                    transition: 'all 0.25s ease'
                  }}
                  className="footer-soc-link"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Product Links Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
              Explore Twite Products
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
              <a href="https://erpsales.twite.ai/" className="footer-link">ERP</a>
              <a href="https://hrmssales.twite.ai/" className="footer-link">HRMS</a>
              <a href="https://atssales.twite.ai/" className="footer-link">ATS</a>
              <a href="https://atsales.twite.ai/" className="footer-link">Attendance</a>
              <a href="https://accsales.twite.ai/" className="footer-link">Accounting</a>
            </div>
          </div>

          {/* Newsletter / Contact Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
              Subscribe & Connect
            </h4>

            {/* Newsletter input bar */}
            {!newsletterSent ? (
              <form onSubmit={handleNewsletterSubmit} style={{ display: 'flex', position: 'relative', width: '100%' }}>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={newsLetterEmail}
                  onChange={(e) => setNewsLetterEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 2.75rem 0.75rem 1rem',
                    borderRadius: '50px',
                    border: '1px solid var(--border-light)',
                    background: 'rgba(244, 242, 238, 0.8)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    outline: 'none',
                    transition: 'border 0.25s ease'
                  }}
                  className="newsletter-input"
                />
                <button
                  type="submit"
                  style={{
                    position: 'absolute',
                    right: '4px',
                    top: '4px',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#F3F5F2',
                    transition: 'transform 0.2s ease'
                  }}
                  className="newsletter-submit-btn"
                >
                  <Send size={12} />
                </button>
              </form>
            ) : (
              <p style={{ fontSize: '0.85rem', color: '#22c55e', fontWeight: 600 }}>
                Subscribed to operational logs feed.
              </p>
            )}

            {/* Address / Contact details list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.82rem', marginTop: '0.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={14} style={{ color: 'var(--primary)' }} />
                <a href="https://twite.ai/" className="footer-link">sales@twite.ai</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} style={{ color: 'var(--primary)' }} />
                <span>+91 97888 99948</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <MapPin size={14} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                <span>Twite AI Technologies Pvt. Ltd., Outer Ring Road, Tech Hub, Bengaluru, Karnataka, India</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright banner row */}
        <div
          style={{
            borderTop: '1px solid #FFFFFF',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.8rem',
            color: 'var(--text-muted)'
          }}
        >
          <span className="footer-copyright">(c) 2026 Twite AI Technologies Pvt. Ltd. All rights reserved.</span>
          <div className="footer-legal-links" style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Service</a>
            <a href="#home">SLA Agreement</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link {
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.2s ease;
          line-height: 1.35;
        }
        .footer-link:hover {
          color: var(--primary);
        }

        .footer-legal-links a {
          color: #FFFFFF !important;
          text-decoration: none;
          font-weight: 600;
        }

        .footer-soc-link:hover {
          background: var(--primary) !important;
          color: #F3F5F2 !important;
          border-color: var(--primary) !important;
          transform: translateY(-2px);
        }

        .newsletter-input:focus {
          border-color: var(--primary) !important;
          background: var(--bg-white) !important;
        }

        .contact-form-input:focus {
          border-color: var(--primary) !important;
          background: var(--bg-white) !important;
        }

        .newsletter-submit-btn:hover {
          transform: scale(1.05);
        }

        @media (max-width: 991px) {
          .footer-grid-layout {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 2.5rem !important;
          }
        }

        @media (max-width: 600px) {
          .footer-grid-layout {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .footer-legal-links {
            width: 100%;
            flex-wrap: wrap;
            gap: 0.9rem 1.2rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
