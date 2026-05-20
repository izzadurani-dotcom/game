import React, { useState, useMemo, useCallback } from 'react';
import { students, programs } from '../data/students';
import {
  initialAttendance,
  statusConfig,
  ATTENDANCE_STATUS,
  getTodayString,
  formatDateMY,
  computeStats,
} from '../data/attendance';
import AttendanceTable from './AttendanceTable';
import AttendanceStats from './AttendanceStats';

const VIEWS = { REKOD: 'rekod', SEJARAH: 'sejarah', LAPORAN: 'laporan' };

// ─── Mark Attendance Modal ────────────────────────────────────────────────────
function MarkAttendanceModal({ student, existing, onSave, onClose }) {
  const [status, setStatus] = useState(existing ? existing.status : ATTENDANCE_STATUS.HADIR);
  const [catatan, setCatatan] = useState(existing ? existing.catatan : '');
  const [masa, setMasa] = useState(() => {
    if (existing) return existing.masa_rekod;
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  });

  const handleSave = () => {
    onSave({ status, catatan, masa_rekod: masa });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-sm"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              {existing ? 'Kemaskini Kedatangan' : 'Rekod Kedatangan'}
            </h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 truncate max-w-[220px]">{student.nama}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-500 flex items-center justify-center text-lg leading-none transition-colors"
          >×</button>
        </div>

        <div className="p-6 space-y-4">
          {/* Status buttons */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Status Kehadiran</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(ATTENDANCE_STATUS).map(s => {
                const cfg = statusConfig[s];
                const isSelected = status === s;
                return (
                  <button
                    key={s}
                    onClick={() => setStatus(s)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 shadow-sm'
                        : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                  >
                    <span>{cfg.icon}</span>
                    <span>{s}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5">Masa Rekod</label>
            <input
              type="time"
              value={masa}
              onChange={e => setMasa(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Catatan */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5">Catatan (Pilihan)</label>
            <textarea
              value={catatan}
              onChange={e => setCatatan(e.target.value)}
              placeholder={status === 'MC' ? 'cth: Surat doktor dikemukakan' : status === 'Lewat' ? 'cth: Lewat 15 minit' : 'Catatan tambahan...'}
              rows={2}
              className="w-full px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >Batal</button>
            <button
              onClick={handleSave}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
            >Simpan</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Student Row for Rekod View ───────────────────────────────────────────────
const avatarColors = [
  'from-blue-400 to-blue-600', 'from-purple-400 to-purple-600',
  'from-green-400 to-green-600', 'from-rose-400 to-rose-600',
  'from-amber-400 to-amber-600', 'from-indigo-400 to-indigo-600',
  'from-teal-400 to-teal-600', 'from-pink-400 to-pink-600',
];

function getInitials(nama) {
  return nama
    .split(' ')
    .filter(w => !['bin', 'binti', 'a/p', 'a/l'].includes(w.toLowerCase()))
    .slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function StudentAttendanceRow({ student, idx, existingRecord, onMark }) {
  const cfg = existingRecord ? statusConfig[existingRecord.status] : null;
  return (
    <div className="flex items-center gap-3 p-4 hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors rounded-xl">
      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0 shadow-sm`}>
        {getInitials(student.nama)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">{student.nama}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">{student.id}</p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {existingRecord ? (
          <>
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.color}`}>
              {cfg.icon} {existingRecord.status}
            </span>
            <button
              onClick={() => onMark(student, existingRecord)}
              className="text-xs text-blue-500 hover:text-blue-700 dark:text-blue-400 font-medium px-2 py-1 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
            >Edit</button>
          </>
        ) : (
          <button
            onClick={() => onMark(student, null)}
            className="flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-3 py-1.5 rounded-lg shadow-sm hover:shadow-md transition-all"
          >
            <span>+</span> Rekod
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AttendanceSystem({ darkMode }) {
  const [view, setView] = useState(VIEWS.REKOD);
  const [attendanceRecords, setAttendanceRecords] = useState(initialAttendance);
  const [selectedDate, setSelectedDate] = useState(getTodayString());
  const [markingStudent, setMarkingStudent] = useState(null); // { student, existing }
  const [filterProgram, setFilterProgram] = useState('Semua Program');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [historyDate, setHistoryDate] = useState('');
  const [reportStudent, setReportStudent] = useState('Semua');

  // Records for selected date (Rekod view)
  const todayRecords = useMemo(() =>
    attendanceRecords.filter(r => r.tarikh === selectedDate),
    [attendanceRecords, selectedDate]
  );

  const todayRecordMap = useMemo(() => {
    const map = {};
    todayRecords.forEach(r => { map[r.studentId] = r; });
    return map;
  }, [todayRecords]);

  // Filtered students for Rekod view
  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || s.nama.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
      const matchProgram = filterProgram === 'Semua Program' || s.program === filterProgram;
      const matchStatus = filterStatus === 'Semua' || s.status === filterStatus;
      return matchSearch && matchProgram && matchStatus;
    });
  }, [searchQuery, filterProgram, filterStatus]);

  // Rekod summary for selected date
  const rekodSummary = useMemo(() => {
    const hadir = todayRecords.filter(r => r.status === 'Hadir').length;
    const lewat = todayRecords.filter(r => r.status === 'Lewat').length;
    const mc = todayRecords.filter(r => r.status === 'MC').length;
    const tidakHadir = todayRecords.filter(r => r.status === 'Tidak Hadir').length;
    const belumRekod = students.length - todayRecords.length;
    return { hadir, lewat, mc, tidakHadir, belumRekod };
  }, [todayRecords]);

  // History records
  const historyRecords = useMemo(() => {
    let recs = [...attendanceRecords].sort((a, b) => b.tarikh.localeCompare(a.tarikh) || b.masa_rekod?.localeCompare(a.masa_rekod || '') || 0);
    if (historyDate) recs = recs.filter(r => r.tarikh === historyDate);
    return recs;
  }, [attendanceRecords, historyDate]);

  // Report stats
  const reportStats = useMemo(() => {
    const recs = reportStudent === 'Semua'
      ? attendanceRecords
      : attendanceRecords.filter(r => r.studentId === reportStudent);
    return computeStats(recs, null);
  }, [attendanceRecords, reportStudent]);

  // Per-student report breakdown
  const perStudentStats = useMemo(() => {
    return students.map(s => ({
      student: s,
      stats: computeStats(attendanceRecords, s.id),
    }));
  }, [attendanceRecords]);

  const handleMark = useCallback((student, existing) => {
    setMarkingStudent({ student, existing });
  }, []);

  const handleSaveMark = useCallback(({ status, catatan, masa_rekod }) => {
    const { student, existing } = markingStudent;
    setAttendanceRecords(prev => {
      if (existing) {
        return prev.map(r => r.id === existing.id ? { ...r, status, catatan, masa_rekod } : r);
      }
      const newRec = {
        id: `ATT-${String(prev.length + 1).padStart(4, '0')}`,
        studentId: student.id,
        tarikh: selectedDate,
        status,
        catatan,
        masa_rekod,
      };
      return [...prev, newRec];
    });
    setMarkingStudent(null);
  }, [markingStudent, selectedDate]);

  // Quick mark all remaining as Hadir
  const handleMarkAllHadir = () => {
    const now = new Date();
    const masa = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setAttendanceRecords(prev => {
      const existing = new Set(prev.filter(r => r.tarikh === selectedDate).map(r => r.studentId));
      const newRecs = students
        .filter(s => !existing.has(s.id))
        .map((s, i) => ({
          id: `ATT-${String(prev.length + i + 1).padStart(4, '0')}`,
          studentId: s.id,
          tarikh: selectedDate,
          status: 'Hadir',
          catatan: '',
          masa_rekod: masa,
        }));
      return [...prev, ...newRecs];
    });
  };

  const tabBtn = (v, label, icon) => (
    <button
      onClick={() => setView(v)}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
        view === v
          ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
          : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
      }`}
    >
      <span>{icon}</span>{label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Sub-header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700/60 rounded-2xl p-1 w-fit">
            {tabBtn(VIEWS.REKOD, 'Rekod Hari Ini', '📝')}
            {tabBtn(VIEWS.SEJARAH, 'Sejarah', '📅')}
            {tabBtn(VIEWS.LAPORAN, 'Laporan', '📊')}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ── REKOD VIEW ── */}
        {view === VIEWS.REKOD && (
          <div>
            {/* Date picker + summary */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Rekod Kedatangan</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{formatDateMY(selectedDate)}</p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)}
                  max={getTodayString()}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
                <button
                  onClick={handleMarkAllHadir}
                  className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-4 py-2 rounded-lg font-medium text-sm shadow-md hover:shadow-lg transition-all"
                >
                  ✅ Semua Hadir
                </button>
              </div>
            </div>

            {/* Quick summary pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { label: 'Hadir', val: rekodSummary.hadir, color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
                { label: 'Lewat', val: rekodSummary.lewat, color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
                { label: 'MC', val: rekodSummary.mc, color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
                { label: 'Tidak Hadir', val: rekodSummary.tidakHadir, color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
                { label: 'Belum Rekod', val: rekodSummary.belumRekod, color: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400' },
              ].map(p => (
                <span key={p.label} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${p.color}`}>
                  {p.label}: <strong>{p.val}</strong>
                </span>
              ))}
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 mb-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                  <input
                    type="text"
                    placeholder="Cari nama atau ID pelajar..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <select
                  value={filterProgram}
                  onChange={e => setFilterProgram(e.target.value)}
                  className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                >
                  {programs.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <select
                  value={filterStatus}
                  onChange={e => setFilterStatus(e.target.value)}
                  className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                >
                  {['Semua', 'Aktif', 'Cuti', 'Tamat'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                Menunjukkan <span className="font-semibold text-blue-600">{filteredStudents.length}</span> pelajar
              </p>
            </div>

            {/* Student list */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 divide-y divide-gray-50 dark:divide-gray-700/60">
              {filteredStudents.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-4xl mb-3">🔍</p>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">Tiada pelajar dijumpai</p>
                </div>
              ) : (
                filteredStudents.map((s, idx) => (
                  <StudentAttendanceRow
                    key={s.id}
                    student={s}
                    idx={idx}
                    existingRecord={todayRecordMap[s.id]}
                    onMark={handleMark}
                  />
                ))
              )}
            </div>
          </div>
        )}

        {/* ── SEJARAH VIEW ── */}
        {view === VIEWS.SEJARAH && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sejarah Kedatangan</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  {historyRecords.length} rekod {historyDate ? `pada ${historyDate}` : 'keseluruhan'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="date"
                  value={historyDate}
                  onChange={e => setHistoryDate(e.target.value)}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
                {historyDate && (
                  <button
                    onClick={() => setHistoryDate('')}
                    className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >Semua</button>
                )}
              </div>
            </div>
            <AttendanceTable
              records={historyRecords}
              students={students}
              onEdit={(rec) => {
                const s = students.find(st => st.id === rec.studentId);
                if (s) setMarkingStudent({ student: s, existing: rec });
              }}
            />
          </div>
        )}

        {/* ── LAPORAN VIEW ── */}
        {view === VIEWS.LAPORAN && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Laporan Kehadiran</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Analisis kehadiran pelajar</p>
              </div>
              <select
                value={reportStudent}
                onChange={e => setReportStudent(e.target.value)}
                className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >
                <option value="Semua">Semua Pelajar</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.nama}</option>)}
              </select>
            </div>

            <AttendanceStats stats={reportStats} />

            {/* Per-student breakdown table */}
            {reportStudent === 'Semua' && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Pecahan Mengikut Pelajar</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700">
                        <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Pelajar</th>
                        <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Hadir</th>
                        <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Lewat</th>
                        <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">MC</th>
                        <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tidak Hadir</th>
                        <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">% Hadir</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
                      {perStudentStats.map(({ student: s, stats }, idx) => {
                        const pct = parseFloat(stats.hadirPct);
                        const pctColor = pct >= 80 ? 'text-green-600 dark:text-green-400' : pct >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400';
                        return (
                          <tr key={s.id} className="hover:bg-blue-50/40 dark:hover:bg-blue-900/10 transition-colors">
                            <td className="px-6 py-3">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white font-semibold text-xs flex-shrink-0`}>
                                  {getInitials(s.nama)}
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{s.nama}</p>
                                  <p className="text-xs text-gray-400 font-mono">{s.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className="text-sm font-semibold text-green-600 dark:text-green-400">{stats.hadir}</span>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">{stats.lewat}</span>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">{stats.mc}</span>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className="text-sm font-semibold text-red-600 dark:text-red-400">{stats.tidakHadir}</span>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <div className="flex flex-col items-center gap-1">
                                <span className={`text-sm font-bold ${pctColor}`}>{stats.hadirPct}%</span>
                                <div className="w-16 bg-gray-100 dark:bg-gray-700 rounded-full h-1.5">
                                  <div
                                    className={`h-1.5 rounded-full ${pct >= 80 ? 'bg-green-500' : pct >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                                    style={{ width: `${Math.min(pct, 100)}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Mark Attendance Modal */}
      {markingStudent && (
        <MarkAttendanceModal
          student={markingStudent.student}
          existing={markingStudent.existing}
          onSave={handleSaveMark}
          onClose={() => setMarkingStudent(null)}
        />
      )}
    </div>
  );
}
