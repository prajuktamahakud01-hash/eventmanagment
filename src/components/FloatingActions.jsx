import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteData';

export default function FloatingActions({ onOpenQuote }) {
  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      'Hello Aura Eventz! I would like to inquire about event management, media production, and staging services.'
    );
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="floating-actions-container">
      {/* Circular Instant Proposal Button */}
      <button
        className="floating-quote-btn"
        onClick={() => onOpenQuote()}
        aria-label="Instant Proposal"
        title="Instant Proposal"
      >
        <Sparkles size={22} />
        <span className="floating-quote-tooltip">Instant Proposal</span>
      </button>

      {/* Circular WhatsApp Button */}
      <button
        className="floating-wa-btn"
        onClick={handleWhatsApp}
        aria-label="WhatsApp Aura Eventz"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={26} />
        <span className="floating-quote-tooltip" style={{ right: '62px' }}>
          WhatsApp Us
        </span>
      </button>
    </div>
  );
}
