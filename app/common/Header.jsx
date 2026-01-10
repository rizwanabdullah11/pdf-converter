'use client';

import { COLORS, APP_CONFIG } from '../constant';
import { Wrench, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header style={{
      backgroundColor: COLORS.white,
      borderBottom: `1px solid ${COLORS.border}`,
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backdropFilter: 'blur(10px)',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <div style={{
            width: '44px',
            height: '44px',
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 4px 12px ${COLORS.primary}30`,
            position: 'relative'
          }}>
            <Wrench size={20} color="white" />
            <div style={{
              position: 'absolute',
              top: '-2px',
              right: '-2px',
              width: '14px',
              height: '14px',
              background: `linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.warning} 100%)`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Zap size={8} color="white" />
            </div>
          </div>
          <div>
            <div style={{
              fontSize: '24px',
              fontWeight: '800',
              background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.5px'
            }}>
              {APP_CONFIG.name}
            </div>
            <div style={{
              fontSize: '10px',
              color: COLORS.secondary,
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginTop: '-2px'
            }}>
              Professional PDF Tools
            </div>
          </div>
        </div>
        
        <nav style={{
          display: 'flex',
          gap: '32px',
          alignItems: 'center'
        }}>
          {['PDF Tools', 'Solutions', 'Resources', 'Pricing'].map((item) => (
            <a 
              key={item}
              href="#" 
              style={{
                color: COLORS.textSecondary,
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '15px',
                transition: 'all 0.2s ease',
                position: 'relative',
                padding: '8px 0'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = COLORS.primary;
              }}
              onMouseLeave={(e) => {
                e.target.style.color = COLORS.textSecondary;
              }}
            >
              {item}
            </a>
          ))}
          
          <button style={{
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
            color: COLORS.white,
            border: 'none',
            padding: '12px 24px',
            borderRadius: '12px',
            fontWeight: '700',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: `0 4px 12px ${COLORS.primary}30`,
            letterSpacing: '0.5px'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = `0 6px 20px ${COLORS.primary}40`;
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = `0 4px 12px ${COLORS.primary}30`;
          }}>
            Get PDFCraft Pro
          </button>
        </nav>
      </div>
    </header>
  );
}