'use client';

import { useState } from 'react';
import { COLORS } from '../../constant';
import { Edit, Type, Image, Square } from 'lucide-react';
import FileUpload from '../../component/FileUpload';
import ProcessingStatus from '../../component/ProcessingStatus';
import { PDFProcessor } from '../../lib/pdfUtils';

export default function EditPDFPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState(null);
  const [processedFile, setProcessedFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFilesSelected = (selectedFiles) => {
    setFiles(selectedFiles);
    setStatus(null);
    setProcessedFile(null);
  };

  const handleEdit = async () => {
    if (files.length === 0) return;

    setStatus('processing');
    setMessage('Preparing your PDF for editing...');

    try {
      // In a real implementation, this would open an editor interface
      // For now, we'll simulate by returning the original file
      const editedBlob = await PDFProcessor.compressPDF(files[0], 'low');
      setProcessedFile(editedBlob);
      setStatus('success');
      setMessage('Your PDF is ready for editing! Download to continue editing offline.');
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  };

  const handleDownload = () => {
    if (processedFile) {
      PDFProcessor.downloadFile(processedFile, 'edited.pdf');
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
            <Edit size={36} color={COLORS.primary} /> Edit PDF
          </h1>
          <p style={{
            fontSize: '18px',
            color: COLORS.textSecondary,
            lineHeight: '1.6'
          }}>
            Add text, images, shapes or freehand annotations to a PDF document.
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
            title="Select PDF file to edit"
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
              Available Editing Tools
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px'
            }}>
              {[
                { icon: Type, title: 'Add Text', desc: 'Insert text boxes and annotations' },
                { icon: Image, title: 'Add Images', desc: 'Insert images and graphics' },
                { icon: Square, title: 'Add Shapes', desc: 'Draw rectangles, circles, and lines' },
                { icon: Edit, title: 'Annotations', desc: 'Highlight, underline, and comment' }
              ].map((tool, index) => (
                <div key={index} style={{
                  padding: '16px',
                  border: `1px solid ${COLORS.gray200}`,
                  borderRadius: '8px',
                  textAlign: 'center',
                  backgroundColor: COLORS.backgroundSecondary
                }}>
                  <tool.icon size={24} color={COLORS.primary} style={{ marginBottom: '8px' }} />
                  <h4 style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: COLORS.textPrimary,
                    marginBottom: '4px'
                  }}>
                    {tool.title}
                  </h4>
                  <p style={{
                    fontSize: '12px',
                    color: COLORS.textSecondary,
                    margin: 0
                  }}>
                    {tool.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {files.length > 0 && status !== 'processing' && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <button
              onClick={handleEdit}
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
              Open PDF Editor
            </button>
          </div>
        )}

        <ProcessingStatus
          status={status}
          message={message}
          onDownload={handleDownload}
          onReset={handleReset}
          downloadFileName="edited.pdf"
        />
      </div>
    </div>
  );
}