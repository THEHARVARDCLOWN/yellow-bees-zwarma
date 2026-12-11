import React from 'react';
import { Flame, HeartHandshake, Sparkles } from 'lucide-react';
import { YellowBeesHexLogo } from './Graphics';

const STORY_CARDS = [
  {
    icon: Flame,
    badge: 'ZWARMA',
    title: 'Spit-Roasted Perfection',
    text: 'Every roll starts with marinated chicken slow-turned on the vertical spit—carved hot, wrapped in soft kuboos, and finished with creamy garlic toum.',
    bg: '#FFFDF5',
  },
  {
    icon: Sparkles,
    badge: 'YELLOW BEES',
    title: 'Sweet & Crispy Hangout',
    text: 'From golden-fried chicken lollipops and popcorn bites to chilled soft-serve cones and thick shakes, Yellow Bees brings the fun café energy.',
    bg: '#FEF9C3',
  },
  {
    icon: HeartHandshake,
    badge: 'LOCAL LOVE',
    title: 'Kumbakonam Flavor Twist',
    text: 'Alongside Classic Lebanese and Mexican rolls, we craft local favorites like Chettinad Fusion Shawarma—made fresh for dine-in and takeaway.',
    bg: '#FFFDF5',
  },
];

export function StorySection() {
  return (
    <section id="story" className="section-pad bg-honey-dots" style={{ borderBottom: '2.5px solid var(--charcoal)' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div>
            <span className="section-badge" style={{ marginBottom: '12px' }}>
              🐝 Our Buzz
            </span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.75rem)', margin: 0, lineHeight: 1.1 }}>
              Two Vibes, One Tasty Hangout
            </h2>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: '#ffffff',
              padding: '10px 18px',
              border: '2.5px solid var(--charcoal)',
              borderRadius: '18px',
              boxShadow: '3px 3px 0 var(--charcoal)',
            }}
          >
            <YellowBeesHexLogo size={42} />
            <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>
              Freshly Carved.
              <br />
              <span style={{ color: 'var(--amber-deep)' }}>Always Buzzing!</span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '22px',
          }}
        >
          {STORY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.badge}
                className="pop-card"
                style={{
                  backgroundColor: card.bg,
                  padding: '26px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    className="font-display"
                    style={{
                      backgroundColor: 'var(--honey)',
                      border: '2px solid var(--charcoal)',
                      borderRadius: '999px',
                      padding: '4px 12px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                    }}
                  >
                    {card.badge}
                  </span>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '12px',
                      background: 'var(--charcoal)',
                      color: 'var(--honey)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon size={20} />
                  </div>
                </div>
                <h3 style={{ margin: 0, fontSize: '1.35rem' }}>{card.title}</h3>
                <p style={{ margin: 0, color: '#3f3a32', fontSize: '0.96rem' }}>{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
