'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { FileType } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { DocumentConverter, PDFProcessor } from '../../lib/pdfUtils';

export default function WordToPDFPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState(null);
  const [processedFile, setProcessedFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFile(null);
  };

  const handleConvert = async () => {
    if (files.length === 0) return;

    setStatus('processing');
    setMessage('Converting your Word document to PDF...');

    try {
      const pdfBlob = await DocumentConverter.wordToPDF(files[0]);
      setProcessedFile(pdfBlob);
      setStatus('success');
      setMessage('Your Word document has been successfully converted to PDF!');
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (processedFile) {
      PDFProcessor.downloadFile(processedFile, 'converted.pdf');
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
            <FileType size={36} color={COLORS.primary} /> Word to PDF
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Make DOC and DOCX files easy to read by converting them to PDF.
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
            title="Select Word document to convert"
            description="Drop your DOC or DOCX file here or click to browse"
            acceptedFileTypes={{ 
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
              'application/msword': ['.doc']
            }}
            maxFiles={1}
          />
        </div>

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
              Convert to PDF
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="converted.pdf"
        />
      </div>
    </div>
  );
}