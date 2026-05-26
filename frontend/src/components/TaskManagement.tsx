/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, Clock, AlertTriangle, Play, HelpCircle, Plus, Trash2, Search, Filter } from 'lucide-react';
import { Task } from '../types';

interface TaskManagementProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onAddTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  onDeleteTask: (id: string) => void;
}

export default function TaskManagement({ tasks, onToggleTask, onAddTask, onDeleteTask }: TaskManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'High' | 'Medium' | 'Low'>('all');

  // Add Task form state
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [newCategory, setNewCategory] = useState('Anggaran');
  const [newDueDate, setNewDueDate] = useState('');

  const [isAddingTask, setIsAddingTask] = useState(false);

  const handleSubmitTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddTask({
      title: newTitle.trim(),
      priority: newPriority,
      category: newCategory,
      dueDate: newDueDate || new Date().toISOString().split('T')[0],
      date: newDueDate || new Date().toISOString().split('T')[0],
    });

    setNewTitle('');
    setNewPriority('Medium');
    setNewCategory('Anggaran');
    setNewDueDate('');
    setIsAddingTask(false);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
                          (statusFilter === 'completed' && task.completed) ||
                          (statusFilter === 'pending' && !task.completed);
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getPriorityBadge = (prio: 'High' | 'Medium' | 'Low') => {
    switch (prio) {
      case 'High':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-100">
            <AlertTriangle className="w-3 h-3" /> Urgent
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-100">
            <Clock className="w-3 h-3" /> Penting
          </span>
        );
      case 'Low':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-600 border border-blue-100">
            <Play className="w-3 h-3 text-blue-400" /> Normal
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-50 text-slate-650">
            <HelpCircle className="w-3 h-3" /> Biasa
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and stats */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300">
        <div>
          <h2 className="text-lg font-extrabold text-slate-800">Daftar Tugas & Verifikasi</h2>
          <p className="text-xs text-slate-550 text-slate-500 font-medium">Kelola persetujuan anggaran, laporan BOS, dan audit administrasi</p>
        </div>
        <button
          onClick={() => setIsAddingTask(!isAddingTask)}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#3B82F6]
          [#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/10 cursor-pointer transition-all duration-150 hover:scale-101"
        >
          <Plus className="w-4 h-4" />
          Tugas Baru
        </button>
      </div>

      {/* Add Task Box with Framer Motion */}
      <AnimatePresence>
        {isAddingTask && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.98 }}
            animate={{ opacity: 1, height: 'auto', scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.98 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleSubmitTask} className="bg-slate-50 border border-slate-200/60 p-5 rounded-2xl space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="tas-title" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                    Nama Tugas
                  </label>
                  <input
                    id="task-title"
                    type="text"
                    required
                    placeholder="Contoh: Kirim Laporan SPJ Dana BOS"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="task-due" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                    Batas Waktu (Due Date)
                  </label>
                  <input
                    id="task-due"
                    type="date"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="task-category" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                    Kategori Layanan
                  </label>
                  <select
                    id="task-category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:border-[#3B82F6]"
                  >
                    <option value="Anggaran">Anggaran & Rencana Kegiatan (RKAS)</option>
                    <option value="Sarpras">Sarana Prasarana & Logistik</option>
                    <option value="SDM">Kepegawaian & Guru</option>
                    <option value="Laporan">Pelaporan & Perpajakan</option>
                    <option value="Administrasi">Urusan Sekolah Umum</option>
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {(['High', 'Medium', 'Low'] as const).map((prio) => (
                    <button
                      key={prio}
                      type="button"
                      onClick={() => setNewPriority(prio)}
                      className={`py-2 px-1 text-center rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer border transition-all duration-200 ${
                        newPriority === prio
                          ? prio === 'High'
                            ? 'bg-rose-550/10 text-rose-700 border-rose-200 bg-rose-50'
                            : prio === 'Medium'
                            ? 'bg-amber-550/10 text-amber-700 border-amber-200 bg-amber-50'
                            : 'bg-blue-550/10 text-blue-700 border-blue-200 bg-blue-50'
                          : 'bg-white border-slate-200 text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {prio === 'High' ? 'Urgent' : prio === 'Medium' ? 'Penting' : 'Normal'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingTask(false)}
                  className="px-3.5 py-1.5 text-xs font-bold text-slate-650 hover:bg-slate-200/60 rounded-lg transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Tambahkan ke Daftar
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters and Search toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari tugas berdasarkan nama..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-50/50 focus:border-[#3B82F6] transition-all"
          />
        </div>

        {/* Filter Toolbar */}
        <div className="flex gap-2.5 items-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden lg:block">Filter:</span>
          {/* Status Select Filter */}
          <div className="flex border border-slate-250/60 rounded-xl overflow-hidden text-xs bg-slate-50">
            {(['all', 'pending', 'completed'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setStatusFilter(filter)}
                className={`px-3 py-1.5 font-bold text-[11px] capitalize cursor-pointer transition-all duration-155 ${
                  statusFilter === filter
                    ? 'bg-blue-50 text-[#3B82F6] font-extrabold shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {filter === 'all' ? 'Semua' : filter === 'pending' ? 'Belum Selesai' : 'Selesai'}
              </button>
            ))}
          </div>

          {/* Priority Select Filter */}
          <div className="flex border border-slate-255/60 rounded-xl overflow-hidden text-xs bg-slate-50">
            {(['all', 'High', 'Medium', 'Low'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setPriorityFilter(filter)}
                className={`px-3 py-1.5 font-bold text-[11px] capitalize cursor-pointer transition-all duration-155 ${
                  priorityFilter === filter
                    ? 'bg-blue-50 text-[#3B82F6] font-extrabold shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {filter === 'all' ? 'Prio' : filter === 'High' ? 'Urgent' : filter === 'Medium' ? 'Penting' : 'Normal'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Task List container */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-sm hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300">
        {filteredTasks.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-slate-450 font-medium text-xs">Tidak ada tugas yang sesuai filter pencarian.</p>
            <p className="text-[10px] text-slate-400">Silakan tambahkan tugas baru atau sesuaikan filter Anda.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`flex items-center justify-between gap-4 p-4 hover:bg-slate-50/50 transition-all duration-150 ${
                  task.completed ? 'bg-slate-50/20' : ''
                }`}
              >
                {/* Left checkbox & text */}
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  <button
                    onClick={() => onToggleTask(task.id)}
                    className="p-1 text-slate-400 hover:text-[#3B82F6] rounded-full hover:bg-blue-50/80 transition-all duration-155 shrink-0 cursor-pointer"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 hover:text-slate-400" />
                    )}
                  </button>

                  <div className="min-w-0">
                    <span
                      className={`text-xs font-semibold block truncate leading-tight transition-all ${
                        task.completed ? 'text-slate-400 line-through' : 'text-slate-700'
                      }`}
                    >
                      {task.title}
                    </span>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-[10px] bg-slate-100 font-semibold px-2 py-0.5 rounded-md text-slate-500">
                        {task.category}
                      </span>
                      <span className="text-[9px] text-slate-400 font-medium">
                        Due: {new Date(task.dueDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Badge & Delete button */}
                <div className="flex items-center gap-3 shrink-0">
                  {getPriorityBadge(task.priority)}

                  <button
                    onClick={() => onDeleteTask(task.id)}
                    className="p-1.5 hover:bg-rose-50 hover:text-rose-600 text-slate-400 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

