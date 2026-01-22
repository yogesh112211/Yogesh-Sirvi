
export enum SecurityLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export interface User {
  id: string;
  username: string;
  role: 'ADMIN' | 'USER';
  email: string;
  lastLogin: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  event: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'ATTACK';
  details: string;
  ip: string;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}

export interface ModuleConfig {
  id: string;
  title: string;
  icon: string;
  description: string;
  subPages: {
    id: string;
    title: string;
    path: string;
    description: string;
  }[];
}
