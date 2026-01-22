
import React from 'react';
import { Link } from 'react-router-dom';
import { MODULES } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-8 rounded-xl border border-gray-600 shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            Welcome to CyberLab Nexus
          </h1>
          <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
            Your personal, self-contained offensive security playground. Explore real-world web vulnerabilities, 
            test attack vectors like SQLi and XSS, and learn how to secure modern enterprise applications.
          </p>
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-all transform hover:scale-105">
              Launch Quick Scan
            </button>
            <button className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-lg transition-all">
              Documentation
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <i className="fas fa-network-wired text-[200px] text-cyan-400"></i>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MODULES.map(module => (
          <div key={module.id} className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-cyan-500 transition-all group">
            <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-900 transition-colors">
              <i className={`fas ${module.icon} text-2xl text-cyan-500`}></i>
            </div>
            <h3 className="text-xl font-bold mb-2">{module.title}</h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              {module.description}
            </p>
            <div className="space-y-2">
              {module.subPages.map(page => (
                <Link 
                  key={page.id} 
                  to={page.path} 
                  className="flex items-center text-sm text-cyan-400 hover:text-cyan-300 group/link"
                >
                  <i className="fas fa-chevron-right text-[10px] mr-2 transition-transform group-hover/link:translate-x-1"></i>
                  {page.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center">
          <i className="fas fa-history mr-2 text-yellow-500"></i> Recent Lab Activity
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-gray-500 border-b border-gray-700">
                <th className="py-2 px-4">Timestamp</th>
                <th className="py-2 px-4">Event</th>
                <th className="py-2 px-4">Status</th>
                <th className="py-2 px-4">Origin IP</th>
              </tr>
            </thead>
            <tbody>
              {[
                { time: '2024-05-20 14:22:01', event: 'SQLi Attempt on /auth/login', status: 'Blocked', ip: '192.168.1.105' },
                { time: '2024-05-20 14:15:33', event: 'New User Registered', status: 'Success', ip: '127.0.0.1' },
                { time: '2024-05-20 13:50:12', event: 'Admin Session Started', status: 'Active', ip: '10.0.0.4' },
                { time: '2024-05-20 13:45:00', event: 'Lab Initialized', status: 'Ready', ip: 'System' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                  <td className="py-3 px-4 font-mono text-gray-400">{row.time}</td>
                  <td className="py-3 px-4 font-medium">{row.event}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.status === 'Blocked' ? 'bg-red-900 text-red-200' : 'bg-green-900 text-green-200'}`}>
                      {row.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-500">{row.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
