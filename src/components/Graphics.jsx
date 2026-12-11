import React from 'react';

export function InstagramIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

/**
 * Hexagon emblem inspired by the Yellow Bees counter sign in Kumbakonam.
 */
export function YellowBeesHexLogo({ size = 56 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Yellow Bees Logo"
    >
      {/* Outer hexagon */}
      <polygon
        points="60,12 108,38 108,90 60,116 12,90 12,38"
        fill="#FACC15"
        stroke="#1A1814"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Inner cream hexagon */}
      <polygon
        points="60,20 100,42 100,86 60,108 20,86 20,42"
        fill="#FFFDF5"
        stroke="#1A1814"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Cute Bee perched at top */}
      <g transform="translate(60, 26)">
        <ellipse
          cx="-9"
          cy="-4"
          rx="8"
          ry="5"
          fill="#FFFDF5"
          stroke="#1A1814"
          strokeWidth="2.5"
          className="animate-wing"
        />
        <ellipse
          cx="9"
          cy="-4"
          rx="8"
          ry="5"
          fill="#FFFDF5"
          stroke="#1A1814"
          strokeWidth="2.5"
          className="animate-wing"
        />
        <ellipse
          cx="0"
          cy="4"
          rx="12"
          ry="8.5"
          fill="#FACC15"
          stroke="#1A1814"
          strokeWidth="2.5"
        />
        <path d="M-4 -3.5 L-4 11.5" stroke="#1A1814" strokeWidth="3" />
        <path d="M4 -3.5 L4 11.5" stroke="#1A1814" strokeWidth="3" />
        <circle cx="8" cy="2" r="1.5" fill="#1A1814" />
      </g>
      {/* Stacked YELLOW BEES text */}
      <text
        x="60"
        y="62"
        textAnchor="middle"
        fill="#1A1814"
        fontFamily="Fredoka, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="0.5"
      >
        YELLOW
      </text>
      <text
        x="60"
        y="80"
        textAnchor="middle"
        fill="#D97706"
        fontFamily="Fredoka, sans-serif"
        fontWeight="700"
        fontSize="17"
        letterSpacing="1"
      >
        BEES
      </text>
      <text
        x="60"
        y="95"
        textAnchor="middle"
        fill="#1A1814"
        fontFamily="Fredoka, sans-serif"
        fontWeight="600"
        fontSize="9.5"
      >
        &amp; ZWARMA
      </text>
    </svg>
  );
}

/**
 * Playful animated hero scene: spinning shawarma spit + buzzing bee mascot + honeycombs.
 */
