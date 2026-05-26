// frontend/src/pages/LoginPage.tsx
import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()

  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [ingat, setIngat]       = useState(false)
  const [error, setError]       = useState<string | null>(null)
  const [loading, setLoading]   = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'Email atau password salah.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">

      {/* ── Sisi Kiri ── */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-10 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a3fa3 0%, #2563eb 60%, #3b82f6 100%)' }}
      >
        {/* Lingkaran dekoratif */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute w-[500px] h-[500px] rounded-full border border-white/10"
            style={{ bottom: '-100px', right: '-100px' }} />
          <div className="absolute w-[350px] h-[350px] rounded-full border border-white/10"
            style={{ bottom: '-50px', right: '-50px' }} />
          <div className="absolute w-[600px] h-[600px] rounded-full border border-white/5"
            style={{ top: '-200px', left: '-200px' }} />
        </div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md">
            <span className="text-blue-600 font-black text-sm">SD</span>
          </div>
          <div>
            <p className="text-white font-bold text-base leading-none">SiDANA</p>
            <p className="text-white/60 text-xs">SISTEM INFORMASI DANA</p>
          </div>
        </div>

        {/* Konten Tengah */}
        <div className="relative z-10 space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/90 text-xs font-medium">Sistem Dana Sekolah Aktif</span>
          </div>

          <h1 className="text-4xl font-black text-white leading-tight">
            Sistem<br />
            Pertanggungjawaban<br />
            Dana Sekolah
          </h1>
          <p className="text-white/70 text-sm leading-relaxed max-w-xs">
            Platform modern, transparan, dan akuntabel guna
            mengelola dana sekolah secara efisien dan terpercaya.
          </p>

          {/* Stats */}
          <div className="flex gap-4 pt-2">
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 flex-1">
              <p className="text-white/60 text-xs font-medium mb-1">SLA PRESISI SISTEM</p>
              <p className="text-white font-black text-2xl">99.98%</p>
              <p className="text-white/50 text-xs mt-1">Sistem termonitor aktif</p>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 flex-1">
              <p className="text-white/60 text-xs font-medium mb-1">PENGGUNA TERDAFTAR</p>
              <p className="text-white font-black text-2xl">+1,200</p>
              <p className="text-white/50 text-xs mt-1">Sekolah terintegrasi</p>
            </div>
          </div>

          {/* Info box */}
          <div className="bg-white/10 border border-white/20 rounded-xl p-4 flex gap-3">
            <svg className="w-4 h-4 text-white/60 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-white/70 text-xs leading-relaxed">
              Kepala Sekolah & Bendahara, pastikan kuitansi pengeluaran
              telah terekam untuk keperluan audit dana sekolah.
            </p>
          </div>
        </div>

        {/* Footer kiri */}
        <div className="relative z-10 flex items-center justify-between">
          <p className="text-white/40 text-xs">SISTEM INFORMASI DANA SEKOLAH</p>
          <p className="text-white/40 text-xs">v1.0.0</p>
        </div>
      </div>

      {/* ── Sisi Kanan ── */}
      <div className="flex-1 flex flex-col bg-white">

        {/* Topbar kanan */}
        <div className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2 text-blue-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Portal Terenkripsi Aman</span>
          </div>
          <div className="flex items-center gap-1 text-gray-400 text-xs">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Bantuan Teknis & Panduan</span>
          </div>
        </div>

        {/* Form Area */}
        <div className="flex-1 flex items-center justify-center px-8 py-10">
          <div className="w-full max-w-md">

            {/* Badge sistem masuk */}
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-blue-100 text-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Sistem Masuk
              </span>
            </div>

            <h2 className="text-3xl font-black text-gray-900 mb-2">
              Selamat Datang di SiDANA!
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Silakan masuk menggunakan akun resmi sekolah Anda.
            </p>

            {error && (
              <div className="mb-5 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                  Email Instansi
                </label>
                <div className="relative">
                  <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="cth: admin@sekolah.sch.id"
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-gray-50"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                    Kata Sandi Keamanan
                  </label>
                  <a href="#" className="text-xs text-blue-600 font-medium hover:underline">Lupa sandi?</a>
                </div>
                <div className="relative">
                  <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    required
                    className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-gray-50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {showPass
                        ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      }
                    </svg>
                  </button>
                </div>
              </div>

              {/* Ingat saya */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={ingat}
                    onChange={(e) => setIngat(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-600">Ingat saya di perangkat ini</span>
                </label>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  SSL Secure 256-bit
                </span>
              </div>

              {/* Tombol Masuk */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: loading ? '#93c5fd' : 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)' }}
              >
                {loading ? 'Memproses...' : (
                  <>
                    Masuk Sekarang
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-400">
                Butuh bantuan akses?{' '}
                <a href="#" className="text-blue-600 font-semibold hover:underline">Hubungi IT Support</a>
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <a href="#" className="hover:text-gray-600">Panduan Registrasi</a>
                <span>•</span>
                <a href="#" className="hover:text-gray-600 flex items-center gap-1">
                  Panduan PDF
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}