'use client';

import { COLORS } from '../constant';

export default function LoadingSpinner({ size = 40, color = COLORS.primary }) {
  return (
    <div style={{
      display: 'inline-block',
      width: `${size}px`,
      height: `${size}px`,
      position: 'relative'
    }}>
      <div style={{
        width: '100%',
        height: '100%',
        border: `3px solid ${color}20`,
        borderTop: `3px solid ${color}`,
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
      
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}