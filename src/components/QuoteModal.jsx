import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, Sparkles } from 'lucide-react';

export default function QuoteModal({ isOpen, onClose, initialData }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Mega Festival / Cultural Mela',
    date: '',
    venue: '',
    guests: '',
    budget: '',
    services: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData,
      }));
    }
  }, [initialData]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-overlay-bg" onClick={handleClose}>
      <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-trigger" onClick={handleClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <span className="section-eyebrow">Request a Proposal</span>
            <h3 style={{ fontSize: '26px', color: '#fff', marginBottom: '20px' }}>
              Tell Us About Your Event
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="input-row">
                <div className="input-field-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Asutosh Panda"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="input-field-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="input-field-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. contact@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="input-row">
                <div className="input-field-group">
                  <label>Event Type *</label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    required
                  >
                    <option>Mega Festival / Cultural Mela</option>
                    <option>Corporate Conclave / Leadership Summit</option>
                    <option>Government Conclave / Recruitment Drive</option>
                    <option>Product Launch / Brand Activation</option>
                    <option>Royal Wedding / Celebration</option>
                    <option>Media &amp; Film Production</option>
                    <option>Concept + Spatial Design</option>
                    <option>Other Bespoke Event</option>
                  </select>
                </div>
                <div className="input-field-group">
                  <label>Target Event Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
              </div>

              <div className="input-row">
                <div className="input-field-group">
                  <label>Expected Attendance</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="e.g. 1000"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  />
                </div>
                <div className="input-field-group">
                  <label>Budget Bracket</label>
                  <input
                    type="text"
                    placeholder="e.g. ₹5 - 10 Lakhs"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  />
                </div>
              </div>

              <div className="input-field-group">
                <label>Services &amp; Production Elements Needed</label>
                <input
                  type="text"
                  placeholder="e.g. 3D Staging, Line-Array Sound, Multi-Cam Live, Stalls"
                  value={formData.services}
                  onChange={(e) => setFormData({ ...formData, services: e.target.value })}
                />
              </div>

              <div className="input-field-group">
                <label>Message / Specific Vision</label>
                <textarea
                  placeholder="Any particular objectives, venue requirements, or RFP details..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-glow"
                style={{ width: '100%' }}
                disabled={loading}
              >
                {loading ? (
                  'Transmitting Request...'
                ) : (
                  <>
                    <Sparkles size={16} /> Request Custom Proposal
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '36px 0' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(255, 90, 31, 0.15)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              <CheckCircle2 size={36} />
            </div>
            <h3 style={{ fontSize: '24px', color: '#fff', marginBottom: '10px' }}>
              Request Received
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.7', marginBottom: '24px' }}>
              Thank you, <strong>{formData.name || 'Valued Partner'}</strong>! Our creative director and production team will review your requirements and connect with a bespoke concept presentation within 24 hours.
            </p>
            <button className="btn btn-primary" onClick={handleClose}>
              Done &amp; Return to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
