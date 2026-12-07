"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Users2,
  Tag,
  ArrowRight,
  Filter,
  CheckCircle2,
  Clock,
  Sparkles,
  Shield,
  GraduationCap,
  HeartHandshake,
  ExternalLink,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface KegiatanItem {
  id: string;
  judul: string;
  fokus: "Perlindungan" | "Edukasi" | "Pemberdayaan";
  tanggal: string;
  lokasi: string;
  status: "Terlaksana" | "Agenda Mendatang";
  gambar?: string;
  deskripsi: string;
  detailPoin: string[];
}

const DAFTAR_KEGIATAN: KegiatanItem[] = [
  {
    id: "rembug-hari-tani-nasional",
    judul: "Rapat Konsolidasi Persiapan Hari Tani Nasional Bersama Kelompok Tani Desa",
    fokus: "Pemberdayaan",
    tanggal: "24 September 2026",
    lokasi: "Balai Komunitas Wonosobo, Jawa Tengah",
    status: "Terlaksana",
    gambar: "/images/kegiatan/imigran-utama.jpeg",
    deskripsi:
      "Pertemuan akbar antara keluarga purna buruh migran dan serikat tani lokal untuk merumuskan pengelolaan lahan pertanian produktif sebagai solusi kongkret memutus rantai ketergantungan migrasi paksa.",
    detailPoin: [
      "Dihadiri lebih dari 85 keluarga buruh migran dan pegiat tani.",
      "Perumusan model pembibitan sayur organik mandiri di lahan desa.",
      "Deklarasi bersama: 'Tanah untuk Rakyat, Pekerjaan Layak di Negeri Sendiri'.",
    ],
  },
  {
    id: "sekolah-buruh-migran-desa-ponorogo",
    judul: "Sekolah Buruh Migran: Pembekalan Literasi Kontrak & Pencegahan Calo Liar",
    fokus: "Edukasi",
    tanggal: "18 Oktober 2026",
    lokasi: "Balai Desa Sukorejo, Ponorogo, Jawa Timur",
    status: "Agenda Mendatang",
    gambar: "/images/kegiatan/imigran1.jpg",
    deskripsi:
      "Pelatihan intensif bagi calon buruh migran perempuan dan keluarganya untuk membedah pasal-pasal perjanjian kerja (PK), hak libur, dan cara aman memeriksa legalitas agensi penempatan.",
    detailPoin: [
      "Simulasi membaca dokumen visa dan kontrak dwi-bahasa.",
      "Penyuluhan ciri-ciri calo TPPO yang menjanjikan uang pesangon palsu.",
      "Pendistribusian buku saku saku hak pekerja rumah tangga (PRT) migran.",
    ],
  },
  {
    id: "posko-pendampingan-kasus-cilacap",
    judul: "Posko Darurat & Konseling Hukum Kasus Gaji Tertahan Pekerja Migran Taiwan",
    fokus: "Perlindungan",
    tanggal: "05 September 2026",
    lokasi: "Sekretariat Cabang Cilacap, Jawa Tengah",
    status: "Terlaksana",
    gambar: "/images/kegiatan/imigran-foto.jpg",
    deskripsi:
      "Layanan jemput bola penerimaan aduan dan verifikasi dokumen pemotongan gaji ilegal serta penahanan paspor oleh agensi perantara di Taiwan.",
    detailPoin: [
      "Menerima dan memverifikasi 14 berkas aduan pemotongan gaji.",
      "Pendampingan pelaporan ke Disnaker dan koordinasi via KDEI Taipei.",
      "Bimbingan psikososial bagi keluarga buruh migran yang ditinggalkan.",
    ],
  },
  {
    id: "solidaritas-donasi-bencana-flores",
    judul: "Aksi Solidaritas Kemanusiaan untuk Keluarga Buruh Migran Terdampak Erupsi Flores",
    fokus: "Pemberdayaan",
    tanggal: "14 Agustus 2026",
    lokasi: "Posko Relawan Flobamora, Flores Timur, NTT",
    status: "Terlaksana",
    gambar: "/images/kegiatan/imigran-utama.jpeg",
    deskripsi:
      "Penyaluran bantuan logistik, air bersih, dan obat-obatan hasil gotong royong iuran serikat buruh migran Indonesia di luar negeri untuk keluarga rentan di NTT.",
    detailPoin: [
      "Penyaluran paket sembako ke 120 kepala keluarga basis migran.",
      "Bantuan terpal darurat dan tenda ramah perempuan serta anak.",
      "Transparansi pelaporan audit dana solidaritas secara terbuka.",
    ],
  },
  {
    id: "workshop-koperasi-simpan-pinjam-purna",
    judul: "Pelatihan Pengelolaan Koperasi Usaha Mandiri Keluarga Buruh Migran",
    fokus: "Pemberdayaan",
    tanggal: "30 Juli 2026",
    lokasi: "Aula Paguyuban Blitar, Jawa Timur",
    status: "Terlaksana",
    gambar: "/images/kegiatan/imigran1.jpg",
    deskripsi:
      "Mengajarkan tata kelola keuangan remitan keluarga buruh migran agar tidak habis untuk konsumsi sesaat, melainkan berputar pada usaha produktif desa.",
    detailPoin: [
      "Pelatihan pencatatan pembukuan sederhana usaha rumahan.",
      "Inisiasi unit simpan pinjam gotong royong tanpa bunga rente.",
      "Pameran produk olahan makanan purna buruh migran.",
    ],
  },
  {
    id: "pawai-budaya-hari-buruh-migran",
    judul: "Konsolidasi Nasional & Peringatan Hari Buruh Migran Sedunia 2026",
    fokus: "Perlindungan",
    tanggal: "18 Desember 2026",
    lokasi: "Jakarta & Gelar Desa Serentak",
    status: "Agenda Mendatang",
    gambar: "/images/kegiatan/imigran-foto.jpg",
    deskripsi:
      "Aksi damai serentak di 4 provinsi dan depan kementerian terkait untuk menyuarakan pencabutan regulasi yang memberatkan buruh migran serta penegakan hak asasi.",
    detailPoin: [
      "Penyerahan petisi perlindungan sejati kepada Kemnaker & BP2MI.",
      "Pentas seni teater buruh migran dan orasi suara keluarga desa.",
      "Deklarasi posko pengaduan terpadu lintas perbatasan.",
    ],
  },
];

