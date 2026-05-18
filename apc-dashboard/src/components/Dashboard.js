import React, { useState, useMemo } from 'react';
import { students, programs } from '../data/students';
import StudentTable from './StudentTable';
import StudentModal from './StudentModal';
import AddStudentModal from './AddStudentModal';
import StatsCard from './StatsCard';

export default function Dashboard() {
  const [search, setSearch] = useState('');
  const [filterProgram, setFilterProgram] = useState('Semua Program');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [studentList, setStudentList] = useState(students);
  const [darkMode, setDarkMode] = useState(false);

  const stats = useMemo(() => {
    const aktif = studentList.filter(s => s.status === 'Aktif').length;
    const cuti = studentList.filter(s => s.status === 'Cuti').length;
    const tamat = studentList.filter(s => s.status === 'Tamat').length;
    const avgGpa = studentList.length
      ? (studentList.reduce((sum, s) => sum + s.gpa, 0) / studentList.length).toFixed(2)
      : '0.00';
    return { total: studentList.length, aktif, cuti, tamat, avgGpa };
  }, [studentList]);

  const filtered = useMemo(() => {
    return studentList.filter(s => {
      const q = search.toLowerCase();
      const matchSearch =
        s.nama.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.ic.toLowerCase().includes(q);
      const matchProgram = filterProgram === 'Semua Program' || s.program === filterProgram;
      const matchStatus = filterStatus === 'Semua' || s.status === filterStatus;
      return matchSearch && matchProgram && matchStatus;
    });
  }, [studentList, search, filterProgram, filterStatus]);

  const handleAddStudent = (newStudent) => {
    setStudentList(prev => [...prev, newStudent]);
    setShowAddModal(false);
  };

  const handleDeleteStudent = (id) => {
    setStudentList(prev => prev.filter(s => s.id !== id));
    setSelectedStudent(null);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:bg-gray-900 transition-colors duration-300">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Logo */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">APC</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
                  Sistem Pengurusan Pelajar
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Agensi Pekerjaan Cemerlang</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Dark mode toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title="Toggle Dark Mode"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-2 rounded-lg font-medium text-sm shadow-md hover:shadow-lg transition-all duration-200"
              >
                <span className="text-lg leading-none">+</span>
                Tambah Pelajar
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <StatsCard
              label="Jumlah Pelajar"
              value={stats.total}
              color="blue"
              icon="👥"
            />
            <StatsCard
              label="Pelajar Aktif"
              value={stats.aktif}
              color="green"
              icon="✅"
            />
            <StatsCard
              label="Cuti / Tamat"
              value={stats.cuti + stats.tamat}
              color="amber"
              icon="📋"
            />
            <StatsCard
              label="Purata GPA"
              value={stats.avgGpa}
              color="purple"
              icon="🎓"
            />
          </div>

          {/* Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 mb-6">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search */}
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                <input
                  type="text"
                  placeholder="Cari nama, ID, atau nombor IC..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              {/* Program filter */}
              <select
                value={filterProgram}
                onChange={e => setFilterProgram(e.target.value)}
                className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >
                {programs.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              {/* Status filter */}
              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
                className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >
                {['Semua', 'Aktif', 'Cuti', 'Tamat'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
              Menunjukkan <span className="font-semibold text-blue-600">{filtered.length}</span> daripada {studentList.length} pelajar
            </p>
          </div>

          {/* Table */}
          <StudentTable
            students={filtered}
            onSelect={setSelectedStudent}
          />
        </main>

        {/* Student Detail Modal */}
        {selectedStudent && (
          <StudentModal
            student={selectedStudent}
            onClose={() => setSelectedStudent(null)}
            onDelete={handleDeleteStudent}
          />
        )}

        {/* Add Student Modal */}
        {showAddModal && (
          <AddStudentModal
            onClose={() => setShowAddModal(false)}
            onAdd={handleAddStudent}
            existingCount={studentList.length}
          />
        )}
      </div>
    </div>
  );
}
