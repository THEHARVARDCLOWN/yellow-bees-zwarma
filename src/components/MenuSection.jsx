import React, { useMemo, useState } from 'react';
import { Flame, Leaf, Search, Star } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { FoodIllustration } from './Graphics';

const SPICE_META = {
  mild: { label: 'Mild', bg: '#FEF9C3', color: '#854D0E' },
  medium: { label: 'Medium', bg: '#FFEDD5', color: '#9A3412' },
  spicy: { label: 'Spicy 🔥', bg: '#FEE2E2', color: '#991B1B' },
};

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'bestseller' | 'spicy' | 'veg'
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (filterMode === 'bestseller' && !item.bestseller) return false;
      if (filterMode === 'spicy' && item.spice !== 'spicy') return false;
      if (filterMode === 'veg' && !item.isVeg) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, filterMode, searchQuery]);

  return (
    <section id="menu" className="section-pad bg-honeycomb" style={{ borderBottom: '2.5px solid var(--charcoal)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 36px' }}>
          <span className="section-badge" style={{ marginBottom: '12px' }}>
            🌯 Interactive Menu
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.9rem)', margin: '0 0 10px' }}>
            Pick Your Craving
          </h2>
          <p style={{ margin: 0, color: '#3f3a32' }}>
            Tap a category, filter by spice or bestsellers, and explore what’s sizzling on the spit
            &amp; grill today.
          </p>
        </div>

        {/* Search + Quick Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            marginBottom: '22px',
          }}
        >
          {/* Search input */}
          <div style={{ position: 'relative', flex: '1 1 250px', maxWidth: '340px' }}>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#57534E',
              }}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shawarma, grill, momos..."
              aria-label="Search menu items"
              style={{
                width: '100%',
                padding: '11px 16px 11px 40px',
                borderRadius: '999px',
                border: '2.5px solid var(--charcoal)',
                background: '#ffffff',
                fontFamily: 'inherit',
                fontSize: '0.95rem',
                fontWeight: 600,
                boxShadow: '3px 3px 0 var(--charcoal)',
                outline: 'none',
              }}
            />
          </div>

          {/* Quick toggle pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[
              { id: 'all', label: 'All' },
              { id: 'bestseller', label: '★ Bestsellers' },
              { id: 'spicy', label: '🔥 Spicy' },
              { id: 'veg', label: '🌿 Veg' },
            ].map((btn) => {
              const active = filterMode === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilterMode(btn.id)}
                  className="font-display"
                  style={{
                    padding: '8px 15px',
                    borderRadius: '999px',
                    border: '2px solid var(--charcoal)',
                    background: active ? 'var(--charcoal)' : '#ffffff',
                    color: active ? 'var(--honey)' : 'var(--charcoal)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    boxShadow: active ? 'none' : '2px 2px 0 var(--charcoal)',
                  }}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '32px',
          }}
        >
          {MENU_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? MENU_ITEMS.length
                : MENU_ITEMS.filter((i) => i.category === cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className="font-display"
                style={{
                  padding: '10px 18px',
                  borderRadius: '14px',
                  border: '2.5px solid var(--charcoal)',
                  background: active ? 'var(--honey)' : '#ffffff',
                  color: 'var(--charcoal)',
                  fontWeight: 700,
                  fontSize: '0.94rem',
                  boxShadow: active ? '3px 3px 0 var(--charcoal)' : '2px 2px 0 var(--charcoal)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span>{cat.label}</span>
                <span
                  style={{
                    background: active ? 'var(--charcoal)' : 'var(--butter)',
                    color: active ? 'var(--honey)' : 'var(--charcoal)',
                    borderRadius: '999px',
                    padding: '1px 8px',
                    fontSize: '0.78rem',
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div
            className="pop-card"
            style={{
              padding: '42px 24px',
              textAlign: 'center',
              background: '#ffffff',
            }}
          >
            <p className="font-display" style={{ fontSize: '1.25rem', margin: '0 0 8px' }}>
              No matching bites found!
            </p>
            <p style={{ margin: '0 0 18px', color: '#57534E' }}>
              Try clearing your search or switching back to All Goodies.
            </p>
            <button
              type="button"
              className="pop-btn pop-btn-primary"
              onClick={() => {
                setActiveCategory('all');
                setFilterMode('all');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '22px',
            }}
          >
            {filteredItems.map((item) => {
              const spice = SPICE_META[item.spice] || SPICE_META.mild;
              return (
                <article
                  key={item.id}
                  className="pop-card"
                  style={{
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  {/* Graphical SVG / Future Photo Frame */}
                  <div
                    style={{
                      position: 'relative',
                      height: '150px',
                      borderRadius: '14px',
                      border: '2px solid var(--charcoal)',
                      background: 'linear-gradient(145deg, #FEF9C3 0%, #FDE047 100%)',
                      display: 'grid',
                      placeItems: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    <FoodIllustration
                      category={item.category}
                      itemId={item.id}
                      image={item.image}
                      alt={item.name}
                    />

                    {/* Veg / Non-veg dot */}
                    <span
                      title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                      style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        width: '22px',
                        height: '22px',
                        borderRadius: '6px',
                        border: `2px solid ${item.isVeg ? '#16A34A' : '#DC2626'}`,
                        background: '#ffffff',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          background: item.isVeg ? '#16A34A' : '#DC2626',
                        }}
                      />
                    </span>

                    {/* Bestseller tag */}
                    {item.bestseller && (
                      <span
                        className="font-display"
                        style={{
                          position: 'absolute',
                          top: '10px',
                          right: '10px',
                          background: 'var(--charcoal)',
                          color: 'var(--honey)',
                          padding: '3px 10px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Star size={12} fill="#FACC15" /> Bestseller
                      </span>
                    )}
                  </div>

                  {/* Title & Price */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: '1.2rem', lineHeight: 1.2 }}>
                      {item.name}
                    </h3>
                    <span
                      className="font-display"
                      style={{
                        background: 'var(--honey)',
                        border: '2px solid var(--charcoal)',
                        borderRadius: '10px',
                        padding: '3px 10px',
                        fontWeight: 700,
                        fontSize: '1rem',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      ₹{item.price}
                    </span>
                  </div>

                  <p style={{ margin: 0, color: '#44403C', fontSize: '0.92rem', flexGrow: 1 }}>
                    {item.description}
                  </p>

                  {/* Bottom tags */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        background: spice.bg,
                        color: spice.color,
                        border: '1.5px solid var(--charcoal)',
                        borderRadius: '999px',
                        padding: '2px 10px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      {item.spice === 'spicy' && <Flame size={12} />}
                      {spice.label}
                    </span>
                    {item.isVeg && (
                      <span
                        style={{
                          background: 'var(--herb-soft)',
                          color: '#166534',
                          border: '1.5px solid var(--charcoal)',
                          borderRadius: '999px',
                          padding: '2px 10px',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Leaf size={12} /> Veg
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