const FILTER_FOKUS = ["Semua", "Perlindungan", "Edukasi", "Pemberdayaan"] as const;

export default function KegiatanPage() {
  const [selectedFokus, setSelectedFokus] = useState<string>("Semua");
  const [activeKegiatanModal, setActiveKegiatanModal] = useState<KegiatanItem | null>(null);

  const filteredKegiatan = useMemo(() => {
    if (selectedFokus === "Semua") return DAFTAR_KEGIATAN;
    return DAFTAR_KEGIATAN.filter((k) => k.fokus === selectedFokus);
  }, [selectedFokus]);

  return (
    <div className="bg-[#fbf9f5] text-black min-h-screen flex flex-col pb-24">
      {/* 1. HERO HEADER: KEGIATAN LAPANGAN */}
      <section className="relative pt-12 md:pt-20 pb-16 border-b border-[#eee7db] overflow-hidden">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-[#f3ece0] blur-3xl pointer-events-none opacity-60" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-[#ebe3d5] blur-3xl pointer-events-none opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf3ed] border border-[#a9ceb8] text-xs font-bold text-[#012914]">
              <Users2 className="w-3.5 h-3.5 text-[#012914]" />
              Aksi Nyata di Titik Basis
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.15] text-[#012914]">
              Kegiatan Komunitas, <br className="hidden sm:inline" />
              Menjaga Martabat di Desa.
            </h1>

            <p className="text-base sm:text-lg text-neutral-900 leading-relaxed font-sans">
              Gerakan KABAR BUMI hidup di tengah-tengah warga: dari musyawarah
              kelompok tani, sekolah literasi buruh migran, hingga posko tanggap
              darurat perlindungan hukum.
            </p>

            {/* Quick 3 Pillar Legend */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-2xl bg-white border border-[#e6dfd5] flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c8202f]" />
                <span className="font-bold text-[#012914]">Perlindungan</span>
                <span className="text-neutral-600 ml-auto">Kasus & TPPO</span>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#e6dfd5] flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                <span className="font-bold text-[#012914]">Edukasi</span>
                <span className="text-neutral-600 ml-auto">Sekolah Desa</span>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#e6dfd5] flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                <span className="font-bold text-[#012914]">Pemberdayaan</span>
                <span className="text-neutral-600 ml-auto">Tani & Koperasi</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER BERDASARKAN 3 FOKUS PILAR */}
      <section className="sticky top-20 z-40 bg-[#fbf9f5]/95 backdrop-blur-md border-b border-[#eee7db] py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <span className="text-xs font-bold text-neutral-700 uppercase tracking-wider hidden md:inline mr-2 flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5" />
                Saring Pilar:
              </span>
              {FILTER_FOKUS.map((fokus) => {
                const isActive = selectedFokus === fokus;
                return (
                  <button
                    key={fokus}
                    onClick={() => setSelectedFokus(fokus)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? "bg-[#012914] text-white shadow-sm"
                        : "bg-white text-black hover:bg-[#f3ece0] border border-[#e6dfd5]"
                    }`}
                  >
                    {fokus}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-neutral-700 whitespace-nowrap hidden sm:inline">
              Menampilkan <strong>{filteredKegiatan.length}</strong> kegiatan
            </span>
          </div>
        </div>
      </section>

      {/* 3. GRID DAFTAR KEGIATAN & FOTO ASLI */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredKegiatan.map((item) => {
            const isPerlindungan = item.fokus === "Perlindungan";
            const isEdukasi = item.fokus === "Edukasi";
            const isPemberdayaan = item.fokus === "Pemberdayaan";

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-[#e6dfd5] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Media Foto Kegiatan */}
                <div className="relative h-56 bg-[#eee7db] overflow-hidden">
                  {item.gambar ? (
                    <Image
                      src={item.gambar}
                      alt={item.judul}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-neutral-500">
                      <Users2 className="w-10 h-10" />
                    </div>
                  )}

                  {/* Badges Overlay */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full shadow-xs ${
                        isPerlindungan
                          ? "bg-[#c8202f] text-white"
                          : isEdukasi
                          ? "bg-blue-600 text-white"
                          : "bg-emerald-700 text-white"
                      }`}
                    >
                      Pilar {item.fokus}
                    </span>

                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md ${
                        item.status === "Agenda Mendatang"
                          ? "bg-amber-100 text-amber-900 border border-amber-300"
                          : "bg-black/60 text-white border border-white/20"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Konten Kegiatan */}
                <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="flex flex-col gap-1 text-xs text-neutral-700">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                        <span>{item.tanggal}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#c8202f]" />
                        <span className="truncate">{item.lokasi}</span>
                      </div>
                    </div>

                    <h3
                      onClick={() => setActiveKegiatanModal(item)}
                      className="text-lg font-serif font-bold text-[#012914] leading-snug hover:text-[#c8202f] transition-colors cursor-pointer"
                    >
                      {item.judul}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-sans line-clamp-3">
                      {item.deskripsi}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <button
                      onClick={() => setActiveKegiatanModal(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#012914] hover:text-[#c8202f] transition-colors"
                    >
                      Detail Catatan Aksi
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* 4. MODAL DETAIL CATATAN AKSI LAPANGAN */}
      {activeKegiatanModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#e6dfd5] my-8 relative max-h-[90vh] overflow-y-auto">
            {/* Header Modal */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#eee7db]">
              <div className="space-y-1">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#eaf3ed] text-[#012914]">
                  Fokus: {activeKegiatanModal.fokus} • {activeKegiatanModal.status}
                </span>
                <p className="text-xs text-neutral-600 mt-2 flex items-center gap-3">
                  <span>📅 {activeKegiatanModal.tanggal}</span>
                  <span>📍 {activeKegiatanModal.lokasi}</span>
                </p>
              </div>
              <button
                onClick={() => setActiveKegiatanModal(null)}
                className="p-1.5 rounded-xl hover:bg-neutral-100 text-neutral-500 hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Isi Konten Kegiatan */}
            <div className="pt-5 space-y-5">
              {activeKegiatanModal.gambar && (
                <div className="relative h-64 rounded-2xl overflow-hidden bg-neutral-100 border border-[#eee7db]">
                  <Image
                    src={activeKegiatanModal.gambar}
                    alt={activeKegiatanModal.judul}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <h2 className="text-xl sm:text-2xl font-serif font-black text-[#012914] leading-snug">
                {activeKegiatanModal.judul}
              </h2>

              <p className="text-sm sm:text-base text-neutral-900 leading-relaxed font-sans">
                {activeKegiatanModal.deskripsi}
              </p>

              {/* Poin-Poin Capaian Kegiatan */}
              <div className="bg-[#faf8f5] p-5 rounded-2xl border border-[#eee7db] space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#012914]">
                  Ringkasan & Catatan Lapangan:
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-neutral-900">
                  {activeKegiatanModal.detailPoin.map((poin, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                      <span>{poin}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ajakan Bergabung */}
              <div className="pt-4 border-t border-[#eee7db] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <span className="text-neutral-700">
                  Ingin desa Anda menyelenggarakan kegiatan pembekalan serupa?
                </span>
                <Link href="/kontak" onClick={() => setActiveKegiatanModal(null)}>
                  <Button variant="default" size="sm" className="font-bold">
                    Hubungi Koordinator Basis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. FOOTER BANNER AJAKAN RELAWAN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 w-full">
        <div className="rounded-3xl bg-[#f3ece0] p-8 sm:p-12 border border-[#e2d6c3] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-serif font-bold text-[#012914]">
              Menjadi Bagian dari Jejaring Relawan Desa
            </h3>
            <p className="text-xs sm:text-sm text-neutral-900">
              KABAR BUMI selalu membuka ruang solidaritas bagi warga desa, mahasiswa,
              dan purna buruh migran yang ingin aktif mendampingi kawan-kawan pekerja.
            </p>
          </div>
          <Link href="/kontak" className="flex-shrink-0">
            <Button variant="default" size="lg" className="gap-2 font-bold shadow-md">
              <Users2 className="w-4 h-4" />
              Bergabung Bersama Kami
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
