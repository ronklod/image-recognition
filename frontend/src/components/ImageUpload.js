import React, { useRef, useState } from 'react';

const ImageUpload = ({ 
  onFileSelect, 
  onUpload, 
  onReset, 
  selectedFile, 
  previewUrl, 
  loading, 
  error 
}) => {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="upload-container">
      <div 
        className={`upload-area ${isDragOver ? 'dragover' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="upload-icon">📸</div>
        <div className="upload-text">
          <h3>Upload an Image</h3>
          <p>Drag and drop an image here, or click to select a file</p>
          <p style={{ fontSize: '0.9rem', color: '#999' }}>
            Supports JPG, PNG, GIF, WebP formats
          </p>
        </div>
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInputChange}
          className="file-input"
        />
        
        <button type="button" className="upload-button">
          Choose File
        </button>
      </div>

      {selectedFile && (
        <div className="image-preview">
          <img 
            src={previewUrl} 
            alt="Preview" 
            className="preview-image"
          />
          
          <div className="file-info">
            <p><strong>File:</strong> {selectedFile.name}</p>
            <p><strong>Size:</strong> {formatFileSize(selectedFile.size)}</p>
            <p><strong>Type:</strong> {selectedFile.type}</p>
          </div>
          
          <div className="upload-actions">
            <button 
              onClick={onUpload} 
              disabled={loading}
              className="analyze-button"
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Analyzing...
                </>
              ) : (
                '🔍 Analyze Image'
              )}
            </button>
            
            <button 
              onClick={onReset}
              disabled={loading}
              className="reset-button"
            >
              🗑️ Clear
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="error-message">
          ❌ {error}
        </div>
      )}
    </div>
  );
};

export default ImageUpload; 