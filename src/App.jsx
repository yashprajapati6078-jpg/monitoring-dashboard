import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import { logsApi } from './services/logsApi';
import { FiX, FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [triggerResetCount, setTriggerResetCount] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  
  // Theme state initialized from localStorage
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    // Fallback to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Action feedback notifications
  const [notifications, setNotifications] = useState([]);

  // Sync theme changes with DOM element classes and localStorage
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (darkMode) {
      root.classList.add('dark');
      body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    
    // Automatically dismiss after 4 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 4000);
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Reset database back to default seed logs
  const handleResetDB = async () => {
    if (window.confirm('Wipe all local modifications and restore original proctor logs?')) {
      setIsResetting(true);
      try {
        await logsApi.resetDatabase();
        addNotification('System database restored to default logs', 'success');
        setTriggerResetCount((prev) => prev + 1); // trigger state refresh in sub-views
      } catch (err) {
        addNotification('Failed to restore database: ' + err.message, 'error');
      } finally {
        setIsResetting(false);
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* Collapsible/Responsive Left Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />

      {/* Primary Workspace Shell */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Persistent Top Header Controls */}
        <Header 
          darkMode={darkMode} 
          setDarkMode={setDarkMode} 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen}
          activeTab={activeTab}
          onResetDB={handleResetDB}
          isResetting={isResetting}
        />

        {/* Dashboard Frame Container */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto pb-16">
          <Dashboard 
            darkMode={darkMode} 
            addNotification={addNotification} 
            activeTab={activeTab}
            triggerResetCount={triggerResetCount}
          />
        </main>
      </div>

      {/* Floating Notifications Alert Dashboard */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-lg shadow-lg border backdrop-blur-md animate-slide-in text-white ${
              n.type === 'success'
                ? 'bg-emerald-600/95 border-emerald-500'
                : n.type === 'error'
                  ? 'bg-rose-600/95 border-rose-500'
                  : n.type === 'warning'
                    ? 'bg-amber-600/95 border-amber-500'
                    : 'bg-slate-800/95 border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {n.type === 'success' && <FiCheckCircle className="w-5 h-5 flex-shrink-0" />}
              {n.type === 'error' && <FiAlertCircle className="w-5 h-5 flex-shrink-0" />}
              {n.type === 'warning' && <FiAlertCircle className="w-5 h-5 flex-shrink-0" />}
              {n.type === 'info' && <FiInfo className="w-5 h-5 flex-shrink-0" />}
              <span className="text-xs font-semibold">{n.message}</span>
            </div>
            <button
              onClick={() => removeNotification(n.id)}
              className="p-1 text-white/70 hover:text-white rounded hover:bg-white/10 transition-colors ml-4 cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
