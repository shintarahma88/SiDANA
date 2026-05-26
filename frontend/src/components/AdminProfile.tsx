/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Shield, School, Mail, Phone, Calendar, CheckSquare, Coins, ListTodo, Sliders, Check, Bell } from 'lucide-react';

interface AdminProfileProps {
  userName: string;
  onUpdateName: (name: string) => void;
  taskCount: number;
  transactionCount: number;
}

export default function AdminProfile({ userName, onUpdateName, taskCount, transactionCount }: AdminProfileProps) {
  const [editingName, setEditingName] = useState(userName);
  const [isEditing, setIsEditing] = useState(false);
  const [phone, setPhone] = useState('+62 812-3456-7890');
  const [email, setEmail] = useState('aldi.taher@smana1.sch.id');
  const [school, setSchool] = useState('SMA Negeri SiDANARaya');
  
  // Settings state
  const [notifyTransactions, setNotifyTransactions] = useState(true);
  const [notifyTasks, setNotifyTasks] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmitProfile = (e: FormEvent) => {
    e.preventDefault();
    if (!editingName.trim()) return;

    onUpdateName(editingName.trim());
    setIsEditing(false);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert Banner */}
      <AnimatePresence>
        {isSaved && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-xl border border-slate-705"
          >
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Profil sukses diperbarui!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300">
          {/* Avatar and Badge */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-rose-500 text-white flex items-center justify-center text-3xl font-extrabold shadow-lg shadow-rose-500/10 uppercase select-none">
              {userName.trim()[0] || 'A'}
            </div>
            <div className="absolute bottom-0 right-0 p-1.5 bg-emerald-500 text-white rounded-full border-4 border-white shadow-md">
              <Shield className="w-4 h-4" />
            </div>
          </div>

          <h3 className="text-base font-extrabold text-slate-800 mt-4">{userName}</h3>
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Bendahara Sekolah</span>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#3B82F6] rounded-full text-[10px] font-bold mt-2.5 border border-blue-100">
            <School className="w-3.5 h-3.5" /> {school}
          </div>

          <p className="text-xs text-slate-450 mt-4 border-t border-slate-100 pt-4 w-full text-slate-500 leading-relaxed">
            Berwenang mengelola dana BOS, menyusun RKAS, serta memvalidasi nota pengeluaran operasional sekolah.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3 w-full mt-6 border-t border-slate-100 pt-6">
            <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-200/50 hover:bg-slate-50 transition-colors">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Verifikasi</span>
              <span className="text-lg font-bold font-mono text-slate-700 mt-1 block">{taskCount}</span>
              <span className="text-[9px] text-slate-400 font-medium">Tugas Selesai</span>
            </div>
            <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-200/50 hover:bg-slate-50 transition-colors">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Transaksi</span>
              <span className="text-lg font-bold font-mono text-slate-700 mt-1 block">{transactionCount}</span>
              <span className="text-[9px] text-slate-400 font-medium">Telah Dicatat</span>
            </div>
          </div>
        </div>

        {/* Edit and Details Form */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 lg:col-span-2 space-y-6 shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300">
          <div>
            <h2 className="text-base font-extrabold text-slate-800">Detail Informasi Akun</h2>
            <p className="text-xs text-slate-500 font-medium">Kelola informasi data diri, instansi sekolah, dan pengaksesan dashboard.</p>
          </div>

          <form onSubmit={handleSubmitProfile} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1">
                <label htmlFor="user-name" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  Nama Lengkap Admin
                </label>
                {isEditing ? (
                  <input
                    id="user-name"
                    type="text"
                    required
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-50/50 focus:border-[#3B82F6]"
                  />
                ) : (
                  <div className="w-full px-3 py-2.5 bg-slate-50/55 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 flex justify-between items-center">
                    <span>{userName}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingName(userName);
                        setIsEditing(true);
                       }}
                      className="text-[10px] font-bold text-[#3B82F6] hover:text-[#2563EB] cursor-pointer"
                    >
                      Ubah
                    </button>
                  </div>
                )}
              </div>

              {/* Institution */}
              <div className="space-y-1">
                <label htmlFor="user-school" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <School className="w-3.5 h-3.5 text-slate-400" />
                  Instansi Sekolah
                </label>
                <input
                  id="user-school"
                  type="text"
                  required
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-50/50 focus:border-[#3B82F6]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Email */}
              <div className="space-y-1">
                <label htmlFor="user-email" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  Alamat Surat Elektronik (Email)
                </label>
                <input
                  id="user-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-50/50 focus:border-[#3B82F6]"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label htmlFor="user-phone" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  Nomor Telepon Seluler
                </label>
                <input
                  id="user-phone"
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-50/50 focus:border-[#3B82F6]"
                />
              </div>
            </div>

            {/* Additional Parameters / Settings Option */}
            <div className="border-t border-slate-100 pt-5 space-y-4">
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <Sliders className="w-4 h-4 text-slate-400" /> Preferensi & Keamanan Dashboard
              </h3>

              <div className="space-y-3">
                {/* Notify transaction */}
                <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200/50 hover:bg-slate-50 transition-colors">
                  <div className="flex gap-2">
                    <Bell className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-slate-700 block mb-0.5">Notifikasi Transaksi Baru</span>
                      <span className="text-[10px] text-slate-450 block text-slate-400">Aktifkan peringatan sistem bila ada dana keluar melebihi batas reguler.</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotifyTransactions(!notifyTransactions)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                      notifyTransactions ? 'bg-[#3B82F6]' : 'bg-slate-200'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ${
                        notifyTransactions ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Notify task status */}
                <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200/50 hover:bg-slate-50 transition-colors">
                  <div className="flex gap-2">
                    <CheckSquare className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-slate-700 block mb-0.5">Notifikasi Tenggat Tugas</span>
                      <span className="text-[10px] text-slate-450 block text-slate-400">Dapatkan peringatan harian terkait tugas dan tenggat RKAS sekolah.</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotifyTasks(!notifyTasks)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                        notifyTasks ? 'bg-[#3B82F6]' : 'bg-slate-200'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ${
                        notifyTasks ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
  type="submit"
  className="flex items-center gap-1.5 px-5 py-2.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-xs font-extrabold cursor-pointer shadow-md shadow-blue-500/10 transition-colors"
>
  Simpan Perubahan
</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
