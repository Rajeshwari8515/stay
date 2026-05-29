import React, { useState } from 'react';
import Logo from './Logo';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Add-Ons', href: '#addons' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '80px',
          zIndex: 100,
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          background: 'rgba(250, 249, 246, 0.95)',
          borderBottom: '1px solid var(--border-light)',
          boxShadow: '0 14px 34px rgba(11, 29, 50, 0.12)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          {/* Logo */}
          <a href="#home" style={{ textDecoration: 'none' }}>
            <Logo size={38} />
          </a>

          {/* Desktop Navigation Links */}
          <div
            className="desktop-links"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2.25rem',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-item"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.94rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)', /* Clean slate grey */
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = 'var(--primary)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'var(--text-secondary)';
                }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div
            className="desktop-cta"
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <a
              href="#contact"
              className="btn-glowing"
              style={{
                padding: '0.65rem 1.6rem',
                fontSize: '0.9rem',
                gap: '0.4rem',
              }}
            >
              Book Demo
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            className="mobile-toggle-btn"
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay Menu (Light Themed) */}
      <div
        className={`mobile-menu-drawer ${isMobileMenuOpen ? 'open' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          maxWidth: '320px',
          background: 'var(--bg-white)',
          borderLeft: '1px solid var(--border-light)',
          boxShadow: '-10px 0 30px rgba(17, 24, 39, 0.04)',
          zIndex: 99,
          padding: '6rem 2rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem',
          transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                fontSize: '1.2rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontFamily: 'var(--font-heading)',
              }}
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="btn-glowing"
          style={{
            width: '100%',
            padding: '0.9rem',
            fontSize: '1rem',
            gap: '0.5rem',
          }}
        >
          Book Demo
          <ArrowRight size={18} />
        </a>
      </div>

      <style>{`
        @media (max-width: 991px) {
          .desktop-links, .desktop-cta {
            display: none !important;
          }
          .mobile-toggle-btn {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
