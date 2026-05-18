import React from 'react';

const statusStyle = {
  Aktif: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  Cuti: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  Tamat: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400',
};

function maskIC(ic) {
  if (!ic) return '-';
  const parts = ic.split('-');
  if (parts.length === 3) {
    return `${parts[0]}-${parts[1]}-****`;
  }
  return ic.slice(0, 6) + '****';
}

function getInitials(nama) {
  return nama
    .split(' ')
    .filter(w => !['bin', 'binti', 'a/p', 'a/l'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();
}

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

export default function StudentTable({ students, onSelect }) {
  if (students.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-16 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <p className="text-gray-500 dark:text-gray-400 font-medium">Tiada pelajar dijumpai</p>
        <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Cuba ubah kata carian atau penapis</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700">
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Pelajar</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID Pelajar</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Nombor IC</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Program</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Semester</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">GPA</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
            {students.map((s, idx) => (
              <tr
                key={s.id}
                className="hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-colors cursor-pointer group"
                onClick={() => onSelect(s)}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0 shadow-sm`}>
                      {getInitials(s.nama)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white text-sm">{s.nama}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">{s.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="font-mono text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-md">
                    {s.id}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="font-mono text-sm text-gray-600 dark:text-gray-300">{maskIC(s.ic)}</span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-gray-700 dark:text-gray-300 max-w-[180px] truncate">{s.program}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">Sem {s.semester}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${s.gpa >= 3.7 ? 'bg-green-500' : s.gpa >= 3.0 ? 'bg-amber-500' : 'bg-red-500'}`}></div>
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{s.gpa.toFixed(2)}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle[s.status]}`}>
                    {s.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={e => { e.stopPropagation(); onSelect(s); }}
                    className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Lihat →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-gray-100 dark:divide-gray-700">
        {students.map((s, idx) => (
          <div
            key={s.id}
            className="p-4 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-colors cursor-pointer"
            onClick={() => onSelect(s)}
          >
            <div className="flex items-start gap-3">
              <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0 shadow-sm`}>
                {getInitials(s.nama)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">{s.nama}</p>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 ${statusStyle[s.status]}`}>
                    {s.status}
                  </span>
                </div>
                <div className="mt-1.5 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 w-6">ID</span>
                    <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">{s.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 w-6">IC</span>
                    <span className="font-mono text-xs text-gray-600 dark:text-gray-300">{maskIC(s.ic)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 w-6">GPA</span>
                    <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">{s.gpa.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
