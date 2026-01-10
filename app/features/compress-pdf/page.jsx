'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { Archive } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { PDFProcessor } from '../../lib/pdfUtils';

export default function CompressPDFPage() {
  const [files, setFiles] = useState([]);
  const [compressionLevel, setCompressionLevel] = useState('medium');
  const [status, setStatus] = useState(null);
  const [processedFile, setProcessedFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFile(null);
  };

  const handleCompress = async () => {
    if (files.length === 0) return;

    setStatus('processing');
    setMessage('Compressing your PDF file...');

    try {
      const compressedBlob = await PDFProcessor.compressPDF(files[0], compressionLevel);
      setProcessedFile(compressedBlob);
      setStatus('success');
      setMessage('Your PDF has been successfully compressed!');
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (processedFile) {
      PDFProcessor.downloadFile(processedFile, 'compressed.pdf');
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
            <Archive size={36} color={COLORS.primary} /> Compress PDF
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Reduce file size while optimizing for maximal PDF quality.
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
            title="Select PDF file to compress"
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
              Compression Level
            </h3>
            
            <div style={{
              display: 'grid',
              gap: '12px'
            }}>
              {[
                { value: 'low', label: 'Low compression', desc: 'Less compression, better quality' },
                { value: 'medium', label: 'Recommended compression', desc: 'Good balance between quality and file size' },
                { value: 'high', label: 'High compression', desc: 'More compression, smaller file size' }
              ].map((option) => (
                <label key={option.value} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  padding: '12px',
                  borderRadius: '8px',
                  border: `2px solid ${compressionLevel === option.value ? COLORS.primary : COLORS.gray200}`,
                  backgroundColor: compressionLevel === option.value ? `${COLORS.primary}10` : 'transparent'
                }}>
                  <input 
                    type="radio" 
                    name="compressionLevel" 
                    value={option.value}
                    checked={compressionLevel === option.value}
                    onChange={(e) => setCompressionLevel(e.target.value)}
                    style={{ margin: 0 }}
                  />
                  <div>
                    <div style={{ fontWeight: '600', color: COLORS.textPrimary }}>
                      {option.label}
                    </div>
                    <div style={{ fontSize: '14px', color: COLORS.textSecondary }}>
                      {option.desc}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {files.length > 0 && status !== 'processing' && (
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={handleCompress}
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
              Compress PDF
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="compressed.pdf"
        />
      </div>
    </div>
  );
}