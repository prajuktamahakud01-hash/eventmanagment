import React from 'react';
import { statMetrics } from '../data/siteData';

export default function StatsCounter() {
  return (
    <div className="stats-strip">
      <div className="container">
        <div className="stats-grid">
          {statMetrics.map((stat) => (
            <div key={stat.id} className="stat-item-box">
              <img
                src={stat.icon}
                alt={stat.label}
                className="stat-icon-img"
              />
              <div>
                <div className="stat-val">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-sub">{stat.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
