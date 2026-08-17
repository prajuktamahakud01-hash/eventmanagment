import React from 'react';
import { Sparkles, CalendarCheck } from 'lucide-react';

export default function CtaBanner({ onOpenQuote }) {
  return (
    <section id="cta-banner">
      <div className="container">
        <span className="eyebrow">Ready When You Are</span>
        <h2>Let's start planning your event</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '540px', margin: '0 auto 32px', fontSize: '16px' }}>
          Schedule a free exploratory consultation. We'll listen to your ideas and share a bespoke vision board with transparent pricing.
        </p>
        <button className="btn btn-gold" onClick={() => onOpenQuote()}>
          <CalendarCheck size={16} /> Plan Your Event Today
        </button>
      </div>
    </section>
  );
}
