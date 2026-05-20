import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import AttendanceSystem from './components/AttendanceSystem';
import './index.css';

const PAGES = { DASHBOARD: 'dashboard', ATTENDANCE: 'attendance' };

export default function App() {
  const [page, setPage] = useState(PAGES.DASHBOARD);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:bg-gray-900 transition-colors duration-300">

        {/* Global Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg flex-shrink-0">
                <span className="text-white font-bold text-sm">APC</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base font-bold text-gray-900 dark:text-white leading-tight">
                  Sistem Pengurusan Pelajar
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Agensi Pekerjaan Cemerlang</p>
              </div>
            </div>

            {/* Nav Tabs */}
            <nav className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700/60 rounded-xl p-1">
              <button
                onClick={() => setPage(PAGES.DASHBOARD)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  page === PAGES.DASHBOARD
                    ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                <span>👥</span>
                <span className="hidden sm:inline">Pelajar</span>
              </button>
              <button
                onClick={() => setPage(PAGES.ATTENDANCE)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  page === PAGES.ATTENDANCE
                    ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                <span>📋</span>
                <span className="hidden sm:inline">Kedatangan</span>
              </button>
            </nav>

            {/* Dark mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title="Toggle Dark Mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </header>

        {/* Page Content */}
        {page === PAGES.DASHBOARD && <Dashboard darkMode={darkMode} />}
        {page === PAGES.ATTENDANCE && <AttendanceSystem darkMode={darkMode} />}
      </div>
    </div>
  );
}
