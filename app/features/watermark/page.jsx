'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { Droplets } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { PDFProcessor } from '../../lib/pdfUtils';

export default function WatermarkPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState(null);
  const [processedFile, setProcessedFile] = useState(null);
  const [message, setMessage] = useState('');
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL');
  const [opacity, setOpacity] = useState(0.3);

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFile(null);
  };

  const handleAddWatermark = async () => {
    if (files.length === 0 || !watermarkText.trim()) return;

    setStatus('processing');
    setMessage('Adding watermark to your PDF...');

    try {
      const watermarkedBlob = await PDFProcessor.addWatermark(files[0], watermarkText, { opacity });
      setProcessedFile(watermarkedBlob);
      setStatus('success');
      setMessage('Watermark has been successfully added to your PDF!');
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (processedFile) {
      PDFProcessor.downloadFile(processedFile, 'watermarked.pdf');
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
            <Droplets size={36} color={COLORS.primary} /> Add Watermark
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Stamp an image or text over your PDF in seconds.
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
            title="Select PDF file to watermark"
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
              Watermark Settings
            </h3>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: COLORS.textPrimary,
                marginBottom: '8px'
              }}>
                Watermark Text
              </label>
              <input
                type="text"
                value={watermarkText}
                onChange={(e) => setWatermarkText(e.target.value)}
                placeholder="Enter watermark text"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: `1px solid ${COLORS.gray300}`,
                  borderRadius: '6px',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s ease'
                }}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: COLORS.textPrimary,
                marginBottom: '8px'
              }}>
                Opacity: {Math.round(opacity * 100)}%
              </label>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.1"
                value={opacity}
                onChange={(e) => setOpacity(parseFloat(e.target.value))}
                style={{
                  width: '100%',
                  height: '6px',
                  borderRadius: '3px',
                  background: COLORS.gray200,
                  outline: 'none',
                  cursor: 'pointer'
                }}
              />
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '12px',
                color: COLORS.textSecondary,
                marginTop: '4px'
              }}>
                <span>Light</span>
                <span>Dark</span>
              </div>
            </div>
          </div>
        )}

        {files.length > 0 && watermarkText.trim() && status !== 'processing' && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <button
              onClick={handleAddWatermark}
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
              Add Watermark
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="watermarked.pdf"
        />
      </div>
    </div>
  );
}