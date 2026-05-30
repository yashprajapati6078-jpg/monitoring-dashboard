import React from 'react';
import { 
  FiGrid, 
  FiFileText, 
  FiBarChart2, 
  FiUsers, 
  FiSettings, 
  FiAlertOctagon, 
  FiActivity, 
  FiShield
} from 'react-icons/fi';

export default function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }) {
  const menuItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: FiGrid },
    { id: 'logs', label: 'Monitoring Logs', icon: FiFileText },
    { id: 'analytics', label: 'System Analytics', icon: FiBarChart2 },
    { id: 'candidates', label: 'Candidates List', icon: FiUsers },
    { id: 'settings', label: 'System Settings', icon: FiSettings },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-slate-900 border-r border-slate-800 text-slate-300 transition-transform duration-300 transform lg:translate-x-0 lg:static lg:h-screen ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header Brand */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800 bg-slate-950/40">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
            <FiShield className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="font-bold text-white text-lg tracking-wide leading-none">GuardPro</h1>
            <span className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">Admin Monitor</span>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false); // close mobile sidebar on navigation click
                }}
                className={`flex items-center w-full gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                    : 'hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-200 ${
                  isActive ? 'scale-110 text-white' : 'text-slate-400 group-hover:scale-110 group-hover:text-slate-200'
                }`} />
                <span>{item.label}</span>
                {item.id === 'logs' && (
                  <span className="ml-auto flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Status Footer */}
        <div className="p-4 mx-4 mb-6 rounded-xl bg-slate-800/40 border border-slate-850">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400">
              <FiActivity className="w-5 h-5 pulse-green" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">System Active</p>
              <p className="text-[10px] text-slate-500">API Speed: 12ms</p>
            </div>
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-[10px] text-slate-500 mb-1 font-medium">
              <span>PROCTOR CAPACITY</span>
              <span>84%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full rounded-full bg-indigo-500" style={{ width: '84%' }}></div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
