import React, { useState } from 'react';
import './App.css';
import Chatbot from './components/Chatbot';
import ErrorExplainer from './components/ErrorExplainer';
import VerificationRecommendations from './components/VerificationRecommendations';
import Header from './components/Header';

function App() {
  const [activeTab, setActiveTab] = useState('chatbot');

  const tabs = [
    { id: 'chatbot', label: 'AI Assistant', icon: '💬' },
    { id: 'errors', label: 'Error Help', icon: '⚠️' },
    { id: 'recommendations', label: 'Smart Tips', icon: '💡' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'chatbot':
        return <Chatbot />;
      case 'errors':
        return <ErrorExplainer />;
      case 'recommendations':
        return <VerificationRecommendations />;
      default:
        return <Chatbot />;
    }
  };

  return (
    <div className="App">
      <Header />
      
      <div className="container">
        <div className="tab-navigation">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="content-area">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default App; 