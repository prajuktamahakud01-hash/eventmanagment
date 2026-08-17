import React, { useState } from 'react';
import { insightsStories } from '../data/siteData';
import { ArrowRight, X, Calendar, Sparkles } from 'lucide-react';

export default function Blog() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section id="insights" className="section section-dark">
      <div className="container">
        <div className="sec-title-wrap center">
          <span className="section-eyebrow">Industry Journal</span>
          <h2>Latest Insights &amp; Stories</h2>
          <p>
            Stay updated with our latest production ideas, industry trends, and deep-dive stories
            behind the mega events we create.
          </p>
        </div>

        <div className="insights-grid">
          {insightsStories.map((post) => (
            <div
              key={post.id}
              className="insight-card"
              onClick={() => setSelectedArticle(post)}
            >
              <div className="insight-img-wrap">
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>

              <div className="insight-body">
                <span className="insight-tag">{post.tag} • {post.date}</span>
                <h4>{post.title}</h4>
                <p>{post.excerpt}</p>
                <div className="insight-read-more">
                  <span>Read full case story</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedArticle && (
        <div
          className="modal-overlay-bg"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="modal-content-card"
            style={{ maxWidth: '720px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-trigger"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <span className="section-eyebrow">{selectedArticle.tag} • {selectedArticle.date}</span>
            <h3 style={{ fontSize: '26px', color: '#fff', margin: '8px 0 16px', lineHeight: '1.25' }}>
              {selectedArticle.title}
            </h3>

            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              style={{ width: '100%', borderRadius: '8px', marginBottom: '20px' }}
            />

            <p style={{ fontSize: '15.5px', color: 'var(--text-light)', lineHeight: '1.8', marginBottom: '16px' }}>
              {selectedArticle.content}
            </p>

            <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: '1.75' }}>
              Aura Eventz continues to pioneer high-magnitude event architecture across India,
              combining creative storytelling with logistical mastery.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
