import { ModuleConfig } from './types';

export const MODULES: ModuleConfig[] = [
  {
    id: 'auth',
    title: 'Authentication Demo',
    icon: 'fa-lock',
    description: 'A basic login form layout. Authentication is not implemented.',
    subPages: [
      { id: 'login', title: 'Login Form (UI only)', path: '/auth/login', description: 'A visual login form without credential checking.' },
    ],
  },
  {
    id: 'data',
    title: 'Data Management',
    icon: 'fa-database',
    description: 'Search fictional records and compare two simple input-handling approaches.',
    subPages: [
      { id: 'students', title: 'Student Records', path: '/data/students', description: 'Search sample records and try the simulated SQLi input.' },
    ],
  },
  {
    id: 'content',
    title: 'Content & XSS',
    icon: 'fa-file-code',
    description: 'Compare rendering entered text as HTML with rendering it as text.',
    subPages: [
      { id: 'comments', title: 'Feedback Portal', path: '/content/feedback', description: 'A local HTML-rendering demonstration.' },
    ],
  },
  {
    id: 'admin',
    title: 'Activity Logs',
    icon: 'fa-clipboard-list',
    description: 'View events saved in your current browser.',
    subPages: [
      { id: 'syslogs', title: 'Local Activity Logs', path: '/admin/logs', description: 'View, refresh and clear local demo events.' },
    ],
  },
];

export const MOCK_STUDENTS = [
  { id: 'S1001', name: 'Alice Thompson', email: 'alice.t@nexus.edu', major: 'Cybersecurity', gpa: 3.8 },
  { id: 'S1002', name: 'Bob Richards', email: 'bob.r@nexus.edu', major: 'Computer Science', gpa: 3.2 },
  { id: 'S1003', name: 'Charlie Davis', email: 'charlie.d@nexus.edu', major: 'Network Admin', gpa: 3.5 },
  { id: 'S1004', name: 'Diana Prince', email: 'diana.p@nexus.edu', major: 'Intelligence Studies', gpa: 4.0 },
  { id: 'S1005', name: 'Ethan Hunt', email: 'ethan.h@nexus.edu', major: 'Espionage', gpa: 2.9 },
];
