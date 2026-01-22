
import React from 'react';
import { ModuleConfig } from './types';

export const MODULES: ModuleConfig[] = [
  {
    id: 'auth',
    title: 'Authentication Module',
    icon: 'fa-lock',
    description: 'Test broken authentication, session hijacking, and brute-force scenarios.',
    subPages: [
      { id: 'login', title: 'User Login', path: '/auth/login', description: 'Standard login form with potential SQLi vulnerabilities.' },
      { id: 'register', title: 'Registration', path: '/auth/register', description: 'User sign-up flow with validation testing.' },
      { id: 'profile', title: 'User Profile', path: '/auth/profile', description: 'IDOR testing through direct object references.' },
      { id: 'forgot', title: 'Reset Password', path: '/auth/reset', description: 'Test logic flaws in recovery mechanisms.' }
    ]
  },
  {
    id: 'data',
    title: 'Data Management',
    icon: 'fa-database',
    description: 'Interact with realistic datasets. Test for SQLi and Insecure Direct Object References.',
    subPages: [
      { id: 'students', title: 'Student Records', path: '/data/students', description: 'Large university dataset with PII.' },
      { id: 'financials', title: 'Financial Reports', path: '/data/financials', description: 'Sensitive payroll and expense data.' },
      { id: 'faculty', title: 'Faculty Directory', path: '/data/faculty', description: 'Searchable employee listings.' },
      { id: 'inventory', title: 'Asset Inventory', path: '/data/inventory', description: 'Corporate asset tracking system.' }
    ]
  },
  {
    id: 'content',
    title: 'Content & XSS',
    icon: 'fa-file-code',
    description: 'Explore reflected and stored Cross-Site Scripting (XSS) labs.',
    subPages: [
      { id: 'blog', title: 'Corporate Blog', path: '/content/blog', description: 'Test reflected XSS in search parameters.' },
      { id: 'comments', title: 'Feedback Portal', path: '/content/feedback', description: 'Stored XSS vulnerability in comment fields.' },
      { id: 'forum', title: 'Employee Forum', path: '/content/forum', description: 'Community discussion board for HTML injection.' },
      { id: 'upload', title: 'Document Center', path: '/content/upload', description: 'File upload vulnerability testing.' }
    ]
  },
  {
    id: 'admin',
    title: 'Administrative Control',
    icon: 'fa-user-shield',
    description: 'Privilege escalation and sensitive configuration access.',
    subPages: [
      { id: 'syslogs', title: 'System Logs', path: '/admin/logs', description: 'Real-time monitoring of all laboratory activities.' },
      { id: 'usermgmt', title: 'User Management', path: '/admin/users', description: 'Modify roles and permissions of system users.' },
      { id: 'config', title: 'Nexus Config', path: '/admin/config', description: 'Sensitive server environment variables.' },
      { id: 'backdoor', title: 'Maintenance Portal', path: '/admin/backdoor', description: 'Hidden portal with legacy access routes.' }
    ]
  }
];

export const MOCK_STUDENTS = [
  { id: 'S1001', name: 'Alice Thompson', email: 'alice.t@nexus.edu', major: 'Cybersecurity', gpa: 3.8 },
  { id: 'S1002', name: 'Bob Richards', email: 'bob.r@nexus.edu', major: 'Computer Science', gpa: 3.2 },
  { id: 'S1003', name: 'Charlie Davis', email: 'charlie.d@nexus.edu', major: 'Network Admin', gpa: 3.5 },
  { id: 'S1004', name: 'Diana Prince', email: 'diana.p@nexus.edu', major: 'Intelligence Studies', gpa: 4.0 },
  { id: 'S1005', name: 'Ethan Hunt', email: 'ethan.h@nexus.edu', major: 'Espionage', gpa: 2.9 },
];
