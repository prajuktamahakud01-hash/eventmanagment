import React from 'react';
import { trustedBrands } from '../data/siteData';

export default function TrustedBy() {
  return (
    <section id="trusted">
      <div className="container">
        <div className="trusted-label">Trusted by families and premier brands across Odisha</div>
        <div className="trusted-row">
          {trustedBrands.map((brand, index) => (
            <div key={index} className="trusted-item">
              <span className="brand">{brand.name}</span>
              <span className="industry">{brand.industry}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
