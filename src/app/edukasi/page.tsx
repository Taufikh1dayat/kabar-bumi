"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  HelpCircle,
  PhoneCall,
  Search,
  BookOpen,
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  XCircle,
  Eye,
  Info,
  Scale,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const TABS = [
  { id: "tppo", label: "Mengenal & Melawan TPPO" },
  { id: "checklist", label: "Checklist Pra-Keberangkatan" },
  { id: "hak", label: "Hak Dasar Buruh Migran" },
  { id: "modus", label: "Waspada Modus Calo" },
  { id: "faq", label: "Tanya Jawab (FAQ)" },
];

const MODUS_TPPO = [
  {
    judul: "Janji Gaji Selangit Tanpa Syarat Keahlian",
    deskripsi:
      "Pelaku menjanjikan gaji puluhan juta rupiah sebagai staf kantor/kasino online/pabrik tanpa mensyaratkan dokumen resmi, bahasa, atau keterampilan khusus.",
    ciri: "Sering ditawarkan lewat grup media sosial (Facebook, Telegram) atau ajakan teman dekat sekampung.",
  },
  {
    judul: "Pemberangkatan Menggunakan Visa Turis / Ziarah",
    deskripsi:
      "Calo memberangkatkan korban dengan visa kunjungan wisata atau umrah/ziarah, dengan janji 'visa kerja akan diurus setelah tiba di negara tujuan'.",
    ciri: "Ini adalah tindak pidana murni. Begitu tiba di negara penempatan, paspor disita dan status menjadi imigran tanpa izin (undocumented).",
  },
  {
    judul: "Jeratan Utang & Pemotongan Gaji Tak Wajar (Overcharging)",
    deskripsi:
      "Korban dibebani biaya penempatan fiktif berlipat ganda, sehingga gaji 6–10 bulan pertama dipotong habis oleh agensi atau sponsor perantara.",
    ciri: "Korban tidak memegang salinan bukti tanda terima utang atau kontrak pinjaman lembaga keuangan resmi.",
  },
  {
    judul: "Pemalsuan Dokumen Identitas & Umur",
    deskripsi:
      "Calo mengubah data tahun kelahiran di KTP/akta untuk meloloskan calon pekerja yang masih di bawah umur atau mengubah alamat asal.",
    ciri: "Korban dilarang membawa dokumen asli dan seluruh administrasi dipegang oleh perantara secara sepihak.",
  },
];

const CHECKLIST_AMAN = [
  {
    fase: "Fase 1: Sebelum Mendaftar",
    poin: [
      "Periksa legalitas P3MI (Perusahaan Penempatan Pekerja Migran Indonesia) melalui situs resmi Kemnaker atau kantor Disnaker kabupaten.",
      "Konsultasikan lowongan pekerjaan kepada keluarga terdekat dan aparat desa sebelum menandatangani persetujuan awal.",
      "Hindari calo perorangan (sponsor liar) yang mendatangi rumah dengan iming-iming uang saku di awal (uang tali asih).",
    ],
  },
  {
    fase: "Fase 2: Saat Mengurus Dokumen",
    poin: [
      "Pastikan Anda memegang Visa Kerja (bukan visa turis, pelajar, atau ziarah).",
      "Perjanjian Kerja (PK) wajib berbahasa Indonesia dan memuat: besaran gaji, jam kerja, jatah libur per minggu, dan jaminan asuransi.",
      "Jangan pernah menandatangani kertas kosong atau formulir yang belum diisi lengkap.",
      "Simpan dokumen asli (KTP, Ijazah, Akta) sendiri. P3MI hanya berhak memeriksa salinannya.",
    ],
  },
  {
    fase: "Fase 3: Menjelang Keberangkatan",
    poin: [
      "Tinggalkan 1 set salinan lengkap (kontrak kerja, paspor, visa, nomor kontak agensi, nomor telepon majikan) kepada keluarga di rumah.",
      "Catat nomor darurat KBRI/KJRI di negara tujuan dan simpan nomor WhatsApp Hotline KABAR BUMI.",
      "Ikuti Pembekalan Akhir Pemberangkatan (PAP) resmi dari BP2MI.",
    ],
  },
];

