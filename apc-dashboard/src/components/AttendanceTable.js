import React from 'react';
import { statusConfig, formatDateShort } from '../data/attendance';

const avatarColors = [
  'from-blue-400 to-blue-600',
  'from-purple-400 to-purple-600',
  'from-green-400 to-green-600',
  'from-rose-400 to-rose-600',
  'from-amber-400 to-amber-600',
  'from-indigo-400 to-indigo-600',
  'from-teal-400 to-teal-600',
  'from-pink-400 to-pink-600',
];

function getInitials(nama) {
  return nama
    .split(' ')
    .filter(w => !['bin', 'binti', 'a/p', 'a/l'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();
}

export default function AttendanceTable({ records, students, onEdit }) {
  if (records.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-16 text-center">
        <p className="text-5xl mb-4">📋</p>
        <p className="text-gray-500 dark:text-gray-400 font-medium">Tiada rekod kedatangan</p>
        <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Rekod kedatangan akan muncul di sini</p>
      </div>
    );
  }

  const studentMap = {};
  students.forEach((s, i) => {
    studentMap[s.id] = { ...s, colorIdx: i };
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700">
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Pelajar</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tarikh</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Masa</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Catatan</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
            {records.map((rec) => {
              const s = studentMap[rec.studentId];
              const cfg = statusConfig[rec.status] || statusConfig['Hadir'];
              const colorIdx = s ? s.colorIdx % avatarColors.length : 0;
              return (
                <tr key={rec.id} className="hover:bg-blue-50/40 dark:hover:bg-blue-900/10 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColors[colorIdx]} flex items-center justify-center text-white font-semibold text-xs flex-shrink-0 shadow-sm`}>
                        {s ? getInitials(s.nama) : '?'}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white text-sm">{s ? s.nama : rec.studentId}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">{rec.studentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700 dark:text-gray-300">{formatDateShort(rec.tarikh)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-gray-600 dark:text-gray-400">{rec.masa_rekod || '-'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.color}`}>
                      <span>{cfg.icon}</span>
                      {rec.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400 italic">{rec.catatan || '—'}</span>
                  </td>
                  <td className="px-6 py-4">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(rec)}
                        className="text-blue-500 hover:text-blue-700 dark:text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-gray-100 dark:divide-gray-700">
        {records.map((rec) => {
          const s = studentMap[rec.studentId];
          const cfg = statusConfig[rec.status] || statusConfig['Hadir'];
          const colorIdx = s ? s.colorIdx % avatarColors.length : 0;
          return (
            <div key={rec.id} className="p-4 hover:bg-blue-50/40 dark:hover:bg-blue-900/10 transition-colors">
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[colorIdx]} flex items-center justify-center text-white font-semibold text-xs flex-shrink-0 shadow-sm`}>
                  {s ? getInitials(s.nama) : '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">{s ? s.nama : rec.studentId}</p>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 ${cfg.color}`}>
                      {cfg.icon} {rec.status}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                    <span className="text-xs text-gray-400">{formatDateShort(rec.tarikh)}</span>
                    {rec.masa_rekod && <span className="text-xs font-mono text-gray-400">{rec.masa_rekod}</span>}
                    {rec.catatan && <span className="text-xs text-gray-400 italic">{rec.catatan}</span>}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
