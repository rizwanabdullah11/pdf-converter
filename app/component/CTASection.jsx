'use client';

import { COLORS } from '../constant';
import { Shield, Zap, Star } from 'lucide-react';

export default function CTASection() {
  return (
    <section style={{
      padding: '120px 0',
      background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Unique PDFCraft background pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.05) 50%, transparent 60%),
          linear-gradient(-45deg, transparent 40%, rgba(255,255,255,0.03) 50%, transparent 60%)
        `,
        backgroundSize: '60px 60px',
        zIndex: 0
      }} />
      
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)',
        zIndex: 0
      }} />
      
      <div style={{
        position: 'absolute',
        bottom: '15%',
        left: '8%',
        width: '150px',
        height: '150px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)',
        zIndex: 0
      }} />

      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '0 24px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1
      }}>
        <h2 style={{
          fontSize: 'clamp(36px, 5vw, 64px)',
          fontWeight: '900',
          color: COLORS.white,
          marginBottom: '24px',
          letterSpacing: '-2px',
          lineHeight: '1.1'
        }}>
          Ready to transform your
          <br />
          <span style={{
            background: `linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.warning} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            PDF workflow?
          </span>
        </h2>
        
        <p style={{
          fontSize: '22px',
          color: 'rgba(255,255,255,0.9)',
          marginBottom: '48px',
          lineHeight: '1.6',
          maxWidth: '700px',
          margin: '0 auto 48px',
          fontWeight: '400'
        }}>
          Join millions of professionals who trust PDFCraft for their document processing needs. 
          Start crafting perfect PDFs today, no registration required.
        </p>
        
        <div style={{
          display: 'flex',
          gap: '24px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '48px'
        }}>
          <button style={{
            backgroundColor: COLORS.white,
            background: `linear-gradient(135deg, ${COLORS.white} 0%, ${COLORS.gray50} 100%)`,
            color: COLORS.primary,
            border: 'none',
            padding: '22px 44px',
            borderRadius: '18px',
            fontSize: '18px',
            fontWeight: '800',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
            letterSpacing: '0.5px'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-6px) scale(1.05)';
            e.target.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
          }}>
            Start Processing PDFs
          </button>
          
          <button style={{
            backgroundColor: 'transparent',
            color: COLORS.white,
            border: '3px solid rgba(255,255,255,0.3)',
            padding: '22px 44px',
            borderRadius: '18px',
            fontSize: '18px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = 'rgba(255,255,255,0.8)';
            e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
            e.target.style.transform = 'translateY(-6px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = 'rgba(255,255,255,0.3)';
            e.target.style.backgroundColor = 'transparent';
            e.target.style.transform = 'translateY(0)';
          }}>
            View All Tools
          </button>
        </div>
        
        {/* Professional trust indicators */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '48px',
          flexWrap: 'wrap',
          opacity: 0.9
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: 'rgba(255,255,255,0.9)',
            fontSize: '15px',
            fontWeight: '600'
          }}>
            <span style={{ fontSize: '20px' }}><Shield size={20} /></span>
            Bank-Level Encryption
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: 'rgba(255,255,255,0.9)',
            fontSize: '15px',
            fontWeight: '600'
          }}>
            <span style={{ fontSize: '20px' }}><Zap size={20} /></span>
            Instant Processing
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            color: 'rgba(255,255,255,0.9)',
            fontSize: '15px',
            fontWeight: '600'
          }}>
            <span style={{ fontSize: '20px' }}><Star size={20} /></span>
            Professional Quality
          </div>
        </div>
      </div>
    </section>
  );
}