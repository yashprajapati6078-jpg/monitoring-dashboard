import React from 'react';
import { FiTrendingUp, FiTrendingDown, FiMinus } from 'react-icons/fi';

export default function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  color = 'indigo', 
  isLoading = false 
}) {
  
  // Style configurations based on theme color selection
  const colorSchemes = {
    indigo: {
      bg: 'bg-indigo-500/10 dark:bg-indigo-500/5',
      border: 'border-indigo-200/50 dark:border-indigo-950/20 hover:border-indigo-400/40 dark:hover:border-indigo-700/40',
      icon: 'text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30',
      glow: 'hover:shadow-glow-indigo'
    },
    emerald: {
      bg: 'bg-emerald-500/10 dark:bg-emerald-500/5',
      border: 'border-emerald-200/50 dark:border-emerald-950/20 hover:border-emerald-400/40 dark:hover:border-emerald-700/40',
      icon: 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30',
      glow: 'hover:shadow-glow-emerald'
    },
    rose: {
      bg: 'bg-rose-500/10 dark:bg-rose-500/5',
      border: 'border-rose-200/50 dark:border-rose-950/20 hover:border-rose-400/40 dark:hover:border-rose-700/40',
      icon: 'text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/30',
      glow: 'hover:shadow-glow-rose'
    },
    amber: {
      bg: 'bg-amber-500/10 dark:bg-amber-500/5',
      border: 'border-amber-200/50 dark:border-amber-950/20 hover:border-amber-400/40 dark:hover:border-amber-700/40',
      icon: 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30',
      glow: 'hover:shadow-glow-amber'
    }
  };

  const scheme = colorSchemes[color] || colorSchemes.indigo;

  if (isLoading) {
    return (
      <div className="flex flex-col p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/60 shadow-sm animate-pulse">
        <div className="flex justify-between items-center mb-4">
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
          <div className="h-10 w-10 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
        </div>
        <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-1/3 mb-3"></div>
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
      </div>
    );
  }

  return (
    <div className={`shimmer-hover flex flex-col p-6 rounded-xl bg-white dark:bg-slate-900 border shadow-sm transition-all duration-300 ${scheme.border} ${scheme.glow}`}>
      {/* Title & Icon Header */}
      <div className="flex justify-between items-start mb-3">
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-tight leading-none uppercase">
          {title}
        </span>
        <div className={`flex items-center justify-center w-10 h-10 rounded-lg transition-transform duration-350 hover:scale-110 ${scheme.icon}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Primary Statistic Figure */}
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight select-all">
          {value}
        </span>
      </div>

      {/* Trend Percentage Indicators */}
      {trend && (
        <div className="flex items-center gap-1.5 mt-auto">
          <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-bold ${
            trend.type === 'up' 
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
              : trend.type === 'down'
                ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                : 'bg-slate-500/10 text-slate-600 dark:text-slate-400'
          }`}>
            {trend.type === 'up' && <FiTrendingUp className="w-3 h-3" />}
            {trend.type === 'down' && <FiTrendingDown className="w-3 h-3" />}
            {trend.type === 'neutral' && <FiMinus className="w-3 h-3" />}
            {trend.value}
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            {trend.label}
          </span>
        </div>
      )}
    </div>
  );
}
