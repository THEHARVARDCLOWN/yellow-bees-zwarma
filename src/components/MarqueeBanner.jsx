import React from 'react';

const TICKER_ITEMS = [
  'CLASSIC SHAWARMA',
  'CHETTINAD FUSION',
  'PERI-PERI ROLLS',
  'ROTISSERIE GRILL',
  'CHARCOAL BBQ',
  'CRISPY LOLLIPOPS',
  'THICK SHAKES & SOFTIES',
];

export function MarqueeBanner() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="marquee-wrapper"
      style={{
        backgroundColor: 'var(--charcoal)',
        color: 'var(--honey)',
        borderTop: '2.5px solid var(--charcoal)',
        borderBottom: '2.5px solid var(--charcoal)',
        padding: '13px 0',
        overflow: 'hidden',
      }}
    >
      <div className="marquee-track">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="font-display"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '18px',
              paddingRight: '26px',
              fontSize: '1.02rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
            }}
          >
            <span>{label}</span>
            <span style={{ color: '#FFFDF5' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
