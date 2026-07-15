export interface NcrackResult {
  id: string;
  target: string;
  service: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  cracked: NcrackCredential[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface NcrackCredential {
  host: string;
  port: number;
  service: string;
  username: string;
  password: string;
  timestamp: Date;
}

export interface NcrackOptions {
  target: string;
  service: 'ssh' | 'ftp' | 'telnet' | 'http' | 'https' | 'smb' | 'rdp' | 'vnc' | 'mysql' | 'mssql' | 'postgresql' | 'mongodb';
  port?: number;
  userList?: string;
  passList?: string;
  user?: string;
  pass?: string;
  cl?: boolean;
  sL?: boolean;
  p?: boolean;
  U?: boolean;
  P?: boolean;
  timing?: number;
  connectionLimit?: number;
  retries?: number;
  delay?: number;
  timeout?: number;
  verbose?: boolean;
}

