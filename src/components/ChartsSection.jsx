import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';

export default function ChartsSection({ 
  distributionData = [], 
  dailyData = [], 
  trendsData = [],
  darkMode = false,
  isLoading = false
}) {

  // Color schemes optimized for harmonious admin aesthetic
  const COLORS = {
    pie: ['#6366f1', '#14b8a6', '#f43f5e', '#f59e0b', '#8b5cf6', '#3b82f6'],
    severity: {
      High: '#f43f5e',   // Rose
      Medium: '#f59e0b', // Amber
      Low: '#6366f1'     // Indigo
    },
    candidates: {
      'John Doe': '#6366f1',
      'Sarah Smith': '#06b6d4',
      'Alex Johnson': '#f43f5e',
      'Emily Brown': '#a855f7'
    }
  };

  const chartTheme = {
    text: darkMode ? '#94a3b8' : '#64748b',
    grid: darkMode ? '#1e293b' : '#e2e8f0',
    tooltipBg: darkMode ? '#0f172a' : '#ffffff',
    tooltipBorder: darkMode ? '#1e293b' : '#e2e8f0',
  };

  // 1. Loading Skeleton state
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div 
            key={i} 
            className={`flex flex-col p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm animate-pulse h-80 ${
              i === 2 ? 'lg:col-span-2' : ''
            }`}
          >
            <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/4 mb-6"></div>
            <div className="flex-1 bg-slate-100 dark:bg-slate-850 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      
      {/* A. PIE CHART: Violation Distribution */}
      <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-300">
        <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4">
          Violation Classification Distribution
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distributionData}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS.pie[index % COLORS.pie.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: chartTheme.tooltipBg, 
                  borderColor: chartTheme.tooltipBorder,
                  borderRadius: '8px',
                  color: darkMode ? '#fff' : '#000'
                }} 
              />
              <Legend 
                layout="horizontal" 
                verticalAlign="bottom" 
                align="center"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: '10px', marginTop: '10px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* B. BAR CHART: Daily Violations */}
      <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-300">
        <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4">
          Daily Violations by Severity Level
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={dailyData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
              <XAxis 
                dataKey="date" 
                tick={{ fill: chartTheme.text, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                dy={8}
              />
              <YAxis 
                tick={{ fill: chartTheme.text, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: chartTheme.tooltipBg, 
                  borderColor: chartTheme.tooltipBorder,
                  borderRadius: '8px',
                }} 
              />
              <Legend 
                verticalAlign="bottom"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }}
              />
              <Bar dataKey="Low" name="Low Severity" fill={COLORS.severity.Low} radius={[4, 4, 0, 0]} barSize={8} />
              <Bar dataKey="Medium" name="Medium Severity" fill={COLORS.severity.Medium} radius={[4, 4, 0, 0]} barSize={8} />
              <Bar dataKey="High" name="High Severity" fill={COLORS.severity.High} radius={[4, 4, 0, 0]} barSize={8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* C. LINE CHART: Candidate Activity Trends */}
      <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-300 lg:col-span-2">
        <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4">
          Cumulative Candidate Security Incidents Trend
        </h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={trendsData}
              margin={{ top: 15, right: 15, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
              <XAxis 
                dataKey="date" 
                tick={{ fill: chartTheme.text, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                dy={8}
              />
              <YAxis 
                tick={{ fill: chartTheme.text, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: chartTheme.tooltipBg, 
                  borderColor: chartTheme.tooltipBorder,
                  borderRadius: '8px',
                }} 
              />
              <Legend 
                verticalAlign="bottom"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: '10px', paddingTop: '15px' }}
              />
              <Line 
                type="monotone" 
                dataKey="John Doe" 
                stroke={COLORS.candidates['John Doe']} 
                strokeWidth={2.5}
                dot={{ strokeWidth: 1.5, r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="Sarah Smith" 
                stroke={COLORS.candidates['Sarah Smith']} 
                strokeWidth={2.5}
                dot={{ strokeWidth: 1.5, r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="Alex Johnson" 
                stroke={COLORS.candidates['Alex Johnson']} 
                strokeWidth={2.5}
                dot={{ strokeWidth: 1.5, r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="Emily Brown" 
                stroke={COLORS.candidates['Emily Brown']} 
                strokeWidth={2.5}
                dot={{ strokeWidth: 1.5, r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