const HAK_BURUH_MIGRAN = [
  {
    hak: "Hak atas Gaji Utuh & Tepat Waktu",
    penjelasan:
      "Gaji wajib dibayarkan langsung ke rekening buruh migran sesuai tanggal yang tertera di kontrak, tanpa potongan liar di luar ketentuan hukum.",
  },
  {
    hak: "Hak Memegang Paspor & Dokumen Pribadi",
    penjelasan:
      "Majikan atau agensi dilarang keras menahan paspor, kartu identitas penempatan, dan kontrak kerja. Penahanan paspor adalah bentuk perbudakan modern.",
  },
  {
    hak: "Hak Hari Libur Mingguan & Waktu Istirahat Layak",
    penjelasan:
      "Minimal 1 hari libur penuh dalam setiap 7 hari kerja, serta waktu istirahat harian yang cukup dan ruang tidur pribadi yang aman.",
  },
  {
    hak: "Hak Bebas Berkomunikasi",
    penjelasan:
      "Buruh migran berhak memiliki alat komunikasi (ponsel) dan bebas menghubungi keluarga di tanah air serta serikat pekerja.",
  },
  {
    hak: "Hak Bantuan Hukum & Layanan Medis",
    penjelasan:
      "Jika sakit atau mengalami tindak kekerasan, buruh migran berhak mendapatkan pengobatan yang ditanggung asuransi dan pendampingan konsuler dari KBRI.",
  },
];

const FAQ_LIST = [
  {
    q: "Apa bedanya calo/sponsor dengan P3MI resmi?",
    a: "P3MI resmi memiliki izin usaha sah dari Kementerian Ketenagakerjaan dan terdaftar di SISKOP2MI. Calo perorangan tidak memiliki badan hukum, sering menggunakan dokumen palsu, dan langsung lepas tangan saat buruh migran mengalami masalah di luar negeri.",
  },
  {
    q: "Apa yang harus dilakukan jika paspor saya ditahan oleh majikan/agensi?",
    a: "Penahanan paspor adalah pelanggaran hukum di hampir seluruh negara penempatan. Laporkan segera ke KBRI/KJRI setempat atau hubungi KABAR BUMI. Jika Anda dalam situasi darurat fisik, Anda berhak mencari perlindungan ke kantor kepolisian atau shelter resmi.",
  },
  {
    q: "Apakah biaya penempatan buruh migran boleh dipotong dari gaji tanpa batas?",
    a: "Tidak boleh! Berdasarkan UU No. 18 Tahun 2017, buruh migran tidak boleh dibebani biaya penempatan yang berlebihan (overcharging). Komponen biaya yang ditanggung pekerja harus transparan dan memiliki batasan resmi.",
  },
  {
    q: "Bagaimana cara KABAR BUMI membantu jika ada keluarga yang hilang kontak di luar negeri?",
    a: "KABAR BUMI memiliki divisi pendampingan kasus. Laporkan melalui form di website kami dengan melampirkan data nama lengkap, nomor paspor (jika ada), negara penempatan, dan riwayat kontak terakhir. Kami akan melakukan pelacakan melalui jaringan serikat buruh di luar negeri dan KBRI/Kemlu.",
  },
];

