import React from 'react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Area, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { useTheme } from '../../../../hooks/useTheme';

const ProgressChart = ({ data = [] }) => {
  const { isDark } = useTheme();

  const gridColor = isDark ? '#1e293b' : '#f1f5f9';
  const labelColor = isDark ? '#94a3b8' : '#64748b';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div 
          className="p-3 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-xl shadow-lg font-sans select-none"
          style={{ backgroundColor: tooltipBg, borderColor: tooltipBorder }}
        >
          <p className="text-xs font-bold text-slate-800 dark:text-white mb-2">{label}</p>
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold text-primary flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Hours: {payload[0].value} hrs
            </span>
            {payload[1] && (
              <span className="text-[11px] font-semibold text-accent flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Tasks: {payload[1].value} completed
              </span>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis 
            dataKey="day" 
            tickLine={false} 
            axisLine={false} 
            stroke={labelColor} 
            style={{ fontSize: '11px', fontWeight: '600' }} 
          />
          <YAxis 
            tickLine={false} 
            axisLine={false} 
            stroke={labelColor} 
            style={{ fontSize: '11px', fontWeight: '600' }} 
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="top" 
            align="right"
            height={36}
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '11px', fontWeight: '700', paddingBottom: '10px' }}
          />
          <Area 
            type="monotone" 
            dataKey="hours" 
            name="Hours Studied"
            stroke="#2563EB" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorHours)" 
          />
          <Bar 
            dataKey="completed" 
            name="Tasks Completed"
            fill="#10B981" 
            radius={[4, 4, 0, 0]} 
            barSize={16}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;
