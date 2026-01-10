'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { COLORS, APP_CONFIG } from '../constant';
import { Wrench, Zap, User, LogOut, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DynamicButton } from '../component';

export default function Header() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();

  const handleLogin = () => {
    router.push('/auth/login');
  };

  const handleRegister = () => {
    router.push('/auth/register');
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    router.push('/');
  };

  const handleProfile = () => {
    setShowUserMenu(false);
    // Navigate to profile page when created
    console.log('Navigate to profile');
  };

  return (
    <header style={{
      backgroundColor: COLORS.white,
      borderBottom: `1px solid ${COLORS.border}`,
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backdropFilter: 'blur(10px)',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer'
        }}
        onClick={() => router.push('/')}>
          <div style={{
            width: '36px',
            height: '36px',
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 4px 12px ${COLORS.primary}30`,
            position: 'relative'
          }}>
            <Wrench size={16} color="white" />
            <div style={{
              position: 'absolute',
              top: '-2px',
              right: '-2px',
              width: '12px',
              height: '12px',
              background: `linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.warning} 100%)`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Zap size={6} color="white" />
            </div>
          </div>
          <div>
            <div style={{
              fontSize: 'clamp(18px, 4vw, 24px)',
              fontWeight: '800',
              background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.5px'
            }}>
              {APP_CONFIG.name}
            </div>
            <div style={{
              fontSize: 'clamp(8px, 2vw, 10px)',
              color: COLORS.secondary,
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginTop: '-2px'
            }}>
              Free PDF Tools
            </div>
          </div>
        </div>
        
        <nav style={{
          display: 'flex',
          gap: '12px',
          alignItems: 'center'
        }}>
          {/* Removed extra navigation items - keeping it simple */}
          {/* {['PDF Tools', 'Solutions', 'Resources', 'Pricing'].map((item) => (
            <a 
              key={item}
              href="#" 
              style={{
                color: COLORS.textSecondary,
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '15px',
                transition: 'all 0.2s ease',
                position: 'relative',
                padding: '8px 0'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = COLORS.primary;
              }}
              onMouseLeave={(e) => {
                e.target.style.color = COLORS.textSecondary;
              }}
            >
              {item}
            </a>
          ))} */}
          
          {/* Authentication Section */}
          {isAuthenticated() ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'transparent',
                  border: `2px solid ${COLORS.border}`,
                  borderRadius: '12px',
                  padding: '6px 12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  color: COLORS.textPrimary,
                  fontWeight: '600',
                  fontSize: 'clamp(12px, 2.5vw, 14px)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = COLORS.primary;
                  e.target.style.backgroundColor = `${COLORS.primary}10`;
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = COLORS.border;
                  e.target.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: COLORS.white,
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="user-name-text">
                  {user?.name || 'User'}
                </span>
                <ChevronDown size={14} />
              </button>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '8px',
                  backgroundColor: COLORS.white,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                  minWidth: '200px',
                  overflow: 'hidden',
                  zIndex: 1000
                }}>
                  <div style={{
                    padding: '16px',
                    borderBottom: `1px solid ${COLORS.border}`,
                    backgroundColor: `${COLORS.primary}05`
                  }}>
                    <div style={{
                      fontWeight: '600',
                      color: COLORS.textPrimary,
                      fontSize: '14px'
                    }}>
                      {user?.name}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: COLORS.textSecondary,
                      marginTop: '2px'
                    }}>
                      {user?.email}
                    </div>
                  </div>
                  
                  <button
                    onClick={handleProfile}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: 'none',
                      background: 'transparent',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      fontSize: '14px',
                      color: COLORS.textPrimary,
                      transition: 'background-color 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = `${COLORS.primary}10`;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                    }}
                  >
                    <Settings size={16} />
                    Profile Settings
                  </button>
                  
                  <button
                    onClick={handleLogout}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: 'none',
                      background: 'transparent',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      fontSize: '14px',
                      color: '#ef4444',
                      transition: 'background-color 0.2s ease',
                      borderTop: `1px solid ${COLORS.border}`
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#fee2e2';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                    }}
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}>
              <DynamicButton
                variant="ghost"
                size="small"
                onClick={handleLogin}
                icon={User}
                style={{
                  fontSize: 'clamp(12px, 2.5vw, 14px)',
                  padding: '8px 12px'
                }}
              >
                <span className="auth-button-text">
                  Sign In
                </span>
              </DynamicButton>
              
              <DynamicButton
                variant="primary"
                size="small"
                onClick={handleRegister}
                style={{
                  fontSize: 'clamp(12px, 2.5vw, 14px)',
                  padding: '8px 12px'
                }}
              >
                Get Started
              </DynamicButton>
            </div>
          )}
        </nav>
      </div>

      {/* Click outside to close menu */}
      {showUserMenu && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999
          }}
          onClick={() => setShowUserMenu(false)}
        />
      )}

      <style jsx>{`
        @media (max-width: 480px) {
          .user-name-text {
            display: none;
          }
          .auth-button-text {
            display: none;
          }
        }
        @media (min-width: 481px) {
          .user-name-text {
            display: block;
          }
          .auth-button-text {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}