import React from 'react';
import { Flame, MapPin, UtensilsCrossed } from 'lucide-react';
import { HeroIllustration } from './Graphics';
import { SHOP_INFO } from '../data/menuData';

const AWNING_PILLS = ['SHAWARMA', 'GRILLED CHICKEN', 'BBQ'];

export function HeroSection() {
  return (
    <section id="top" className="bg-honeycomb" style={{ padding: '44px 0 64px' }}>
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        {/* Left Copy */}
        <div>
          {/* Storefront Awning Pill Badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
            {AWNING_PILLS.map((pill) => (
              <span
                key={pill}
                className="font-display"
                style={{
                  backgroundColor: 'var(--honey)',
                  color: 'var(--charcoal)',
                  border: '2px solid var(--charcoal)',
                  borderRadius: '999px',
                  padding: '5px 14px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  boxShadow: '2px 2px 0 var(--charcoal)',
                }}
              >
                {pill}
              </span>
            ))}
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.35rem, 5vw, 3.8rem)',
              lineHeight: 1.04,
              margin: '0 0 18px',
              fontWeight: 700,
            }}
          >
            Bold Shawarmas,{' '}
            <span
              style={{
                backgroundColor: 'var(--honey)',
                padding: '0 10px',
                borderRadius: '12px',
                border: '2.5px solid var(--charcoal)',
                display: 'inline-block',
                transform: 'rotate(-1.5deg)',
              }}
            >
              Buzzing
            </span>{' '}
            Vibes!
          </h1>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#3f3a32',
              maxWidth: '50ch',
              margin: '0 0 28px',
            }}
          >
            Welcome to <strong>{SHOP_INFO.name}</strong> in Kumbakonam—where slow-roasted
            Lebanese &amp; Chettinad shawarmas meet smoky charcoal grills, crispy bites, and
            chilled treats.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '28px' }}>
            <a href="#menu" className="pop-btn pop-btn-primary">
              <UtensilsCrossed size={18} />
              Explore the Menu
            </a>
            <a href="#visit" className="pop-btn pop-btn-light">
              <MapPin size={18} />
              Visit Mothilal St
            </a>
          </div>

          {/* Quick highlights strip */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 16px',
              background: '#ffffff',
              border: '2px solid var(--charcoal)',
              borderRadius: '14px',
              fontSize: '0.9rem',
              fontWeight: 600,
            }}
          >
            <Flame size={18} color="#DC2626" />
            <span>Open Daily • {SHOP_INFO.hours}</span>
          </div>
        </div>

        {/* Right Graphical Scene */}
        <div>
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
