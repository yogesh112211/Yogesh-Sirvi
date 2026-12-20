import { LogEntry } from '../types';

const STORAGE_KEY = 'nexus_logs';
const MAX_LOGS = 100;

class LoggerService {
  private logs: LogEntry[] = [];

  constructor() {
    this.addLog('System', 'INFO', 'CyberLab Nexus started.', 'Browser');
  }

  addLog(event: string, level: LogEntry['level'], details: string, ip = 'Browser') {
    const entry: LogEntry = {
      id: Math.random().toString(36).slice(2, 11),
      timestamp: new Date().toISOString(),
      event,
      level,
      details,
      ip,
    };

    this.logs.unshift(entry);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.logs.slice(0, MAX_LOGS)));
    } catch {
      // The app can still run if browser storage is disabled or full.
    }
  }

  getLogs(): LogEntry[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return this.logs;

      const parsed: unknown = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed as LogEntry[];
    } catch {
      // Ignore invalid or unavailable local storage and use in-memory logs.
    }

    return this.logs;
  }

  clearLogs() {
    this.logs = [];
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing else to do if browser storage is unavailable.
    }
  }
}

export const logger = new LoggerService();
