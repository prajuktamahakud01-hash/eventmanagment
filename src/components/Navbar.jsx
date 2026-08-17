import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteData';
import BrandLogo from './BrandLogo';

export default function Navbar({ onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Recognitions', href: '#recognitions' },
    { label: 'Moments', href: '#moments' },
    { label: 'Our Team', href: '#team' },
    { label: 'Insights', href: '#insights' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav id="nav" className={scrolled ? 'scrolled' : ''}>
        <div className="container nav-inner">
          <a href="#hero" className="brand-logo-link">
            <BrandLogo size="default" />
          </a>

          <div className="nav-menu">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-right-actions">
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
              className="nav-phone-pill"
              title={`Call Direct: ${siteConfig.phone}`}
            >
              <PhoneCall size={14} color="var(--primary)" />
              <span className="nav-phone-text">{siteConfig.phone}</span>
            </a>

            <button
              className="btn btn-primary btn-glow nav-cta-btn"
              onClick={() => onOpenQuote()}
            >
              <Sparkles size={14} /> <span>Get in Touch</span>
            </button>

            <button
              className="menu-toggle-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`mobile-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />
      <div className={`mobile-drawer-box ${mobileOpen ? 'open' : ''}`}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <BrandLogo size="small" />
            <button
              onClick={() => setMobileOpen(false)}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>
          </div>

          <div className="mobile-links-col">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <button
            className="btn btn-primary"
            style={{ width: '100%', marginBottom: '12px' }}
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
          >
            <Sparkles size={15} /> Request a Proposal
          </button>
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
            className="btn btn-outline"
            style={{ width: '100%', display: 'flex' }}
          >
            <PhoneCall size={14} /> {siteConfig.phone}
          </a>
        </div>
      </div>
    </>
  );
}
