import React, { useState } from 'react';
import { Calculator, Sparkles, Check, ArrowRight } from 'lucide-react';

const eventTypeMultipliers = {
  'Mega Festival / Cultural Mela': { baseRate: 350000, perGuest: 250, minGuests: 1000 },
  'Corporate Conclave / Leadership Summit': { baseRate: 200000, perGuest: 500, minGuests: 200 },
  'Government Conclave / Recruitment Drive': { baseRate: 400000, perGuest: 180, minGuests: 1500 },
  'Product Launch / Brand Activation': { baseRate: 150000, perGuest: 400, minGuests: 150 },
  'Royal Wedding / Celebration': { baseRate: 250000, perGuest: 700, minGuests: 300 },
};

const availableAddons = [
  { id: 'av', label: 'Pro Line-Array Sound & Intelligent Trussing', cost: 95000 },
  { id: 'ar_vr', label: '3D Projection Mapping & Immersive AR/VR', cost: 120000 },
  { id: 'drone', label: 'Curtain Raiser Film & Drone Multi-Cam Live', cost: 65000 },
  { id: 'artists', label: 'Celebrity, Anchor & Live Band Curation', cost: 150000 },
  { id: 'vip', label: 'VIP Protocol, Dignitary Concierge & Security', cost: 45000 },
  { id: 'stall', label: 'Custom Modular Stalls & Exhibition Pavilions', cost: 85000 },
];

export default function CostEstimator({ onOpenQuoteWithEstimate }) {
  const [eventType, setEventType] = useState('Mega Festival / Cultural Mela');
  const [guests, setGuests] = useState(500);
  const [selectedAddons, setSelectedAddons] = useState(['av', 'drone', 'artists']);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentConfig = eventTypeMultipliers[eventType];
  const baseCost = currentConfig.baseRate;
  const guestCost = guests * currentConfig.perGuest;
  const addonsCost = selectedAddons.reduce((sum, addonId) => {
    const found = availableAddons.find((a) => a.id === addonId);
    return sum + (found ? found.cost : 0);
  }, 0);

  const totalCost = baseCost + guestCost + addonsCost;

  const formatLakhs = (val) => {
    const inLakhs = (val / 100000).toFixed(2);
    return `₹${inLakhs} Lakhs*`;
  };

  const handleBookEstimate = () => {
    const addonNames = selectedAddons
      .map((id) => availableAddons.find((a) => a.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    if (onOpenQuoteWithEstimate) {
      onOpenQuoteWithEstimate({
        eventType: eventType,
        guests: guests.toString(),
        budget: formatLakhs(totalCost),
        services: addonNames,
      });
    }
  };

  return (
    <section id="estimator" className="section section-dark">
      <div className="container">
        <div className="sec-title-wrap center">
          <span className="section-eyebrow">Interactive Estimator</span>
          <h2>Calculate Your Event Investment</h2>
          <p>
            Estimate initial production and operational budgets tailored for festivals, conclaves,
            brand launches, and multi-day exhibitions.
          </p>
        </div>

        <div className="estimator-card" style={{ background: 'var(--bg-card)', border: '1px solid rgba(255, 90, 31, 0.3)' }}>
          <div className="estimator-grid">
            <div className="estimator-controls">
              {/* Event Type */}
              <div className="calc-group">
                <label style={{ color: 'var(--primary)' }}>1. Select Event / Production Format</label>
                <div className="calc-types">
                  {Object.keys(eventTypeMultipliers).map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`type-btn ${eventType === type ? 'active' : ''}`}
                      onClick={() => setEventType(type)}
                      style={{ fontSize: '12px' }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guests */}
              <div className="calc-group">
                <label style={{ color: 'var(--primary)' }}>2. Expected Attendance / Footfall</label>
                <div className="slider-container">
                  <div className="slider-labels">
                    <span>Target Scale</span>
                    <strong style={{ color: '#fff', fontSize: '20px' }}>{guests} Attendees</strong>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    step="50"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="calc-slider"
                    style={{ accentColor: 'var(--primary)' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)' }}>
                    <span>Corporate (100)</span>
                    <span>Festival (1,000)</span>
                    <span>Mega Conclave (5,000+)</span>
                  </div>
                </div>
              </div>

              {/* Add-ons */}
              <div className="calc-group">
                <label style={{ color: 'var(--primary)' }}>3. Production Elements &amp; Media</label>
                <div className="addons-grid">
                  {availableAddons.map((addon) => {
                    const isSelected = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        className={`addon-pill ${isSelected ? 'active' : ''}`}
                        onClick={() => toggleAddon(addon.id)}
                        style={isSelected ? { borderColor: 'var(--primary)', color: '#fff', background: 'rgba(255, 90, 31, 0.15)' } : {}}
                      >
                        <div
                          style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '2px',
                            border: '1px solid currentColor',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {isSelected && <Check size={12} />}
                        </div>
                        <span>{addon.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Total summary */}
            <div className="estimator-summary" style={{ background: 'var(--bg-dark-3)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div>
                <div className="est-total-label">Estimated Investment</div>
                <div className="est-price" style={{ color: 'var(--primary)', fontSize: '38px' }}>
                  {formatLakhs(totalCost)}
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                  *Baseline logistical &amp; production estimate. Final figures subject to venue
                  acoustics, artist rider specifications, and customized 3D fabrication.
                </p>

                <ul className="est-breakdown">
                  <li>
                    <span>Event Format</span>
                    <span style={{ color: '#fff' }}>{eventType.split('/')[0]}</span>
                  </li>
                  <li>
                    <span>Capacity Target</span>
                    <span style={{ color: '#fff' }}>{guests} Delegates</span>
                  </li>
                  <li>
                    <span>Production Elements</span>
                    <span style={{ color: '#fff' }}>{selectedAddons.length} Inclusions</span>
                  </li>
                </ul>
              </div>

              <button className="btn btn-primary btn-glow" style={{ width: '100%' }} onClick={handleBookEstimate}>
                <Sparkles size={15} /> Lock In Proposal <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
