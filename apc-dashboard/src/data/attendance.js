// Attendance statuses
export const ATTENDANCE_STATUS = {
  HADIR: 'Hadir',
  TIDAK_HADIR: 'Tidak Hadir',
  MC: 'MC',
  LEWAT: 'Lewat',
};

export const statusConfig = {
  Hadir: {
    label: 'Hadir',
    color: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
    dot: 'bg-green-500',
    icon: '✅',
  },
  'Tidak Hadir': {
    label: 'Tidak Hadir',
    color: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
    dot: 'bg-red-500',
    icon: '❌',
  },
  MC: {
    label: 'MC',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
    dot: 'bg-blue-500',
    icon: '🏥',
  },
  Lewat: {
    label: 'Lewat',
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
    dot: 'bg-amber-500',
    icon: '⏰',
  },
};

// Generate some seed attendance records for the past 7 days
function generateSeedAttendance() {
  const studentIds = [
    'APC-2024-001', 'APC-2024-002', 'APC-2024-003', 'APC-2024-004',
    'APC-2023-005', 'APC-2023-006', 'APC-2024-007', 'APC-2023-008',
    'APC-2025-009', 'APC-2025-010',
  ];

  const statuses = ['Hadir', 'Hadir', 'Hadir', 'Hadir', 'Lewat', 'Tidak Hadir', 'MC'];
  const records = [];
  let idCounter = 1;

  for (let daysAgo = 6; daysAgo >= 1; daysAgo--) {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    const dateStr = date.toISOString().split('T')[0];

    studentIds.forEach((sid, i) => {
      const status = statuses[(i + daysAgo) % statuses.length];
      records.push({
        id: `ATT-${String(idCounter++).padStart(4, '0')}`,
        studentId: sid,
        tarikh: dateStr,
        status,
        catatan: status === 'MC' ? 'Surat doktor dikemukakan' : status === 'Lewat' ? 'Lewat 15 minit' : '',
        masa_rekod: `${8 + Math.floor(Math.random() * 2)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      });
    });
  }

  return records;
}

export const initialAttendance = generateSeedAttendance();

export function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

export function formatDateMY(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ms-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ms-MY', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function computeStats(records, studentId) {
  const mine = studentId ? records.filter(r => r.studentId === studentId) : records;
  const total = mine.length;
  const hadir = mine.filter(r => r.status === 'Hadir').length;
  const lewat = mine.filter(r => r.status === 'Lewat').length;
  const mc = mine.filter(r => r.status === 'MC').length;
  const tidakHadir = mine.filter(r => r.status === 'Tidak Hadir').length;
  const hadirPct = total > 0 ? (((hadir + lewat) / total) * 100).toFixed(1) : '0.0';
  return { total, hadir, lewat, mc, tidakHadir, hadirPct };
}
