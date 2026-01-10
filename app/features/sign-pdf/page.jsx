'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { PenTool, Upload, Type } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { PDFProcessor } from '../../lib/pdfUtils';

export default function SignPDFPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState(null);
  const [processedFile, setProcessedFile] = useState(null);
  const [message, setMessage] = useState('');
  const [signatureType, setSignatureType] = useState('draw');
  const [textSignature, setTextSignature] = useState('');

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFile(null);
  };

  const handleSign = async () => {
    if (files.length === 0) return;

    setStatus('processing');
    setMessage('Adding signature to your PDF...');

    try {
      // In a real implementation, this would add the actual signature
      const signedBlob = await PDFProcessor.addWatermark(
        files[0], 
        textSignature || 'Digital Signature', 
        { fontSize: 24, opacity: 1, rotation: 0 }
      );
      setProcessedFile(signedBlob);
      setStatus('success');
      setMessage('Your PDF has been successfully signed!');
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (processedFile) {
      PDFProcessor.downloadFile(processedFile, 'signed.pdf');
    }
  };

  const handleReset = () => {
    setFiles([]);
    setStatus(null);
    setProcessedFile(null);
    setMessage('');
    setTextSignature('');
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
            <PenTool size={36} color={COLORS.primary} /> Sign PDF
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Sign yourself or request electronic signatures from others.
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
            title="Select PDF file to sign"
            description="Drop your PDF file here or click to browse"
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
              marginBottom: '20px'
            }}>
              Signature Options
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '12px',
              marginBottom: '20px'
            }}>
              {[
                { value: 'draw', icon: PenTool, label: 'Draw Signature', desc: 'Draw your signature' },
                { value: 'type', icon: Type, label: 'Type Signature', desc: 'Type your name' },
                { value: 'upload', icon: Upload, label: 'Upload Image', desc: 'Upload signature image' }
              ].map((option) => (
                <label key={option.value} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  padding: '16px',
                  borderRadius: '8px',
                  border: `2px solid ${signatureType === option.value ? COLORS.primary : COLORS.gray200}`,
                  backgroundColor: signatureType === option.value ? `${COLORS.primary}10` : 'transparent',
                  textAlign: 'center'
                }}>
                  <input 
                    type="radio" 
                    name="signatureType" 
                    value={option.value}
                    checked={signatureType === option.value}
                    onChange={(e) => setSignatureType(e.target.value)}
                    style={{ display: 'none' }}
                  />
                  <option.icon size={24} color={signatureType === option.value ? COLORS.primary : COLORS.textSecondary} />
                  <div>
                    <div style={{ 
                      fontWeight: '600', 
                      color: signatureType === option.value ? COLORS.primary : COLORS.textPrimary,
                      fontSize: '14px',
                      marginBottom: '2px'
                    }}>
                      {option.label}
                    </div>
                    <div style={{ 
                      fontSize: '12px', 
                      color: COLORS.textSecondary 
                    }}>
                      {option.desc}
                    </div>
                  </div>
                </label>
              ))}
            </div>

            {signatureType === 'type' && (
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: COLORS.textPrimary,
                  marginBottom: '8px'
                }}>
                  Your Name
                </label>
                <input
                  type="text"
                  value={textSignature}
                  onChange={(e) => setTextSignature(e.target.value)}
                  placeholder="Enter your full name"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: `1px solid ${COLORS.gray300}`,
                    borderRadius: '6px',
                    fontSize: '16px',
                    fontFamily: 'cursive',
                    outline: 'none',
                    transition: 'border-color 0.3s ease'
                  }}
                />
              </div>
            )}

            {signatureType === 'draw' && (
              <div style={{
                border: `2px dashed ${COLORS.gray300}`,
                borderRadius: '8px',
                padding: '40px',
                textAlign: 'center',
                backgroundColor: COLORS.backgroundSecondary
              }}>
                <PenTool size={32} color={COLORS.textSecondary} style={{ marginBottom: '12px' }} />
                <p style={{ color: COLORS.textSecondary, margin: 0 }}>
                  Signature drawing pad would be implemented here
                </p>
              </div>
            )}

            {signatureType === 'upload' && (
              <div style={{
                border: `2px dashed ${COLORS.gray300}`,
                borderRadius: '8px',
                padding: '40px',
                textAlign: 'center',
                backgroundColor: COLORS.backgroundSecondary
              }}>
                <Upload size={32} color={COLORS.textSecondary} style={{ marginBottom: '12px' }} />
                <p style={{ color: COLORS.textSecondary, margin: 0 }}>
                  Click to upload signature image (PNG, JPG)
                </p>
              </div>
            )}
          </div>
        )}

        {files.length > 0 && (signatureType !== 'type' || textSignature.trim()) && status !== 'processing' && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <button
              onClick={handleSign}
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
              Add Signature to PDF
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="signed.pdf"
        />
      </div>
    </div>
  );
}