export function HeroIllustration() {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 480, margin: '0 auto' }}>
      <svg
        viewBox="0 0 460 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        aria-label="Zwarma and Yellow Bees Mascot Illustration"
      >
        {/* Background burst & honeycomb accents */}
        <circle
          cx="235"
          cy="225"
          r="170"
          fill="#FEF08A"
          stroke="#1A1814"
          strokeWidth="4"
          strokeDasharray="12 10"
        />
        <polygon
          points="85,68 112,84 112,116 85,132 58,116 58,84"
          fill="#FACC15"
          stroke="#1A1814"
          strokeWidth="3.5"
        />
        <polygon
          points="382,295 412,312 412,346 382,363 352,346 352,312"
          fill="#FACC15"
          stroke="#1A1814"
          strokeWidth="3.5"
        />

        {/* Shawarma Vertical Spit Stand */}
        <g transform="translate(155, 70)">
          {/* Top plate & skewer */}
          <rect x="74" y="0" width="12" height="295" rx="6" fill="#57534E" stroke="#1A1814" strokeWidth="3.5" />
          <ellipse cx="80" cy="36" rx="46" ry="12" fill="#E7E5E4" stroke="#1A1814" strokeWidth="3.5" />

          {/* Stacked roasted meat cone */}
          <path
            d="M32 46 C28 115, 38 190, 50 245 L110 245 C122 190, 132 115, 128 46 Z"
            fill="#B45309"
            stroke="#1A1814"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Char & spice layers */}
          <path d="M34 78 Q80 90 126 78" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 115 Q80 128 122 115" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M42 152 Q80 165 118 152" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M46 190 Q80 202 114 190" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 222 Q80 232 110 222" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />

          {/* Tomato & onion crown on top */}
          <circle cx="65" cy="30" r="12" fill="#DC2626" stroke="#1A1814" strokeWidth="3" />
          <circle cx="95" cy="30" r="12" fill="#DC2626" stroke="#1A1814" strokeWidth="3" />
          <circle cx="80" cy="24" r="10" fill="#16A34A" stroke="#1A1814" strokeWidth="3" />

          {/* Drip tray & base */}
          <rect x="20" y="252" width="120" height="24" rx="10" fill="#1A1814" />
          <rect x="34" y="246" width="92" height="10" rx="5" fill="#FACC15" stroke="#1A1814" strokeWidth="3" />

          {/* Cozy grill flames */}
          <g transform="translate(138, 175)">
            <g className="animate-flame">
              <path
                d="M16 55 C2 55, 0 35, 12 22 C14 30, 20 26, 20 10 C32 22, 34 45, 22 55 Z"
                fill="#F97316"
                stroke="#1A1814"
                strokeWidth="3"
              />
              <path
                d="M17 52 C10 52, 10 42, 16 34 C22 40, 22 52, 17 52 Z"
                fill="#FACC15"
              />
            </g>
          </g>
        </g>

        {/* Cheerful Yellow Bee Mascot holding a Shawarma Wrap */}
        <g transform="translate(310, 128)">
          <g className="animate-float">
          {/* Dotted flight trail */}
          <path
            d="M40 95 Q85 125 62 168"
            stroke="#1A1814"
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          {/* Wings */}
          <ellipse
            cx="-18"
            cy="-24"
            rx="22"
            ry="14"
            transform="rotate(-22 -18 -24)"
            fill="#FFFDF5"
            stroke="#1A1814"
            strokeWidth="3.5"
            className="animate-wing"
          />
          <ellipse
            cx="20"
            cy="-24"
            rx="22"
            ry="14"
            transform="rotate(22 20 -24)"
            fill="#FFFDF5"
            stroke="#1A1814"
            strokeWidth="3.5"
            className="animate-wing"
          />
          {/* Bee body */}
          <ellipse cx="0" cy="10" rx="34" ry="26" fill="#FACC15" stroke="#1A1814" strokeWidth="4" />
          {/* Stripes */}
          <path d="M-14 -12 Q-18 10 -14 32" stroke="#1A1814" strokeWidth="6" strokeLinecap="round" />
          <path d="M4 -14 Q0 10 4 34" stroke="#1A1814" strokeWidth="6" strokeLinecap="round" />
          {/* Cute face */}
          <circle cx="-18" cy="4" r="3.5" fill="#1A1814" />
          <circle cx="-4" cy="4" r="3.5" fill="#1A1814" />
          <path d="M-15 14 Q-11 19 -6 14" stroke="#1A1814" strokeWidth="3" strokeLinecap="round" />
          {/* Antennae */}
          <path d="M-18 -14 Q-26 -28 -34 -24" stroke="#1A1814" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-35" cy="-24" r="4" fill="#FACC15" stroke="#1A1814" strokeWidth="2.5" />
          {/* Mini Shawarma Wrap held by the bee */}
          <g transform="translate(-44, 24) rotate(-18)">
            <rect x="0" y="0" width="28" height="44" rx="12" fill="#FEF3C7" stroke="#1A1814" strokeWidth="3" />
            <path d="M2 14 L26 14 L24 40 Q14 46 4 40 Z" fill="#FACC15" stroke="#1A1814" strokeWidth="2.5" />
            <circle cx="10" cy="6" r="5" fill="#16A34A" stroke="#1A1814" strokeWidth="2" />
            <circle cx="19" cy="7" r="5" fill="#DC2626" stroke="#1A1814" strokeWidth="2" />
          </g>
          </g>
        </g>

        {/* Floating Speech Sticker */}
        <g transform="translate(36, 265) rotate(-6)">
          <rect
            x="0"
            y="0"
            width="136"
            height="54"
            rx="16"
            fill="#FFFDF5"
            stroke="#1A1814"
            strokeWidth="3.5"
          />
          <text
            x="68"
            y="24"
            textAnchor="middle"
            fill="#1A1814"
            fontFamily="Fredoka, sans-serif"
            fontWeight="700"
            fontSize="14"
          >
            FRESH OFF THE
          </text>
          <text
            x="68"
            y="43"
            textAnchor="middle"
            fill="#D97706"
            fontFamily="Fredoka, sans-serif"
            fontWeight="700"
            fontSize="16"
          >
            SPIT &amp; GRILL!
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Category-specific vector food illustrations for menu cards.
 * Automatically renders an <img> if `item.image` is provided later.
 */
