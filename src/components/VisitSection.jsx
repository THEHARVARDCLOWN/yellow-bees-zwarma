import React from 'react';
import { Clock, ExternalLink, MapPin } from 'lucide-react';
import { InstagramIcon } from './Graphics';
import { SHOP_INFO } from '../data/menuData';

export function VisitSection() {
  return (
    <section id="visit" className="section-pad bg-honey-dots">
      <div className="container">
        <div
          className="pop-card"
          style={{
            backgroundColor: 'var(--charcoal)',
            color: '#FFFDF5',
            padding: 'clamp(26px, 4vw, 48px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          {/* Left Info */}
          <div>
            <span
              className="font-display"
              style={{
                display: 'inline-block',
                background: 'var(--honey)',
                color: 'var(--charcoal)',
                borderRadius: '999px',
                padding: '5px 14px',
                fontSize: '0.82rem',
                fontWeight: 700,
                marginBottom: '14px',
              }}
            >
              📍 DROP BY THE HIVE
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.9rem, 3.5vw, 2.7rem)',
                margin: '0 0 12px',
                color: '#FFFDF5',
              }}
            >
              Find Us in Kumbakonam
            </h2>
            <p style={{ color: '#E7E5E4', margin: '0 0 24px', maxWidth: '46ch' }}>
              Craving a late-evening shawarma roll or smoky grilled chicken? Swing by our
              bright yellow storefront for dine-in or quick takeaway!
            </p>

            <div style={{ display: 'grid', gap: '14px', marginBottom: '26px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={20} color="#FACC15" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontWeight: 700 }}>{SHOP_INFO.street}</div>
                  <div style={{ color: '#D6D3D1', fontSize: '0.94rem' }}>
                    {SHOP_INFO.landmark}, {SHOP_INFO.city}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <Clock size={20} color="#FACC15" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <div style={{ fontWeight: 700 }}>Opening Hours</div>
                  <div style={{ color: '#D6D3D1', fontSize: '0.94rem' }}>{SHOP_INFO.hours}</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href={SHOP_INFO.mapsQueryUrl}
                target="_blank"
                rel="noreferrer"
                className="pop-btn pop-btn-primary"
              >
                <MapPin size={17} />
                Open in Google Maps
                <ExternalLink size={15} />
              </a>
              <a
                href={SHOP_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="pop-btn pop-btn-light"
              >
                <InstagramIcon size={17} />
                {SHOP_INFO.instagramHandle}
              </a>
            </div>
          </div>

          {/* Right Graphical Mini-Map Card */}
          <div
            style={{
              background: '#FEF9C3',
              color: 'var(--charcoal)',
              borderRadius: '18px',
              border: '3px solid var(--honey)',
              padding: '22px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <svg
              viewBox="0 0 360 230"
              fill="none"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              aria-label="Stylized map illustration of Mothilal Street, Kumbakonam"
            >
              {/* Stylized street grid */}
              <rect x="0" y="0" width="360" height="230" rx="14" fill="#FFFDF5" />
              <path d="M0 115 L360 115" stroke="#FDE047" strokeWidth="28" />
              <path d="M0 115 L360 115" stroke="#1A1814" strokeWidth="3" strokeDasharray="10 8" />
              <path d="M180 0 L180 230" stroke="#FDE047" strokeWidth="22" />
              <path d="M180 0 L180 230" stroke="#1A1814" strokeWidth="2.5" strokeDasharray="8 8" />

              {/* Landmark block: Seematti */}
              <rect
                x="22"
                y="148"
                width="136"
                height="46"
                rx="10"
                fill="#E7E5E4"
                stroke="#1A1814"
                strokeWidth="2.5"
              />
              <text
                x="90"
                y="175"
                textAnchor="middle"
                fill="#1A1814"
                fontFamily="Fredoka, sans-serif"
                fontWeight="600"
                fontSize="10.5"
              >
                Seematti Super Market
              </text>

              {/* Street Label */}
              <rect x="208" y="102" width="126" height="26" rx="8" fill="#1A1814" />
              <text
                x="271"
                y="119"
                textAnchor="middle"
                fill="#FACC15"
                fontFamily="Fredoka, sans-serif"
                fontWeight="700"
                fontSize="11.5"
              >
                MOTHILAL STREET
              </text>

              {/* Shop Pin */}
              <g transform="translate(150, 26)">
                <path
                  d="M30 0 C13.4 0 0 13.4 0 30 C0 50 30 76 30 76 C30 76 60 50 60 30 C60 13.4 46.6 0 30 0 Z"
                  fill="#FACC15"
                  stroke="#1A1814"
                  strokeWidth="3.5"
                />
                <circle cx="30" cy="29" r="13" fill="#1A1814" />
                <text
                  x="30"
                  y="33"
                  textAnchor="middle"
                  fill="#FACC15"
                  fontFamily="Fredoka, sans-serif"
                  fontWeight="700"
                  fontSize="11"
                >
                  YB
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
