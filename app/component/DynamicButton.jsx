'use client';

import { COLORS } from '../constant';

export default function DynamicButton({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  style = {},
  className = '',
  ...props
}) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          background: disabled || loading 
            ? COLORS.gray400 
            : `linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)`,
          color: COLORS.white,
          border: 'none',
          boxShadow: disabled || loading 
            ? 'none' 
            : `0 4px 12px rgba(79, 70, 229, 0.25)`, // More subtle shadow
          '--hover-shadow': `0 6px 20px rgba(79, 70, 229, 0.35)`,
          '--hover-transform': 'translateY(-2px)' // Less dramatic lift
        };
      case 'secondary':
        return {
          background: COLORS.white,
          color: COLORS.primary,
          border: `2px solid ${COLORS.primary}`,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          '--hover-bg': `${COLORS.primary}10`,
          '--hover-shadow': '0 6px 20px rgba(0, 0, 0, 0.15)',
          '--hover-transform': 'translateY(-1px)'
        };
      case 'outline':
        return {
          background: 'transparent',
          color: COLORS.textPrimary,
          border: `1px solid ${COLORS.gray300}`, // Thinner border
          boxShadow: 'none',
          '--hover-border': '#4F46E5',
          '--hover-bg': 'rgba(79, 70, 229, 0.05)',
          '--hover-color': '#4F46E5',
          '--hover-transform': 'translateY(-1px)' // Subtle lift
        };
      case 'ghost':
        return {
          background: 'transparent',
          color: COLORS.textPrimary,
          border: 'none',
          boxShadow: 'none',
          '--hover-bg': `${COLORS.textSecondary}10`,
          '--hover-transform': 'scale(1.05)'
        };
      case 'danger':
        return {
          background: disabled || loading ? COLORS.textSecondary : '#ef4444',
          color: COLORS.white,
          border: 'none',
          boxShadow: disabled || loading ? 'none' : '0 4px 15px rgba(239, 68, 68, 0.3)',
          '--hover-shadow': '0 8px 25px rgba(239, 68, 68, 0.4)',
          '--hover-transform': 'translateY(-2px) scale(1.02)'
        };
      case 'success':
        return {
          background: disabled || loading ? COLORS.textSecondary : '#10b981',
          color: COLORS.white,
          border: 'none',
          boxShadow: disabled || loading ? 'none' : '0 4px 15px rgba(16, 185, 129, 0.3)',
          '--hover-shadow': '0 8px 25px rgba(16, 185, 129, 0.4)',
          '--hover-transform': 'translateY(-2px) scale(1.02)'
        };
      default:
        return {
          background: COLORS.primary,
          color: COLORS.white,
          border: 'none'
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          padding: '8px 16px',
          fontSize: '14px',
          borderRadius: '12px', // Moderately rounded, not pill-shaped
          minHeight: '36px'
        };
      case 'medium':
        return {
          padding: '12px 24px',
          fontSize: '16px',
          borderRadius: '12px', // Moderately rounded, not pill-shaped
          minHeight: '44px'
        };
      case 'large':
        return {
          padding: '14px 28px',
          fontSize: '16px',
          borderRadius: '12px', // Moderately rounded, not pill-shaped
          minHeight: '48px'
        };
      default:
        return {
          padding: '12px 24px',
          fontSize: '16px',
          borderRadius: '12px', // Moderately rounded, not pill-shaped
          minHeight: '44px'
        };
    }
  };

  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontWeight: '600',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    outline: 'none',
    position: 'relative',
    overflow: 'hidden',
    width: fullWidth ? '100%' : 'auto',
    textDecoration: 'none',
    userSelect: 'none',
    letterSpacing: '0.025em', // Slight letter spacing for better readability
    ...getSizeStyles(),
    ...getVariantStyles(),
    ...style
  };

  const handleClick = (e) => {
    if (disabled || loading) return;
    
    // Enhanced ripple effect
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.4);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s linear;
      pointer-events: none;
      z-index: 1;
    `;
    
    button.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
    
    if (onClick) {
      onClick(e);
    }
  };

  const handleMouseEnter = (e) => {
    if (disabled || loading) return;
    
    const button = e.currentTarget;
    const variantStyles = getVariantStyles();
    
    // Apply hover effects based on variant
    if (variantStyles['--hover-transform']) {
      button.style.transform = variantStyles['--hover-transform'];
    }
    if (variantStyles['--hover-shadow']) {
      button.style.boxShadow = variantStyles['--hover-shadow'];
    }
    if (variantStyles['--hover-bg']) {
      button.style.backgroundColor = variantStyles['--hover-bg'];
    }
    if (variantStyles['--hover-border']) {
      button.style.borderColor = variantStyles['--hover-border'];
    }
    if (variantStyles['--hover-color']) {
      button.style.color = variantStyles['--hover-color'];
    }

    // Add glow effect for primary buttons
    if (variant === 'primary' && !disabled && !loading) {
      button.style.filter = 'brightness(1.1)';
    }
  };

  const handleMouseLeave = (e) => {
    if (disabled || loading) return;
    
    const button = e.currentTarget;
    const variantStyles = getVariantStyles();
    
    // Reset to original styles
    button.style.transform = 'translateY(0) scale(1)';
    button.style.boxShadow = variantStyles.boxShadow || 'none';
    button.style.filter = 'none';
    
    // Reset background and border for specific variants
    if (variant === 'secondary') {
      button.style.backgroundColor = COLORS.white;
    } else if (variant === 'outline') {
      button.style.backgroundColor = 'transparent';
      button.style.borderColor = COLORS.gray300;
      button.style.color = COLORS.textPrimary;
    } else if (variant === 'ghost') {
      button.style.backgroundColor = 'transparent';
    }
  };

  const handleFocus = (e) => {
    if (disabled || loading) return;
    
    const button = e.currentTarget;
    button.style.outline = `2px solid ${COLORS.primary}40`;
    button.style.outlineOffset = '2px';
  };

  const handleBlur = (e) => {
    const button = e.currentTarget;
    button.style.outline = 'none';
    button.style.outlineOffset = '0';
  };

  return (
    <>
      <button
        className={className}
        style={baseStyles}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        disabled={disabled || loading}
        {...props}
      >
        {/* Background shine effect */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
            transition: 'left 0.5s ease',
            zIndex: 0,
            pointerEvents: 'none'
          }}
          className="shine-effect"
        />

        {/* Loading spinner */}
        {loading && (
          <div 
            style={{
              width: size === 'small' ? '16px' : size === 'large' ? '24px' : '20px',
              height: size === 'small' ? '16px' : size === 'large' ? '24px' : '20px',
              border: '2px solid transparent',
              borderTop: '2px solid currentColor',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              zIndex: 2
            }}
          />
        )}
        
        {/* Icon */}
        {!loading && Icon && iconPosition === 'left' && (
          <Icon 
            size={size === 'small' ? 16 : size === 'large' ? 24 : 20} 
            style={{ zIndex: 2 }}
          />
        )}
        
        {/* Button text */}
        {!loading && (
          <span style={{ zIndex: 2, position: 'relative' }}>
            {children}
          </span>
        )}
        
        {/* Right icon */}
        {!loading && Icon && iconPosition === 'right' && (
          <Icon 
            size={size === 'small' ? 16 : size === 'large' ? 24 : 20}
            style={{ zIndex: 2 }}
          />
        )}
      </button>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }

        button:hover .shine-effect {
          left: 100%;
        }

        button:active {
          transform: scale(0.98) !important;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* Focus styles for accessibility */
        button:focus-visible {
          outline: 2px solid ${COLORS.primary};
          outline-offset: 2px;
        }

        /* Smooth transitions for all states */
        button * {
          transition: inherit;
        }
      `}</style>
    </>
  );
}