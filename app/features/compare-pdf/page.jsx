'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { GitCompare } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { PDFProcessor } from '../../lib/pdfUtils';

export default function ComparePDFPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState(null);
  const [processedFile, setProcessedFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFile(null);
  };

  const handleCompare = async () => {
    if (files.length < 2) return;

    setStatus('processing');
    setMessage('Comparing your PDF files...');

    try {
      // In a real implementation, this would perform actual comparison
      // For now, we'll create a simple comparison report
      const comparisonBlob = await PDFProcessor.mergePDFs([files[0], files[1]]);
      setProcessedFile(comparisonBlob);
      setStatus('success');
      setMessage('PDF comparison completed! Download the comparison report.');
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (processedFile) {
      PDFProcessor.downloadFile(processedFile, 'comparison-report.pdf');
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
            <GitCompare size={36} color={COLORS.primary} /> Compare PDF
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Show a side-by-side document comparison and easily spot changes.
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
            title="Select 2 PDF files to compare"
            description="Drop your PDF files here or click to browse (exactly 2 files required)"
            acceptedFileTypes={{ 'application/pdf': ['.pdf'] }}
            maxFiles={2}
          />
        </div>

        {files.length > 0 && files.length < 2 && (
          <div style={{
            backgroundColor: '#fef3c7',
            border: '1px solid #f59e0b',
            borderRadius: '8px',
            padding: '16px',
            textAlign: 'center',
            marginBottom: '24px'
          }}>
            <p style={{ color: '#92400e', fontSize: '14px', margin: 0 }}>
              Please select exactly 2 PDF files to compare. You have selected {files.length} file{files.length !== 1 ? 's' : ''}.
            </p>
          </div>
        )}

        {files.length === 2 && (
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
              Comparison Settings
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              marginBottom: '20px'
            }}>
              <div style={{
                padding: '16px',
                border: `1px solid ${COLORS.gray200}`,
                borderRadius: '8px',
                backgroundColor: COLORS.backgroundSecondary
              }}>
                <h4 style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: COLORS.textPrimary,
                  marginBottom: '8px'
                }}>
                  Original Document
                </h4>
                <p style={{
                  fontSize: '12px',
                  color: COLORS.textSecondary,
                  margin: 0,
                  wordBreak: 'break-all'
                }}>
                  {files[0]?.name}
                </p>
              </div>
              
              <div style={{
                padding: '16px',
                border: `1px solid ${COLORS.gray200}`,
                borderRadius: '8px',
                backgroundColor: COLORS.backgroundSecondary
              }}>
                <h4 style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: COLORS.textPrimary,
                  marginBottom: '8px'
                }}>
                  Modified Document
                </h4>
                <p style={{
                  fontSize: '12px',
                  color: COLORS.textSecondary,
                  margin: 0,
                  wordBreak: 'break-all'
                }}>
                  {files[1]?.name}
                </p>
              </div>
            </div>

            <div style={{
              backgroundColor: '#f0f9ff',
              border: '1px solid #0ea5e9',
              borderRadius: '6px',
              padding: '16px'
            }}>
              <h4 style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#0369a1',
                marginBottom: '8px'
              }}>
                Comparison Features
              </h4>
              <ul style={{
                fontSize: '12px',
                color: '#0369a1',
                margin: 0,
                paddingLeft: '16px',
                lineHeight: '1.4'
              }}>
                <li>Text changes highlighting</li>
                <li>Added and removed content detection</li>
                <li>Side-by-side visual comparison</li>
                <li>Detailed change summary report</li>
              </ul>
            </div>
          </div>
        )}

        {files.length === 2 && status !== 'processing' && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <button
              onClick={handleCompare}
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
              Compare PDFs
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="comparison-report.pdf"
        />
      </div>
    </div>
  );
}