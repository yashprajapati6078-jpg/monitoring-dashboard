import React, { useState, useEffect, useCallback } from 'react';
import { 
  FiFileText, 
  FiAlertTriangle, 
  FiUsers, 
  FiCalendar,
  FiRefreshCw,
  FiDatabase,
  FiAlertCircle
} from 'react-icons/fi';
import { logsApi } from '../services/logsApi';
import StatsCard from '../components/StatsCard';
import Filters from '../components/Filters';
import LogsTable from '../components/LogsTable';
import ChartsSection from '../components/ChartsSection';

export default function Dashboard({ 
  darkMode, 
  addNotification,
  activeTab,
  triggerResetCount
}) {
  // Logs table query states
  const [logs, setLogs] = useState([]);
  const [totalLogs, setTotalLogs] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(10);
  
  // Filtering states
  const [search, setSearch] = useState('');
  const [candidate, setCandidate] = useState('');
  const [violationType, setViolationType] = useState('');
  const [severity, setSeverity] = useState('');
  const [status, setStatus] = useState('');
  
  // Sorting states
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortOrder, setSortOrder] = useState('desc');

  // Dashboard Stats & Analytics states
  const [stats, setStats] = useState({
    totalLogs: 0,
    totalViolations: 0,
    activeCandidates: 0,
    todayViolations: 0,
    charts: {
      violationDistribution: [],
      dailyViolations: [],
      candidateTrends: []
    }
  });

  // System states
  const [isLoadingLogs, setIsLoadingLogs] = useState(true);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [error, setError] = useState(null);
  const [simulateError, setSimulateError] = useState(false);

  // 1. Fetch dashboard numerical statistics and metrics
  const fetchStats = useCallback(async () => {
    setIsLoadingStats(true);
    try {
      const result = await logsApi.getStats();
      setStats(result);
    } catch (err) {
      console.error('Failed to load system stats:', err);
    } finally {
      setIsLoadingStats(false);
    }
  }, []);

  // 2. Fetch paginated, filtered, and sorted logs entries
  const fetchLogsList = useCallback(async () => {
    setIsLoadingLogs(true);
    setError(null);
    try {
      const result = await logsApi.getLogs({
        search,
        candidate,
        violationType,
        severity,
        status,
        page,
        limit,
        sortBy,
        sortOrder,
        forceError: simulateError
      });
      setLogs(result.logs);
      setTotalLogs(result.total);
      setTotalPages(result.totalPages);
    } catch (err) {
      setError(err.message || 'An unexpected server error occurred.');
      setLogs([]);
      setTotalLogs(0);
      setTotalPages(1);
    } finally {
      setIsLoadingLogs(false);
    }
  }, [search, candidate, violationType, severity, status, page, limit, sortBy, sortOrder, simulateError]);

  // Synchronized fetch trigger
  useEffect(() => {
    fetchLogsList();
  }, [fetchLogsList]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats, triggerResetCount]); // Refresh stats when data changes or DB is reset

  // 3. User interactions handlers
  const handleResetFilters = () => {
    setSearch('');
    setCandidate('');
    setViolationType('');
    setSeverity('');
    setStatus('');
    setPage(1);
    addNotification('Filters cleared successfully', 'info');
  };

  const handleResolve = async (id) => {
    try {
      await logsApi.resolveLog(id);
      addNotification(`Log ID #${id} successfully resolved.`, 'success');
      // Refresh local data
      fetchLogsList();
      fetchStats();
    } catch (err) {
      addNotification(`Failed to resolve log: ${err.message}`, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete log ID #${id}?`)) {
      try {
        await logsApi.deleteLog(id);
        addNotification(`Log ID #${id} deleted permanently.`, 'success');
        // Refresh local data
        fetchLogsList();
        fetchStats();
      } catch (err) {
        addNotification(`Failed to delete log: ${err.message}`, 'error');
      }
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
    setPage(1); // Reset page selection on sort toggle
  };

  return (
    <div className="space-y-6">
      
      {/* Dynamic Controls Banner: Simulate Server Errors */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-indigo-50/30 dark:bg-slate-900/20 backdrop-blur-sm gap-3">
        <div className="flex items-center gap-2 text-slate-650 dark:text-slate-350">
          <FiDatabase className="text-indigo-500 w-4 h-4" />
          <span className="text-xs font-semibold">
            API Environment Settings (Admin sandbox):
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={simulateError}
              onChange={(e) => {
                setSimulateError(e.target.checked);
                setPage(1);
                addNotification(
                  e.target.checked 
                    ? 'Simulating Server API failure' 
                    : 'System API operations restored', 
                  e.target.checked ? 'warning' : 'success'
                );
              }}
              className="rounded text-indigo-600 focus:ring-indigo-500 bg-white border-slate-300 dark:bg-slate-950 dark:border-slate-800 cursor-pointer"
            />
            <span>Simulate API Fetch Failure (Error Handling)</span>
          </label>
        </div>
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard
          title="Total Events Logged"
          value={stats.totalLogs}
          icon={FiFileText}
          trend={{ value: '+8.4%', label: 'vs last week', type: 'up' }}
          color="indigo"
          isLoading={isLoadingStats}
        />
        <StatsCard
          title="Open Violations"
          value={stats.totalViolations}
          icon={FiAlertTriangle}
          trend={{ 
            value: stats.totalViolations > 15 ? 'Critical' : 'Stable', 
            label: 'active cases', 
            type: stats.totalViolations > 15 ? 'down' : 'neutral' 
          }}
          color="rose"
          isLoading={isLoadingStats}
        />
        <StatsCard
          title="Active Suspects"
          value={stats.activeCandidates}
          icon={FiUsers}
          trend={{ value: '4 candidates', label: 'flagged overall', type: 'neutral' }}
          color="amber"
          isLoading={isLoadingStats}
        />
        <StatsCard
          title="Violations Today"
          value={stats.todayViolations}
          icon={FiCalendar}
          trend={{ value: '+12 today', label: 'scheduled tests', type: 'up' }}
          color="emerald"
          isLoading={isLoadingStats}
        />
      </div>

      {/* Overview Analytics (Visible only under 'overview' or 'analytics' tabs) */}
      {(activeTab === 'overview' || activeTab === 'analytics') && (
        <ChartsSection 
          distributionData={stats.charts.violationDistribution}
          dailyData={stats.charts.dailyViolations}
          trendsData={stats.charts.candidateTrends}
          darkMode={darkMode}
          isLoading={isLoadingStats}
        />
      )}

      {/* Main Monitoring Section (Visible under 'overview' or 'logs' tabs) */}
      {(activeTab === 'overview' || activeTab === 'logs') && (
        <div className="space-y-6">
          {/* Filtering Module */}
          <Filters
            search={search}
            setSearch={setSearch}
            candidate={candidate}
            setCandidate={setCandidate}
            violationType={violationType}
            setViolationType={setViolationType}
            severity={severity}
            setSeverity={setSeverity}
            status={status}
            setStatus={setStatus}
            onReset={handleResetFilters}
          />

          {/* Dynamic Error state frame */}
          {error ? (
            <div className="flex flex-col items-center justify-center p-12 rounded-xl bg-rose-500/5 border border-rose-250 dark:border-rose-950/20 text-center animate-fade-in">
              <FiAlertCircle className="w-10 h-10 text-rose-500 mb-3" />
              <h4 className="font-extrabold text-slate-800 dark:text-rose-450 text-base mb-1">
                Data Retrieval Aborted
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mb-4 leading-normal">
                {error}
              </p>
              <button 
                onClick={fetchLogsList}
                className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white rounded-lg transition-all shadow-md shadow-rose-600/10 cursor-pointer"
              >
                <FiRefreshCw className="w-3.5 h-3.5" />
                <span>Retry Fetching Logs</span>
              </button>
            </div>
          ) : (
            /* Logs Grid */
            <LogsTable
              logs={logs}
              totalLogs={totalLogs}
              page={page}
              totalPages={totalPages}
              limit={limit}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSort={handleSort}
              onPageChange={(p) => setPage(p)}
              onResolve={handleResolve}
              onDelete={handleDelete}
              isLoading={isLoadingLogs}
            />
          )}
        </div>
      )}

      {/* Sandbox placeholder view for Candidates Registry */}
      {activeTab === 'candidates' && (
        <div className="p-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
          <FiUsers className="w-12 h-12 text-slate-400 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="font-bold text-slate-855 dark:text-slate-200 text-base mb-1">
            Registered Assessment Candidates
          </h3>
          <p className="text-xs text-slate-550 dark:text-slate-450 max-w-sm mx-auto leading-normal">
            This module registers candidates in safe environment keys. Currently displaying candidates flagged under active monitoring logs inside security filters.
          </p>
        </div>
      )}

      {/* Sandbox placeholder view for Configuration System Settings */}
      {activeTab === 'settings' && (
        <div className="p-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
          <FiDatabase className="w-12 h-12 text-slate-400 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="font-bold text-slate-855 dark:text-slate-200 text-base mb-1">
            System Config Panel
          </h3>
          <p className="text-xs text-slate-550 dark:text-slate-450 max-w-sm mx-auto leading-normal">
            Update proctor thresholds, severity coefficients, video bandwidth capture frames, and local cache databases from this module.
          </p>
        </div>
      )}

    </div>
  );
}
