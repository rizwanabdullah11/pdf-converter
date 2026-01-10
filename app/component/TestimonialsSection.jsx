'use client';

import { COLORS } from '../constant';
import { User, Star } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Marketing Manager',
      company: 'TechCorp',
      avatar: 'User',
      text: 'This PDF tool has revolutionized our document workflow. The merge and split features are incredibly intuitive and save us hours every week.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Freelance Designer',
      company: 'Independent',
      avatar: 'User',
      text: 'As a designer, I need reliable PDF tools for client deliverables. The compression quality is outstanding while maintaining perfect visual fidelity.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Legal Assistant',
      company: 'Law Firm',
      avatar: 'User',
      text: 'Security and reliability are crucial in our field. These tools provide enterprise-level features with the simplicity we need for daily operations.',
      rating: 5
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        size={16}
        fill={i < rating ? '#FFD700' : 'none'}
        color={i < rating ? '#FFD700' : COLORS.gray300}
      />
    ));
  };

  return (
    <section style={{
      padding: '120px 0',
      background: `linear-gradient(135deg, ${COLORS.backgroundSecondary} 0%, ${COLORS.white} 100%)`,
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px'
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
            Trusted by professionals worldwide
          </h2>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Join millions of users who rely on our PDF tools for their daily workflow.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '32px'
        }}>
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              style={{
                backgroundColor: COLORS.white,
                padding: '40px 32px',
                borderRadius: '20px',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
                border: `1px solid ${COLORS.border}`,
                transition: 'all 0.3s ease',
                position: 'relative',
                animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.08)';
              }}
            >
              {/* Quote icon */}
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '24px',
                fontSize: '24px',
                color: COLORS.primary,
                opacity: 0.3
              }}>
                "
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${COLORS.primaryLight} 0%, ${COLORS.accentLight} 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  marginRight: '16px',
                  border: `2px solid ${COLORS.primary}20`
                }}>
                  <User size={32} color={COLORS.primary} />
                </div>
                
                <div>
                  <div style={{
                    fontWeight: '700',
                    color: COLORS.textPrimary,
                    fontSize: '16px',
                    marginBottom: '4px'
                  }}>
                    {testimonial.name}
                  </div>
                  <div style={{
                    color: COLORS.textSecondary,
                    fontSize: '14px'
                  }}>
                    {testimonial.role} • {testimonial.company}
                  </div>
                </div>
              </div>

              <div style={{
                marginBottom: '20px'
              }}>
                {renderStars(testimonial.rating)}
              </div>

              <p style={{
                color: COLORS.textSecondary,
                lineHeight: '1.7',
                fontSize: '15px',
                margin: 0,
                fontStyle: 'italic'
              }}>
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}