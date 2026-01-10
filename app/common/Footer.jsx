'use client';

import { COLORS } from '../constant/colors';
import { 
  Merge, Scissors, Archive, FileText, Presentation, Table, FileType, Edit, Image, PenTool, 
  Droplets, Unlock, Lock, RotateCw, ScanText, GitCompare, Monitor, Smartphone, Plug, 
  Building2, Zap, BookOpen, GraduationCap, FileEdit, ClipboardList, HelpCircle, 
  Briefcase, Newspaper, Phone, Handshake, Mail, Twitter, Facebook, Instagram, 
  Linkedin, Youtube, Shield, ShieldCheck, Bolt, Globe, CheckCircle, Wrench
} from 'lucide-react';

// Icon mapping for dynamic rendering
const iconMap = {
  Merge, Scissors, Archive, FileType, Edit, Monitor, Smartphone, Plug, Building2, Zap,
  BookOpen, GraduationCap, FileEdit, ClipboardList, HelpCircle, Briefcase, Newspaper,
  Phone, Handshake, Mail, Twitter, Facebook, Instagram, Linkedin, Youtube, Shield,
  ShieldCheck, Bolt, Globe, CheckCircle, Wrench
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'PDF Tools',
      links: [
        { name: 'Merge PDF', href: '/merge-pdf', icon: 'Merge' },
        { name: 'Split PDF', href: '/split-pdf', icon: 'Scissors' },
        { name: 'Compress PDF', href: '/compress-pdf', icon: 'Archive' },
        { name: 'Convert PDF', href: '/convert-pdf', icon: 'FileType' },
        { name: 'Edit PDF', href: '/edit-pdf', icon: 'Edit' }
      ]
    },
    {
      title: 'Solutions',
      links: [
        { name: 'Desktop App', href: '/desktop', icon: 'Monitor' },
        { name: 'Mobile App', href: '/mobile', icon: 'Smartphone' },
        { name: 'API Access', href: '/api', icon: 'Plug' },
        { name: 'Enterprise', href: '/enterprise', icon: 'Building2' },
        { name: 'Integrations', href: '/integrations', icon: 'Zap' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '/docs', icon: 'BookOpen' },
        { name: 'Tutorials', href: '/tutorials', icon: 'GraduationCap' },
        { name: 'Blog', href: '/blog', icon: 'FileEdit' },
        { name: 'Templates', href: '/templates', icon: 'ClipboardList' },
        { name: 'Support', href: '/support', icon: 'HelpCircle' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About PDFCraft', href: '/about', icon: 'Building2' },
        { name: 'Careers', href: '/careers', icon: 'Briefcase' },
        { name: 'Press Kit', href: '/press', icon: 'Newspaper' },
        { name: 'Contact Us', href: '/contact', icon: 'Phone' },
        { name: 'Partners', href: '/partners', icon: 'Handshake' }
      ]
    }
  ];

  const socialLinks = [
    { icon: 'Mail', name: 'Email', href: 'mailto:hello@pdfcraft.com', color: COLORS.primary },
    { icon: 'Twitter', name: 'Twitter', href: '#', color: '#1DA1F2' },
    { icon: 'Facebook', name: 'Facebook', href: '#', color: '#4267B2' },
    { icon: 'Instagram', name: 'Instagram', href: '#', color: '#E4405F' },
    { icon: 'Linkedin', name: 'LinkedIn', href: '#', color: '#0077B5' },
    { icon: 'Youtube', name: 'YouTube', href: '#', color: '#FF0000' }
  ];

  const trustBadges = [
    { icon: 'Shield', text: 'Bank-Level Security', color: COLORS.success },
    { icon: 'ShieldCheck', text: 'Privacy First', color: COLORS.info },
    { icon: 'Bolt', text: 'Lightning Fast', color: COLORS.secondary },
    { icon: 'Globe', text: 'Global Infrastructure', color: COLORS.accent },
    { icon: 'CheckCircle', text: 'SOC 2 Compliant', color: COLORS.primary }
  ];

  return (
    <footer style={{
      background: `linear-gradient(135deg, ${COLORS.gray900} 0%, #0F172A 100%)`,
      color: COLORS.white,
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
        background: `
          radial-gradient(circle at 25% 25%, ${COLORS.primary}12 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, ${COLORS.accent}08 0%, transparent 50%),
          radial-gradient(circle at 50% 10%, ${COLORS.secondary}06 0%, transparent 50%)
        `,
        zIndex: 0
      }} />

      {/* Geometric pattern overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          linear-gradient(45deg, transparent 40%, rgba(37, 99, 235, 0.03) 50%, transparent 60%),
          linear-gradient(-45deg, transparent 40%, rgba(124, 58, 237, 0.02) 50%, transparent 60%)
        `,
        backgroundSize: '60px 60px',
        zIndex: 0
      }} />

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '80px 24px 0',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Main footer content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '48px',
          marginBottom: '64px'
        }}>
          {/* PDFCraft Brand section */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '32px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
                boxShadow: `0 12px 30px ${COLORS.primary}40`,
                position: 'relative'
              }}>
                <Wrench size={32} color="white" />
                <div style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  width: '20px',
                  height: '20px',
                  background: `linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.warning} 100%)`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  boxShadow: `0 4px 12px ${COLORS.secondary}40`
                }}>
                  <Bolt size={10} color="white" />
                </div>
              </div>
              <div>
                <h3 style={{
                  fontSize: '32px',
                  fontWeight: '900',
                  background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '-1px',
                  marginBottom: '4px'
                }}>
                  PDFCraft
                </h3>
                <div style={{
                  fontSize: '12px',
                  color: COLORS.secondary,
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '2px'
                }}>
                  Professional PDF Tools
                </div>
              </div>
            </div>

            <p style={{
              color: COLORS.gray300,
              lineHeight: '1.8',
              fontSize: '16px',
              marginBottom: '32px',
              maxWidth: '400px'
            }}>
              Empowering professionals worldwide with cutting-edge PDF technology. 
              Craft perfect documents with precision, speed, and unmatched reliability.
            </p>

            {/* Unique stats for PDFCraft */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '24px',
              marginBottom: '32px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '28px',
                  fontWeight: '900',
                  background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '4px'
                }}>
                  25M+
                </div>
                <div style={{
                  fontSize: '12px',
                  color: COLORS.gray400,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Documents Crafted
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '28px',
                  fontWeight: '900',
                  background: `linear-gradient(135deg, ${COLORS.secondary} 0%, ${COLORS.warning} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '4px'
                }}>
                  500K+
                </div>
                <div style={{
                  fontSize: '12px',
                  color: COLORS.gray400,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Pro Users
                </div>
              </div>
            </div>

            {/* Social links with PDFCraft styling */}
            <div>
              <h5 style={{
                fontSize: '14px',
                fontWeight: '700',
                color: COLORS.white,
                marginBottom: '16px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                Connect With Us
              </h5>
              <div style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap'
              }}>
                {socialLinks.map((social, index) => {
                  const IconComponent = iconMap[social.icon];
                  return (
                    <a
                      key={index}
                      href={social.href}
                      title={social.name}
                      style={{
                        width: '52px',
                        height: '52px',
                        background: `linear-gradient(135deg, ${COLORS.gray800} 0%, ${COLORS.gray700} 100%)`,
                        borderRadius: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '22px',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        border: `2px solid ${COLORS.gray600}`,
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = `linear-gradient(135deg, ${social.color} 0%, ${social.color}CC 100%)`;
                        e.target.style.transform = 'translateY(-6px) scale(1.1)';
                        e.target.style.boxShadow = `0 15px 35px ${social.color}50`;
                        e.target.style.borderColor = social.color;
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = `linear-gradient(135deg, ${COLORS.gray800} 0%, ${COLORS.gray700} 100%)`;
                        e.target.style.transform = 'translateY(0) scale(1)';
                        e.target.style.boxShadow = 'none';
                        e.target.style.borderColor = COLORS.gray600;
                      }}
                    >
                      {IconComponent && <IconComponent size={20} />}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer sections with PDFCraft styling */}
          {footerSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h4 style={{
                fontSize: '20px',
                fontWeight: '800',
                marginBottom: '24px',
                color: COLORS.white,
                position: 'relative'
              }}>
                {section.title}
                <div style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '3px',
                  background: `linear-gradient(90deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
                  borderRadius: '2px'
                }} />
              </h4>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}>
                {section.links.map((link, linkIndex) => {
                  const IconComponent = iconMap[link.icon];
                  return (
                    <li key={linkIndex} style={{ marginBottom: '14px' }}>
                      <a 
                        href={link.href} 
                        style={{
                          color: COLORS.gray300,
                          textDecoration: 'none',
                          fontSize: '15px',
                          transition: 'all 0.3s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '8px 0',
                          borderRadius: '10px'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.color = COLORS.primary;
                          e.target.style.transform = 'translateX(12px)';
                          e.target.style.background = `linear-gradient(90deg, ${COLORS.primary}15 0%, transparent 100%)`;
                          e.target.style.paddingLeft = '16px';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.color = COLORS.gray300;
                          e.target.style.transform = 'translateX(0)';
                          e.target.style.background = 'transparent';
                          e.target.style.paddingLeft = '0';
                        }}
                      >
                        <span style={{ fontSize: '16px', minWidth: '20px', display: 'flex', alignItems: 'center' }}>
                          {IconComponent && <IconComponent size={16} />}
                        </span>
                        {link.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* PDFCraft Newsletter section */}
        <div style={{
          background: `linear-gradient(135deg, ${COLORS.primary}15 0%, ${COLORS.accent}10 100%)`,
          borderRadius: '28px',
          padding: '56px',
          marginBottom: '48px',
          border: `2px solid ${COLORS.primary}30`,
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-20%',
            width: '300px',
            height: '300px',
            background: `radial-gradient(circle, ${COLORS.accent}20 0%, transparent 70%)`,
            zIndex: 0
          }} />
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1
          }}>
            <div>
              <h4 style={{
                fontSize: '28px',
                fontWeight: '900',
                background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '16px',
                letterSpacing: '-0.5px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                Master PDF Crafting <Bolt size={28} color={COLORS.secondary} />
              </h4>
              <p style={{
                color: COLORS.gray200,
                fontSize: '18px',
                lineHeight: '1.7',
                marginBottom: '0'
              }}>
                Join our community of professionals and get exclusive tips, advanced tutorials, and early access to new features.
              </p>
            </div>
            
            <div>
              <div style={{
                display: 'flex',
                gap: '16px',
                marginBottom: '20px'
              }}>
                <input
                  type="email"
                  placeholder="Enter your professional email"
                  style={{
                    flex: 1,
                    padding: '18px 24px',
                    borderRadius: '20px',
                    border: `2px solid ${COLORS.primary}40`,
                    background: `linear-gradient(135deg, ${COLORS.gray800} 0%, ${COLORS.gray700} 100%)`,
                    color: COLORS.white,
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = COLORS.primary;
                    e.target.style.boxShadow = `0 0 0 4px ${COLORS.primary}30`;
                    e.target.style.background = COLORS.gray800;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = `${COLORS.primary}40`;
                    e.target.style.boxShadow = 'none';
                    e.target.style.background = `linear-gradient(135deg, ${COLORS.gray800} 0%, ${COLORS.gray700} 100%)`;
                  }}
                />
                <button style={{
                  background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
                  color: COLORS.white,
                  border: 'none',
                  padding: '18px 36px',
                  borderRadius: '20px',
                  fontSize: '16px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: `0 10px 30px ${COLORS.primary}40`,
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px) scale(1.05)';
                  e.target.style.boxShadow = `0 15px 40px ${COLORS.primary}50`;
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = `0 10px 30px ${COLORS.primary}40`;
                }}>
                  Join PDFCraft Pro
                </button>
              </div>
              <p style={{
                fontSize: '13px',
                color: COLORS.gray400,
                margin: 0
              }}>
                Professional insights delivered weekly. Unsubscribe anytime. Your privacy is our priority.
              </p>
            </div>
          </div>
        </div>

        {/* Trust badges with PDFCraft branding */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '40px',
          flexWrap: 'wrap',
          marginBottom: '48px',
          padding: '40px 0',
          borderTop: `2px solid ${COLORS.gray800}`,
          borderBottom: `2px solid ${COLORS.gray800}`
        }}>
          {trustBadges.map((badge, index) => {
            const IconComponent = iconMap[badge.icon];
            return (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: COLORS.gray400,
                  fontSize: '15px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  padding: '12px 20px',
                  borderRadius: '16px',
                  border: `1px solid ${COLORS.gray700}`
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = badge.color;
                  e.target.style.transform = 'translateY(-4px)';
                  e.target.style.background = `${badge.color}10`;
                  e.target.style.borderColor = badge.color;
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = COLORS.gray400;
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.background = 'transparent';
                  e.target.style.borderColor = COLORS.gray700;
                }}
              >
                <span style={{ fontSize: '20px', color: badge.color, display: 'flex', alignItems: 'center' }}>
                  {IconComponent && <IconComponent size={20} />}
                </span>
                {badge.text}
              </div>
            );
          })}
        </div>

        {/* Bottom section with PDFCraft branding */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
          paddingBottom: '40px'
        }}>
          <div style={{
            color: COLORS.gray400,
            fontSize: '15px'
          }}>
            © {currentYear} PDFCraft. All rights reserved. Crafted with precision for professionals worldwide.
          </div>
          
          <div style={{
            display: 'flex',
            gap: '32px',
            alignItems: 'center',
            flexWrap: 'wrap'
          }}>
            <a href="/privacy" style={{
              color: COLORS.gray400,
              textDecoration: 'none',
              fontSize: '15px',
              transition: 'color 0.2s ease',
              fontWeight: '500'
            }}
            onMouseEnter={(e) => e.target.style.color = COLORS.primary}
            onMouseLeave={(e) => e.target.style.color = COLORS.gray400}>
              Privacy Policy
            </a>
            <a href="/terms" style={{
              color: COLORS.gray400,
              textDecoration: 'none',
              fontSize: '15px',
              transition: 'color 0.2s ease',
              fontWeight: '500'
            }}
            onMouseEnter={(e) => e.target.style.color = COLORS.primary}
            onMouseLeave={(e) => e.target.style.color = COLORS.gray400}>
              Terms of Service
            </a>
            <a href="/security" style={{
              color: COLORS.gray400,
              textDecoration: 'none',
              fontSize: '15px',
              transition: 'color 0.2s ease',
              fontWeight: '500'
            }}
            onMouseEnter={(e) => e.target.style.color = COLORS.primary}
            onMouseLeave={(e) => e.target.style.color = COLORS.gray400}>
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}