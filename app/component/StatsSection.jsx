'use client';

import { COLORS } from '../constant';
import { FileText, Users, Zap, LifeBuoy } from 'lucide-react';

// Icon mapping for dynamic rendering
const iconMap = {
  FileText,
  Users,
  Zap,
  LifeBuoy
};

export default function StatsSection() {
  const stats = [
    {
      number: '50M+',
      label: 'Documents Processed',
      icon: 'FileText'
    },
    {
      number: '2M+',
      label: 'Happy Users',
      icon: 'Users'
    },
    {
      number: '99.9%',
      label: 'Uptime',
      icon: 'Zap'
    },
    {
      number: '24/7',
      label: 'Support',
      icon: 'LifeBuoy'
    }
  ];

  return (
    <section style={{
      padding: '80px 0',
      backgroundColor: COLORS.white,
      borderTop: `1px solid ${COLORS.border}`,
      borderBottom: `1px solid ${COLORS.border}`
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
          textAlign: 'center'
        }}>
          {stats.map((stat, index) => (
            <div 
              key={index}
              style={{
                padding: '24px',
                transition: 'all 0.3s ease',
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{
                fontSize: '32px',
                marginBottom: '12px'
              }}>
                {(() => {
                  const IconComponent = iconMap[stat.icon];
                  return IconComponent ? <IconComponent size={32} color={COLORS.primary} /> : null;
                })()}
              </div>
              
              <div style={{
                fontSize: 'clamp(28px, 4vw, 36px)',
                fontWeight: '800',
                color: COLORS.primary,
                marginBottom: '8px',
                letterSpacing: '-0.5px'
              }}>
                {stat.number}
              </div>
              
              <div style={{
                fontSize: '16px',
                color: COLORS.textSecondary,
                fontWeight: '500'
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}