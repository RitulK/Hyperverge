import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './VerificationRecommendations.css';

const VerificationRecommendations = () => {
  const [selectedFailure, setSelectedFailure] = useState('');
  const [recommendations, setRecommendations] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [simulatedFailure, setSimulatedFailure] = useState('');

  const failureTypes = [
    { 
      code: 'DIGILOCKER_FAILED', 
      label: 'DigiLocker Failed', 
      icon: '🔒',
      description: 'Digital document verification failed'
    },
    { 
      code: 'AADHAAR_FAILED', 
      label: 'Aadhaar Failed', 
      icon: '🆔',
      description: 'Aadhaar verification unsuccessful'
    },
    { 
      code: 'PHOTO_UPLOAD_FAILED', 
      label: 'Photo Upload Failed', 
      icon: '📸',
      description: 'Photo verification failed'
    },
    { 
      code: 'DOCUMENT_VERIFICATION_FAILED', 
      label: 'Document Verification Failed', 
      icon: '📄',
      description: 'Document verification unsuccessful'
    }
  ];

  const handleFailureSelect = async (failureCode) => {
    setSelectedFailure(failureCode);
    setIsLoading(true);
    setRecommendations(null);

    try {
      const response = await axios.get(`/api/recommendations/${failureCode}`);
      setRecommendations(response.data);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      setRecommendations({
        primary: 'Unable to load recommendations',
        alternatives: ['Please try again later', 'Contact support for assistance']
      });
    } finally {
      setIsLoading(false);
    }
  };

  const simulateFailure = (failureCode) => {
    setSimulatedFailure(failureCode);
    setSelectedFailure(failureCode);
    
    // Simulate recommendations for demo
    const failure = failureTypes.find(f => f.code === failureCode);
    if (failure) {
      setRecommendations({
        primary: `This is a simulated failure for ${failure.label.toLowerCase()}. In production, this would be triggered by actual verification failures.`,
        alternatives: [
          'Try alternative verification method',
          'Use manual verification process',
          'Contact customer support'
        ]
      });
    }
  };

  const getAlternativeMethods = (failureCode) => {
    const alternatives = {
      'DIGILOCKER_FAILED': [
        { method: 'PAN Card Upload', icon: '💳', success: '85%' },
        { method: 'Aadhaar Manual', icon: '🆔', success: '90%' },
        { method: 'Video Verification', icon: '📹', success: '95%' }
      ],
      'AADHAAR_FAILED': [
        { method: 'PAN Card', icon: '💳', success: '88%' },
        { method: 'Driving License', icon: '🚗', success: '82%' },
        { method: 'Passport', icon: '📘', success: '90%' }
      ],
      'PHOTO_UPLOAD_FAILED': [
        { method: 'Gallery Upload', icon: '🖼️', success: '75%' },
        { method: 'Video Selfie', icon: '📹', success: '85%' },
        { method: 'Different Device', icon: '📱', success: '80%' }
      ],
      'DOCUMENT_VERIFICATION_FAILED': [
        { method: 'Manual Process', icon: '✍️', success: '70%' },
        { method: 'Video Call', icon: '📞', success: '90%' },
        { method: 'Visit Center', icon: '🏢', success: '95%' }
      ]
    };
    return alternatives[failureCode] || [];
  };

  return (
    <div className="recommendations-container">
      <div className="recommendations-header">
        <h2>Smart Verification Tips</h2>
        <p>Get intelligent recommendations when KYC verification fails</p>
      </div>

      <div className="failure-types-grid">
        {failureTypes.map((failure) => (
          <div
            key={failure.code}
            className={`failure-card ${selectedFailure === failure.code ? 'selected' : ''}`}
            onClick={() => handleFailureSelect(failure.code)}
          >
            <div className="failure-icon">{failure.icon}</div>
            <div className="failure-content">
              <h3>{failure.label}</h3>
              <p>{failure.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="demo-section">
        <h3>🎯 Demo: Simulate Failures</h3>
        <p>Click any failure type above to see recommendations, or simulate failures below:</p>
        <div className="demo-buttons">
          {failureTypes.map((failure) => (
            <button
              key={failure.code}
              className={`demo-button ${simulatedFailure === failure.code ? 'active' : ''}`}
              onClick={() => simulateFailure(failure.code)}
            >
              Simulate {failure.label}
            </button>
          ))}
        </div>
      </div>

      {selectedFailure && (
        <div className="recommendations-details">
          <div className="recommendations-header-details">
            <h3>Smart Recommendations</h3>
            <span className="failure-type-code">{selectedFailure}</span>
          </div>

          {isLoading ? (
            <div className="loading-spinner">Loading recommendations...</div>
          ) : recommendations ? (
            <div className="recommendations-content">
              <div className="primary-recommendation">
                <h4>🎯 Primary Suggestion</h4>
                <div className="recommendation-card primary">
                  <span className="recommendation-icon">💡</span>
                  <p>{recommendations.primary}</p>
                </div>
              </div>

              <div className="alternative-methods">
                <h4>🔄 Alternative Methods</h4>
                <div className="alternatives-grid">
                  {getAlternativeMethods(selectedFailure).map((method, index) => (
                    <div key={index} className="alternative-method-card">
                      <div className="method-icon">{method.icon}</div>
                      <div className="method-details">
                        <h5>{method.method}</h5>
                        <span className="success-rate">Success Rate: {method.success}</span>
                      </div>
                      <button className="try-method-btn">Try This</button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="general-alternatives">
                <h4>📋 Other Options</h4>
                <ul className="alternatives-list">
                  {recommendations.alternatives.map((alt, index) => (
                    <li key={index} className="alternative-item">
                      <span className="bullet">•</span>
                      {alt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="recommendation-actions">
                <button className="action-button primary">
                  Try Primary Method
                </button>
                <button className="action-button secondary">
                  View All Alternatives
                </button>
                <button className="action-button secondary">
                  Contact Support
                </button>
              </div>
            </div>
          ) : (
            <div className="no-recommendations">
              Select a failure type above to see smart recommendations
            </div>
          )}
        </div>
      )}

      <div className="success-tips">
        <h3>🚀 Success Tips</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <span className="tip-icon">📱</span>
            <h4>Use Multiple Devices</h4>
            <p>Try different cameras or devices for better results</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">💡</span>
            <h4>Good Lighting</h4>
            <p>Natural daylight works best for document photos</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">📄</span>
            <h4>Document Quality</h4>
            <p>Ensure documents are not damaged or expired</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">⏰</span>
            <h4>Try Different Times</h4>
            <p>Some verification methods work better at different times</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerificationRecommendations; 