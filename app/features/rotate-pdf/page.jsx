'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { RotateCw } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { PDFProcessor } from '../../lib/pdfUtils';

export default function RotatePDFPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState(null);
  const [processedFile, setProcessedFile] = useState(null);
  const [message, setMessage] = useState('');
  const [rotation, setRotation] = useState(90);

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFile(null);
  };

  const handleRotate = async () => {
    if (files.length === 0) return;

    setStatus('processing');
    setMessage('Rotating your PDF pages...');

    try {
      const rotatedBlob = await PDFProcessor.rotatePDF(files[0], rotation);
      setProcessedFile(rotatedBlob);
      setStatus('success');
      setMessage(`Your PDF has been rotated ${rotation}° successfully!`);
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (processedFile) {
      PDFProcessor.downloadFile(processedFile, 'rotated.pdf');
    }
  };

  const handleReset = () => {
    setFiles([]);
    setStatus(null);
    setProcessedFile(null);
    setMessage('');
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
            <RotateCw size={36} color={COLORS.primary} /> Rotate PDF
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!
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
            title="Select PDF file to rotate"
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
              marginBottom: '16px'
            }}>
              Rotation Angle
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '12px'
            }}>
              {[
                { value: 90, label: '90° Right' },
                { value: 180, label: '180°' },
                { value: 270, label: '270° Left' },
                { value: -90, label: '90° Left' }
              ].map((option) => (
                <label key={option.value} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  padding: '16px',
                  borderRadius: '8px',
                  border: `2px solid ${rotation === option.value ? COLORS.primary : COLORS.gray200}`,
                  backgroundColor: rotation === option.value ? `${COLORS.primary}10` : 'transparent',
                  textAlign: 'center'
                }}>
                  <input 
                    type="radio" 
                    name="rotation" 
                    value={option.value}
                    checked={rotation === option.value}
                    onChange={(e) => setRotation(parseInt(e.target.value))}
                    style={{ margin: 0 }}
                  />
                  <RotateCw 
                    size={24} 
                    color={rotation === option.value ? COLORS.primary : COLORS.textSecondary}
                    style={{ 
                      transform: `rotate(${option.value}deg)`,
                      transition: 'transform 0.3s ease'
                    }}
                  />
                  <div style={{ 
                    fontWeight: '600', 
                    color: rotation === option.value ? COLORS.primary : COLORS.textPrimary,
                    fontSize: '14px'
                  }}>
                    {option.label}
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {files.length > 0 && status !== 'processing' && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <button
              onClick={handleRotate}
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
              Rotate PDF {rotation}°
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="rotated.pdf"
        />
      </div>
    </div>
  );
}