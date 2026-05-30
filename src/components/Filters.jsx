import React from 'react';
import { 
  FiSearch, 
  FiUser, 
  FiAlertTriangle, 
  FiFilter, 
  FiXCircle, 
  FiCheckCircle, 
  FiEye 
} from 'react-icons/fi';

export default function Filters({
  search,
  setSearch,
  candidate,
  setCandidate,
  violationType,
  setViolationType,
  severity,
  setSeverity,
  status,
  setStatus,
  onReset,
}) {
  
  const candidateOptions = ['John Doe', 'Sarah Smith', 'Alex Johnson', 'Emily Brown'];
  
  const violationOptions = [
    'Tab Switching',
    'Multiple Faces Detected',
    'No Face Detected',
    'Mobile Phone Detected',
    'Camera Disabled',
    'Suspicious Activity'
  ];

  const severityOptions = [
    { value: 'High', color: 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border-rose-250 dark:border-rose-900/40' },
    { value: 'Medium', color: 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-250 dark:border-amber-900/40' },
    { value: 'Low', color: 'bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border-indigo-250 dark:border-indigo-900/40' }
  ];

  const statusOptions = [
    { value: 'Open', icon: FiAlertTriangle, color: 'text-amber-600 dark:text-amber-400 border-amber-250' },
    { value: 'Resolved', icon: FiCheckCircle, color: 'text-emerald-600 dark:text-emerald-400 border-emerald-250' }
  ];

  return (
    <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-300">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800/60">
        <FiFilter className="text-indigo-500 w-5 h-5" />
        <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">
          Filter & Search Console
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Global Search Box */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 tracking-wide uppercase">
            Search Queries
          </label>
          <div className="relative w-full">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              <FiSearch className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate, description..."
              className="w-full pl-9 pr-8 py-2.5 text-sm rounded-lg border border-slate-250 bg-slate-50 hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:hover:bg-slate-950/60 text-slate-700 dark:text-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-all"
            />
            {search && (
              <button 
                onClick={() => setSearch('')}
                className="absolute inset-y-0 right-2.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <FiXCircle className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 2. Candidate Dropdown */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 tracking-wide uppercase">
            Candidate Filter
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
              <FiUser className="w-4 h-4" />
            </span>
            <select
              value={candidate}
              onChange={(e) => setCandidate(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-slate-250 bg-slate-50 hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:hover:bg-slate-950/60 text-slate-700 dark:text-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-all appearance-none cursor-pointer"
            >
              <option value="">All Candidates</option>
              {candidateOptions.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 3. Violation Type Dropdown */}
        <div className="flex flex-col gap-1.5 col-span-1 md:col-span-2 lg:col-span-2">
          <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 tracking-wide uppercase">
            Violation Classification
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
              <FiAlertTriangle className="w-4 h-4" />
            </span>
            <select
              value={violationType}
              onChange={(e) => setViolationType(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-slate-250 bg-slate-50 hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:hover:bg-slate-950/60 text-slate-700 dark:text-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-all appearance-none cursor-pointer"
            >
              <option value="">All Violations</option>
              {violationOptions.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Pill Filters for Severity & Status */}
      <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-4 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/40">
        <div className="flex flex-wrap items-center gap-5">
          {/* Severity Badges */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wide uppercase mr-1">
              Severity:
            </span>
            <div className="flex gap-1.5">
              {severityOptions.map((opt) => {
                const isSelected = severity === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setSeverity(isSelected ? '' : opt.value)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${
                      isSelected 
                        ? 'bg-indigo-600 border-indigo-600 text-white dark:text-white shadow-sm' 
                        : 'border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.value}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Status Badges */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wide uppercase mr-1">
              Status:
            </span>
            <div className="flex gap-1.5">
              {statusOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = status === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setStatus(isSelected ? '' : opt.value)}
                    className={`flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${
                      isSelected 
                        ? 'bg-indigo-600 border-indigo-600 text-white dark:text-white shadow-sm' 
                        : 'border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{opt.value}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Reset Actions */}
        <div className="flex items-center gap-2 self-end w-full lg:w-auto">
          {(search || candidate || violationType || severity || status) && (
            <button
              onClick={onReset}
              className="flex items-center justify-center gap-2 w-full lg:w-auto px-4 py-2 text-xs font-bold rounded-lg border border-slate-200 text-rose-500 hover:bg-rose-500 hover:text-white dark:border-slate-800 dark:hover:bg-rose-500/20 dark:hover:text-rose-450 transition-all duration-200 cursor-pointer"
            >
              <FiXCircle className="w-4 h-4" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
