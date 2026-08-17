import React from 'react';
import { teamMembers } from '../data/siteData';

export default function TeamShowcase() {
  return (
    <section id="team" className="section section-dark-alt">
      <div className="container">
        <div className="sec-title-wrap center">
          <span className="section-eyebrow">Leadership &amp; Execution Squad</span>
          <h2>Minds Behind the Moments</h2>
          <p>
            The creative and operational force shaping every unforgettable experience with passion,
            domain mastery, and relentless precision.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-card">
              <div className="team-photo-wrap">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                />
              </div>

              <div className="team-card-body">
                <div>
                  <h4>{member.name}</h4>
                  <div className="team-role-tag">{member.role}</div>
                  <p>{member.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
