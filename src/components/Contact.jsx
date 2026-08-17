import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import { siteConfig } from '../data/siteData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Event Management & Production',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section id="contact" className="section section-dark">
      <div className="container">
        <div className="sec-title-wrap">
          <span className="section-eyebrow">Connect With Us</span>
          <h2>Let's Craft Your Next Milestone Event</h2>
          <p>
            Whether planning a state-level festival, an enterprise leadership conclave, or a
            nationwide brand activation, our directors and producers are ready to assist.
          </p>
        </div>

        <div className="contact-layout-grid">
          {/* Contact Details */}
          <div className="contact-info-panel">
            <div className="contact-card-row">
              <div className="contact-icon-circle">
                <Phone size={22} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '15px', color: '#fff' }}>
                  Direct Phone &amp; Inquiry
                </strong>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                  style={{ color: 'var(--text-muted)', fontSize: '14.5px' }}
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="contact-card-row">
              <div className="contact-icon-circle">
                <Mail size={22} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '15px', color: '#fff' }}>
                  Official Email
                </strong>
                <a
                  href={`mailto:${siteConfig.email}`}
                  style={{ color: 'var(--text-muted)', fontSize: '14.5px' }}
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="contact-card-row">
              <div className="contact-icon-circle">
                <MapPin size={22} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '15px', color: '#fff' }}>
                  Corporate Headquarters
                </strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6', display: 'block' }}>
                  {siteConfig.address}
                </span>
              </div>
            </div>

            <div className="contact-card-row">
              <div className="contact-icon-circle">
                <Clock size={22} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '15px', color: '#fff' }}>
                  Operational Timings
                </strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                  Monday – Sunday: 9:00 AM – 8:30 PM
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-card">
            <h3 style={{ fontSize: '24px', color: '#fff', marginBottom: '20px' }}>
              Send an Official Inquiry
            </h3>

            {!submitted ? (
              <form onSubmit={handleSubmit}>
                <div className="input-row">
                  <div className="input-field-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Asutosh Mohanty"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="input-field-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="input-row">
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
                  <div className="input-field-group">
                    <label>Service Area *</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option>Event Management &amp; Production</option>
                      <option>Media &amp; Film Production</option>
                      <option>Concept + Spatial Design</option>
                      <option>Brand Strategy (ATL/BTL)</option>
                      <option>Mega Festival &amp; Conclave</option>
                    </select>
                  </div>
                </div>

                <div className="input-field-group">
                  <label>Event Details / Message *</label>
                  <textarea
                    required
                    placeholder="Describe your event format, dates, venue preferences, or RFP details..."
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
                    'Transmitting...'
                  ) : (
                    <>
                      <Send size={15} /> Submit Inquiry
                    </>
                  )}
                </button>
              </form>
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
                <h4 style={{ fontSize: '22px', color: '#fff', marginBottom: '8px' }}>
                  Inquiry Received
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', marginBottom: '20px' }}>
                  Thank you! Our director of partner relations will connect with you within 24 hours.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', phone: '', email: '', service: 'Event Management', message: '' });
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
