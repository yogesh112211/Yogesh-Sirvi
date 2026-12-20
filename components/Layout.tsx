import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MODULES } from '../constants';
import { SecurityLevel } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  securityLevel: SecurityLevel;
  setSecurityLevel: (level: SecurityLevel) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, securityLevel, setSecurityLevel }) => {
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100 font-sans">
      <aside className={`bg-gray-800 border-r border-gray-700 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          {isSidebarOpen && <span className="text-xl font-bold text-cyan-400"><i className="fas fa-shield-alt mr-2"></i>Nexus Lab</span>}
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} aria-label={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'} className="p-2 hover:bg-gray-700 rounded text-gray-400">
            <i className={`fas ${isSidebarOpen ? 'fa-angle-left' : 'fa-bars'}`}></i>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4" aria-label="Main navigation">
          <Link to="/" className={`flex items-center px-6 py-3 hover:bg-gray-700 transition-colors ${location.pathname === '/' ? 'bg-gray-700 border-l-4 border-cyan-500' : ''}`}>
            <i className="fas fa-home w-6 text-cyan-500"></i>
            {isSidebarOpen && <span className="ml-3">Dashboard</span>}
          </Link>

          {MODULES.map(module => (
            <div key={module.id} className="mt-4">
              <div className={`px-6 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider ${!isSidebarOpen && 'hidden'}`}>
                {module.title}
              </div>
              {module.subPages.map(page => (
                <Link key={page.id} to={page.path} title={!isSidebarOpen ? page.title : undefined} className={`flex items-center px-6 py-2 hover:bg-gray-700 transition-colors text-sm ${location.pathname === page.path ? 'text-cyan-400 font-medium' : 'text-gray-400'}`}>
                  <i className={`fas ${module.icon} w-6 opacity-70`}></i>
                  {isSidebarOpen && <span className="ml-3">{page.title}</span>}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <label htmlFor="security-level" className={`text-[10px] font-bold text-gray-500 uppercase mb-2 block ${!isSidebarOpen && 'hidden'}`}>Demo Security Mode</label>
          <select id="security-level" value={securityLevel} onChange={(event) => setSecurityLevel(event.target.value as SecurityLevel)} aria-label="Demo security mode" className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-2 text-xs focus:ring-1 focus:ring-cyan-500 outline-none cursor-pointer">
            <option value={SecurityLevel.LOW}>LOW (Unsafe demo)</option>
            <option value={SecurityLevel.MEDIUM}>MEDIUM</option>
            <option value={SecurityLevel.HIGH}>HIGH (Safer demo)</option>
          </select>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 min-h-screen">
        <header className="bg-gray-800 border-b border-gray-700 px-4 md:px-8 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            {location.pathname.split('/').map((part, index) => (
              <React.Fragment key={`${part}-${index}`}>
                {index > 0 && <span className="text-gray-600">/</span>}
                <span className="capitalize">{part || 'Dashboard'}</span>
              </React.Fragment>
            ))}
          </h2>
          <div className="flex flex-col text-right">
            <span className="text-xs text-gray-400">Mode</span>
            <span className="text-sm font-mono text-cyan-400">{securityLevel}</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
