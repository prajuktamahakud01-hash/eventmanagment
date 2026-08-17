import React from 'react';
import { processSteps } from '../data/siteData';

export default function Process() {
  return (
    <section id="process" className="section light-bg">
      <div className="container">
        <div className="sec-head center">
          <span className="eyebrow">How We Work</span>
          <h2>Our process, start to finish</h2>
          <p>Four disciplined milestones engineered to keep your planning effortless and transparent.</p>
        </div>

        <div className="process-row">
          {processSteps.map((step, idx) => (
            <div key={idx} className="process-item">
              <div className="process-num">{step.num}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
