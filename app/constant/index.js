// Export all constants
export { COLORS } from './colors';
export { TOOL_CATEGORIES, PDF_TOOLS } from './tools';

// App configuration
export const APP_CONFIG = {
  name: 'PDFCraft',
  tagline: 'Transform your PDFs with professional precision',
  description: 'The ultimate PDF toolkit for modern professionals. Edit, convert, and optimize your documents with cutting-edge technology.',
  version: '1.0.0'
};

// Layout constants
export const LAYOUT = {
  maxWidth: '1200px',
  containerPadding: '24px',
  headerHeight: '80px',
  footerHeight: '60px'
};

// Animation constants
export const ANIMATIONS = {
  duration: {
    fast: '0.2s',
    normal: '0.3s',
    slow: '0.5s'
  },
  easing: {
    default: 'ease-in-out',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)'
  }
};