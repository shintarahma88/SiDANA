// frontend/src/pages/DashboardPage.tsx
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import TugasPage from './TugasPage'
import LaporanPage from './LaporanPage'
import AkunPage from './AkunPage'
import TambahSumberDanaPage from './TambahSumberDanaPage'
import MasukkanPengeluaranPage from './MasukkanPengeluaranPage'
import InteractivePieChart from '../components/InteractivePieChart'  // ← TAMBAH
import api from '../lib/axios'

// ← Data alokasi disesuaikan format InteractivePieChart (name, value, color)
const ALOKASI_PERSEN = [
  { name: 'Gaji',                 value: 35, color: '#7C3AED' },
  { name: 'Sarana Prasarana',     value: 20, color: '#F87171' },
  { name: 'Kegiatan Siswa',       value: 15, color: '#60A5FA' },
  { name: 'Pemeliharaan Gedung',  value: 15, color: '#FBBF24' },
  { name: 'Administrasi Sekolah', value: 10, color: '#34D399' },
  { name: 'Lain-lain',            value: 5,  color: '#A3E635' },
]

function formatRp(n: number) {
  return 'Rp ' + n.toLocaleString('id-ID')
}

type NavItem = { label: string; icon: React.ReactNode; id: string }

const navItems: NavItem[] = [
  {
    id: 'home', label: 'Home',
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
  },
  {
    id: 'tugas', label: 'Tugas',
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
  },
  {
    id: 'laporan', label: 'Laporan',
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>,
  },
  {
    id: 'akun', label: 'Akun',
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
  },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const [aktif, setAktif]                     = useState('home')
  const [sembunyikan, setSembunyikan]         = useState(false)
  const [dropdownTerbuka, setDropdownTerbuka] = useState(false)
  const [subHalaman, setSubHalaman]           = useState<string | null>(null)
  const [minimized, setMinimized] = useState(false)

  const isAdmin = user?.role === 'admin'
  const isGuru  = user?.role === 'guru'

  const [totalMasuk, setTotalMasuk]   = useState(0)
  const [totalKeluar, setTotalKeluar] = useState(0)
  const [riwayat, setRiwayat]         = useState<any[]>([])

  useEffect(() => {
    Promise.all([
      api.get('/sumber-dana'),
      api.get('/pengeluaran'),
    ]).then(([resMasuk, resKeluar]) => {
      const masuk  = resMasuk.data.reduce((s: number, i: any) => s + Number(i.nominal), 0)
      const keluar = resKeluar.data.reduce((s: number, i: any) => s + Number(i.nominal), 0)
      setTotalMasuk(masuk)
      setTotalKeluar(keluar)
      const gabung = [
        ...resMasuk.data.map((i: any) => ({ ...i, tipe: 'masuk' })),
        ...resKeluar.data.map((i: any) => ({ ...i, tipe: 'keluar' })),
      ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      setRiwayat(gabung.slice(0, 10))
    })
  }, [])

  const sisaSaldo = totalMasuk - totalKeluar

  // ← Kalkulasi alokasi berdasarkan nilai rupiah nyata dari totalMasuk
  const alokasiData = ALOKASI_PERSEN.map((item) => ({
    name:  item.name,
    value: Math.round((item.value / 100) * totalMasuk),
    color: item.color,
  }))

  return (
    <div className="flex min-h-screen bg-gray-200">

      {/* ── Sidebar ── */}
      <aside className={`${minimized ? 'w-16' : 'w-56'} bg-[#1d4ed8] border-r border-blue-800 flex flex-col py-6 px-3 shrink-0 transition-all duration-300`}>

  {/* Logo + Tombol Minimize */}
  <div className={`flex items-center ${minimized ? 'justify-center' : 'justify-between'} px-1 mb-8`}>
    {!minimized && (
      <div className="flex items-center gap-2">
        <img
          src="/logo-sidana.png"
          alt="SiDANA"
          className="h-10"
          onError={(e) => {
            const t = e.currentTarget
            t.style.display = 'none'
            const next = t.nextElementSibling as HTMLElement | null
            if (next) next.style.display = 'flex'
          }}
        />
        <div className="hidden items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-blue-700 font-black text-sm">SD</span>
          </div>
          <span className="text-white font-bold text-lg">SiDANA</span>
        </div>
      </div>
    )}
    <button
      onClick={() => setMinimized(!minimized)}
      className="p-1.5 rounded-lg text-blue-200 hover:bg-blue-700 hover:text-white transition-colors"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {minimized
          ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        }
      </svg>
    </button>
  </div>

  {/* Nav */}
  <nav className="flex-1 space-y-1">
    {navItems.map((item) => {
      if (item.id === 'tugas' && isGuru) return null
      return (
        <button
          key={item.id}
          onClick={() => { setAktif(item.id); setSubHalaman(null) }}
          title={item.label}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
            minimized ? 'justify-center' : ''
          } ${
            aktif === item.id
              ? 'bg-white text-blue-700 font-bold shadow-sm'
              : 'text-blue-200 hover:bg-blue-700 hover:text-white'
          }`}
        >
          {item.icon}
          {!minimized && item.label}
        </button>
      )
    })}

    {/* Tombol TAMBAH */}
    {isAdmin && (
      <div className="relative">
        <button
          onClick={() => setDropdownTerbuka(!dropdownTerbuka)}
          title="Tambah"
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white text-blue-700 hover:bg-blue-50 text-sm font-bold transition-colors ${
            minimized ? 'justify-center' : ''
          }`}
        >
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {!minimized && (
            <>
              TAMBAH
              <svg
                className={`w-4 h-4 ml-auto transition-transform duration-200 ${dropdownTerbuka ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </>
          )}
        </button>

        {dropdownTerbuka && !minimized && (
          <div className="mt-1 rounded-xl border border-gray-200 bg-gray-100 overflow-hidden">
            <button
              onClick={() => { setDropdownTerbuka(false); setSubHalaman('tambahSumberDana') }}
              className="w-full flex items-center gap-3 px-3 py-3 hover:bg-gray-200 transition-colors text-left"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-700">Tambah Sumber Dana</p>
                <p className="text-xs text-blue-400">Catat pemasukan baru</p>
              </div>
            </button>
            <div className="border-t border-gray-200" />
            <button
              onClick={() => { setDropdownTerbuka(false); setSubHalaman('masukkanPengeluaran') }}
              className="w-full flex items-center gap-3 px-3 py-3 hover:bg-gray-200 transition-colors text-left"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-700">Masukkan Pengeluaran</p>
                <p className="text-xs text-blue-400">Catat transaksi keluar</p>
              </div>
            </button>
          </div>
        )}

        {/* Dropdown minimized — tooltip style */}
        {dropdownTerbuka && minimized && (
          <div className="absolute left-full ml-2 top-0 rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden z-50 w-48">
            <button
              onClick={() => { setDropdownTerbuka(false); setSubHalaman('tambahSumberDana') }}
              className="w-full flex items-center gap-3 px-3 py-3 hover:bg-blue-50 transition-colors text-left"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-700">Tambah Sumber Dana</p>
                <p className="text-xs text-blue-400">Catat pemasukan baru</p>
              </div>
            </button>
            <div className="border-t border-gray-100" />
            <button
              onClick={() => { setDropdownTerbuka(false); setSubHalaman('masukkanPengeluaran') }}
              className="w-full flex items-center gap-3 px-3 py-3 hover:bg-blue-50 transition-colors text-left"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-700">Masukkan Pengeluaran</p>
                <p className="text-xs text-blue-400">Catat transaksi keluar</p>
              </div>
            </button>
          </div>
        )}
      </div>
    )}
  </nav>
</aside>

      {/* ── Konten Utama ── */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-gray-200 h-14 flex items-center justify-end px-6">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">{user?.name ?? 'Pengguna'}</span>
            <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white text-sm font-semibold">
              {(user?.name ?? 'U')[0].toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
  {subHalaman === 'tambahSumberDana' ? (
    <TambahSumberDanaPage onKembali={() => setSubHalaman(null)} />
  ) : subHalaman === 'masukkanPengeluaran' ? (
    <MasukkanPengeluaranPage onKembali={() => setSubHalaman(null)} />
  ) : aktif === 'tugas' ? (
    <TugasPage onIsiPengeluaran={() => setSubHalaman('masukkanPengeluaran')} />
  ) : aktif === 'laporan' ? (
    <LaporanPage />
  ) : aktif === 'akun' ? (
    <AkunPage />
  ) : (
    <div className="space-y-6">

      {/* Baris 1: Saldo + Pelaporan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Kartu Saldo */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 hover:shadow-md hover:border-gray-300 hover:-translate-y-0.5 transition-all duration-300">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Hello, <span className="text-gray-700">{isAdmin ? 'Admin' : 'Guru'}</span>
              </p>
              <p className="text-sm font-semibold text-gray-500 mt-0.5">Sisa Saldo</p>
            </div>
            <p className="text-xs text-gray-400 font-mono">22/10/2025 15:30:00</p>
          </div>

          {sembunyikan ? (
            <p className="text-4xl font-black text-gray-800 tracking-tight font-mono">Rp ••••••••</p>
          ) : (
            <p className="text-4xl font-black text-gray-800 tracking-tight font-mono">{formatRp(sisaSaldo)}</p>
          )}

          <div className="border-t border-gray-100 pt-4">
            <button
              onClick={() => setSembunyikan(!sembunyikan)}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {sembunyikan
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                }
              </svg>
              {sembunyikan ? 'Tampilkan' : 'Sembunyikan'}
            </button>
          </div>
        </div>

        {/* Pelaporan */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 hover:-translate-y-0.5 transition-all duration-300">
          <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest mb-1">Pelaporan</h3>
          <p className="text-xs text-gray-400 mb-5">Ringkasan total transaksi dana saat ini</p>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-3 rounded-xl bg-blue-50/60 border border-blue-100 hover:bg-blue-50 transition-colors">
              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400">Uang Masuk</p>
                <p className="font-black text-emerald-600 text-base font-mono">{formatRp(totalMasuk)}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-xl bg-red-50/60 border border-red-100 hover:bg-red-50 transition-colors">
              <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400">Uang Keluar</p>
                <p className="font-black text-red-500 text-base font-mono">{formatRp(totalKeluar)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Baris 2: Riwayat Terkini (kiri) + Alokasi Dana (kanan) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

        {/* Riwayat Terkini */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 hover:-translate-y-0.5 transition-all duration-300">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">Riwayat Terkini</h3>
              <p className="text-xs text-gray-400 mt-0.5">Daftar transaksi kas sekolah terakhir</p>
            </div>
            <button
              onClick={() => { setAktif('laporan'); setSubHalaman(null) }}
              className="flex items-center gap-1.5 text-xs font-semibold text-blue-500 hover:text-blue-700 transition-colors"
            >
              Lihat Semua Laporan
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>
          </div>

          <ul className="divide-y divide-gray-100">
            {riwayat.map((r, i) => (
              <li key={i} className="flex items-center justify-between py-3 group hover:bg-gray-50/60 px-2 rounded-xl transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    r.tipe === 'masuk' ? 'bg-blue-50 text-blue-500' : 'bg-red-50 text-red-400'
                  }`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {r.tipe === 'masuk'
                        ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      }
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{r.kategori}</p>
                    <p className="text-xs text-gray-400 font-mono">
                      {new Date(r.created_at).toLocaleDateString('id-ID', {
                        day: '2-digit', month: 'short', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <p className={`font-bold text-sm font-mono ${
                    r.tipe === 'masuk' ? 'text-emerald-600' : 'text-gray-800'
                  }`}>
                    {r.tipe === 'masuk' ? '+' : '-'} {formatRp(Number(r.nominal))}
                  </p>
                  {/* Tombol hapus — muncul saat hover */}
                  <button
                    onClick={() => setRiwayat((prev) => prev.filter((_, idx) => idx !== i))}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-50 hover:text-red-500 text-gray-300 rounded-lg transition-all duration-150"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Alokasi Dana */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 hover:-translate-y-0.5 transition-all duration-300">
          <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest mb-1">Alokasi Dana Tahun Ini</h3>
          <p className="text-xs text-gray-400 mb-5">Segmentasi pengeluaran per sektor anggaran</p>
          <InteractivePieChart data={alokasiData} />
        </div>

      </div>
    </div>
  )}
</main>
      </div>
    </div>
  )
}