import React from 'react';
import { packagesData } from '../data/siteData';
import { Sparkles, Check } from 'lucide-react';

export default function Packages({ onSelectPackage }) {
  return (
    <section id="packages" className="section">
      <div className="container">
        <div className="sec-head center">
          <span className="eyebrow">Curated Packages</span>
          <h2>Find the scale that fits your event</h2>
          <p>
            Every event is priced to its own bespoke requirements &mdash; these foundational tiers
            serve as an ideal starting framework for our conversation.
          </p>
        </div>

        <div className="pkg-row">
          {packagesData.map((pkg) => (
            <div key={pkg.id} className={`pkg-card ${pkg.featured ? 'featured' : ''}`}>
              <div>
                {pkg.badge && <span className="pkg-badge">{pkg.badge}</span>}
                <div className="pkg-tier">{pkg.tier} Tier</div>
                <h3>{pkg.name}</h3>
                <div className="pkg-price-tag">Starting from {pkg.startingPrice}</div>
                <div className="pkg-desc">{pkg.desc}</div>

                <ul>
                  {pkg.features.map((feat, i) => (
                    <li key={i}>
                      <Check
                        size={15}
                        color="var(--gold)"
                        style={{ flexShrink: 0, marginTop: '3px' }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  className={`btn ${pkg.featured ? 'btn-gold' : 'btn-outline-dark'}`}
                  style={{ width: '100%' }}
                  onClick={() => onSelectPackage(pkg)}
                >
                  <Sparkles size={14} /> Request {pkg.tier} Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
