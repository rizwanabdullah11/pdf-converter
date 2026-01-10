'use client';

import { CheckCircle, AlertCircle, Loader2, Download } from 'lucide-react';
import { COLORS } from '../constant';

export default function ProcessingStatus({ 
  status, 
  progress = 0, 
  message = '', 
  onDownload,
  onReset,
  downloadFileName = 'processed-file.pdf'
}) {
  const getStatusIcon = () => {
    switch (status) {
      case 'processing':
        return <Loader2 size={24} className="animate-spin" color={COLORS.primary} />;
      case 'success':
        return <CheckCircle size={24} color="#10b981" />;
      case 'error':
        return <AlertCircle size={24} color="#ef4444" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'processing':
        return COLORS.primary;
      case 'success':
        return '#10b981';
      case 'error':
        return '#ef4444';
      default:
        return COLORS.textSecondary;
    }
  };

  const getBackgroundColor = () => {
    switch (status) {
      case 'processing':
        return '#eff6ff';
      case 'success':
        return '#f0fdf4';
      case 'error':
        return '#fef2f2';
      default:
        return COLORS.backgroundSecondary;
    }
  };

  if (!status) return null;

  return (
    <div style={{
      backgroundColor: getBackgroundColor(),
      border: `1px solid ${getStatusColor()}20`,
      borderRadius: '12px',
      padding: '24px',
      textAlign: 'center',
      marginTop: '24px'
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px'
      }}>
        {getStatusIcon()}
        
        <div>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: getStatusColor(),
            marginBottom: '8px'
          }}>
            {status === 'processing' && 'Processing your file...'}
            {status === 'success' && 'Processing completed!'}
            {status === 'error' && 'Processing failed'}
          </h3>
          
          {message && (
            <p style={{
              fontSize: '14px',
              color: COLORS.textSecondary,
              marginBottom: '16px'
            }}>
              {message}
            </p>
          )}
        </div>

        {status === 'processing' && progress > 0 && (
          <div style={{
            width: '100%',
            maxWidth: '300px',
            backgroundColor: COLORS.gray200,
            borderRadius: '8px',
            overflow: 'hidden'
          }}>
            <div
              style={{
                width: `${progress}%`,
                height: '8px',
                backgroundColor: COLORS.primary,
                transition: 'width 0.3s ease'
              }}
            />
          </div>
        )}

        {status === 'success' && onDownload && (
          <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <button
              onClick={onDownload}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: COLORS.primary,
                color: COLORS.white,
                border: 'none',
                padding: '12px 24px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease'
              }}
            >
              <Download size={16} />
              Download {downloadFileName}
            </button>
            
            {onReset && (
              <button
                onClick={onReset}
                style={{
                  backgroundColor: 'transparent',
                  color: COLORS.textSecondary,
                  border: `1px solid ${COLORS.gray300}`,
                  padding: '12px 24px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                Process Another File
              </button>
            )}
          </div>
        )}

        {status === 'error' && onReset && (
          <button
            onClick={onReset}
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.white,
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}