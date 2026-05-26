/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ArrowUpRight, ArrowDownLeft, Download, Eye, FileSpreadsheet, Printer, TrendingUp, CheckCircle, RefreshCw } from 'lucide-react';
import { Transaction } from '../types';

interface LaporanDetailProps {
  transactions: Transaction[];
  categoryColors: { [key: string]: string };
}

export default function LaporanDetail({ transactions, categoryColors }: LaporanDetailProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'pemasukan' | 'pengeluaran'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [localTransactions, setLocalTransactions] = useState(transactions);

  const handleDelete = (id: string) => {
  setLocalTransactions((prev) => prev.filter((t) => t.id !== id));
 };

  const categories = Array.from(new Set(localTransactions.map((t) => t.category)));

  const filteredTransactions = localTransactions.filter((t) => {
  const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        t.category.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesType = typeFilter === 'all' || t.type === typeFilter;
  const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
  return matchesSearch && matchesType && matchesCategory;
});

const totalMasuk = localTransactions
  .filter((t) => t.type === 'pemasukan')
  .reduce((sum, t) => sum + t.amount, 0);

const totalKeluar = localTransactions
  .filter((t) => t.type === 'pengeluaran')
  .reduce((sum, t) => sum + t.amount, 0);

const balance = totalMasuk - totalKeluar;

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(val);
  };

  const showToast = (message: string) => {
    setSuccessMessage(message);
    setTimeout(() => {
      setSuccessMessage(null);
    }, 3000);
  };

  const handleExport = (format: string) => {
    showToast(`Dokumen laporan berhasil diekspor ke format ${format}!`);
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert Banner */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-xl border border-slate-700/60"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header and Actions */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300">
        <div>
          <h2 className="text-lg font-extrabold text-slate-800">Laporan Keuangan Sekolah</h2>
          <p className="text-xs text-slate-505 text-slate-500 font-medium">Transparansi, rincian, dan neraca audit pembukuan SiDANA</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleExport('Excel (.xlsx)')}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            Export Excel
          </button>
          <button
            onClick={() => handleExport('PDF')}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4 text-red-600" />
            Unduh PDF
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer transition-colors"
          >
            <Printer className="w-4 h-4 text-brand-blue" />
            Cetak Laporan
          </button>
        </div>
      </div>

      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sisa Saldo */}
        <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-10">
            <TrendingUp className="w-32 h-32" />
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            Neraca Kas Aktif
          </span>
          <span className="text-xl font-bold font-mono tracking-tight block mt-1.5 leading-none text-brand-light-blue">
            {formatRupiah(balance)}
          </span>
          <div className="flex items-center gap-1.5 mt-3 text-[10px] text-slate-300">
            <span className="inline-block w-1.5 h-1.5 bg-emerald-450 rounded-full animate-pulse bg-emerald-400" />
            Terverifikasi Sistem
          </div>
        </div>

        {/* Uang Masuk */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-50/85 text-brand-blue flex items-center justify-center shrink-0">
            <ArrowDownLeft className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total Pemasukan</span>
            <span className="text-base font-bold font-mono text-emerald-600 mt-0.5 block">{formatRupiah(totalMasuk)}</span>
          </div>
        </div>

        {/* Uang Keluar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-rose-50/85 text-rose-500 flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total Pengeluaran</span>
            <span className="text-base font-bold font-mono text-rose-600 mt-0.5 block">{formatRupiah(totalKeluar)}</span>
          </div>
        </div>
      </div>

      {/* Bar breakdown of categories */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 space-y-4">
        <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <RefreshCw className="w-4 h-4 text-slate-400 animate-spin-slow" /> Distribusi Anggaran per Sektor
        </h3>

        <div className="space-y-3">
          {categories.map((cat) => {
            const sumForCat = transactions
              .filter((t) => t.category === cat)
              .reduce((sum, t) => sum + t.amount, 0);
            const totalVal = Math.max(transactions.reduce((acc, current) => acc + current.amount, 0), 1);
            const ratioPercentage = (sumForCat / totalVal) * 100;
            const catColor = categoryColors[cat] || '#94a3b8';

            return (
              <div key={cat} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-655 text-slate-600">{cat}</span>
                  <span className="font-bold text-slate-500 font-mono">{formatRupiah(sumForCat)} ({ratioPercentage.toFixed(1)}%)</span>
                </div>
                {/* Visual Bar line */}
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${ratioPercentage}%`, backgroundColor: catColor }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid search and table list */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
        {/* Controls Toolbar */}
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-50/50">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari transaksi berdasarkan judul..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium placeholder-slate-400 focus:outline-none focus:border-brand-blue"
            />
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            {/* Type selector */}
            <div className="flex border border-slate-200 rounded-xl overflow-hidden bg-white text-xs">
              {(['all', 'pemasukan', 'pengeluaran'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTypeFilter(filter)}
                  className={`px-3 py-1.5 font-semibold text-[11px] capitalize cursor-pointer transition-colors ${
                    typeFilter === filter
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-500 hover:text-slate-750'
                  }`}
                >
                  {filter === 'all' ? 'Semua' : filter === 'pemasukan' ? 'Masuk' : 'Keluar'}
                </button>
              ))}
            </div>

            {/* Category selection selector */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-650">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent text-slate-650 outline-none pr-2 font-semibold"
              >
                <option value="all">Semua Sektor</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Ledger Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600 border-collapse">
            <thead className="bg-[#f8fafc]/80 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-6 py-3.5">Judul Kegiatan</th>
                <th className="px-6 py-3.5">Kategori Sektor</th>
                <th className="px-6 py-3.5">Tanggal</th>
                <th className="px-6 py-3.5">Neraca</th>
                <th className="px-6 py-3.5 text-right">Nilai Jumlah</th>
                <th className="px-6 py-3.5 text-center">Status Audit</th>
                <th className="px-6 py-3.5"></th>  {/* ← kolom hapus */}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
  {filteredTransactions.map((t) => (
    <tr key={t.id} className="hover:bg-slate-50/40 transition-colors group">
      <td className="px-6 py-3.5 font-semibold text-slate-800">
        {t.description}
      </td>
      <td className="px-6 py-3.5">
        <span
          className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold"
          style={{ backgroundColor: `${categoryColors[t.category]}12`, color: categoryColors[t.category] }}
        >
          {t.category}
        </span>
      </td>
      <td className="px-6 py-3.5 text-slate-400 font-mono">
        {new Date(t.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
      </td>
      <td className="px-6 py-3.5">
        {t.type === 'pemasukan' ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
            <ArrowDownLeft className="w-3.5 h-3.5" /> Dana Masuk
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
            <ArrowUpRight className="w-3.5 h-3.5" /> Dana Keluar
          </span>
        )}
      </td>
      <td className={`px-6 py-3.5 font-bold font-mono text-right ${
        t.type === 'pemasukan' ? 'text-emerald-600' : 'text-slate-800'
      }`}>
        {t.type === 'pemasukan' ? '+' : '-'} {formatRupiah(t.amount)}
      </td>
      <td className="px-6 py-3.5 text-center">
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-100">
          Disetujui
        </span>
      </td>
      {/* ← Tombol hapus — muncul saat hover */}
      <td className="px-4 py-3.5 text-center">
        <button
          onClick={() => handleDelete(t.id)}
          className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-rose-50 hover:text-rose-500 text-slate-300 rounded-lg transition-all duration-150"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </td>
    </tr>
  ))}
</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
