// frontend/src/pages/TugasPage.tsx
import { useState } from 'react'
import TaskManagement from '../components/TaskManagement'
import { Task } from '../types'

// Data awal dummy — nanti bisa diganti fetch dari API
const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Gaji Guru',
    completed: false,
    priority: 'High',
    category: 'SDM',
    dueDate: '2025-11-27',
    date: '2025-11-27',
  },
  {
    id: '2',
    title: 'Administrasi Sekolah',
    completed: false,
    priority: 'Medium',
    category: 'Administrasi',
    dueDate: '2025-11-30',
    date: '2025-11-30',
  },
  {
    id: '3',
    title: 'Sarana Prasarana',
    completed: false,
    priority: 'Medium',
    category: 'Sarpras',
    dueDate: '2025-11-30',
    date: '2025-11-30',
  },
  {
    id: '4',
    title: 'Kegiatan Siswa',
    completed: false,
    priority: 'Low',
    category: 'Administrasi',
    dueDate: '2025-12-15',
    date: '2025-12-15',
  },
  {
    id: '5',
    title: 'Pemeliharaan Gedung',
    completed: false,
    priority: 'High',
    category: 'Sarpras',
    dueDate: '2025-12-20',
    date: '2025-12-20',
  },
]

interface Props {
  onIsiPengeluaran?: () => void
}

export default function TugasPage({ onIsiPengeluaran }: Props) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS)

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const handleAddTask = (taskData: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...taskData,
      id: String(Date.now()),
      completed: false,
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <TaskManagement
      tasks={tasks}
      onToggleTask={handleToggleTask}
      onAddTask={handleAddTask}
      onDeleteTask={handleDeleteTask}
    />
  )
}