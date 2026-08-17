import React from 'react';
import { whyChooseUsData } from '../data/siteData';

export default function WhyChooseUs() {
  return (
    <section id="why" className="section dark-section">
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow" style={{ color: 'var(--gold-2)' }}>Why Choose Us</span>
          <h2>The architectural details other planners miss</h2>
          <p>
            Event planning is fundamentally about peace of mind. Here is how our operational
            standards set your celebration apart.
          </p>
        </div>

        <div className="why-grid">
          {whyChooseUsData.map((item, idx) => (
            <div key={idx} className="why-item">
              <div className="num">{item.num}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
