import React from 'react';
import { YellowBeesHexLogo } from './Graphics';
import { SHOP_INFO } from '../data/menuData';

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--honey)',
        borderTop: '2.5px solid var(--charcoal)',
        padding: '28px 0',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <YellowBeesHexLogo size={40} />
          <div>
            <div className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
              {SHOP_INFO.name}
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
              {SHOP_INFO.street} • {SHOP_INFO.city}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '18px', fontWeight: 700, fontSize: '0.9rem' }}>
          <a href="#story">Our Buzz</a>
          <a href="#menu">Menu</a>
          <a href="#visit">Visit Us</a>
        </div>

        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
          © {new Date().getFullYear()} {SHOP_INFO.name}. Made with 🍯 &amp; 🔥
        </div>
      </div>
    </footer>
  );
}
