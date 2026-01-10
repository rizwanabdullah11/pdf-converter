'use client';

import { COLORS } from '../constant';
import { Monitor, Smartphone, Building2 } from 'lucide-react';

// Icon mapping for dynamic rendering
const iconMap = {
  Monitor,
  Smartphone,
  Building2
};

export default function FeaturesSection() {
  const features = [
    {
      icon: 'Monitor',
      title: 'Work offline with Desktop',
      description: 'Batch edit and manage documents locally, with no internet and no limits. Full control over your files.',
      color: COLORS.primary
    },
    {
      icon: 'Smartphone',
      title: 'On-the-go with Mobile',
      description: 'Your favorite tools, right in your pocket. Keep working on your projects anytime, anywhere.',
      color: COLORS.secondary
    },
    {
      icon: 'Building2',
      title: 'Built for business',
      description: 'Automate document management, onboard teams easily, and scale with flexible enterprise plans.',
      color: COLORS.accent
    }
  ];

  return (
    <section style={{
      padding: '120px 0',
      background: `linear-gradient(135deg, ${COLORS.backgroundSecondary} 0%, ${COLORS.backgroundTertiary} 100%)`,
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decorations */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '-5%',
        width: '200px',
        height: '200px',
        background: `radial-gradient(circle, ${COLORS.primaryLight} 0%, transparent 70%)`,
        opacity: 0.6,
        zIndex: 0
      }} />
      
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '-5%',
        width: '300px',
        height: '300px',
        background: `radial-gradient(circle, ${COLORS.accentLight} 0%, transparent 70%)`,
        opacity: 0.4,
        zIndex: 0
      }} />
      
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '80px'
        }}>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: '800',
            color: COLORS.textPrimary,
            marginBottom: '20px',
            letterSpacing: '-1px'
          }}>
            Work your way
          </h2>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Choose the platform that fits your workflow. From desktop power to mobile convenience.
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '40px'
        }}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              style={{
                backgroundColor: COLORS.white,
                padding: '48px 36px',
                borderRadius: '24px',
                textAlign: 'center',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                border: `1px solid ${COLORS.border}`,
                animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.15)';
                e.currentTarget.style.borderColor = feature.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.08)';
                e.currentTarget.style.borderColor = COLORS.border;
              }}
            >
              {/* Background gradient on hover */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `linear-gradient(135deg, ${feature.color}10 0%, ${feature.color}05 100%)`,
                opacity: 0,
                transition: 'opacity 0.3s ease',
                zIndex: 0
              }} />
              
              <div style={{
                position: 'relative',
                zIndex: 1
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  margin: '0 auto 24px',
                  background: `linear-gradient(135deg, ${feature.color}20 0%, ${feature.color}10 100%)`,
                  borderRadius: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '36px',
                  border: `2px solid ${feature.color}30`,
                  transition: 'all 0.3s ease'
                }}>
                  {(() => {
                    const IconComponent = iconMap[feature.icon];
                    return IconComponent ? <IconComponent size={36} color={feature.color} /> : null;
                  })()}
                </div>
                
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: COLORS.textPrimary,
                  marginBottom: '16px',
                  letterSpacing: '-0.5px'
                }}>
                  {feature.title}
                </h3>
                
                <p style={{
                  fontSize: '16px',
                  color: COLORS.textSecondary,
                  lineHeight: '1.7',
                  margin: 0
                }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Call to action */}
        <div style={{
          textAlign: 'center',
          marginTop: '80px'
        }}>
          <button style={{
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryDark} 100%)`,
            color: COLORS.white,
            border: 'none',
            padding: '18px 36px',
            borderRadius: '16px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 8px 25px rgba(229, 62, 62, 0.3)',
            letterSpacing: '0.5px'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 12px 35px rgba(229, 62, 62, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 8px 25px rgba(229, 62, 62, 0.3)';
          }}>
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
}