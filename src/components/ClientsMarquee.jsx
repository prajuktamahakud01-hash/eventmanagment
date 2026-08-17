import React from 'react';
import { clientLogos, allClientsList } from '../data/siteData';

export default function ClientsMarquee() {
  // Duplicate list to ensure smooth infinite loop
  const marqueeItems = [...clientLogos, ...clientLogos];

  return (
    <section id="clients" className="section section-dark">
      <div className="container">
        <div className="sec-title-wrap center">
          <span className="section-eyebrow">Enterprise &amp; Government Partners</span>
          <h2>Our Key Clients</h2>
          <p>
            Trusted by State Governments, Armed Forces, Fortune conglomerates, and national brands
            to deliver seamless event experiences at scale.
          </p>
        </div>

        {/* Logo Marquee */}
        <div className="marquee-container">
          <div className="marquee-track">
            {marqueeItems.map((client, index) => (
              <div key={index} className="client-logo-card" title={client.name}>
                <img src={client.logo} alt={client.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* Client Tags Cloud */}
        <div className="clients-pill-cloud">
          {allClientsList.map((name, i) => (
            <span key={i} className="client-tag-pill">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
