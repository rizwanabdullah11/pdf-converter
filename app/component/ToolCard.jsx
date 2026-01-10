'use client';

import { COLORS } from '../constant';
import * as LucideIcons from 'lucide-react';

export default function ToolCard({ tool, onClick }) {
  // Get the icon component from Lucide
  const IconComponent = LucideIcons[tool.icon] || LucideIcons.FileText;

  return (
    <div 
      onClick={() => onClick(tool)}
      style={{
        backgroundColor: COLORS.white,
        border: `1px solid ${COLORS.border}`,
        borderRadius: '20px',
        padding: 'clamp(20px, 5vw, 32px) clamp(16px, 4vw, 24px)',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        minHeight: 'clamp(220px, 25vw, 240px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        const card = e.currentTarget;
        const hoverBg = card.querySelector('.hover-bg');
        const arrow = card.querySelector('.hover-arrow');
        const icon = card.querySelector('.tool-icon');
        
        card.style.transform = 'translateY(-8px) scale(1.02)';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        card.style.borderColor = COLORS.primary;
        
        if (hoverBg) hoverBg.style.opacity = '0.05';
        if (arrow) {
          arrow.style.opacity = '1';
          arrow.style.transform = 'scale(1)';
        }
        if (icon) {
          icon.style.transform = 'scale(1.1) rotate(5deg)';
        }
      }}
      onMouseLeave={(e) => {
        const card = e.currentTarget;
        const hoverBg = card.querySelector('.hover-bg');
        const arrow = card.querySelector('.hover-arrow');
        const icon = card.querySelector('.tool-icon');
        
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)';
        card.style.borderColor = COLORS.border;
        
        if (hoverBg) hoverBg.style.opacity = '0';
        if (arrow) {
          arrow.style.opacity = '0';
          arrow.style.transform = 'scale(0.8)';
        }
        if (icon) {
          icon.style.transform = 'scale(1) rotate(0deg)';
        }
      }}
    >
      {/* Background gradient on hover */}
      <div 
        className="hover-bg"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
          opacity: 0,
          transition: 'opacity 0.3s ease',
          zIndex: 0
        }} 
      />
      
      {tool.isNew && (
        <div style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryDark} 100%)`,
          color: COLORS.white,
          fontSize: '11px',
          fontWeight: '700',
          padding: '6px 12px',
          borderRadius: '16px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          boxShadow: `0 4px 12px ${COLORS.primary}30`,
          zIndex: 2,
          animation: 'pulse 2s infinite'
        }}>
          New!
        </div>
      )}
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div 
          className="tool-icon"
          style={{
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '72px',
            height: '72px',
            background: `linear-gradient(135deg, ${COLORS.primary}15 0%, ${COLORS.accent}10 100%)`,
            borderRadius: '20px',
            border: `2px solid ${COLORS.primary}20`,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative'
          }}
        >
          <IconComponent 
            size={28} 
            color={COLORS.primary}
            strokeWidth={1.5}
          />
          
          {/* Sparkle effect for new tools */}
          {tool.isNew && (
            <div style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              width: '12px',
              height: '12px',
              background: `linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.warning} 100%)`,
              borderRadius: '50%',
              animation: 'bounce 1s infinite',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <LucideIcons.Sparkles size={8} color="white" />
            </div>
          )}
        </div>
        
          <h3 style={{
            fontSize: 'clamp(16px, 4vw, 20px)',
            fontWeight: '700',
            color: COLORS.textPrimary,
            margin: '0 0 12px 0',
            lineHeight: '1.3',
            letterSpacing: '-0.5px'
          }}>
            {tool.name}
          </h3>
      </div>
      
      <p style={{
        fontSize: 'clamp(12px, 2.5vw, 14px)',
        color: COLORS.textSecondary,
        lineHeight: '1.5',
        margin: 0,
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        position: 'relative',
        zIndex: 1
      }}>
        {tool.description}
      </p>
      
      {/* Hover arrow indicator */}
      <div 
        className="hover-arrow"
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: COLORS.white,
          opacity: 0,
          transform: 'scale(0.8)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 2,
          boxShadow: `0 4px 12px ${COLORS.primary}30`
        }}
      >
        <LucideIcons.ArrowRight size={16} color="white" />
      </div>
      
      {/* Subtle shine effect */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '-100%',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
        transition: 'left 0.5s ease',
        zIndex: 1
      }} />
    </div>
  );
}