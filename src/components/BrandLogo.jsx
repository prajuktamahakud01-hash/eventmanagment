import React from 'react';

export default function BrandLogo({ size = 'default', showTagline = false }) {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const emblemSize = isLarge ? 48 : isSmall ? 32 : 40;
  const brandFontSize = isLarge ? 28 : isSmall ? 18 : 22;
  const subFontSize = isLarge ? 11 : isSmall ? 8.5 : 9.5;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isLarge ? '14px' : '10px',
        userSelect: 'none',
        textDecoration: 'none',
      }}
    >
      {/* Modern Glowing Prism / Apex Emblem */}
      <svg
        width={emblemSize}
        height={emblemSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, filter: 'drop-shadow(0 4px 12px rgba(255, 90, 31, 0.4))' }}
      >
        <defs>
          <linearGradient id="auraGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF8A00" />
            <stop offset="100%" stopColor="#FF3D00" />
          </linearGradient>
          <linearGradient id="auraGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34E2E4" />
            <stop offset="100%" stopColor="#0693E3" />
          </linearGradient>
          <linearGradient id="auraGrad3" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFA07A" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Geometric Hex / Diamond Facets */}
        <polygon
          points="50,6 90,28 90,72 50,94 10,72 10,28"
          fill="rgba(18, 17, 24, 0.95)"
          stroke="url(#auraGrad1)"
          strokeWidth="3.5"
        />

        {/* Dynamic Inner Wings / 'A' monogram */}
        <path
          d="M50 18 L76 76 L62 76 L50 48 L38 76 L24 76 Z"
          fill="url(#auraGrad1)"
        />
        
        {/* Glowing Cyan Accent Core */}
        <path
          d="M50 26 L62 58 L38 58 Z"
          fill="url(#auraGrad2)"
          opacity="0.9"
        />

        {/* Central Crown Sparkle */}
        <circle cx="50" cy="46" r="3.5" fill="#FFFFFF" />
        <circle cx="50" cy="46" r="7" fill="url(#auraGrad3)" opacity="0.6" />
      </svg>

      {/* Brand Text */}
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: `${brandFontSize}px`,
            fontWeight: 900,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'baseline',
          }}
        >
          <span>AURA</span>
          <span style={{ color: 'var(--primary)', marginLeft: '2px' }}>.</span>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: `${subFontSize}px`,
            fontWeight: 800,
            letterSpacing: '0.36em',
            textTransform: 'uppercase',
            color: 'var(--primary)',
            marginTop: '3px',
          }}
        >
          EVENTZ
        </div>

        {showTagline && (
          <div
            style={{
              fontSize: '11px',
              color: 'var(--text-muted)',
              letterSpacing: '0.06em',
              marginTop: '6px',
            }}
          >
            Pioneers in Transformative Experiences
          </div>
        )}
      </div>
    </div>
  );
}
