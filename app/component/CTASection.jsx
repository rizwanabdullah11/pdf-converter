'use client';

import { useRouter } from 'next/navigation';
import { COLORS } from '../constant';
import { Shield, Zap, Star, FileText, Grid3X3 } from 'lucide-react';
import { DynamicButton } from './index';

export default function CTASection() {
  const router = useRouter();

  const handleStartProcessing = () => {
    // Scroll to tools section
    const toolsSection = document.getElementById('tools-section');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewAllTools = () => {
    // Scroll to tools section
    const toolsSection = document.getElementById('tools-section');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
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
          Join thousands of users who trust PDFCraft for their document processing needs. 
          Start using our free PDF tools today.
        </p>
        
        <div style={{
          display: 'flex',
          gap: '24px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '48px'
        }}>
          <DynamicButton
            variant="secondary"
            size="large"
            onClick={handleStartProcessing}
            icon={FileText}
            style={{
              backgroundColor: COLORS.white,
              background: `linear-gradient(135deg, ${COLORS.white} 0%, ${COLORS.gray50} 100%)`,
              color: COLORS.primary,
              padding: '22px 44px',
              fontSize: '18px',
              borderRadius: '18px',
              letterSpacing: '0.5px',
              fontWeight: '800'
            }}
          >
            Start Processing PDFs
          </DynamicButton>
          
          <DynamicButton
            variant="ghost"
            size="large"
            onClick={handleViewAllTools}
            icon={Grid3X3}
            style={{
              backgroundColor: 'transparent',
              color: COLORS.white,
              border: '3px solid rgba(255,255,255,0.3)',
              padding: '22px 44px',
              fontSize: '18px',
              borderRadius: '18px',
              backdropFilter: 'blur(10px)'
            }}
          >
            View All Tools
          </DynamicButton>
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
            Free Quality Tools
          </div>
        </div>
      </div>
    </section>
  );
}