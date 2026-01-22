
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import DataModule from './pages/DataModule';
import ContentModule from './pages/ContentModule';
import AdminModule from './pages/AdminModule';
import { SecurityLevel } from './types';

const App: React.FC = () => {
  const [securityLevel, setSecurityLevel] = useState<SecurityLevel>(SecurityLevel.LOW);

  return (
    <Router>
      <Layout securityLevel={securityLevel} setSecurityLevel={setSecurityLevel}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          
          {/* Mocking subpages by directing to general module views for demonstration */}
          <Route path="/data/*" element={<DataModule securityLevel={securityLevel} />} />
          <Route path="/content/*" element={<ContentModule securityLevel={securityLevel} />} />
          <Route path="/admin/*" element={<AdminModule />} />
          
          {/* Simple Auth Mock */}
          <Route path="/auth/login" element={
            <div className="max-w-md mx-auto mt-20 p-8 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold mb-6 text-center">User Authentication</h2>
              <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Username</label>
                  <input type="text" className="w-full bg-gray-900 border border-gray-700 rounded p-3 outline-none focus:border-cyan-500" placeholder="admin" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Password</label>
                  <input type="password"  className="w-full bg-gray-900 border border-gray-700 rounded p-3 outline-none focus:border-cyan-500" placeholder="••••••••" />
                </div>
                <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 py-3 rounded-lg font-bold transition-all mt-4">Login</button>
              </form>
              <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-800 rounded text-xs text-yellow-200">
                <b>Lab Tip:</b> Brute-force and SQLi are active on this form when Security is set to LOW. Try <code>' OR 1=1 --</code> as username.
              </div>
            </div>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
