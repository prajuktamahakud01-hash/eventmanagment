import React, { useState } from 'react';
import { portfolioCategories, portfolioItems } from '../data/siteData';
import { Maximize2, MapPin } from 'lucide-react';

export default function Portfolio({ onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems =
    activeFilter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.cat === activeFilter);

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="sec-head center">
          <span className="eyebrow">Our Work</span>
          <h2>A look inside our recent productions</h2>
          <p>Explore our craft across weddings, corporate conventions, milestone themes, and bespoke decor installations.</p>
        </div>

        <div className="filter-row">
          {portfolioCategories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="masonry" id="masonryGrid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="masonry-item"
              onClick={() => onOpenLightbox(item)}
              title="Click to view full photo"
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="masonry-overlay">
                <span className="cat-label">{item.categoryLabel}</span>
                <div className="work-title">{item.title}</div>
                <div className="work-loc">
                  <MapPin size={11} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                  {item.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
