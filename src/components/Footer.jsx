import React from 'react';
import { siteConfig } from '../data/siteData';
import { ArrowUp, PhoneCall, Mail, MapPin } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-grid-layout">
          {/* Brand Info */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <BrandLogo size="large" showTagline={false} />
            </div>
            <p style={{ fontSize: '14px', lineHeight: '1.7', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Aura Eventz is India's premier innovation-driven event management and
              marketing agency with over 17 years of experience in mega government summits, cultural
              festivals, corporate conclaves, and brand promotions across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links-list">
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#services">Our Services</a>
              </li>
              <li>
                <a href="#recognitions">Recognitions</a>
              </li>
              <li>
                <a href="#moments">Moments We Created</a>
              </li>
              <li>
                <a href="#team">Our Leadership</a>
              </li>
              <li>
                <a href="#insights">Journal &amp; Insights</a>
              </li>
            </ul>
          </div>

          {/* Services Portfolio */}
          <div>
            <div className="footer-col-title">Core Disciplines</div>
            <ul className="footer-links-list">
              <li>
                <a href="#services">Event &amp; VR/AR Experience</a>
              </li>
              <li>
                <a href="#services">Media &amp; Film Production</a>
              </li>
              <li>
                <a href="#services">Concept + Spatial Design</a>
              </li>
              <li>
                <a href="#services">Brand Strategy &amp; ATL/BTL</a>
              </li>
              <li>
                <a href="#services">CSR &amp; Public Initiatives</a>
              </li>
              <li>
                <a href="#services">Mega Festival Architecture</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="footer-col-title">Contact Info</div>
            <ul className="footer-links-list">
              <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <MapPin size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{siteConfig.address}</span>
              </li>
              <li style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '12px' }}>
                <PhoneCall size={16} color="var(--primary)" />
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}>{siteConfig.phone}</a>
              </li>
              <li style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '8px' }}>
                <Mail size={16} color="var(--primary)" />
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>&copy; {new Date().getFullYear()} Aura Eventz Pvt. Ltd. All rights reserved.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            Transforming Ideas into Perfectly Managed Experiences
            <button
              onClick={scrollToTop}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              title="Scroll to Top"
            >
              <ArrowUp size={15} />
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
