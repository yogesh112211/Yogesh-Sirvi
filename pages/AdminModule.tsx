
import React, { useState, useEffect } from 'react';
import { logger } from '../services/loggerService';
import { LogEntry } from '../types';

const AdminModule: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = () => {
    setRefreshing(true);
    setTimeout(() => {
      setLogs(logger.getLogs());
      setRefreshing(false);
    }, 500);
  };

  const getLevelColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'ATTACK': return 'text-red-500 bg-red-900/20';
      case 'ERROR': return 'text-orange-500 bg-orange-900/20';
      case 'WARN': return 'text-yellow-500 bg-yellow-900/20';
      default: return 'text-cyan-500 bg-cyan-900/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Nexus System Logs</h2>
          <p className="text-gray-400 text-sm">Real-time audit trail of laboratory experiments.</p>
        </div>
        <button 
          onClick={loadLogs}
          disabled={refreshing}
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded flex items-center gap-2 transition-all"
        >
          <i className={`fas fa-sync-alt ${refreshing ? 'animate-spin' : ''}`}></i>
          {refreshing ? 'Refreshing...' : 'Refresh Logs'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <span className="text-gray-500 text-xs font-bold uppercase">Total Events</span>
          <p className="text-3xl font-bold text-white">{logs.length}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <span className="text-gray-500 text-xs font-bold uppercase">Attack Signals</span>
          <p className="text-3xl font-bold text-red-500">{logs.filter(l => l.level === 'ATTACK').length}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <span className="text-gray-500 text-xs font-bold uppercase">System Health</span>
          <p className="text-3xl font-bold text-green-500">98.4%</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <span className="text-gray-500 text-xs font-bold uppercase">Active Nodes</span>
          <p className="text-3xl font-bold text-cyan-500">03</p>
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-900/50 text-gray-400 font-bold uppercase tracking-wider text-xs">
              <tr>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Event</th>
                <th className="px-6 py-4">Level</th>
                <th className="px-6 py-4">Origin</th>
                <th className="px-6 py-4">Payload Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {logs.length > 0 ? logs.map(log => (
                <tr key={log.id} className="hover:bg-gray-700/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-gray-500">{new Date(log.timestamp).toLocaleTimeString()}</td>
                  <td className="px-6 py-4 font-medium">{log.event}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getLevelColor(log.level)}`}>
                      {log.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-gray-400">{log.ip}</td>
                  <td className="px-6 py-4">
                    <div className="max-w-xs truncate text-gray-300 font-mono text-xs" title={log.details}>
                      {log.details}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 italic">No logs available in current session.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminModule;
