import React from 'react';

const colorMap = {
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-100 dark:border-blue-800',
    value: 'text-blue-700 dark:text-blue-400',
    label: 'text-blue-500 dark:text-blue-400',
    icon: 'bg-blue-100 dark:bg-blue-800',
  },
  green: {
    bg: 'bg-green-50 dark:bg-green-900/20',
    border: 'border-green-100 dark:border-green-800',
    value: 'text-green-700 dark:text-green-400',
    label: 'text-green-500 dark:text-green-400',
    icon: 'bg-green-100 dark:bg-green-800',
  },
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    border: 'border-amber-100 dark:border-amber-800',
    value: 'text-amber-700 dark:text-amber-400',
    label: 'text-amber-500 dark:text-amber-400',
    icon: 'bg-amber-100 dark:bg-amber-800',
  },
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    border: 'border-purple-100 dark:border-purple-800',
    value: 'text-purple-700 dark:text-purple-400',
    label: 'text-purple-500 dark:text-purple-400',
    icon: 'bg-purple-100 dark:bg-purple-800',
  },
};

export default function StatsCard({ label, value, color, icon }) {
  const c = colorMap[color] || colorMap.blue;
  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${c.bg} ${c.border} flex items-center gap-4`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${c.icon} flex-shrink-0`}>
        {icon}
      </div>
      <div>
        <p className={`text-2xl font-bold ${c.value}`}>{value}</p>
        <p className={`text-xs font-medium mt-0.5 ${c.label}`}>{label}</p>
      </div>
    </div>
  );
}
