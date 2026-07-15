import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <div className="results-header">
          <h2 className="panel-title">Ncrack Results</h2>
        </div>
        <div className="results-content">
          <div className="empty-state">
            <div className="empty-icon">🔐</div>
            <h3>No Cracking Attempts</h3>
            <p>Start a cracking session to see results here</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel glass-panel">
      <div className="results-header">
        <h2 className="panel-title">Ncrack Results</h2>
        <div className="scan-info">
          <span className="info-item">
            <span className="info-label">Target:</span>
            <span className="info-value">{result.target}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Service:</span>
            <span className="info-value">{result.service}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Cracked:</span>
            <span className="info-value">{result.cracked?.length || 0}</span>
          </span>
        </div>
      </div>
      <div className="results-content">
        {result.cracked && result.cracked.length > 0 ? (
          <div className="credentials-list">
            {result.cracked.map((cred: any, index: number) => (
              <div key={index} className="credential-card glass-card">
                <div className="credential-header">
                  <div className="credential-service">{cred.service.toUpperCase()}</div>
                  <div className="credential-host">{cred.host}:{cred.port}</div>
                </div>
                <div className="credential-details">
                  <div className="detail-row">
                    <span className="detail-label">Username:</span>
                    <span className="detail-value">{cred.username}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Password:</span>
                    <span className="detail-value password-value">{cred.password}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Time:</span>
                    <span className="detail-value">{new Date(cred.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">❌</div>
            <h3>No Credentials Cracked</h3>
            <p>The cracking attempt completed but no valid credentials were found</p>
          </div>
        )}
      </div>
    </div>
  );
};
