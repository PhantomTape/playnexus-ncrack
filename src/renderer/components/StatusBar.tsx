import React from 'react';
import './StatusBar.css';

interface StatusBarProps {
  isCracking: boolean;
  progress: number;
}

export const StatusBar: React.FC<StatusBarProps> = ({ isCracking, progress }) => {
  return (
    <div className="status-bar">
      <div className="status-bar-content">
        <div className="status-indicator">
          <div className={`status-dot ${isCracking ? 'active' : ''}`}></div>
          <span className="status-text">{isCracking ? 'Cracking...' : 'Ready'}</span>
        </div>
        {isCracking && (
          <div className="status-progress">
            <span className="progress-label">Progress:</span>
            <span className="progress-value">{progress}%</span>
          </div>
        )}
        <div className="status-brand">
          <span>Play Nexus</span>
          <span className="brand-separator">|</span>
          <span>Ncrack v2.0</span>
        </div>
      </div>
    </div>
  );
};

