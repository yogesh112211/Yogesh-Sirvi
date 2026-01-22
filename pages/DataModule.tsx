
import React, { useState, useEffect } from 'react';
import { MOCK_STUDENTS } from '../constants';
import { SecurityLevel } from '../types';
import { logger } from '../services/loggerService';

interface DataModuleProps {
  securityLevel: SecurityLevel;
}

const DataModule: React.FC<DataModuleProps> = ({ securityLevel }) => {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState(MOCK_STUDENTS);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate server delay
    setTimeout(() => {
      let filtered;
      
      // Vulnerable logic for LOW security
      if (securityLevel === SecurityLevel.LOW) {
        // If the search contains an SQL injection pattern like "' OR '1'='1"
        if (search.includes("' OR '1'='1") || search.includes("' OR 1=1")) {
          logger.addLog('SQL Injection', 'ATTACK', `Payload: ${search}`, 'Client');
          filtered = [...MOCK_STUDENTS]; // Reveal everything
        } else {
          filtered = MOCK_STUDENTS.filter(s => 
            s.name.toLowerCase().includes(search.toLowerCase()) || 
            s.email.toLowerCase().includes(search.toLowerCase())
          );
        }
      } else {
        // High security uses parameterized-like matching (sanitized)
        const safeSearch = search.replace(/['";]/g, "");
        filtered = MOCK_STUDENTS.filter(s => 
          s.name.toLowerCase().includes(safeSearch.toLowerCase()) || 
          s.email.toLowerCase().includes(safeSearch.toLowerCase())
        );
      }
      
      setResults(filtered);
      setIsSearching(false);
    }, 400);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
        <h3 className="text-xl font-bold mb-4">Student Records (PII Access)</h3>
        <p className="text-gray-400 text-sm mb-6">
          This laboratory mimics a university database. Try using common SQL injection strings to bypass filters 
          when Security Level is set to <b>LOW</b>.
        </p>

        <div className="flex gap-4 mb-8">
          <div className="relative flex-1">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-12 pr-4 py-3 focus:border-cyan-500 outline-none transition-all"
            />
          </div>
          <button 
            onClick={handleSearch}
            className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-bold transition-all disabled:opacity-50"
            disabled={isSearching}
          >
            {isSearching ? 'Processing...' : 'Query Database'}
          </button>
        </div>

        <div className="overflow-hidden border border-gray-700 rounded-lg bg-gray-900">
          <table className="w-full text-left">
            <thead className="bg-gray-800 text-gray-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Full Name</th>
                <th className="px-6 py-4">University Email</th>
                <th className="px-6 py-4">Major</th>
                <th className="px-6 py-4">GPA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {results.length > 0 ? results.map(student => (
                <tr key={student.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-cyan-500">{student.id}</td>
                  <td className="px-6 py-4 font-medium">{student.name}</td>
                  <td className="px-6 py-4 text-gray-400">{student.email}</td>
                  <td className="px-6 py-4">{student.major}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded bg-gray-700 text-xs font-bold">{student.gpa}</span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 italic">
                    No records found matching your query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-900/20 border border-blue-800 p-4 rounded-lg">
          <h4 className="text-blue-400 font-bold mb-2 flex items-center">
            <i className="fas fa-info-circle mr-2"></i> Researcher Hint
          </h4>
          <p className="text-sm text-blue-200 leading-relaxed">
            In <b>LOW</b> security mode, the database query is constructed using simple string concatenation. 
            Try inputting <code>' OR '1'='1</code> into the search box to see if you can extract all records.
          </p>
        </div>
        <div className="bg-yellow-900/20 border border-yellow-800 p-4 rounded-lg">
          <h4 className="text-yellow-400 font-bold mb-2 flex items-center">
            <i className="fas fa-exclamation-triangle mr-2"></i> Security Observation
          </h4>
          <p className="text-sm text-yellow-200 leading-relaxed">
            Switching to <b>HIGH</b> security enables input sanitization. Notice how special characters like 
            single quotes are stripped before the query is processed.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DataModule;
