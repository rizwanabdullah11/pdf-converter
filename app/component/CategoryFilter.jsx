'use client';

import { COLORS, TOOL_CATEGORIES } from '../constant';

export default function CategoryFilter({ activeCategory, onCategoryChange }) {
  const categories = Object.values(TOOL_CATEGORIES);

  return (
    <div style={{
      display: 'flex',
      gap: 'clamp(8px, 2vw, 12px)',
      marginBottom: 'clamp(32px, 6vw, 48px)',
      flexWrap: 'wrap',
      justifyContent: 'center',
      padding: '0 16px'
    }}>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          style={{
            padding: 'clamp(10px 16px, 3vw, 14px 28px)',
            border: 'none',
            background: activeCategory === category 
              ? `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryDark} 100%)`
              : COLORS.white,
            color: activeCategory === category ? COLORS.white : COLORS.textSecondary,
            borderRadius: '30px',
            fontSize: 'clamp(12px, 2.5vw, 14px)',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            outline: 'none',
            boxShadow: activeCategory === category 
              ? '0 8px 25px rgba(229, 62, 62, 0.3)'
              : '0 2px 8px rgba(0, 0, 0, 0.08)',
            letterSpacing: '0.5px',
            position: 'relative',
            overflow: 'hidden',
            minWidth: 'fit-content'
          }}
          onMouseEnter={(e) => {
            if (activeCategory !== category) {
              e.target.style.color = COLORS.primary;
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
            }
          }}
          onMouseLeave={(e) => {
            if (activeCategory !== category) {
              e.target.style.color = COLORS.textSecondary;
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
            }
          }}
        >
          {/* Hover background effect */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(135deg, ${COLORS.primaryLight} 0%, ${COLORS.accentLight} 100%)`,
            opacity: activeCategory === category ? 0 : 0,
            transition: 'opacity 0.3s ease',
            zIndex: 0
          }} />
          
          <span style={{ position: 'relative', zIndex: 1 }}>
            {category}
          </span>
        </button>
      ))}
    </div>
  );
}