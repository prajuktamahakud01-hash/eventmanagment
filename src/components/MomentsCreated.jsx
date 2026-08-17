import React, { useState } from 'react';
import { momentsCreated } from '../data/siteData';
import { MapPin, Eye } from 'lucide-react';

export default function MomentsCreated({ onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Showcases' },
    { id: 'cultural', label: 'Cultural Festivals', match: 'Cultural Festival' },
    { id: 'state', label: 'State & Govt Summits', match: 'State' },
    { id: 'national', label: 'National Expos', match: 'National' },
    { id: 'empowerment', label: 'Conclaves & Meets', match: 'Conclave' },
  ];

  const filteredMoments =
    activeCategory === 'all'
      ? momentsCreated
      : momentsCreated.filter((m) => {
          const catObj = categories.find((c) => c.id === activeCategory);
          return m.category.toLowerCase().includes(catObj.match.toLowerCase());
        });

  return (
    <section id="moments" className="section section-dark-alt">
      <div className="container">
        <div className="sec-title-wrap center">
          <span className="section-eyebrow">Production Portfolio</span>
          <h2>Moments We Created</h2>
          <p>
            A showcase of mega public events, cultural gatherings, and state galas designed with
            precision, passion, &amp; perfection across India.
          </p>
        </div>

        <div className="portfolio-filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-chip ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="moments-grid">
          {filteredMoments.map((item) => (
            <div
              key={item.id}
              className="moment-card"
              onClick={() =>
                onOpenLightbox &&
                onOpenLightbox({
                  id: item.id,
                  title: item.title,
                  categoryLabel: item.category,
                  location: item.location,
                  image: item.image,
                  desc: item.desc,
                })
              }
              title="Click to view full event photo"
            >
              <div className="moment-img-box">
                <span className="moment-cat-pill">{item.category}</span>
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>

              <div className="moment-info">
                <h4>{item.title}</h4>
                <div className="moment-location">
                  <MapPin size={13} />
                  <span>{item.location}</span>
                </div>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
