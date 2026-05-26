/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Calendar, Coins, ArrowUpRight, ArrowDownLeft, FileText, Folder } from 'lucide-react';
import { Transaction } from '../types';
import { title } from 'motion/react-m';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (transaction: Omit<Transaction, 'id'>) => void;
  categories: string[];
}

export default function AddTransactionModal({ isOpen, onClose, onAdd, categories }: AddTransactionModalProps) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'pemasukan' | 'pengeluaran'>('pengeluaran');
  const [category, setCategory] = useState(categories[0] || 'Lain-lain');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      return;
    }

    onAdd({
      description: title.trim(),
      category,
      date,
      type,
      amount: Number(amount),
    });

    // Reset Form
    setTitle('');
    setAmount('');
    setType('pengeluaran');
    setCategory(categories[0] || 'Lain-lain');
    setDate(new Date().toISOString().split('T')[0]);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-100/80 overflow-hidden z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-50 text-brand-blue rounded-lg">
                  <Coins className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Tambah Transaksi Keuangan</h3>
                  <p className="text-[10px] text-slate-400">Masukkan dana masuk atau dana keluar sekolah</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-slate-200/50 text-slate-400 hover:text-slate-600 rounded-full transition-all duration-150"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Type Switcher */}
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                  Tipe Transaksi
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setType('pemasukan')}
                    className={`flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-semibold cursor-pointer transition-all duration-200 ${
                      type === 'pemasukan'
                        ? 'bg-white text-emerald-600 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <ArrowDownLeft className="w-4 h-4" />
                    Dana Masuk / Pemasukan
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('pengeluaran')}
                    className={`flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-semibold cursor-pointer transition-all duration-200 ${
                      type === 'pengeluaran'
                        ? 'bg-white text-rose-600 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                    Dana Keluar / Pengeluaran
                  </button>
                </div>
              </div>

              {/* Title & Amount Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-title-input" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    Nama Transaksi
                  </label>
                  <input
                    id="modal-title-input"
                    type="text"
                    required
                    maxLength={50}
                    placeholder="Contoh: BOS Triwulan I, Sarpras"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                  />
                </div>

                <div>
                  <label htmlFor="modal-amount-input" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                    <span>Rp</span>
                    Jumlah (Rupiah)
                  </label>
                  <input
                    id="modal-amount-input"
                    type="number"
                    required
                    min="1"
                    placeholder="Contoh: 1500000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100 transition-all font-mono font-bold"
                  />
                </div>
              </div>

              {/* Category & Date Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-category-select" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                    <Folder className="w-3.5 h-3.5 text-slate-400" />
                    Kategori Alokasi
                  </label>
                  <select
                    id="modal-category-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-date-input" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Tanggal
                  </label>
                  <input
                    id="modal-date-input"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium text-xs rounded-xl cursor-pointer transition-all duration-150"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2.5 bg-brand-blue hover:bg-brand-dark-blue text-white font-bold text-xs rounded-xl cursor-pointer shadow-md shadow-blue-500/10 transition-all duration-150"
                >
                  <Plus className="w-4 h-4" />
                  Simpan Transaksi
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
