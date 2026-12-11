import React from 'react';
import { MapPin } from 'lucide-react';
import { InstagramIcon, YellowBeesHexLogo } from './Graphics';
import { SHOP_INFO } from '../data/menuData';

export function Navbar() {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(255, 253, 245, 0.94)',
        backdropFilter: 'blur(8px)',
        borderBottom: '2.5px solid var(--charcoal)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 0',
          gap: '16px',
        }}
      >
        {/* Brand Lockup */}
        <a
          href="#top"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <YellowBeesHexLogo size={46} />
          <div style={{ lineHeight: 1.05 }}>
            <div
              className="font-display"
              style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--charcoal)' }}
            >
              ZWARMA
            </div>
            <div
              className="font-display"
              style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--amber-deep)' }}
            >
              &amp; YELLOW BEES
            </div>
          </div>
        </a>

        {/* Navigation Links */}
        <nav
          className="desktop-nav"
          aria-label="Primary navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '22px',
            fontWeight: 700,
            fontSize: '0.95rem',
          }}
        >
          <a href="#story" className="nav-link">
            Our Buzz
          </a>
          <a href="#menu" className="nav-link">
            Menu
          </a>
          <a href="#visit" className="nav-link">
            Visit Us
          </a>
        </nav>

        {/* Action Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <a
            href={SHOP_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="pop-btn pop-btn-primary"
            style={{ padding: '8px 16px', fontSize: '0.88rem' }}
          >
            <InstagramIcon size={16} />
            <span className="hide-mobile">{SHOP_INFO.instagramHandle}</span>
          </a>
          <a
            href="#visit"
            className="pop-btn pop-btn-dark"
            style={{ padding: '8px 14px', fontSize: '0.88rem' }}
            aria-label="Find us on Mothilal Street"
          >
            <MapPin size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
