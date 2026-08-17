import React from 'react';
import { Award, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export default function About({ onOpenQuote }) {
  return (
    <section id="about" className="section section-dark">
      <div className="container">
        <div className="about-split-grid">
          {/* Left Realistic Entrance Composition */}
          <div className="about-img-composition">
            <div className="corporate-entrance-box">
              {/* Background Architectural Office Studio Image */}
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                alt="Aura Eventz Corporate Headquarters"
                className="entrance-bg-img"
              />

              {/* Realistic 3D Wall Backlight & Spotlights */}
              <div className="entrance-spotlight-cone" />
              <div className="entrance-spotlight-cone-right" />

              {/* Real 3D Illuminated Backlit Signage Board */}
              <div className="entrance-signage-board">
                <div className="signage-emblem-wrap">
                  <svg width="44" height="44" viewBox="0 0 100 100" fill="none">
                    <polygon
                      points="50,6 90,28 90,72 50,94 10,72 10,28"
                      fill="rgba(18, 17, 24, 0.95)"
                      stroke="#FF5A1F"
                      strokeWidth="4"
                    />
                    <path d="M50 18 L76 76 L62 76 L50 48 L38 76 L24 76 Z" fill="#FF5A1F" />
                    <circle cx="50" cy="46" r="6" fill="#34E2E4" />
                  </svg>
                </div>

                <div className="signage-main-text">
                  <span className="signage-aura">AURA</span>
                  <span className="signage-dot">.</span>
                </div>

                <div className="signage-sub-text">
                  <span>E V E N T Z</span>
                </div>

                <div className="signage-tagline-text">
                  HEADQUARTERS &amp; DESIGN ATELIER • BHUBANESWAR
                </div>
              </div>
            </div>

            <div className="about-founder-badge">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
                alt="Aryan Kapoor"
                className="founder-thumb"
              />
              <div>
                <strong style={{ display: 'block', fontSize: '15px', color: '#fff' }}>
                  Aryan Kapoor
                </strong>
                <span style={{ fontSize: '12px', color: 'var(--primary)' }}>
                  Founder &amp; Managing Director
                </span>
              </div>
            </div>
          </div>

          {/* Right Text */}
          <div className="about-text-col">
            <span className="section-eyebrow">About Aura Eventz</span>
            <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', marginBottom: '18px', color: '#fff' }}>
              India's Premier Pioneers in Transformative Events &amp; Experiences
            </h2>

            <p>
              Aura Eventz, a dynamic innovation-driven event management and marketing agency,
              boasts over 17 years of expertise. We specialize in ATL/BTL activations, media buying,
              CSR initiatives, and brand promotions, crafting memorable experiences for brands nationwide.
            </p>

            <p>
              Proud partners to prestigious clients including State Governments, INS Chilka, SAIL, GAIL,
              DAV, IRCTC, POWERGRID, Xiaomi, Samsung, Nestlé, ICICI Bank, and over 500 others. Our portfolio
              showcases deep domain knowledge, innovative strategies, creative excellence, and unwavering
              commitment to exceptional results across India.
            </p>

            <div className="about-pillars">
              <div className="pillar-card">
                <strong>ATL &amp; BTL Activations</strong>
                <span>Pan-India public outreach &amp; marketing</span>
              </div>
              <div className="pillar-card">
                <strong>Mega Conclave Production</strong>
                <span>Conferences, summits &amp; state festivals</span>
              </div>
              <div className="pillar-card">
                <strong>CSR &amp; Public Drives</strong>
                <span>High-impact social and government campaigns</span>
              </div>
              <div className="pillar-card">
                <strong>High-Tech Staging &amp; AV</strong>
                <span>Line-array acoustics, AR/VR &amp; 3D projection</span>
              </div>
            </div>

            <div style={{ marginTop: '30px' }}>
              <button className="btn btn-primary" onClick={() => onOpenQuote()}>
                <Sparkles size={15} /> Partner With Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
