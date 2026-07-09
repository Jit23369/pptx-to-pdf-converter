import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, AlertCircle } from 'lucide-react';
import '../styles/FileUpload.css';

function FileUpload({ onFilesSelected, loading }) {
  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles.length > 0) {
      onFilesSelected(acceptedFiles);
    }
  }, [onFilesSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'application/vnd.ms-powerpoint': ['.ppt']
    },
    maxSize: 26214400, // 25 MB
    disabled: loading
  });

  return (
    <div className="file-upload-container">
      <div 
        {...getRootProps()} 
        className={`dropzone ${isDragActive ? 'active' : ''} ${loading ? 'disabled' : ''}`}
      >
        <input {...getInputProps()} disabled={loading} />
        <Upload size={48} className="upload-icon" />
        <h2>Drag and drop your PPTX files here</h2>
        <p>or click to select files</p>
        <small>Supported formats: PPTX, PPT • Max size: 25 MB per file</small>
      </div>

      {loading && (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Converting your files...</p>
        </div>
      )}

      <div className="info-box">
        <AlertCircle size={20} />
        <div>
          <h3>Features:</h3>
          <ul>
            <li>✅ Convert single or multiple files at once</li>
            <li>✅ Support for files up to 25 MB</li>
            <li>✅ Download converted PDFs instantly</li>
            <li>✅ Fast and reliable conversion</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default FileUpload;