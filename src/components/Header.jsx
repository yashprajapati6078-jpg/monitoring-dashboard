import React, { useState, useEffect } from 'react';
import { 
  FiSun, 
  FiMoon, 
  FiMenu, 
  FiBell, 
  FiSearch, 
  FiActivity, 
  FiCornerDownRight, 
  FiRefreshCw
} from 'react-icons/fi';

export default function Header({ 
  darkMode, 
  setDarkMode, 
  sidebarOpen, 
  setSidebarOpen, 
  activeTab,
  onResetDB,
  isResetting
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Dynamic system time ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date) => {
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'overview': return 'System Overview';
      case 'logs': return 'Security Violations Logs';
      case 'analytics': return 'Performance & Violation Analytics';
      case 'candidates': return 'Candidate Assessment Registry';
      case 'settings': return 'Dashboard Configurations';
      default: return 'Monitoring Dashboard';
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-slate-200 dark:border-slate-800 transition-colors duration-300">
      {/* Sidebar Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden focus:outline-none transition-colors"
          aria-label="Open Sidebar Menu"
        >
          <FiMenu className="w-6 h-6" />
        </button>

        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white transition-colors tracking-tight">
            {getPageTitle()}
          </h2>
          {/* Breadcrumb style trace */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            <span>Admin Control Panel</span>
            <FiCornerDownRight className="w-3.5 h-3.5" />
            <span className="capitalize text-indigo-500 dark:text-indigo-400 font-medium">{activeTab}</span>
          </div>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Real-time Clock */}
        <div className="hidden md:flex flex-col items-end border-r border-slate-200 dark:border-slate-800 pr-5">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors select-all">
            {formatDateTime(currentTime)}
          </span>
          <span className="text-[10px] text-indigo-500 dark:text-indigo-400 font-medium uppercase tracking-wider flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            PROCTORING SERVER ONLINE
          </span>
        </div>

        {/* Reset Database Button */}
        <button
          onClick={onResetDB}
          disabled={isResetting}
          title="Reset Dashboard Data to Default"
          className="flex items-center justify-center p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 transition-all duration-200 disabled:opacity-50"
        >
          <FiRefreshCw className={`w-4 h-4 ${isResetting ? 'animate-spin text-indigo-500' : ''}`} />
        </button>

        {/* Dark Mode Switcher */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="relative flex items-center justify-center p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 dark:hover:text-amber-400 hover:text-indigo-500 transition-all duration-300"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? (
            <FiSun className="w-4 h-4 transform rotate-0 hover:rotate-45 transition-transform duration-300" />
          ) : (
            <FiMoon className="w-4 h-4 transform rotate-0 hover:-rotate-12 transition-transform duration-300" />
          )}
        </button>

        {/* Notification Bell */}
        <button className="relative p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800 transition-all">
          <FiBell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </span>
        </button>

        {/* Admin profile user */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80"
              alt="Admin Avatar"
              className="w-8 h-8 rounded-full object-cover border border-indigo-500/20"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-900 bg-emerald-500"></span>
          </div>
          <div className="hidden xl:flex flex-col text-left">
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-none">Yash Vardhan</span>
            <span className="text-[10px] text-slate-400 font-medium mt-0.5 leading-none">Super Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}
