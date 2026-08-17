import React, { useEffect } from 'react';
import { X, MapPin } from 'lucide-react';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  return (
    <div className="lightbox-fullview" onClick={onClose}>
      <button
        style={{
          position: 'absolute',
          top: '24px',
          right: '24px',
          background: 'rgba(255, 255, 255, 0.12)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          color: '#fff',
          borderRadius: '50%',
          width: '46px',
          height: '46px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 420,
        }}
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <X size={24} />
      </button>

      <div className="lightbox-img-frame" onClick={(e) => e.stopPropagation()}>
        <img src={item.image} alt={item.title} />
        <div className="lightbox-title-caption">
          <span
            style={{
              fontSize: '12px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--primary)',
              fontWeight: 700,
            }}
          >
            {item.categoryLabel}
          </span>
          <h3 style={{ fontSize: '24px', color: '#fff', margin: '4px 0' }}>{item.title}</h3>
          {item.location && (
            <p
              style={{
                fontSize: '13.5px',
                color: 'var(--accent-cyan)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <MapPin size={13} /> {item.location}
            </p>
          )}
          {item.desc && (
            <p style={{ maxWidth: '560px', margin: '8px auto 0', color: 'var(--text-muted)', fontSize: '14px' }}>
              {item.desc}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
