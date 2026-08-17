import React, { useState, useEffect } from 'react';
import { heroSlides } from '../data/siteData';
import { ChevronLeft, ChevronRight, Sparkles, Eye } from 'lucide-react';

export default function Hero({ onOpenQuote }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = heroSlides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const current = heroSlides[currentSlide];

  return (
    <section id="hero" className="hero-slider-section">
      {/* Background Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="hero-bg-img"
          />
          <div className="hero-overlay-gradient" />
        </div>
      ))}

      {/* Hero Content Overlay */}
      <div className="container hero-content-wrapper">
        <div className="hero-badge-pill">
          <Sparkles size={14} color="var(--primary)" />
          <span>{current.badge}</span>
        </div>

        <h1>{current.title}</h1>
        <p>{current.desc}</p>

        <div className="hero-btn-row">
          <button className="btn btn-primary btn-glow" onClick={() => onOpenQuote()}>
            <Sparkles size={16} /> Plan Your Event
          </button>
          <a href="#moments" className="btn btn-outline">
            <Eye size={16} /> View Our Moments
          </a>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        className="hero-nav-arrow hero-nav-prev"
        onClick={handlePrev}
        aria-label="Previous slide"
      >
        <ChevronLeft size={26} />
      </button>
      <button
        className="hero-nav-arrow hero-nav-next"
        onClick={handleNext}
        aria-label="Next slide"
      >
        <ChevronRight size={26} />
      </button>

      {/* Indicator Bars */}
      <div className="hero-dots-row">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            className={`hero-dot ${idx === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
