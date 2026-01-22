
import { LogEntry } from '../types';

class LoggerService {
  private logs: LogEntry[] = [];

  constructor() {
    this.addLog('System', 'INFO', 'Nexus Lab Initialization complete.', '127.0.0.1');
  }

  addLog(event: string, level: LogEntry['level'], details: string, ip: string = '127.0.0.1') {
    const entry: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      event,
      level,
      details,
      ip
    };
    this.logs.unshift(entry);
    // Persist to local storage for demo purposes
    localStorage.setItem('nexus_logs', JSON.stringify(this.logs.slice(0, 100)));
  }

  getLogs(): LogEntry[] {
    const stored = localStorage.getItem('nexus_logs');
    return stored ? JSON.parse(stored) : this.logs;
  }

  clearLogs() {
    this.logs = [];
    localStorage.removeItem('nexus_logs');
  }
}

export const logger = new LoggerService();
