import React, { useState } from 'react';

const statusStyle = {
  Aktif: 'bg-green-100 text-green-700 border border-green-200',
  Cuti: 'bg-amber-100 text-amber-700 border border-amber-200',
  Tamat: 'bg-gray-100 text-gray-600 border border-gray-200',
};

function getInitials(nama) {
  return nama
    .split(' ')
    .filter(w => !['bin', 'binti', 'a/p', 'a/l'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();
}

export default function StudentModal({ student: s, onClose, onDelete }) {
  const [showIC, setShowIC] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const maskedIC = s.ic
    ? s.ic.split('-').length === 3
      ? `${s.ic.split('-')[0]}-${s.ic.split('-')[1]}-****`
      : s.ic.slice(0, 6) + '****'
    : '-';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-t-3xl p-6 pb-16">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors text-lg leading-none"
          >
            ×
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-2xl shadow-lg border border-white/30">
              {getInitials(s.nama)}
            </div>
            <div>
              <h2 className="text-white font-bold text-xl leading-tight">{s.nama}</h2>
              <p className="text-blue-200 text-sm mt-0.5">{s.program}</p>
            </div>
          </div>
        </div>

        {/* Status badge floating */}
        <div className="px-6 -mt-6 mb-4 flex items-center gap-3">
          <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm ${statusStyle[s.status]}`}>
            {s.status === 'Aktif' ? '✅' : s.status === 'Cuti' ? '⏸️' : '🎓'} {s.status}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Semester {s.semester}</span>
          <span className="ml-auto text-sm font-bold text-purple-600 dark:text-purple-400">GPA: {s.gpa.toFixed(2)}</span>
        </div>

        {/* Info Grid */}
        <div className="px-6 pb-6 space-y-4">
          {/* ID & IC */}
          <div className="grid grid-cols-2 gap-3">
            <InfoBox label="ID Pelajar" value={s.id} mono />
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
              <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">Nombor IC</p>
              <div className="flex items-center gap-2">
                <p className="font-mono text-sm font-medium text-gray-800 dark:text-gray-200">
                  {showIC ? s.ic : maskedIC}
                </p>
                <button
                  onClick={() => setShowIC(!showIC)}
                  className="text-blue-500 hover:text-blue-700 text-xs font-medium flex-shrink-0"
                  title={showIC ? 'Sembunyikan IC' : 'Tunjukkan IC'}
                >
                  {showIC ? '🙈' : '👁️'}
                </button>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="grid grid-cols-2 gap-3">
            <InfoBox label="E-mel" value={s.email} />
            <InfoBox label="Telefon" value={s.telefon} />
          </div>

          {/* Address */}
          <InfoBox label="Alamat" value={s.alamat} />

          {/* Tarikh Daftar */}
          <InfoBox label="Tarikh Pendaftaran" value={formatDate(s.tarikh_daftar)} />

          {/* GPA Bar */}
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
            <div className="flex justify-between items-center mb-2">
              <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Pencapaian GPA</p>
              <p className="text-sm font-bold text-purple-600 dark:text-purple-400">{s.gpa.toFixed(2)} / 4.00</p>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
              <div
                className={`h-2.5 rounded-full transition-all duration-700 ${
                  s.gpa >= 3.7 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                  s.gpa >= 3.0 ? 'bg-gradient-to-r from-amber-400 to-amber-600' :
                  'bg-gradient-to-r from-red-400 to-red-600'
                }`}
                style={{ width: `${(s.gpa / 4.0) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5">
              {s.gpa >= 3.7 ? '🏆 Cemerlang' : s.gpa >= 3.0 ? '👍 Baik' : '📚 Perlu Peningkatan'}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Tutup
            </button>
            {!confirmDelete ? (
              <button
                onClick={() => setConfirmDelete(true)}
                className="flex-1 py-2.5 rounded-xl border border-red-200 text-red-500 font-medium text-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                Padam Rekod
              </button>
            ) : (
              <button
                onClick={() => onDelete(s.id)}
                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium text-sm transition-colors"
              >
                Sahkan Padam?
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBox({ label, value, mono }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
      <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-sm font-medium text-gray-800 dark:text-gray-200 ${mono ? 'font-mono text-blue-600 dark:text-blue-400' : ''}`}>
        {value || '-'}
      </p>
    </div>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return d.toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' });
}
