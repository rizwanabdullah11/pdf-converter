'use client';

import { useState } from 'react';
import { COLORS } from '../constant';
import { DynamicButton } from './index';
import { 
  Heart, 
  Download, 
  Trash2, 
  Check, 
  Star, 
  Send,
  Plus,
  Settings,
  ArrowRight
} from 'lucide-react';

export default function ButtonShowcase() {
  const [loadingStates, setLoadingStates] = useState({});

  const handleClick = (buttonId) => {
    setLoadingStates(prev => ({ ...prev, [buttonId]: true }));
    
    // Simulate async operation
    setTimeout(() => {
      setLoadingStates(prev => ({ ...prev, [buttonId]: false }));
    }, 2000);
  };

  return (
    <section style={{
      padding: '80px 0',
      backgroundColor: COLORS.backgroundSecondary,
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '64px'
        }}>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '800',
            color: COLORS.textPrimary,
            marginBottom: '16px',
            letterSpacing: '-1px'
          }}>
            Enhanced Button Components
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Beautiful, interactive buttons with smooth animations, ripple effects, and accessibility features.
          </p>
        </div>

        {/* Button Variants */}
        <div style={{
          display: 'grid',
          gap: '48px'
        }}>
          
          {/* Primary Buttons */}
          <div style={{
            backgroundColor: COLORS.white,
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: COLORS.textPrimary,
              marginBottom: '24px'
            }}>
              Primary Buttons
            </h3>
            <div style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              alignItems: 'center'
            }}>
              <DynamicButton
                variant="primary"
                size="small"
                icon={Plus}
                onClick={() => handleClick('primary-small')}
                loading={loadingStates['primary-small']}
              >
                Small
              </DynamicButton>
              
              <DynamicButton
                variant="primary"
                size="medium"
                icon={Heart}
                onClick={() => handleClick('primary-medium')}
                loading={loadingStates['primary-medium']}
              >
                Medium
              </DynamicButton>
              
              <DynamicButton
                variant="primary"
                size="large"
                icon={Star}
                onClick={() => handleClick('primary-large')}
                loading={loadingStates['primary-large']}
              >
                Large
              </DynamicButton>

              <DynamicButton
                variant="primary"
                icon={ArrowRight}
                iconPosition="right"
                onClick={() => handleClick('primary-right')}
                loading={loadingStates['primary-right']}
              >
                Icon Right
              </DynamicButton>
            </div>
          </div>

          {/* Secondary & Outline */}
          <div style={{
            backgroundColor: COLORS.white,
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: COLORS.textPrimary,
              marginBottom: '24px'
            }}>
              Secondary & Outline Buttons
            </h3>
            <div style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              alignItems: 'center'
            }}>
              <DynamicButton
                variant="secondary"
                icon={Download}
                onClick={() => handleClick('secondary')}
                loading={loadingStates['secondary']}
              >
                Secondary
              </DynamicButton>
              
              <DynamicButton
                variant="outline"
                icon={Settings}
                onClick={() => handleClick('outline')}
                loading={loadingStates['outline']}
              >
                Outline
              </DynamicButton>
              
              <DynamicButton
                variant="ghost"
                icon={Send}
                onClick={() => handleClick('ghost')}
                loading={loadingStates['ghost']}
              >
                Ghost
              </DynamicButton>
            </div>
          </div>

          {/* Status Buttons */}
          <div style={{
            backgroundColor: COLORS.white,
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: COLORS.textPrimary,
              marginBottom: '24px'
            }}>
              Status Buttons
            </h3>
            <div style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              alignItems: 'center'
            }}>
              <DynamicButton
                variant="success"
                icon={Check}
                onClick={() => handleClick('success')}
                loading={loadingStates['success']}
              >
                Success
              </DynamicButton>
              
              <DynamicButton
                variant="danger"
                icon={Trash2}
                onClick={() => handleClick('danger')}
                loading={loadingStates['danger']}
              >
                Danger
              </DynamicButton>
              
              <DynamicButton
                variant="primary"
                disabled={true}
                icon={Settings}
              >
                Disabled
              </DynamicButton>
            </div>
          </div>

          {/* Full Width */}
          <div style={{
            backgroundColor: COLORS.white,
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: COLORS.textPrimary,
              marginBottom: '24px'
            }}>
              Full Width Buttons
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              <DynamicButton
                variant="primary"
                fullWidth={true}
                icon={Download}
                onClick={() => handleClick('fullwidth-primary')}
                loading={loadingStates['fullwidth-primary']}
              >
                Full Width Primary
              </DynamicButton>
              
              <DynamicButton
                variant="outline"
                fullWidth={true}
                icon={Settings}
                onClick={() => handleClick('fullwidth-outline')}
                loading={loadingStates['fullwidth-outline']}
              >
                Full Width Outline
              </DynamicButton>
            </div>
          </div>

          {/* Features List */}
          <div style={{
            backgroundColor: COLORS.white,
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
          }}>
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: COLORS.textPrimary,
              marginBottom: '24px'
            }}>
              Enhanced Features
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '16px'
            }}>
              {[
                '🎯 Ripple click effects',
                '✨ Smooth hover animations',
                '🌟 Shine effect on hover',
                '⚡ Loading states with spinners',
                '🎨 Multiple variants & sizes',
                '♿ Full accessibility support',
                '📱 Mobile-friendly touch targets',
                '🎭 CSS-in-JS animations'
              ].map((feature, index) => (
                <div key={index} style={{
                  padding: '12px 16px',
                  backgroundColor: `${COLORS.primary}10`,
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  color: COLORS.textPrimary
                }}>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}