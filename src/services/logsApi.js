import initialLogs from '../data/logs.json';

const LOCAL_STORAGE_KEY = 'monitoring_dashboard_logs';

// Helper to initialize and retrieve logs from local storage for persistence
const getStoredLogs = () => {
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialLogs));
    return initialLogs;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialLogs));
    return initialLogs;
  }
};

const saveLogs = (logs) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(logs));
};

export const logsApi = {
  /**
   * Fetch paginated, filtered, and sorted logs with simulated network latency.
   */
  getLogs: ({
    search = '',
    candidate = '',
    violationType = '',
    severity = '',
    status = '',
    page = 1,
    limit = 10,
    sortBy = 'timestamp',
    sortOrder = 'desc',
    forceError = false,
  } = {}) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (forceError) {
          reject(new Error('Internal Server Error: Failed to fetch system logs. Please retry.'));
          return;
        }

        let logs = getStoredLogs();

        // 1. Apply search query (matches candidate name, description, or violation type)
        if (search.trim()) {
          const query = search.toLowerCase();
          logs = logs.filter(
            (log) =>
              log.candidate.toLowerCase().includes(query) ||
              log.violation.toLowerCase().includes(query) ||
              log.description.toLowerCase().includes(query)
          );
        }

        // 2. Apply filters
        if (candidate) {
          logs = logs.filter((log) => log.candidate === candidate);
        }
        if (violationType) {
          logs = logs.filter((log) => log.violation === violationType);
        }
        if (severity) {
          logs = logs.filter((log) => log.severity === severity);
        }
        if (status) {
          logs = logs.filter((log) => log.status === status);
        }

        // 3. Apply sorting
        logs.sort((a, b) => {
          let valA = a[sortBy];
          let valB = b[sortBy];

          // Special sorting logic for timestamps
          if (sortBy === 'timestamp') {
            valA = new Date(a.timestamp.replace(' AM', '').replace(' PM', '')).getTime();
            valB = new Date(b.timestamp.replace(' AM', '').replace(' PM', '')).getTime();
          } else if (sortBy === 'id') {
            valA = Number(a.id);
            valB = Number(b.id);
          } else {
            valA = String(valA).toLowerCase();
            valB = String(valB).toLowerCase();
          }

          if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
          if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
          return 0;
        });

        // 4. Calculate pagination
        const total = logs.length;
        const offset = (page - 1) * limit;
        const paginatedLogs = logs.slice(offset, offset + limit);
        const totalPages = Math.ceil(total / limit);

        resolve({
          logs: paginatedLogs,
          total,
          page,
          limit,
          totalPages,
        });
      }, 500); // 500ms artificial network delay
    });
  },

  /**
   * Resolve a violation by changing its status to "Resolved"
   */
  resolveLog: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const logs = getStoredLogs();
        const index = logs.findIndex((log) => log.id === id);
        if (index === -1) {
          reject(new Error(`Log entry with ID ${id} not found.`));
          return;
        }

        logs[index].status = 'Resolved';
        saveLogs(logs);
        resolve(logs[index]);
      }, 300);
    });
  },

  /**
   * Reopen a resolved violation (useful for admin testing)
   */
  reopenLog: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const logs = getStoredLogs();
        const index = logs.findIndex((log) => log.id === id);
        if (index === -1) {
          reject(new Error(`Log entry with ID ${id} not found.`));
          return;
        }

        logs[index].status = 'Open';
        saveLogs(logs);
        resolve(logs[index]);
      }, 300);
    });
  },

  /**
   * Delete a log entry
   */
  deleteLog: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const logs = getStoredLogs();
        const filtered = logs.filter((log) => log.id !== id);
        if (filtered.length === logs.length) {
          reject(new Error(`Log entry with ID ${id} not found.`));
          return;
        }
        saveLogs(filtered);
        resolve({ success: true, id });
      }, 300);
    });
  },

  /**
   * Reset the entire data store back to the initial 60 mock records
   */
  resetDatabase: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialLogs));
        resolve({ success: true, logs: initialLogs });
      }, 400);
    });
  },

  /**
   * Get calculated statistics metrics
   */
  getStats: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const logs = getStoredLogs();

        // 1. Total Logs count
        const totalLogs = logs.length;

        // 2. Total Violations (let's count all "Open" violations or all violations in total)
        // The requirements say: Total Logs, Total Violations. Let's make Total Violations represent active open violations
        // and Total Logs represent all logged events. This makes physical system sense!
        const totalViolations = logs.filter((log) => log.status === 'Open').length;

        // 3. Active Candidates: Candidates who have at least one Open violation
        const activeCandidatesList = new Set();
        logs.forEach((log) => {
          if (log.status === 'Open') {
            activeCandidatesList.add(log.candidate);
          }
        });
        const activeCandidatesCount = activeCandidatesList.size;

        // 4. Today's Violations (Date is 2026-05-30)
        const todayStr = '2026-05-30';
        const todayViolationsCount = logs.filter((log) => log.timestamp.startsWith(todayStr)).length;

        // 5. Get distribution for Charts
        // A. Violation Distribution (Pie Chart)
        const violationCounts = {};
        logs.forEach((log) => {
          violationCounts[log.violation] = (violationCounts[log.violation] || 0) + 1;
        });
        const violationDistribution = Object.keys(violationCounts).map((key) => ({
          name: key,
          value: violationCounts[key],
        }));

        // B. Daily Violations (Bar Chart)
        // Group by Date and Severity
        const dailyCounts = {};
        logs.forEach((log) => {
          const dateStr = log.timestamp.split(' ')[0]; // extracts YYYY-MM-DD
          if (!dailyCounts[dateStr]) {
            dailyCounts[dateStr] = { date: dateStr, High: 0, Medium: 0, Low: 0, Total: 0 };
          }
          dailyCounts[dateStr][log.severity]++;
          dailyCounts[dateStr].Total++;
        });
        // Sort dates chronologically
        const dailyViolations = Object.values(dailyCounts).sort((a, b) => a.date.localeCompare(b.date));

        // C. Candidate Activity Trends (Line Chart)
        // Track cumulative violations for the main 4 candidates over time
        const candidates = ['John Doe', 'Sarah Smith', 'Alex Johnson', 'Emily Brown'];
        const candidateTrends = {};
        
        // Initialize chronological buckets
        const dates = Array.from(new Set(logs.map(log => log.timestamp.split(' ')[0]))).sort();
        
        const trendsData = dates.map(date => {
          const obj = { date };
          candidates.forEach(cand => {
            // Count violations up to this date for this candidate
            obj[cand] = logs.filter(log => log.candidate === cand && log.timestamp.split(' ')[0] <= date).length;
          });
          return obj;
        });

        resolve({
          totalLogs,
          totalViolations,
          activeCandidates: activeCandidatesCount,
          todayViolations: todayViolationsCount,
          charts: {
            violationDistribution,
            dailyViolations,
            candidateTrends: trendsData,
          },
        });
      }, 400);
    });
  },
};
