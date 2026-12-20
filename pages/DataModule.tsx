import React, { useState } from 'react';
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

    window.setTimeout(() => {
      let filtered;

      if (securityLevel === SecurityLevel.LOW) {
        // This is a string check for demonstration, not a real SQL query.
        if (search.includes("' OR '1'='1") || search.includes("' OR 1=1")) {
          logger.addLog('SQL injection demo', 'ATTACK', `Matched test input: ${search}`, 'Browser');
          filtered = [...MOCK_STUDENTS];
        } else {
          filtered = MOCK_STUDENTS.filter(student =>
            student.name.toLowerCase().includes(search.toLowerCase()) ||
            student.email.toLowerCase().includes(search.toLowerCase())
          );
        }
      } else {
        // A basic safe matching example; this is not a database parameterized query.
        const safeSearch = search.replace(/['";]/g, '');
        filtered = MOCK_STUDENTS.filter(student =>
          student.name.toLowerCase().includes(safeSearch.toLowerCase()) ||
          student.email.toLowerCase().includes(safeSearch.toLowerCase())
        );
      }

      setResults(filtered);
      setIsSearching(false);
    }, 250);
  };

  const resetSearch = () => {
    setSearch('');
    setResults(MOCK_STUDENTS);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
        <h3 className="text-xl font-bold mb-2">Student Records (Sample Data)</h3>
        <p className="text-gray-400 text-sm mb-6">
          Search the fictional records below. LOW mode recognises a couple of SQL injection-style strings to demonstrate how an unsafe result might look. This is simulated in JavaScript, not a real database query.
        </p>

        <form
          className="flex flex-col sm:flex-row gap-4 mb-8"
          onSubmit={(event) => {
            event.preventDefault();
            if (!isSearching) handleSearch();
          }}
        >
          <div className="relative flex-1">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or email..."
              className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-12 pr-4 py-3 focus:border-cyan-500 outline-none transition-all"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-bold transition-all disabled:opacity-50"
            disabled={isSearching}
          >
            {isSearching ? 'Processing...' : 'Search records'}
          </button>
          <button
            type="button"
            onClick={resetSearch}
            className="px-5 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold"
          >
            Reset
          </button>
        </form>

        <div className="overflow-x-auto border border-gray-700 rounded-lg bg-gray-900">
          <table className="w-full text-left">
            <thead className="bg-gray-800 text-gray-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Full Name</th>
                <th className="px-6 py-4">Email</th>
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
                    No records found. Try another search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-gray-500">Showing {results.length} of {MOCK_STUDENTS.length} sample records.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-900/20 border border-blue-800 p-4 rounded-lg">
          <h4 className="text-blue-400 font-bold mb-2 flex items-center">
            <i className="fas fa-info-circle mr-2"></i> Try this
          </h4>
          <p className="text-sm text-blue-200 leading-relaxed">
            With LOW selected, try <code>' OR 1=1</code>. The page recognises this text and displays the sample records.
          </p>
        </div>
        <div className="bg-yellow-900/20 border border-yellow-800 p-4 rounded-lg">
          <h4 className="text-yellow-400 font-bold mb-2 flex items-center">
            <i className="fas fa-exclamation-triangle mr-2"></i> What to notice
          </h4>
          <p className="text-sm text-yellow-200 leading-relaxed">
            MEDIUM and HIGH use a simple filtered search. This is only a front-end comparison, not a replacement for parameterized database queries.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DataModule;
