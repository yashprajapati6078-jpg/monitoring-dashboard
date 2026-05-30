import React, { useState } from 'react';
import { 
  FiArrowUp, 
  FiArrowDown, 
  FiChevronLeft, 
  FiChevronRight, 
  FiCheckCircle, 
  FiAlertCircle, 
  FiEye,
  FiTrash2,
  FiX
} from 'react-icons/fi';

export default function LogsTable({
  logs = [],
  totalLogs = 0,
  page = 1,
  totalPages = 1,
  limit = 10,
  sortBy = 'timestamp',
  sortOrder = 'desc',
  onSort,
  onPageChange,
  onResolve,
  onDelete,
  isLoading = false
}) {
  const [selectedLog, setSelectedLog] = useState(null);

  // Sorting Header helper
  const renderSortHeader = (label, field) => {
    const isSorted = sortBy === field;
    return (
      <button
        onClick={() => onSort(field)}
        className="flex items-center gap-1.5 hover:text-slate-800 dark:hover:text-white font-bold uppercase tracking-wider text-[11px] transition-colors focus:outline-none"
      >
        <span>{label}</span>
        {isSorted ? (
          sortOrder === 'asc' ? (
            <FiArrowUp className="w-3.5 h-3.5 text-indigo-500" />
          ) : (
            <FiArrowDown className="w-3.5 h-3.5 text-indigo-500" />
          )
        ) : (
          <span className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </button>
    );
  };

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'High':
        return 'bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 border-rose-200 dark:border-rose-900/30';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border-amber-250 dark:border-amber-900/30';
      case 'Low':
      default:
        return 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 border-indigo-250 dark:border-indigo-900/30';
    }
  };

  const startRecord = (page - 1) * limit + 1;
  const endRecord = Math.min(page * limit, totalLogs);

  return (
    <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-300">
      
      {/* 1. Interactive Table Core */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800/80">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-950/60 text-slate-500 border-b border-slate-200 dark:border-slate-800/85">
              <th className="p-4 w-20">{renderSortHeader('ID', 'id')}</th>
              <th className="p-4">{renderSortHeader('Candidate', 'candidate')}</th>
              <th className="p-4">{renderSortHeader('Violation Type', 'violation')}</th>
              <th className="p-4 hidden md:table-cell">Description</th>
              <th className="p-4">{renderSortHeader('Timestamp', 'timestamp')}</th>
              <th className="p-4 w-24">{renderSortHeader('Severity', 'severity')}</th>
              <th className="p-4 w-24">{renderSortHeader('Status', 'status')}</th>
              <th className="p-4 text-center w-36">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {isLoading ? (
              // 1A. Table Loading skeleton rows
              Array.from({ length: limit }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  {Array.from({ length: 8 }).map((_, j) => (
                    <td key={j} className="p-4">
                      <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-full"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : logs.length === 0 ? (
              // 1B. Empty State
              <tr>
                <td colSpan="8" className="p-12 text-center">
                  <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 mb-4">
                      <FiAlertCircle className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-250 text-base mb-1">
                      No Records Discovered
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-500 leading-normal mb-2">
                      We couldn't locate any matching monitoring logs. Try resetting filters or updating search terms.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              // 1C. Populate Rows
              logs.map((log) => {
                const isOpen = log.status === 'Open';
                const isHighSeverity = log.severity === 'High';
                
                return (
                  <tr 
                    key={log.id} 
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors group"
                  >
                    <td className="p-4 text-xs font-semibold text-slate-400 dark:text-slate-500 select-all">
                      #{String(log.id).padStart(3, '0')}
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-bold text-slate-850 dark:text-slate-200">
                        {log.candidate}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-semibold text-slate-805 dark:text-slate-300">
                        {log.violation}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500 dark:text-slate-400 max-w-xs truncate text-xs hidden md:table-cell">
                      {log.description}
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        {log.timestamp}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full border ${getSeverityStyle(log.severity)}`}>
                        {log.severity}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1.5">
                        {isOpen ? (
                          <>
                            <span className={`h-2 w-2 rounded-full bg-amber-500 ${isHighSeverity ? 'pulse-amber bg-rose-500' : ''}`}></span>
                            <span className="text-xs font-bold text-amber-600 dark:text-amber-400">Open</span>
                          </>
                        ) : (
                          <>
                            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Resolved</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-1.5">
                        {/* Detail Modal Action */}
                        <button
                          onClick={() => setSelectedLog(log)}
                          title="Inspect Detailed Log Data"
                          className="p-2 text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
                        >
                          <FiEye className="w-4 h-4" />
                        </button>
                        
                        {/* Resolve Option */}
                        {isOpen && (
                          <button
                            onClick={() => onResolve(log.id)}
                            title="Mark Violation as Resolved"
                            className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
                          >
                            <FiCheckCircle className="w-4 h-4" />
                          </button>
                        )}

                        {/* Delete Option */}
                        <button
                          onClick={() => onDelete(log.id)}
                          title="Delete Log Entry"
                          className="p-2 text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* 2. Interactive Pagination controls */}
      {logs.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/40">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-500">
            Showing <strong className="font-bold text-slate-700 dark:text-slate-350">{startRecord}</strong> to{' '}
            <strong className="font-bold text-slate-700 dark:text-slate-350">{endRecord}</strong> of{' '}
            <strong className="font-bold text-slate-700 dark:text-slate-350">{totalLogs}</strong> monitoring logs
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1 || isLoading}
              className="p-2 text-sm rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-650 dark:text-slate-400 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isCurrent = page === pageNum;
              return (
                <button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  disabled={isLoading}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    isCurrent
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                      : 'border-slate-200 dark:border-slate-850 text-slate-650 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page === totalPages || isLoading}
              className="p-2 text-sm rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-650 dark:text-slate-400 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 3. Detailed Inspection Drawer/Modal overlay */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg rounded-xl bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 shadow-2xl p-6 overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-850 mb-5">
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
                  Security Log Inspection
                </h3>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Log Reference: #{String(selectedLog.id).padStart(3, '0')}
                </span>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Info Fields */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Candidate Profile
                  </span>
                  <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">
                    {selectedLog.candidate}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Timestamp Flagged
                  </span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                    {selectedLog.timestamp}
                  </p>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Violation Category
                </span>
                <p className="text-sm font-bold text-indigo-500 dark:text-indigo-400 mt-0.5">
                  {selectedLog.violation}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Detailed Proctored Logs Description
                </span>
                <div className="p-3.5 rounded-lg border border-slate-100 bg-slate-50 dark:bg-slate-950 dark:border-slate-850 mt-1">
                  <p className="text-xs text-slate-650 dark:text-slate-450 font-medium leading-relaxed">
                    {selectedLog.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Severity Tier
                  </span>
                  <div className="mt-1">
                    <span className={`inline-flex px-3 py-1 text-[10px] font-bold rounded-full border ${getSeverityStyle(selectedLog.severity)}`}>
                      {selectedLog.severity}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Current Log Status
                  </span>
                  <div className="mt-1 flex items-center gap-1.5">
                    {selectedLog.status === 'Open' ? (
                      <>
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                        <span className="text-xs font-bold text-amber-600 dark:text-amber-400">Open Audit Case</span>
                      </>
                    ) : (
                      <>
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Resolved Audit Case</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="flex items-center justify-end gap-3.5 border-t border-slate-100 dark:border-slate-850 pt-5 mt-6">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-450 hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer"
              >
                Close View
              </button>
              {selectedLog.status === 'Open' && (
                <button
                  onClick={() => {
                    onResolve(selectedLog.id);
                    setSelectedLog(prev => ({ ...prev, status: 'Resolved' }));
                  }}
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/10 cursor-pointer"
                >
                  Mark as Resolved
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
