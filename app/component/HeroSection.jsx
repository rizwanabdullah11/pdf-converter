'use client';

import { useRouter } from 'next/navigation';
import { COLORS, APP_CONFIG } from '../constant';
import { Wrench, Shield, Zap, Star, Play } from 'lucide-react';
import { DynamicButton } from './index';

export default function HeroSection() {
  const router = useRouter();

  const handleStartCrafting = () => {
    // Scroll to tools section or navigate to tools page
    const toolsSection = document.getElementById('tools-section');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/#tools');
    }
  };

  const handleExploreTools = () => {
    // Scroll to tools section
    const toolsSection = document.getElementById('tools-section');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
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
        padding: '0 16px',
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
            Free PDF Tools Platform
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
          Transform your document workflow with our comprehensive suite of free PDF tools. 
          Built for precision, speed, and reliability.
        </p>
        
        <div style={{
          display: 'flex',
          gap: 'clamp(12px, 3vw, 20px)',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '64px'
        }}>
          <DynamicButton
            variant="primary"
            size="large"
            onClick={handleStartCrafting}
            icon={Wrench}
            style={{
              padding: 'clamp(16px 24px, 4vw, 20px 40px)',
              fontSize: 'clamp(14px, 3vw, 18px)',
              // borderRadius: '16px',
              letterSpacing: '0.5px',
              minWidth: '250px'
            }}
          >
            Start Crafting PDFs
          </DynamicButton>
          
          <DynamicButton
            variant="outline"
            size="large"
            onClick={handleExploreTools}
            icon={Play}
            style={{
              padding: 'clamp(16px 24px, 4vw, 20px 40px)',
              fontSize: 'clamp(14px, 3vw, 18px)',
              // borderRadius: '16px',
              minWidth: '200px',
              height: '70px',
            }}
          >
            Explore Tools
          </DynamicButton>
        </div>
        
        {/* Professional trust indicators */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 'clamp(16px, 5vw, 48px)',
          flexWrap: 'wrap',
          opacity: 0.8
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: COLORS.textMuted,
            fontSize: 'clamp(12px, 2.5vw, 15px)',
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
              <Shield size={14} color="white" />
            </div>
            Bank-Level Security
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: COLORS.textMuted,
            fontSize: 'clamp(12px, 2.5vw, 15px)',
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
              <Zap size={14} color="white" />
            </div>
            Lightning Fast Processing
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: COLORS.textMuted,
            fontSize: 'clamp(12px, 2.5vw, 15px)',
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
              <Star size={14} color="white" />
            </div>
            Free to Use
          </div>
        </div>
      </div>
    </section>
  );
}