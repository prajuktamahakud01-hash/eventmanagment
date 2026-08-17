import React, { useState, useEffect } from 'react';
import { wellWishers } from '../data/siteData';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const total = wellWishers.length;

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 7000);
    return () => clearInterval(timer);
  }, [isHovered, total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const current = wellWishers[currentIndex];

  return (
    <section id="testimonials" className="section section-dark-alt">
      <div className="container">
        <div className="sec-title-wrap center">
          <span className="section-eyebrow">Client Endorsements</span>
          <h2>What Our Well-Wishers Say</h2>
          <p>
            Insights and testimonials from state leaders, corporate heads, and festival directors
            who experienced Aura Eventz's execution excellence.
          </p>
        </div>

        <div
          className="testimonial-box-slider"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="testimonial-card-item">
            <img
              src={current.image}
              alt={current.name}
              className="client-avatar-img"
            />

            <div className="test-content-text">
              <p>"{current.quote}"</p>
              <div className="test-author-name">{current.name}</div>
              <div className="test-author-role">{current.role} • {current.date}</div>

              <div style={{ marginTop: '10px' }}>
                {[...Array(current.stars)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill="var(--accent-gold)"
                    color="var(--accent-gold)"
                    style={{ display: 'inline', marginRight: '3px' }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <button
            className="hero-nav-arrow hero-nav-prev"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            style={{ left: '-28px' }}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="hero-nav-arrow hero-nav-next"
            onClick={handleNext}
            aria-label="Next testimonial"
            style={{ right: '-28px' }}
          >
            <ChevronRight size={24} />
          </button>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '30px' }}>
            {wellWishers.map((_, idx) => (
              <button
                key={idx}
                className={`hero-dot ${idx === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
