// frontend/src/pages/LaporanPage.tsx
import { useState, useEffect } from 'react'
import api from '../lib/axios'
import LaporanDetail from '../components/LaporanDetail'
import { Transaction } from '../types'

// Warna per kategori (bisa ditambah sesuai kategori di database)
const categoryColors: { [key: string]: string } = {
  'Gaji Guru':          '#7C3AED',
  'Sarpras':            '#F87171',
  'Kegiatan Siswa':     '#60A5FA',
  'Pemeliharaan Gedung':'#FBBF24',
  'Administrasi Sekolah':'#34D399',
  'Lain-lain':          '#A3E635',
  'BOS (Bantuan Operasional Sekolah)': '#3B82F6',
  'Sumbangan Komite':   '#EF4444',
}

export default function LaporanPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/sumber-dana'),
      api.get('/pengeluaran'),
    ]).then(([resMasuk, resKeluar]) => {

      // Map data masuk → Transaction
      const masuk: Transaction[] = resMasuk.data.map((item: any) => ({
        id:          item.id,
        description: item.kategori,
        amount:      Number(item.nominal),
        date:        item.created_at.slice(0, 10),
        type:        'pemasukan' as const,
        category:    item.kategori,
      }))

      // Map data keluar → Transaction
      const keluar: Transaction[] = resKeluar.data.map((item: any) => ({
        id:          item.id + 10000,
        description: item.kategori,
        amount:      Number(item.nominal),
        date:        item.created_at.slice(0, 10),
        type:        'pengeluaran' as const,
        category:    item.kategori,
      }))

      setTransactions([...masuk, ...keluar])
    }).finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-40">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <LaporanDetail
      transactions={transactions}
      categoryColors={categoryColors}
    />
  )
}