import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
                            <div className="logo">
                      <span className="logo-icon">🆔</span>
                      <h1 className="logo-text">PeopleConnect</h1>
                    </div>
                            <div className="header-subtitle">
                      Intelligent Identity Verification with AI Assistance
                    </div>
      </div>
    </header>
  );
};

export default Header; 