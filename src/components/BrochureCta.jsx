import React from 'react';
import { Download, Sparkles, PhoneCall } from 'lucide-react';
import { siteConfig } from '../data/siteData';

export default function BrochureCta({ onOpenQuote }) {
  const handleDownload = () => {
    alert('Thank you for your interest! The Aura Eventz Corporate Profile & Showcase deck is being prepared for you.');
    onOpenQuote({
      eventType: 'Corporate Brochure & RFP Inquiry',
      message: 'Please send over the full company profile deck and rate card.',
    });
  };

  return (
    <section className="section section-dark-alt" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <div className="container">
        <div className="brochure-banner">
          <div className="brochure-text">
            <span className="section-eyebrow" style={{ color: 'var(--accent-cyan)' }}>
              Corporate Presentation
            </span>
            <h2>Download Our Brochure &amp; Capability Deck</h2>
            <p>
              Get complete insights into our technical capabilities, stage blueprints, client
              portfolio, and event infrastructure across India.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-glow" onClick={handleDownload}>
              <Download size={16} /> Download Brochure
            </button>
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
              className="btn btn-outline"
            >
              <PhoneCall size={16} /> Direct Hotline
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
