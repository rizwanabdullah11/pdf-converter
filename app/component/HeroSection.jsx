'use client';

import { COLORS, APP_CONFIG } from '../constant';
import { Wrench, Shield, Zap, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section style={{
      background: `linear-gradient(135deg, ${COLORS.backgroundSecondary} 0%, ${COLORS.white} 100%)`,
      padding: '120px 0 140px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Unique geometric background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          linear-gradient(45deg, transparent 40%, ${COLORS.primary}05 50%, transparent 60%),
          linear-gradient(-45deg, transparent 40%, ${COLORS.accent}03 50%, transparent 60%)
        `,
        backgroundSize: '80px 80px',
        zIndex: 0
      }} />
      
      {/* Floating elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '120px',
        height: '120px',
        background: `radial-gradient(circle, ${COLORS.primary}15 0%, transparent 70%)`,
        borderRadius: '50%',
        zIndex: 0
      }} />
      
      <div style={{
        position: 'absolute',
        bottom: '30%',
        right: '15%',
        width: '80px',
        height: '80px',
        background: `radial-gradient(circle, ${COLORS.secondary}20 0%, transparent 70%)`,
        borderRadius: '50%',
        zIndex: 0
      }} />

      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '0 24px',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          background: `linear-gradient(135deg, ${COLORS.primary}15 0%, ${COLORS.accent}10 100%)`,
          border: `2px solid ${COLORS.primary}30`,
          color: COLORS.primary,
          padding: '10px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: '700',
          marginBottom: '40px',
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          <Wrench size={16} />
          Professional PDF Crafting Platform
        </div>
        
        <h1 style={{
          fontSize: 'clamp(40px, 6vw, 72px)',
          fontWeight: '900',
          color: COLORS.textPrimary,
          marginBottom: '24px',
          lineHeight: '1.1',
          letterSpacing: '-2px'
        }}>
          <span style={{
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Craft Perfect PDFs
          </span>
          <br />
          with Professional Precision
        </h1>
        
        <p style={{
          fontSize: '22px',
          color: COLORS.textSecondary,
          marginBottom: '48px',
          lineHeight: '1.6',
          maxWidth: '700px',
          margin: '0 auto 48px',
          fontWeight: '400'
        }}>
          Transform your document workflow with our comprehensive suite of professional PDF tools. 
          Built for precision, speed, and reliability.
        </p>
        
        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '64px'
        }}>
          <button style={{
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
            color: COLORS.white,
            border: 'none',
            padding: '20px 40px',
            borderRadius: '16px',
            fontSize: '18px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: `0 10px 30px ${COLORS.primary}40`,
            letterSpacing: '0.5px'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-4px) scale(1.05)';
            e.target.style.boxShadow = `0 15px 40px ${COLORS.primary}50`;
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = `0 10px 30px ${COLORS.primary}40`;
          }}>
            Start Crafting PDFs
          </button>
          
          <button style={{
            backgroundColor: COLORS.white,
            color: COLORS.textPrimary,
            border: `2px solid ${COLORS.border}`,
            padding: '20px 40px',
            borderRadius: '16px',
            fontSize: '18px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = COLORS.primary;
            e.target.style.color = COLORS.primary;
            e.target.style.transform = 'translateY(-4px)';
            e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = COLORS.border;
            e.target.style.color = COLORS.textPrimary;
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
          }}>
            Explore Tools
          </button>
        </div>
        
        {/* Professional trust indicators */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '48px',
          flexWrap: 'wrap',
          opacity: 0.8
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: COLORS.textMuted,
            fontSize: '15px',
            fontWeight: '600'
          }}>
            <div style={{
              background: `linear-gradient(135deg, ${COLORS.success} 0%, ${COLORS.info} 100%)`,
              borderRadius: '50%',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Shield size={16} color="white" />
            </div>
            Bank-Level Security
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: COLORS.textMuted,
            fontSize: '15px',
            fontWeight: '600'
          }}>
            <div style={{
              background: `linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.warning} 100%)`,
              borderRadius: '50%',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Zap size={16} color="white" />
            </div>
            Lightning Fast Processing
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: COLORS.textMuted,
            fontSize: '15px',
            fontWeight: '600'
          }}>
            <div style={{
              background: `linear-gradient(135deg, ${COLORS.accent} 0%, ${COLORS.primary} 100%)`,
              borderRadius: '50%',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Star size={16} color="white" />
            </div>
            Professional Grade
          </div>
        </div>
      </div>
    </section>
  );
}