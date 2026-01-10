'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X, AlertCircle } from 'lucide-react';
import { COLORS } from '../constant';

export default function FileUpload({ 
  onFilesSelected, 
  acceptedFileTypes = { 'application/pdf': ['.pdf'] },
  maxFiles = 1,
  maxSize = 10 * 1024 * 1024, // 10MB
  title = "Select files",
  description = "Drop your files here or click to browse"
}) {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [error, setError] = useState(null);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError(null);
    
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0];
      if (rejection.errors[0]?.code === 'file-too-large') {
        setError(`File is too large. Maximum size is ${Math.round(maxSize / 1024 / 1024)}MB`);
      } else if (rejection.errors[0]?.code === 'file-invalid-type') {
        setError('Invalid file type. Please select a PDF file.');
      } else {
        setError('File upload failed. Please try again.');
      }
      return;
    }

    const newFiles = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      progress: 0
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);
    onFilesSelected([...uploadedFiles.map(f => f.file), ...acceptedFiles]);
  }, [uploadedFiles, onFilesSelected, maxSize]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFileTypes,
    maxFiles,
    maxSize,
    multiple: maxFiles > 1
  });

  const removeFile = (fileId) => {
    const updatedFiles = uploadedFiles.filter(f => f.id !== fileId);
    setUploadedFiles(updatedFiles);
    onFilesSelected(updatedFiles.map(f => f.file));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div style={{ width: '100%' }}>
      <div
        {...getRootProps()}
        style={{
          border: `2px dashed ${isDragActive ? COLORS.primary : COLORS.gray300}`,
          borderRadius: '12px',
          padding: '40px 20px',
          textAlign: 'center',
          backgroundColor: isDragActive ? `${COLORS.primary}10` : COLORS.white,
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          marginBottom: uploadedFiles.length > 0 ? '20px' : '0'
        }}
      >
        <input {...getInputProps()} />
        
        <div style={{
          fontSize: '48px',
          marginBottom: '16px',
          color: isDragActive ? COLORS.primary : COLORS.gray400
        }}>
          <Upload size={48} />
        </div>
        
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: COLORS.textPrimary,
          marginBottom: '8px'
        }}>
          {title}
        </h3>
        
        <p style={{
          fontSize: '14px',
          color: COLORS.textSecondary,
          marginBottom: '16px'
        }}>
          {description}
        </p>
        
        <div style={{
          fontSize: '12px',
          color: COLORS.textSecondary,
          opacity: 0.7
        }}>
          Maximum file size: {Math.round(maxSize / 1024 / 1024)}MB
          {maxFiles > 1 && ` • Maximum ${maxFiles} files`}
        </div>
      </div>

      {error && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '12px 16px',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          marginBottom: '16px'
        }}>
          <AlertCircle size={16} color="#dc2626" />
          <span style={{ color: '#dc2626', fontSize: '14px' }}>{error}</span>
        </div>
      )}

      {uploadedFiles.length > 0 && (
        <div style={{
          backgroundColor: COLORS.backgroundSecondary,
          borderRadius: '8px',
          padding: '16px'
        }}>
          <h4 style={{
            fontSize: '16px',
            fontWeight: '600',
            color: COLORS.textPrimary,
            marginBottom: '12px'
          }}>
            Uploaded Files ({uploadedFiles.length})
          </h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {uploadedFiles.map((fileItem) => (
              <div
                key={fileItem.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px',
                  backgroundColor: COLORS.white,
                  borderRadius: '6px',
                  border: `1px solid ${COLORS.gray200}`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <File size={20} color={COLORS.primary} />
                  <div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: '500',
                      color: COLORS.textPrimary
                    }}>
                      {fileItem.name}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: COLORS.textSecondary
                    }}>
                      {formatFileSize(fileItem.size)}
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(fileItem.id);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <X size={16} color={COLORS.textSecondary} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}