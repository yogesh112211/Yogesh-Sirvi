import React, { useEffect, useState } from 'react';
import { logger } from '../services/loggerService';
import { LogEntry } from '../types';

const AdminModule: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadLogs = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setLogs(logger.getLogs());
      setRefreshing(false);
    }, 200);
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const getLevelColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'ATTACK': return 'text-red-500 bg-red-900/20';
      case 'ERROR': return 'text-orange-500 bg-orange-900/20';
      case 'WARN': return 'text-yellow-500 bg-yellow-900/20';
      default: return 'text-cyan-500 bg-cyan-900/20';
    }
  };

  const attackCount = logs.filter(log => log.level === 'ATTACK').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Local Activity Logs</h2>
          <p className="text-gray-400 text-sm">Events saved in this browser's local storage. This is not server monitoring.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={loadLogs}
            disabled={refreshing}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded flex items-center gap-2"
          >
            <i className={`fas fa-sync-alt ${refreshing ? 'animate-spin' : ''}`}></i>
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
          <button
            onClick={() => {
              logger.clearLogs();
              setLogs([]);
            }}
            className="px-4 py-2 bg-red-900/40 hover:bg-red-900/70 border border-red-800 rounded"
          >
            Clear logs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <span className="text-gray-500 text-xs font-bold uppercase">Total events</span>
          <p className="text-3xl font-bold text-white">{logs.length}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <span className="text-gray-500 text-xs font-bold uppercase">Demo input alerts</span>
          <p className="text-3xl font-bold text-red-500">{attackCount}</p>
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
                <th className="px-6 py-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {logs.length > 0 ? logs.map(log => (
                <tr key={log.id} className="hover:bg-gray-700/30">
                  <td className="px-6 py-4 font-mono text-gray-500">{new Date(log.timestamp).toLocaleString()}</td>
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
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 italic">No logs saved in this browser yet.</td>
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
