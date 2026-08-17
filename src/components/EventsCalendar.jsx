import React from 'react';
import { upcomingEvents } from '../data/siteData';
import { Calendar, MapPin, Users } from 'lucide-react';

export default function EventsCalendar({ onOpenQuote }) {
  return (
    <section id="events" className="section">
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow">On The Calendar</span>
          <h2>Upcoming &amp; recent showcases</h2>
          <p>A glimpse into the celebrations and corporate assemblies currently in our active production schedule.</p>
        </div>

        <div className="events-row">
          {upcomingEvents.map((evt) => (
            <div key={evt.id} className="event-card">
              <div className="event-img">
                <span className="event-tag">{evt.tag}</span>
                <img src={evt.image} alt={evt.title} loading="lazy" />
              </div>
              <div className="event-body">
                <div className="event-date">
                  <Calendar size={13} style={{ display: 'inline', marginRight: '6px', verticalAlign: '-1px' }} />
                  {evt.date}
                </div>
                <h4>{evt.title}</h4>
                <div className="event-meta">
                  <span>
                    <MapPin size={13} color="var(--gold-dim)" />
                    {evt.venue}, {evt.city}
                  </span>
                  <span>
                    <Users size={13} color="var(--gold-dim)" />
                    {evt.guests}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
