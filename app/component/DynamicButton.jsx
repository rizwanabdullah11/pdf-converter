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
            ? COLORS.textSecondary 
            : `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
          color: COLORS.white,
          border: 'none'
        };
      case 'secondary':
        return {
          background: COLORS.white,
          color: COLORS.primary,
          border: `2px solid ${COLORS.primary}`
        };
      case 'outline':
        return {
          background: 'transparent',
          color: COLORS.textPrimary,
          border: `2px solid ${COLORS.border}`
        };
      case 'ghost':
        return {
          background: 'transparent',
          color: COLORS.textPrimary,
          border: 'none'
        };
      case 'danger':
        return {
          background: disabled || loading ? COLORS.textSecondary : '#ef4444',
          color: COLORS.white,
          border: 'none'
        };
      case 'success':
        return {
          background: disabled || loading ? COLORS.textSecondary : '#10b981',
          color: COLORS.white,
          border: 'none'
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
          borderRadius: '8px'
        };
      case 'medium':
        return {
          padding: '12px 24px',
          fontSize: '16px',
          borderRadius: '10px'
        };
      case 'large':
        return {
          padding: '16px 32px',
          fontSize: '18px',
          borderRadius: '12px'
        };
      default:
        return {
          padding: '12px 24px',
          fontSize: '16px',
          borderRadius: '10px'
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
    ...getSizeStyles(),
    ...getVariantStyles(),
    ...style
  };

  const handleClick = (e) => {
    if (disabled || loading) return;
    
    // Add ripple effect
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
      background: rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s linear;
      pointer-events: none;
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
    
    switch (variant) {
      case 'primary':
        button.style.transform = 'translateY(-2px)';
        button.style.boxShadow = `0 8px 25px ${COLORS.primary}40`;
        break;
      case 'secondary':
        button.style.backgroundColor = `${COLORS.primary}10`;
        button.style.transform = 'translateY(-1px)';
        break;
      case 'outline':
        button.style.backgroundColor = `${COLORS.border}20`;
        button.style.borderColor = COLORS.primary;
        break;
      case 'ghost':
        button.style.backgroundColor = `${COLORS.textSecondary}10`;
        break;
      case 'danger':
        button.style.transform = 'translateY(-2px)';
        button.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.4)';
        break;
      case 'success':
        button.style.transform = 'translateY(-2px)';
        button.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.4)';
        break;
    }
  };

  const handleMouseLeave = (e) => {
    if (disabled || loading) return;
    
    const button = e.currentTarget;
    button.style.transform = 'translateY(0)';
    button.style.boxShadow = 'none';
    
    switch (variant) {
      case 'secondary':
        button.style.backgroundColor = COLORS.white;
        break;
      case 'outline':
        button.style.backgroundColor = 'transparent';
        button.style.borderColor = COLORS.border;
        break;
      case 'ghost':
        button.style.backgroundColor = 'transparent';
        break;
    }
  };

  return (
    <>
      <button
        className={className}
        style={baseStyles}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <div style={{
            width: '20px',
            height: '20px',
            border: '2px solid transparent',
            borderTop: '2px solid currentColor',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
        )}
        
        {!loading && Icon && iconPosition === 'left' && (
          <Icon size={size === 'small' ? 16 : size === 'large' ? 24 : 20} />
        )}
        
        {!loading && children}
        
        {!loading && Icon && iconPosition === 'right' && (
          <Icon size={size === 'small' ? 16 : size === 'large' ? 24 : 20} />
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
      `}</style>
    </>
  );
}