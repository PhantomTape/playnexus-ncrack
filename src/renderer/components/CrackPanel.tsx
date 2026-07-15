import React, { useState } from 'react';
import './CrackPanel.css';

interface CrackPanelProps {
  onCrackStart: (options: any) => void;
  onCrackStop: () => void;
  isCracking: boolean;
  progress: number;
}

export const CrackPanel: React.FC<CrackPanelProps> = ({ onCrackStart, onCrackStop, isCracking, progress }) => {
  const [target, setTarget] = useState('');
  const [service, setService] = useState('ssh');
  const [port, setPort] = useState(22);
  const [userList, setUserList] = useState('admin\nroot\ntest\nguest');
  const [passList, setPassList] = useState('admin\npassword\n123456\ntest');
  const [timing, setTiming] = useState(3);
  const [connectionLimit, setConnectionLimit] = useState(10);

  const services = [
    { value: 'ssh', name: 'SSH', defaultPort: 22 },
    { value: 'ftp', name: 'FTP', defaultPort: 21 },
    { value: 'telnet', name: 'Telnet', defaultPort: 23 },
    { value: 'http', name: 'HTTP', defaultPort: 80 },
    { value: 'https', name: 'HTTPS', defaultPort: 443 },
    { value: 'smb', name: 'SMB', defaultPort: 445 },
    { value: 'rdp', name: 'RDP', defaultPort: 3389 },
    { value: 'vnc', name: 'VNC', defaultPort: 5900 },
    { value: 'mysql', name: 'MySQL', defaultPort: 3306 },
    { value: 'mssql', name: 'MSSQL', defaultPort: 1433 },
    { value: 'postgresql', name: 'PostgreSQL', defaultPort: 5432 },
    { value: 'mongodb', name: 'MongoDB', defaultPort: 27017 }
  ];

  const handleServiceChange = (newService: string) => {
    setService(newService);
    const svc = services.find(s => s.value === newService);
    if (svc) setPort(svc.defaultPort);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCracking) {
      onCrackStop();
    } else {
      onCrackStart({
        target,
        service,
        port,
        userList: userList || undefined,
        passList: passList || undefined,
        timing,
        connectionLimit
      });
    }
  };

  return (
    <div className="crack-panel glass-panel">
      <h2 className="panel-title">Ncrack Configuration</h2>
      <form onSubmit={handleSubmit} className="crack-form">
        <div className="form-group">
          <label className="form-label">Target</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="192.168.1.100" className="glass-input neon-input" disabled={isCracking} />
        </div>
        <div className="form-group">
          <label className="form-label">Service</label>
          <select value={service} onChange={(e) => handleServiceChange(e.target.value)} className="glass-input neon-input" disabled={isCracking}>
            {services.map(svc => (
              <option key={svc.value} value={svc.value}>{svc.name} ({svc.defaultPort})</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Port</label>
          <input type="number" value={port} onChange={(e) => setPort(parseInt(e.target.value) || 22)} placeholder="22" className="glass-input neon-input" disabled={isCracking} />
        </div>
        <div className="form-group">
          <label className="form-label">Username List (one per line)</label>
          <textarea value={userList} onChange={(e) => setUserList(e.target.value)} placeholder="admin\nroot\ntest" className="glass-input neon-input" rows={4} disabled={isCracking} />
        </div>
        <div className="form-group">
          <label className="form-label">Password List (one per line)</label>
          <textarea value={passList} onChange={(e) => setPassList(e.target.value)} placeholder="admin\npassword\n123456" className="glass-input neon-input" rows={4} disabled={isCracking} />
        </div>
        <div className="form-group">
          <label className="form-label">Timing: {timing}</label>
          <input type="range" min="0" max="5" value={timing} onChange={(e) => setTiming(parseInt(e.target.value))} className="neon-slider" disabled={isCracking} />
        </div>
        <div className="form-group">
          <label className="form-label">Connection Limit: {connectionLimit}</label>
          <input type="range" min="1" max="100" value={connectionLimit} onChange={(e) => setConnectionLimit(parseInt(e.target.value))} className="neon-slider" disabled={isCracking} />
        </div>
        {isCracking && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`crack-button neon-button ${isCracking ? 'pulsing' : ''}`}>
          {isCracking ? 'Stop Cracking' : 'Start Ncrack'}
        </button>
      </form>
    </div>
  );
};