export default function EdukasiPage() {
  const [activeTab, setActiveTab] = useState("tppo");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="bg-[#fbf9f5] text-black min-h-screen flex flex-col pb-24">
      {/* 1. HERO HEADER: PUSAT LITERASI HAK */}
      <section className="relative pt-12 md:pt-20 pb-16 border-b border-[#eee7db] overflow-hidden">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-[#f3ece0] blur-3xl pointer-events-none opacity-60" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-[#ebe3d5] blur-3xl pointer-events-none opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf3ed] border border-[#a9ceb8] text-xs font-bold text-[#012914]">
              <BookOpen className="w-3.5 h-3.5 text-[#012914]" />
              Pusat Edukasi & Bantuan Hukum
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.15] text-[#012914]">
              Pahami Hakmu, <br className="hidden sm:inline" />
              Cegah Perdagangan Orang.
            </h1>

            <p className="text-base sm:text-lg text-neutral-900 leading-relaxed font-sans">
              Pengetahuan adalah perisai terkuat bagi buruh migran dan keluarga.
              Pelajari modul perlindungan hukum, checklist keberangkatan aman,
              dan kenali modus jeratan calo ilegal sebelum Anda melangkah.
            </p>

            {/* Quick Alert Hotline */}
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-[#c8202f] flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">
                  Mencurigai indikasi calo ilegal atau butuh bantuan darurat?
                </span>
              </div>
              <Link href="/pengaduan" className="flex-shrink-0">
                <Button variant="emergency" size="sm" className="font-bold text-xs">
                  Laporkan Kasus
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TAB NAVIGASI MODUL EDUKASI */}
      <section className="sticky top-20 z-40 bg-[#fbf9f5]/95 backdrop-blur-md border-b border-[#eee7db] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-[#012914] text-white shadow-sm"
                      : "bg-white text-black hover:bg-[#f3ece0] border border-[#e6dfd5]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. KONTEN MODUL BERDASARKAN TAB */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 w-full flex-1">
        {/* TAB 1: MENGENAL TPPO */}
        {activeTab === "tppo" && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#c8202f]">
                Dasar Hukum: UU No. 21 Tahun 2007
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
                Apa Itu Tindak Pidana Perdagangan Orang (TPPO)?
              </h2>
              <p className="text-sm sm:text-base text-neutral-900 leading-relaxed font-sans">
                TPPO adalah perekrutan, pengangkutan, penampungan, pengiriman,
                pemindahan, atau penerimaan seseorang dengan ancaman kekerasan,
                penggunaan kekerasan, penculikan, penipuan, penyalahgunaan
                kekuasaan, atau penjeratan utang untuk tujuan <strong>eksploitasi</strong>.
              </p>
            </div>

            {/* 3 Unsur TPPO Box */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#e6dfd5] shadow-xs space-y-3">
                <span className="text-2xl font-serif font-bold text-[#012914]">
                  01. Proses
                </span>
                <h3 className="text-lg font-serif font-bold text-black">
                  Cara Perekrutan
                </h3>
                <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                  Perekrutan di desa, pemindahan antar-kota, pengangkutan ke luar
                  negeri, dan penampungan di penampungan (BLKLN) ilegal.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#e6dfd5] shadow-xs space-y-3">
                <span className="text-2xl font-serif font-bold text-[#012914]">
                  02. Cara
                </span>
                <h3 className="text-lg font-serif font-bold text-black">
                  Jeratan & Manipulasi
                </h3>
                <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                  Penipuan gaji, pemalsuan identitas/umur, penyalahgunaan
                  keterbatasan ekonomi, pemberian uang muka (jerat utang).
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#e6dfd5] shadow-xs space-y-3">
                <span className="text-2xl font-serif font-bold text-[#c8202f]">
                  03. Tujuan
                </span>
                <h3 className="text-lg font-serif font-bold text-black">
                  Eksploitasi Korban
                </h3>
                <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                  Kerja paksa 16–20 jam sehari, tidak digaji, penahanan paspor,
                  kekerasan fisik, pelecehan seksual, hingga perbudakan modern.
                </p>
              </div>
            </div>

            {/* Siapa Saja yang Rentan */}
            <div className="rounded-3xl bg-[#012914] text-white p-8 sm:p-12 space-y-6">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  Analisis Kerentanan
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Siapa Saja yang Rentan Menjadi Korban?
                </h3>
                <p className="text-sm text-slate-200">
                  KABAR BUMI mencatat bahwa pelaku perdagangan orang secara
                  sengaja menargetkan kelompok dengan kerentanan berlapis:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                  <p className="font-bold text-sm text-white">Perempuan & Ibu Rumah Tangga</p>
                  <p className="text-xs text-slate-300 mt-1">
                    Ditargetkan untuk sektor pekerja rumah tangga (PRT) tanpa perlindungan hukum memadai.
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                  <p className="font-bold text-sm text-white">Generasi Muda di Desa</p>
                  <p className="text-xs text-slate-300 mt-1">
                    Lulusan baru yang minim akses info kerja resmi, tergiur tawaran kasino/scam daring.
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                  <p className="font-bold text-sm text-white">Keluarga Terjerat Rentenir</p>
                  <p className="text-xs text-slate-300 mt-1">
                    Kebutuhan mendesak pelunasan utang dimanfaatkan calo dengan uang muka pengikat.
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                  <p className="font-bold text-sm text-white">Anak di Bawah Umur</p>
                  <p className="text-xs text-slate-300 mt-1">
                    Dinaikkan umurnya oleh sindikat pemalsu dokumen demi kelolosan paspor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CHECKLIST PRA-KEBERANGKATAN */}
        {activeTab === "checklist" && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#012914]">
                Panduan Praktis
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
                Checklist Aman Sebelum Anda Berangkat
              </h2>
              <p className="text-sm sm:text-base text-neutral-900 leading-relaxed font-sans">
                Pastikan setiap butir di bawah ini terpenuhi sebelum Anda menaiki
                pesawat ke negara penempatan. Jangan pernah bertaruh nyawa pada
                janji manis calo!
              </p>
            </div>

            <div className="space-y-8">
              {CHECKLIST_AMAN.map((group, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e6dfd5] shadow-sm space-y-4"
                >
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#012914] flex items-center gap-2 border-b border-[#eee7db] pb-3">
                    <FileCheck2 className="w-5 h-5 text-emerald-600" />
                    {group.fase}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                    {group.poin.map((item, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#faf8f5] border border-[#f0ebd8]"
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-neutral-900 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: HAK DASAR BURUH MIGRAN */}
        {activeTab === "hak" && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#012914]">
                Standar Ketenagakerjaan Internasional
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
                Hak-Hak Dasar Buruh Migran
              </h2>
              <p className="text-sm sm:text-base text-neutral-900 leading-relaxed font-sans">
                Sebagai pekerja migran berdokumen resmi, Anda dilindungi oleh
                hukum internasional (Konvensi ILO) dan hukum negara penempatan.
                Ketahui hak Anda agar tidak ditindas!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {HAK_BURUH_MIGRAN.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 border border-[#e6dfd5] shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#eaf3ed] text-[#012914] flex items-center justify-center font-bold">
                      <Scale className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-black">
                      {item.hak}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                      {item.penjelasan}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Hak Hukum Wajib
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: WASPADA MODUS CALO */}
        {activeTab === "modus" && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#c8202f]">
                Peringatan Dini
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
                4 Modus Rekrutmen Calo Ilegal
              </h2>
              <p className="text-sm sm:text-base text-neutral-900 leading-relaxed font-sans">
                Pelaku kejahatan TPPO memiliki pola yang berulang. Jika Anda atau
                keluarga menemui ciri-ciri berikut, segera batalkan proses dan
                laporkan!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MODUS_TPPO.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 border border-red-100 shadow-sm space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-red-100 text-[#c8202f] flex items-center justify-center flex-shrink-0 font-bold">
                      <XCircle className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-black">
                      {item.judul}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                    {item.deskripsi}
                  </p>

                  <div className="p-3.5 rounded-2xl bg-red-50 border border-red-100 text-red-950 text-xs">
                    <strong>Tanda Bahaya:</strong> {item.ciri}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: FAQ */}
        {activeTab === "faq" && (
          <div className="space-y-8 animate-in fade-in duration-200 max-w-4xl">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#012914]">
                Pertanyaan Populer
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
                Tanya Jawab Seputar Penempatan & Kasus
              </h2>
              <p className="text-sm sm:text-base text-neutral-900 leading-relaxed font-sans">
                Pertanyaan yang paling sering dikonsultasikan oleh kawan-kawan
                buruh migran dan keluarga di desa basis kami.
              </p>
            </div>

            <div className="space-y-3.5">
              {FAQ_LIST.map((faq, idx) => {
                const isOpen = expandedFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-[#e6dfd5] overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="flex items-center justify-between w-full p-5 text-left font-serif font-bold text-sm sm:text-base text-[#012914] hover:bg-[#faf8f5]"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-neutral-600 flex-shrink-0 ml-3" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-neutral-600 flex-shrink-0 ml-3" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="p-5 pt-0 text-xs sm:text-sm text-neutral-800 leading-relaxed border-t border-[#eee7db] bg-[#faf8f5]/60 font-sans">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* 4. FOOTER BANNER EDUKASI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 w-full">
        <div className="rounded-3xl bg-[#f3ece0] p-8 sm:p-12 border border-[#e2d6c3] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-serif font-bold text-[#012914]">
              Punya Pertanyaan Khusus Terkait Kontrak Anda?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-900">
              Tim advokasi KABAR BUMI siap memeriksa kontrak kerja atau keabsahan
              agensi Anda sebelum menandatangani perjanjian.
            </p>
          </div>
          <Link href="/pengaduan" className="flex-shrink-0">
            <Button variant="emergency" size="lg" className="gap-2 font-bold shadow-md">
              <PhoneCall className="w-4 h-4" />
              Konsultasi & Layanan Aduan
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
