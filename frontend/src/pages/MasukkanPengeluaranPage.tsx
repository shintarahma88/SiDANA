// frontend/src/pages/MasukkanPengeluaranPage.tsx
import { useState, useRef } from 'react'
import api from '../lib/axios'

const KATEGORI = [
  'Gaji Guru',
  'Sarpras',
  'Kegiatan Siswa',
  'Administrasi',
  'Lain-lain',
]

interface Props {
  onKembali: () => void
}

export default function TambahSumberDanaPage({ onKembali }: Props) {
  const [nominal, setNominal] = useState('')
  const [kategori, setKategori] = useState('')
  const [dropdownKategori, setDropdownKategori] = useState(false)
  const [catatan, setCatatan] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [sukses, setSukses] = useState(false)
  const inputFileRef = useRef<HTMLInputElement>(null)

  function formatNominal(val: string) {
    // Hanya angka
    const angka = val.replace(/\D/g, '')
    if (!angka) return ''
    return Number(angka).toLocaleString('id-ID')
  }

  function handleNominalChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/\D/g, '')
    setNominal(raw)
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    if (f.type.startsWith('image/')) {
      const url = URL.createObjectURL(f)
      setPreview(url)
    } else {
      setPreview(null)
    }
  }

  async function handleSimpan() {
  if (!nominal || !kategori) return
  try {
    await api.post('/pengeluaran', {
      nominal: Number(nominal),
      kategori,
      catatan,
    })
    setSukses(true)
    setTimeout(() => {
      setSukses(false)
      onKembali()
    }, 1800)
  } catch (err: any) {
    alert(err.response?.data?.message ?? 'Gagal menyimpan data')
  }
}

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header breadcrumb */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={onKembali}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </button>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-medium text-gray-700">Masukkan Pengeluaran</span>
      </div>

      <div className="flex gap-6 items-start">

        {/* ── Panel Kiri: Tombol pilih mode ── */}
        <div className="w-52 shrink-0 space-y-3">
          {/* Tombol aktif */}
          <button className="w-full py-3 px-4 rounded-xl bg-blue-600 text-white font-semibold text-sm shadow-sm">
            Masukkan Pengeluaran
          </button>
        </div>

        {/* ── Panel Kanan: Form ── */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-8 space-y-6">

          {/* Nominal Dana */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nominal Dana
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium select-none">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={nominal ? formatNominal(nominal) : ''}
                onChange={handleNominalChange}
                placeholder="Masukkan Nominal Dana"
                className="w-full pl-10 pr-4 py-2.5 border-b-2 border-gray-200 focus:border-blue-500 outline-none text-gray-800 text-sm transition-colors bg-transparent placeholder-gray-300"
              />
            </div>
          </div>

          {/* Kategori */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Kategori Pengeluaran
            </label>
            <div className="relative">
              <button
                onClick={() => setDropdownKategori(!dropdownKategori)}
                className="w-full flex items-center justify-between px-4 py-2.5 border-b-2 border-gray-200 focus:border-blue-500 text-left text-sm transition-colors"
              >
                <span className={kategori ? 'text-gray-800' : 'text-gray-300'}>
                  {kategori || 'Pilih Kategori'}
                </span>
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${dropdownKategori ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {dropdownKategori && (
                <div className="absolute z-10 top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden">
                  {KATEGORI.map((k) => (
                    <button
                      key={k}
                      onClick={() => { setKategori(k); setDropdownKategori(false) }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
                    >
                      {k}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Upload Bukti */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Upload Bukti
            </label>
            <div className="flex items-start gap-4">
              {/* Drop zone */}
              <button
                onClick={() => inputFileRef.current?.click()}
                className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center hover:border-blue-400 hover:bg-blue-50 transition-colors overflow-hidden shrink-0"
              >
                {preview ? (
                  <img src={preview} alt="preview" className="w-full h-full object-cover" />
                ) : file ? (
                  <div className="text-center p-2">
                    <svg className="w-8 h-8 text-blue-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-xs text-gray-500 mt-1 truncate w-16">{file.name}</p>
                  </div>
                ) : (
                  <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                )}
              </button>

              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={() => inputFileRef.current?.click()}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Pilih File
                </button>
                {file && (
                  <button
                    onClick={() => { setFile(null); setPreview(null) }}
                    className="px-4 py-2 rounded-lg bg-gray-100 text-gray-500 text-sm hover:bg-gray-200 transition-colors"
                  >
                    Hapus
                  </button>
                )}
                <p className="text-xs text-gray-400">JPG, PNG, atau PDF. Maks 5MB.</p>
              </div>

              <input
                ref={inputFileRef}
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          {/* Catatan */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Catatan <span className="font-normal text-gray-400">(Opsional)</span>
            </label>
            <input
              type="text"
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Masukkan Catatan"
              className="w-full px-0 py-2.5 border-b-2 border-gray-200 focus:border-blue-500 outline-none text-gray-800 text-sm transition-colors bg-transparent placeholder-gray-300"
            />
          </div>

          {/* Tombol Simpan */}
          <div className="flex justify-end pt-2">
            <button
              onClick={handleSimpan}
              disabled={!nominal || !kategori || sukses}
              className={`px-8 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                sukses
                  ? 'bg-green-500 text-white scale-95'
                  : !nominal || !kategori
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md'
              }`}
            >
              {sukses ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Tersimpan!
                </span>
              ) : 'Simpan'}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}