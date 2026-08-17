import React from 'react';
import { flagshipServices } from '../data/siteData';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="section section-dark-alt">
      <div className="container">
        <div className="sec-title-wrap center">
          <span className="section-eyebrow">Service Portfolio</span>
          <h2>Explore Our Service Portfolio</h2>
          <p>
            We offer comprehensive end-to-end event and marketing solutions engineered for
            corporates, government bodies, national brands, and grand institutions.
          </p>
        </div>

        <div className="flagship-grid">
          {flagshipServices.map((svc) => (
            <div key={svc.id} className="service-box">
              <div className="service-img-wrap">
                <span className="service-num-badge">{svc.num}</span>
                <img src={svc.image} alt={svc.title} loading="lazy" />
              </div>

              <div className="service-body">
                <div>
                  <h3>{svc.title}</h3>
                  <div className="service-subtitle">{svc.subtitle}</div>
                  <p>{svc.desc}</p>

                  <ul className="service-feature-list">
                    {svc.features.map((feat, i) => (
                      <li key={i}>
                        <CheckCircle2 size={14} color="var(--primary)" style={{ flexShrink: 0 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className="service-inquire-btn"
                  onClick={() => onSelectService && onSelectService(svc.title)}
                >
                  <span>Inquire For {svc.title}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
