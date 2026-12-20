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
          <Route path="/data/*" element={<DataModule securityLevel={securityLevel} />} />
          <Route path="/content/*" element={<ContentModule securityLevel={securityLevel} />} />
          <Route path="/admin/*" element={<AdminModule />} />
          <Route
            path="/auth/login"
            element={
              <div className="max-w-md mx-auto mt-20 p-8 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl">
                <h2 className="text-2xl font-bold mb-3 text-center">Login form demo</h2>
                <p className="text-sm text-gray-400 mb-6">
                  This is only a UI example. It does not authenticate users or create a session.
                </p>
                <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1" htmlFor="demo-username">
                      Username
                    </label>
                    <input
                      id="demo-username"
                      type="text"
                      autoComplete="off"
                      className="w-full bg-gray-900 border border-gray-700 rounded p-3 outline-none focus:border-cyan-500"
                      placeholder="Enter any username"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1" htmlFor="demo-password">
                      Password
                    </label>
                    <input
                      id="demo-password"
                      type="password"
                      className="w-full bg-gray-900 border border-gray-700 rounded p-3 outline-none focus:border-cyan-500"
                      placeholder="Enter any password"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-cyan-600 hover:bg-cyan-500 py-3 rounded-lg font-bold transition-all mt-4"
                  >
                    Demo only - no login
                  </button>
                </form>
                <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-800 rounded text-xs text-yellow-200">
                  This form does not check passwords. The SQL injection-style example is available in the Student Records demo instead.
                </div>
              </div>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
