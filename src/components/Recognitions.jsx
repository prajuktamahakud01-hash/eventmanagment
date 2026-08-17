import React from 'react';
import { recognitionsData } from '../data/siteData';
import { Award, Eye } from 'lucide-react';

export default function Recognitions({ onOpenLightbox }) {
  return (
    <section id="recognitions" className="section section-dark">
      <div className="container">
        <div className="sec-title-wrap center">
          <span className="section-eyebrow">Milestones of Honor</span>
          <h2>Recognitions &amp; Certifications</h2>
          <p>
            Honored with prestigious awards and departmental appreciations for outstanding
            execution of cultural festivals, government summits, and brand activations across India.
          </p>
        </div>

        <div className="recognitions-grid">
          {recognitionsData.map((cert) => (
            <div
              key={cert.id}
              className="cert-card"
              onClick={() =>
                onOpenLightbox &&
                onOpenLightbox({
                  id: cert.id,
                  title: cert.title,
                  categoryLabel: 'Award & Citation',
                  location: 'State & National Level',
                  image: cert.image,
                  desc: 'Official certificate of excellence presented to Aura Eventz.',
                })
              }
              title="Click to zoom certificate"
            >
              <div className="cert-img-wrap">
                <img src={cert.image} alt={cert.title} loading="lazy" />
              </div>
              <div className="cert-title">{cert.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