export function FoodIllustration({ category, itemId, image, alt }) {
  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          borderRadius: '14px',
        }}
      />
    );
  }

  if (itemId && itemId.includes('momos')) {
    return (
      <svg viewBox="0 0 120 90" fill="none" style={{ width: '84%', height: '84%' }}>
        <ellipse cx="60" cy="68" rx="42" ry="12" fill="#FFFDF5" stroke="#1A1814" strokeWidth="3" />
        <path
          d="M28 60 C28 38, 54 34, 58 58 C48 64, 34 64, 28 60 Z"
          fill="#FEF3C7"
          stroke="#1A1814"
          strokeWidth="3"
        />
        <path
          d="M54 58 C54 32, 86 30, 90 58 C80 64, 62 64, 54 58 Z"
          fill="#FDE047"
          stroke="#1A1814"
          strokeWidth="3"
        />
        <path d="M38 42 Q44 48 48 42 M66 38 Q72 45 78 38" stroke="#1A1814" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="88" cy="64" r="8" fill="#DC2626" stroke="#1A1814" strokeWidth="2.5" />
      </svg>
    );
  }

  switch (category) {
    case 'rolls':
      return (
        <svg viewBox="0 0 120 90" fill="none" style={{ width: '84%', height: '84%' }}>
          <g transform="translate(18, 10) rotate(-8 40 35)">
            <rect x="20" y="6" width="44" height="68" rx="18" fill="#FEF3C7" stroke="#1A1814" strokeWidth="3.5" />
            <circle cx="34" cy="14" r="8" fill="#16A34A" stroke="#1A1814" strokeWidth="2.5" />
            <circle cx="50" cy="14" r="8" fill="#DC2626" stroke="#1A1814" strokeWidth="2.5" />
            <circle cx="42" cy="11" r="7" fill="#B45309" stroke="#1A1814" strokeWidth="2.5" />
            <path d="M18 34 L66 34 L62 68 Q42 78 22 68 Z" fill="#FACC15" stroke="#1A1814" strokeWidth="3.5" />
            <path d="M28 46 L56 46" stroke="#1A1814" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M32 56 L52 56" stroke="#1A1814" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'plates':
      return (
        <svg viewBox="0 0 120 90" fill="none" style={{ width: '86%', height: '86%' }}>
          <ellipse cx="60" cy="50" rx="48" ry="28" fill="#FFFDF5" stroke="#1A1814" strokeWidth="3.5" />
          <ellipse cx="60" cy="50" rx="38" ry="20" fill="#FEF08A" stroke="#1A1814" strokeWidth="2" />
          <path d="M34 46 Q52 30 70 46 Q52 60 34 46 Z" fill="#B45309" stroke="#1A1814" strokeWidth="2.5" />
          <circle cx="76" cy="44" r="9" fill="#FFFFFF" stroke="#1A1814" strokeWidth="2.5" />
          <circle cx="76" cy="44" r="3" fill="#FACC15" />
          <rect x="46" y="54" width="24" height="8" rx="4" fill="#16A34A" stroke="#1A1814" strokeWidth="2" />
        </svg>
      );

    case 'grill':
      return (
        <svg viewBox="0 0 120 90" fill="none" style={{ width: '84%', height: '84%' }}>
          <path
            d="M28 52 C28 30, 80 26, 86 48 C90 60, 72 68, 48 66 C34 64, 28 60, 28 52 Z"
            fill="#D97706"
            stroke="#1A1814"
            strokeWidth="3.5"
          />
          <path d="M78 52 L98 62" stroke="#FFFDF5" strokeWidth="8" strokeLinecap="round" />
          <path d="M78 52 L98 62" stroke="#1A1814" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="99" cy="63" r="5" fill="#FFFDF5" stroke="#1A1814" strokeWidth="2.5" />
          <path d="M42 40 L52 54 M56 38 L66 52" stroke="#1A1814" strokeWidth="3" strokeLinecap="round" />
          <path d="M38 18 Q42 10 38 4 M56 16 Q60 8 56 2" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'crispy':
      return (
        <svg viewBox="0 0 120 90" fill="none" style={{ width: '84%', height: '84%' }}>
          <path d="M32 38 L88 38 L80 76 L40 76 Z" fill="#DC2626" stroke="#1A1814" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="44" y="48" width="32" height="16" rx="4" fill="#FACC15" stroke="#1A1814" strokeWidth="2.5" />
          <circle cx="46" cy="32" r="12" fill="#F59E0B" stroke="#1A1814" strokeWidth="3" />
          <circle cx="62" cy="28" r="13" fill="#D97706" stroke="#1A1814" strokeWidth="3" />
          <circle cx="76" cy="33" r="11" fill="#F59E0B" stroke="#1A1814" strokeWidth="3" />
        </svg>
      );

    case 'treats':
    default:
      return (
        <svg viewBox="0 0 120 90" fill="none" style={{ width: '84%', height: '84%' }}>
          <path d="M46 44 L74 44 L60 82 Z" fill="#F59E0B" stroke="#1A1814" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M44 42 C40 30, 52 24, 60 24 C68 24, 80 30, 76 42 Z" fill="#FFFDF5" stroke="#1A1814" strokeWidth="3.5" />
          <path d="M48 26 C48 16, 62 12, 62 12 C62 18, 72 20, 72 28" fill="#FACC15" stroke="#1A1814" strokeWidth="3" />
          <circle cx="60" cy="11" r="5" fill="#DC2626" stroke="#1A1814" strokeWidth="2.5" />
        </svg>
      );
  }
}
