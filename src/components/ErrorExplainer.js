import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ErrorExplainer.css';

const ErrorExplainer = () => {
  const [selectedError, setSelectedError] = useState('');
  const [errorDetails, setErrorDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const commonErrors = [
    { code: 'BLURRY_IMAGE', label: 'Image Too Blurry', icon: '📸' },
    { code: 'DOCUMENT_EXPIRED', label: 'Document Expired', icon: '📅' },
    { code: 'FILE_TOO_LARGE', label: 'File Too Large', icon: '💾' },
    { code: 'INVALID_FORMAT', label: 'Invalid Format', icon: '📄' },
    { code: 'DOCUMENT_DAMAGED', label: 'Document Damaged', icon: '🔍' },
    { code: 'FACE_NOT_VISIBLE', label: 'Face Not Visible', icon: '👤' }
  ];

  const handleErrorSelect = async (errorCode) => {
    setSelectedError(errorCode);
    setIsLoading(true);
    setErrorDetails(null);

    try {
      const response = await axios.get(`/api/errors/${errorCode}`);
      setErrorDetails(response.data);
    } catch (error) {
      console.error('Error fetching error details:', error);
      setErrorDetails({
        title: 'Error Loading Details',
        message: 'Unable to load error details. Please try again.',
        suggestion: 'Refresh the page and try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const simulateError = (errorCode) => {
    setSelectedError(errorCode);
    // Simulate the error for demo purposes
    const error = commonErrors.find(e => e.code === errorCode);
    if (error) {
      setErrorDetails({
        title: error.label,
        message: `This is a simulated error for ${error.label.toLowerCase()}. In a real scenario, this would be triggered by actual verification failures.`,
        suggestion: 'This is a demo. In production, you would see real error details and suggestions.'
      });
    }
  };

  return (
    <div className="error-explainer-container">
      <div className="error-explainer-header">
        <h2>Error Help Center</h2>
        <p>Get clear explanations and solutions for common KYC errors</p>
      </div>

      <div className="error-grid">
        {commonErrors.map((error) => (
          <div
            key={error.code}
            className={`error-card ${selectedError === error.code ? 'selected' : ''}`}
            onClick={() => handleErrorSelect(error.code)}
          >
            <div className="error-icon">{error.icon}</div>
            <div className="error-label">{error.label}</div>
          </div>
        ))}
      </div>

      <div className="demo-section">
        <h3>Demo: Simulate Errors</h3>
        <p>Click any error card above to see detailed explanations, or simulate errors below:</p>
        <div className="demo-buttons">
          {commonErrors.map((error) => (
            <button
              key={error.code}
              className="demo-button"
              onClick={() => simulateError(error.code)}
            >
              Simulate {error.label}
            </button>
          ))}
        </div>
      </div>

      {selectedError && (
        <div className="error-details">
          <div className="error-details-header">
            <h3>Error Details</h3>
            <span className="error-code">{selectedError}</span>
          </div>

          {isLoading ? (
            <div className="loading-spinner">Loading...</div>
          ) : errorDetails ? (
            <div className="error-content">
              <div className="error-title">
                <span className="error-icon">⚠️</span>
                {errorDetails.title}
              </div>
              
              <div className="error-message">
                <h4>What happened?</h4>
                <p>{errorDetails.message}</p>
              </div>

              <div className="error-suggestion">
                <h4>💡 How to fix it:</h4>
                <p>{errorDetails.suggestion}</p>
              </div>

              <div className="error-actions">
                <button className="action-button primary">
                  Try Again
                </button>
                <button className="action-button secondary">
                  Get Help
                </button>
                <button className="action-button secondary">
                  Contact Support
                </button>
              </div>
            </div>
          ) : (
            <div className="no-error-selected">
              Select an error type above to see detailed information
            </div>
          )}
        </div>
      )}

      <div className="help-tips">
        <h3>💡 Pro Tips</h3>
        <ul>
          <li>Always ensure good lighting when taking photos</li>
          <li>Check document expiry dates before uploading</li>
          <li>Use supported file formats (JPG, PNG, PDF)</li>
          <li>Keep file sizes under 5MB</li>
          <li>Ensure all text is clearly visible and readable</li>
        </ul>
      </div>
    </div>
  );
};

export default ErrorExplainer; 