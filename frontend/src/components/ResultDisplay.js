import React from 'react';

const ResultDisplay = ({ result, previewUrl }) => {
  return (
    <div className="result-container">
      <div className="result-header">
        <h2>🤖 AI Analysis Result</h2>
        <p style={{ color: '#666', fontSize: '1rem' }}>
          Here's what our AI sees in your image
        </p>
      </div>
      
      <div className="result-content">
        <div className="result-image">
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Your Image</h3>
          <img 
            src={previewUrl} 
            alt="Analyzed" 
          />
          <p style={{ 
            marginTop: '1rem', 
            fontSize: '0.9rem', 
            color: '#666' 
          }}>
            File: {result.filename}
          </p>
        </div>
        
        <div className="result-description">
          <h3>🎯 What I See</h3>
          <p>{result.description}</p>
          
          <div style={{ 
            marginTop: '2rem', 
            padding: '1rem', 
            background: 'rgba(255, 255, 255, 0.1)', 
            borderRadius: '10px',
            fontSize: '0.9rem'
          }}>
            <p>💡 <strong>Tip:</strong> Try uploading different types of images to see how accurately our AI can identify objects, scenes, and activities!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay; 