import React from 'react';

export default function AttendanceStats({ stats }) {
  const pct = parseFloat(stats.hadirPct);
  const barColor =
    pct >= 80 ? 'from-green-400 to-green-600' :
    pct >= 60 ? 'from-amber-400 to-amber-600' :
    'from-red-400 to-red-600';

  const cards = [
    { label: 'Jumlah Sesi', value: stats.total, color: 'blue', icon: '📅' },
    { label: 'Hadir', value: stats.hadir, color: 'green', icon: '✅' },
    { label: 'Lewat', value: stats.lewat, color: 'amber', icon: '⏰' },
    { label: 'MC', value: stats.mc, color: 'sky', icon: '🏥' },
    { label: 'Tidak Hadir', value: stats.tidakHadir, color: 'red', icon: '❌' },
  ];

  const colorMap = {
    blue:  { bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-100 dark:border-blue-800', val: 'text-blue-700 dark:text-blue-400', lbl: 'text-blue-500', icon: 'bg-blue-100 dark:bg-blue-800' },
    green: { bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-100 dark:border-green-800', val: 'text-green-700 dark:text-green-400', lbl: 'text-green-500', icon: 'bg-green-100 dark:bg-green-800' },
    amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-100 dark:border-amber-800', val: 'text-amber-700 dark:text-amber-400', lbl: 'text-amber-500', icon: 'bg-amber-100 dark:bg-amber-800' },
    sky:   { bg: 'bg-sky-50 dark:bg-sky-900/20', border: 'border-sky-100 dark:border-sky-800', val: 'text-sky-700 dark:text-sky-400', lbl: 'text-sky-500', icon: 'bg-sky-100 dark:bg-sky-800' },
    red:   { bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-100 dark:border-red-800', val: 'text-red-700 dark:text-red-400', lbl: 'text-red-500', icon: 'bg-red-100 dark:bg-red-800' },
  };

  return (
    <div className="space-y-4 mb-6">
      {/* Attendance Rate Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Kadar Kehadiran Keseluruhan</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Hadir + Lewat dikira sebagai hadir</p>
          </div>
          <div className="text-right">
            <p className={`text-3xl font-bold ${pct >= 80 ? 'text-green-600 dark:text-green-400' : pct >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>
              {stats.hadirPct}%
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {pct >= 80 ? '🏆 Cemerlang' : pct >= 60 ? '👍 Memuaskan' : '⚠️ Perlu Perhatian'}
            </p>
          </div>
        </div>
        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3">
          <div
            className={`h-3 rounded-full bg-gradient-to-r ${barColor} transition-all duration-700`}
            style={{ width: `${Math.min(pct, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500 mt-1.5">
          <span>0%</span>
          <span className="text-amber-500 font-medium">60% (Min)</span>
          <span>100%</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {cards.map(card => {
          const c = colorMap[card.color];
          return (
            <div key={card.label} className={`rounded-2xl border p-4 shadow-sm ${c.bg} ${c.border} flex items-center gap-3`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${c.icon} flex-shrink-0`}>
                {card.icon}
              </div>
              <div>
                <p className={`text-xl font-bold ${c.val}`}>{card.value}</p>
                <p className={`text-xs font-medium mt-0.5 ${c.lbl}`}>{card.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
