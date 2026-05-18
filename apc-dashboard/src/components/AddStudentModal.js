import React, { useState } from 'react';
import { programs } from '../data/students';

const EMPTY_FORM = {
  nama: '',
  ic: '',
  program: 'Sijil Teknologi Maklumat',
  semester: 1,
  status: 'Aktif',
  gpa: '',
  email: '',
  telefon: '',
  alamat: '',
};

function generateId(count) {
  const year = new Date().getFullYear();
  const num = String(count + 1).padStart(3, '0');
  return `APC-${year}-${num}`;
}

export default function AddStudentModal({ onClose, onAdd, existingCount }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.nama.trim()) e.nama = 'Nama diperlukan';
    if (!form.ic.trim()) e.ic = 'Nombor IC diperlukan';
    else if (!/^\d{6}-\d{2}-\d{4}$/.test(form.ic)) e.ic = 'Format: 000000-00-0000';
    if (!form.email.trim()) e.email = 'E-mel diperlukan';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'E-mel tidak sah';
    if (!form.gpa) e.gpa = 'GPA diperlukan';
    else if (isNaN(form.gpa) || +form.gpa < 0 || +form.gpa > 4) e.gpa = 'GPA antara 0.00 - 4.00';
    return e;
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const newStudent = {
      ...form,
      id: generateId(existingCount),
      gpa: parseFloat(form.gpa),
      semester: parseInt(form.semester),
      tarikh_daftar: new Date().toISOString().split('T')[0],
      gambar: null,
    };
    onAdd(newStudent);
  };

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
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Tambah Pelajar Baru</h2>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">Isi maklumat pelajar di bawah</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-500 dark:text-gray-400 flex items-center justify-center text-lg leading-none transition-colors"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Nama */}
          <FormField label="Nama Penuh *" error={errors.nama}>
            <input
              type="text"
              placeholder="cth: Ahmad Faris bin Abdullah"
              value={form.nama}
              onChange={e => handleChange('nama', e.target.value)}
              className={inputClass(errors.nama)}
            />
          </FormField>

          {/* IC */}
          <FormField label="Nombor IC *" error={errors.ic}>
            <input
              type="text"
              placeholder="000000-00-0000"
              value={form.ic}
              onChange={e => handleChange('ic', e.target.value)}
              className={inputClass(errors.ic)}
              maxLength={14}
            />
          </FormField>

          {/* Program */}
          <FormField label="Program">
            <select
              value={form.program}
              onChange={e => handleChange('program', e.target.value)}
              className={inputClass()}
            >
              {programs.filter(p => p !== 'Semua Program').map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </FormField>

          {/* Semester & Status */}
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Semester">
              <select
                value={form.semester}
                onChange={e => handleChange('semester', e.target.value)}
                className={inputClass()}
              >
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <option key={n} value={n}>Semester {n}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Status">
              <select
                value={form.status}
                onChange={e => handleChange('status', e.target.value)}
                className={inputClass()}
              >
                {['Aktif', 'Cuti', 'Tamat'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </FormField>
          </div>

          {/* GPA */}
          <FormField label="GPA *" error={errors.gpa}>
            <input
              type="number"
              step="0.01"
              min="0"
              max="4"
              placeholder="cth: 3.75"
              value={form.gpa}
              onChange={e => handleChange('gpa', e.target.value)}
              className={inputClass(errors.gpa)}
            />
          </FormField>

          {/* Email */}
          <FormField label="E-mel *" error={errors.email}>
            <input
              type="email"
              placeholder="nama@apc.edu.my"
              value={form.email}
              onChange={e => handleChange('email', e.target.value)}
              className={inputClass(errors.email)}
            />
          </FormField>

          {/* Telefon */}
          <FormField label="Nombor Telefon">
            <input
              type="text"
              placeholder="cth: 012-3456789"
              value={form.telefon}
              onChange={e => handleChange('telefon', e.target.value)}
              className={inputClass()}
            />
          </FormField>

          {/* Alamat */}
          <FormField label="Alamat">
            <textarea
              placeholder="Alamat penuh..."
              value={form.alamat}
              onChange={e => handleChange('alamat', e.target.value)}
              rows={2}
              className={inputClass() + ' resize-none'}
            />
          </FormField>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
            >
              Simpan Pelajar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

function inputClass(error) {
  return `w-full px-3 py-2.5 border rounded-lg text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition ${
    error
      ? 'border-red-300 focus:ring-red-400'
      : 'border-gray-200 dark:border-gray-600 focus:ring-blue-500 focus:border-transparent'
  }`;
}
