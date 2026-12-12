import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Cpu, Menu, X } from 'lucide-react';

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    if (onNavigate) onNavigate(id);
    else document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
    setMenuOpen(false);
  };

  const navItems = [
    { label: '3D Plant', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'How It Works', id: 'tech-journey' },
    { label: 'Technologies', id: 'technologies' },
    { label: 'Products', id: 'products' },
    { label: 'Projects', id: 'projects' },
    { label: 'Industries', id: 'industries' },
    { label: 'Why Us', id: 'why-choose-us' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <header
      className="site-navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 50,
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        background: scrolled
          ? 'rgba(15, 18, 17, 0.92)'
          : 'linear-gradient(to bottom, rgba(13, 15, 14, 0.9) 0%, rgba(13, 15, 14, 0) 100%)',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(191, 197, 195, 0.15)' : '1px solid transparent',
        padding: scrolled ? '12px 36px' : '20px 48px'
      }}
    >
      <div
        className="site-navbar__inner"
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Brand identity combining both companies */}
        <div className="site-navbar__brand" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #497D57 0%, #151817 100%)',
                border: '1px solid rgba(73, 125, 87, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 15px rgba(73, 125, 87, 0.35)'
              }}
            >
              <Cpu size={18} color="#FFFFFF" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="site-navbar__brand-name" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  className="site-navbar__tagline"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '15px',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: '#FFFFFF'
                  }}
                >
                  UZZALA
                </span>
                <span style={{ color: '#497D57', fontSize: '13px', fontWeight: 300 }}>✕</span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '15px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: '#BFC5C3'
                  }}
                >
                  AIRSHUDDHI
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '9px',
                  letterSpacing: '0.14em',
                  color: 'rgba(191, 197, 195, 0.7)',
                  textTransform: 'uppercase'
                }}
              >
                Bio-Energy & Gas Systems
              </span>
            </div>
          </div>
        </div>

        {/* Navigation links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }} className="site-navbar__desktop-nav hidden-mobile">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSection(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: '#BFC5C3',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.02em',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                padding: '4px 0'
              }}
              onMouseEnter={(e) => (e.target.style.color = '#FFFFFF')}
              onMouseLeave={(e) => (e.target.style.color = '#BFC5C3')}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="site-navbar__actions" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            className="site-navbar__consult"
            onClick={() => scrollToSection('contact')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 18px',
              borderRadius: '8px',
              background: 'linear-gradient(180deg, #242c27 0%, #171d19 100%)',
              border: '1px solid rgba(191, 197, 195, 0.25)',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#497D57';
              e.currentTarget.style.boxShadow = '0 0 16px rgba(73, 125, 87, 0.35)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(191, 197, 195, 0.25)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.4)';
            }}
          >
            <span>Consult Engineers</span>
            <ArrowUpRight size={14} color="#BFC5C3" />
          </button>
          <button
            className="site-navbar__mobile-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className={`site-navbar__mobile-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => scrollToSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
