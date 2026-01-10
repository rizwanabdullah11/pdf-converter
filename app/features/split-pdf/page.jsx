'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { Scissors } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { PDFProcessor } from '../../lib/pdfUtils';

export default function SplitPDFPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState(null);
  const [processedFiles, setProcessedFiles] = useState([]);
  const [message, setMessage] = useState('');

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFiles([]);
  };

  const handleSplit = async () => {
    if (files.length === 0) return;

    setStatus('processing');
    setMessage('Splitting your PDF file...');

    try {
      const splitFiles = await PDFProcessor.splitPDF(files[0]);
      setProcessedFiles(splitFiles);
      setStatus('success');
      setMessage(`Your PDF has been split into ${splitFiles.length} pages!`);
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (processedFiles.length > 0) {
      PDFProcessor.downloadAsZip(processedFiles, 'split-pages.zip');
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
            <Scissors size={36} color={COLORS.primary} /> Split PDF
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Separate one page or a whole set for easy conversion into independent PDF files.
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
            title="Select PDF file to split"
            description="Drop your PDF file here or click to browse"
            acceptedFileTypes={{ 'application/pdf': ['.pdf'] }}
            maxFiles={1}
          />
        </div>

        {files.length > 0 && status !== 'processing' && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <button
              onClick={handleSplit}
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
              Split PDF into Pages
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="split-pages.zip"
        />
      </div>
    </div>
  );
}