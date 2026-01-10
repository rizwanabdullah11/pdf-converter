'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { Image } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { PDFProcessor } from '../../lib/pdfUtils';

export default function PDFToJPGPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState(null);
  const [processedFiles, setProcessedFiles] = useState([]);
  const [message, setMessage] = useState('');
  const [imageFormat, setImageFormat] = useState('jpeg');

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFiles([]);
  };

  const handleConvert = async () => {
    if (files.length === 0) return;

    setStatus('processing');
    setMessage('Converting your PDF pages to images...');

    try {
      const images = await PDFProcessor.pdfToImages(files[0], imageFormat);
      setProcessedFiles(images);
      setStatus('success');
      setMessage(`Your PDF has been converted to ${images.length} ${imageFormat.toUpperCase()} images!`);
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (processedFiles.length > 0) {
      PDFProcessor.downloadAsZip(processedFiles, `pdf-images.zip`);
    }
  };

  const handleReset = () => {
    setFiles([]);
    setStatus(null);
    setProcessedFiles([]);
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
            <Image size={36} color={COLORS.primary} /> PDF to JPG
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Convert each PDF page into a JPG or extract all images contained in a PDF.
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
            title="Select PDF file to convert"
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
              Image Format
            </h3>
            
            <div style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap'
            }}>
              {[
                { value: 'jpeg', label: 'JPEG', desc: 'Best for photos' },
                { value: 'png', label: 'PNG', desc: 'Best for graphics' }
              ].map((option) => (
                <label key={option.value} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: `2px solid ${imageFormat === option.value ? COLORS.primary : COLORS.gray200}`,
                  backgroundColor: imageFormat === option.value ? `${COLORS.primary}10` : 'transparent',
                  minWidth: '140px'
                }}>
                  <input 
                    type="radio" 
                    name="imageFormat" 
                    value={option.value}
                    checked={imageFormat === option.value}
                    onChange={(e) => setImageFormat(e.target.value)}
                    style={{ margin: 0 }}
                  />
                  <div>
                    <div style={{ fontWeight: '600', color: COLORS.textPrimary }}>
                      {option.label}
                    </div>
                    <div style={{ fontSize: '12px', color: COLORS.textSecondary }}>
                      {option.desc}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {files.length > 0 && status !== 'processing' && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <button
              onClick={handleConvert}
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
              Convert to {imageFormat.toUpperCase()}
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="pdf-images.zip"
        />
      </div>
    </div>
  );
}