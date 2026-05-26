// frontend/src/pages/AkunPage.tsx
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import AdminProfile from '../components/AdminProfile'

export default function AkunPage() {
  const { user, logout } = useAuth()

  // State untuk nama — agar bisa di-update dari AdminProfile
  const [userName, setUserName] = useState(user?.name ?? 'Admin')

  // Dummy data — nanti bisa diganti dengan data asli dari context/API
  const taskCount = 12
  const transactionCount = 47

  return (
    <div className="space-y-6">

      {/* Komponen AdminProfile interaktif */}
      <AdminProfile
        userName={userName}
        onUpdateName={setUserName}
        taskCount={taskCount}
        transactionCount={transactionCount}
      />

      {/* Tombol Keluar — tetap dipertahankan dari AkunPage lama */}
      <div className="flex justify-end">
        <button
          onClick={logout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors shadow-md shadow-red-200"
        >
          Keluar
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>

    </div>
  )
}