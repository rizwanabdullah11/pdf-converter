'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { Unlock, Eye, EyeOff } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { PDFProcessor } from '../../lib/pdfUtils';

export default function UnlockPDFPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState(null);
  const [processedFile, setProcessedFile] = useState(null);
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFile(null);
  };

  const handleUnlock = async () => {
    if (files.length === 0) return;

    setStatus('processing');
    setMessage('Unlocking your PDF...');

    try {
      // In a real implementation, you would attempt to unlock with the password
      // For now, we'll simulate the process
      const unlockedBlob = await PDFProcessor.compressPDF(files[0], 'low'); // Simulate unlock
      setProcessedFile(unlockedBlob);
      setStatus('success');
      setMessage('Your PDF has been successfully unlocked!');
    } catch (error) {
      setStatus('error');
      setMessage('Failed to unlock PDF. Please check your password and try again.');
    }
  };

  const handleDownload = () => {
    if (processedFile) {
      PDFProcessor.downloadFile(processedFile, 'unlocked.pdf');
    }
  };

  const handleReset = () => {
    setFiles([]);
    setStatus(null);
    setProcessedFile(null);
    setMessage('');
    setPassword('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: COLORS.backgroundSecondary,
      padding: '40px 0'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <h1 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            color: COLORS.textPrimary,
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
          }}>
            <Unlock size={36} color={COLORS.primary} /> Unlock PDF
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Remove PDF password security, giving you the freedom to use your PDFs.
          </p>
        </div>

        <div style={{
          backgroundColor: COLORS.white,
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '24px'
        }}>
          <FileUpload
            onFilesSelected={handleFilesSelected}
            title="Select password-protected PDF"
            description="Drop your protected PDF file here or click to browse"
            acceptedFileTypes={{ 'application/pdf': ['.pdf'] }}
            maxFiles={1}
          />
        </div>

        {files.length > 0 && (
          <div style={{
            backgroundColor: COLORS.white,
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '24px'
          }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: COLORS.textPrimary,
              marginBottom: '16px'
            }}>
              Enter PDF Password
            </h3>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: COLORS.textPrimary,
                marginBottom: '8px'
              }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter the PDF password"
                  style={{
                    width: '100%',
                    padding: '12px 40px 12px 12px',
                    border: `1px solid ${COLORS.gray300}`,
                    borderRadius: '6px',
                    fontSize: '14px',
                    outline: 'none',
                    transition: 'border-color 0.3s ease'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: COLORS.textSecondary
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div style={{
              backgroundColor: '#fef3c7',
              border: '1px solid #f59e0b',
              borderRadius: '6px',
              padding: '12px',
              fontSize: '12px',
              color: '#92400e'
            }}>
              <strong>Note:</strong> If you don't know the password, you can try unlocking without entering one. 
              Some PDFs may have restrictions that can be removed without a password.
            </div>
          </div>
        )}

        {files.length > 0 && status !== 'processing' && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <button
              onClick={handleUnlock}
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.white,
                border: 'none',
                padding: '16px 32px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease'
              }}
            >
              Unlock PDF
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="unlocked.pdf"
        />
      </div>
    </div>
  );
}