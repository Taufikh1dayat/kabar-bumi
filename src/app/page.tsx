import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldAlert,
  GraduationCap,
  Users2,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  HeartHandshake,
  PhoneCall,
  Search,
  Calendar,
  MapPin,
  FileText,
  Quote,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="bg-[#fbf9f5] text-black flex flex-col gap-20 md:gap-28 pb-20 overflow-x-hidden">
      {/* ======================================================= */}
      {/* 1. HERO SECTION: SAMBUTAN HANGAT RUMAH KOMUNITAS        */}
      {/* ======================================================= */}
      <section className="relative pt-12 md:pt-20 lg:pt-24 pb-12 sm:pb-16 border-b border-[#eee7db]">
        {/* Soft background accents */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#f3ece0] blur-3xl pointer-events-none opacity-60" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#ebe3d5] blur-3xl pointer-events-none opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Kolom Kiri: Pesan Sambutan & Ajakan */}
            <div className="lg:col-span-7 space-y-7 text-left">
              {/* Kicker Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f2ebd9] border border-[#e5dcce] text-xs font-semibold tracking-wider text-black uppercase">
                <span className="w-2 h-2 rounded-full bg-[#c8202f]" />
                Keluarga Besar Buruh Migran Indonesia
              </div>

              {/* Headline Emosional & Kuat */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-[#012914] leading-[1.18]">
                Ruang Aman, Suara Keadilan, & Rumah Bersama Buruh Migran.
              </h1>

              {/* Sub-headline Bersahabat */}
              <p className="text-base sm:text-lg text-neutral-900 leading-relaxed max-w-2xl font-sans">
                <strong>Akhiri migrasi paksa!</strong> KABAR BUMI hadir
                merangkul para buruh migran dan keluarganya—berjuang bersama
                memastikan perlindungan hukum sejati, hak yang adil, serta
                lapangan kerja yang layak dan bermartabat di tanah air.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link href="/pengaduan">
                  <Button
                    variant="emergency"
                    size="lg"
                    className="w-full sm:w-auto gap-2.5 font-bold shadow-lg hover:shadow-xl text-sm sm:text-base py-6 px-8 rounded-2xl"
                  >
                    <AlertCircle className="w-5 h-5" />
                    Laporkan Kasus & Cari Bantuan
                  </Button>
                </Link>
                <Link href="/tentang">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto gap-2 border-slate-300 text-black hover:bg-[#f3ece0] text-sm sm:text-base py-6 px-7 rounded-2xl font-semibold"
                  >
                    Mengenal Gerakan Kami
                    <ArrowRight className="w-4 h-4 text-neutral-800" />
                  </Button>
                </Link>
              </div>

              {/* Indikator Kekuatan Komunitas */}
              <div className="pt-6 border-t border-[#eee7db] grid grid-cols-3 gap-4 text-left">
                <div>
                  <p className="text-2xl sm:text-3xl font-serif font-black text-[#012914]">
                    900+
                  </p>
                  <p className="text-xs text-neutral-800 mt-0.5">
                    Anggota di Desa Basis
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-serif font-black text-[#012914]">
                    25
                  </p>
                  <p className="text-xs text-neutral-800 mt-0.5">
                    Desa di 4 Provinsi
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-serif font-black text-[#c8202f]">
                    100%
                  </p>
                  <p className="text-xs text-neutral-800 mt-0.5">
                    Pendampingan Bebas Biaya
                  </p>
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Frame Foto Komunitas yang Hangat */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Frame Utama dengan Foto Komunitas Asli */}
                <div className="relative rounded-3xl overflow-hidden bg-[#eee7db] border-4 border-white shadow-2xl aspect-[4/5] flex flex-col justify-end p-6 text-white group">
                  <Image
                    src="/images/kegiatan/imigran-utama.jpeg"
                    alt="Kebersamaan dan Solidaritas Buruh Migran Indonesia KABAR BUMI"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Gradasi lembut agar caption kontras dan foto terlihat dramatis */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

                  {/* Caption Mini yang Mengayomi di Dalam Foto */}
                  <div className="relative z-10 bg-white/95 backdrop-blur-md text-black rounded-2xl p-4 shadow-lg border border-white/60">
                    <p className="text-xs font-bold text-[#012914]">
                      Paguyuban & Ruang Berkumpul
                    </p>
                    <p className="text-[11px] text-neutral-900 mt-0.5">
                      Saling menjaga, saling membela hak di tanah air maupun di rantau.
                    </p>
                  </div>
                </div>

                {/* Badge Aksen Melayang */}
                <div className="absolute -bottom-4 -left-4 bg-[#c8202f] text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4" />
                  Solidaritas Tanpa Batas
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 2. NILAI & TIGA PILAR GERAKAN (GAYA EDITORIAL OAKHAVEN) */}
      {/* ======================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header Seksi yang Bersahaja */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-800">
            Fondasi Gerakan
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914] tracking-tight">
            Tiga Pilar Perjuangan Bersama
          </h2>
          <p className="text-sm sm:text-base text-neutral-900 leading-relaxed font-sans">
            KABAR BUMI melangkah dengan prinsip gotong royong dan kesetaraan,
            memastikan setiap buruh migran berdaya seutuhnya.
          </p>
        </div>

        {/* Grid Editorial 3 Kolom dengan Garis Pembatas Lembut */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e6dfd5] bg-white rounded-3xl border border-[#e6dfd5] shadow-sm overflow-hidden">
          {/* Pilar 1: Perlindungan */}
          <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6 hover:bg-[#faf8f5] transition-colors">
            <div className="space-y-4">
              <span className="text-3xl font-serif font-bold text-[#c8202f] block">
                01
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#012914]">
                Perlindungan Sejati
              </h3>
              <p className="text-sm text-neutral-900 leading-relaxed font-sans">
                Pendampingan hukum tanpa kompromi untuk kasus pemotongan gaji,
                penahanan paspor, kekerasan, hingga penelusuran korban Tindak
                Pidana Perdagangan Orang (TPPO).
              </p>
            </div>
            <Link
              href="/pengaduan"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#012914] hover:text-[#c8202f] transition-colors pt-4"
            >
              Alur Pendampingan Kasus <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Pilar 2: Edukasi */}
          <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6 hover:bg-[#faf8f5] transition-colors">
            <div className="space-y-4">
              <span className="text-3xl font-serif font-bold text-[#4a3fb5] block">
                02
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#012914]">
                Edukasi Kritis
              </h3>
              <p className="text-sm text-neutral-900 leading-relaxed font-sans">
                Penyadaran hak hukum sebelum berangkat, membongkar jebakan calo
                dan penipuan kerja daring (*online scam*), serta modul mandiri
                keselamatan kerja.
              </p>
            </div>
            <Link
              href="/edukasi"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4a3fb5] hover:text-[#012914] transition-colors pt-4"
            >
              Materi Edukasi Hak <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Pilar 3: Pemberdayaan */}
          <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6 hover:bg-[#faf8f5] transition-colors">
            <div className="space-y-4">
              <span className="text-3xl font-serif font-bold text-emerald-700 block">
                03
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#012914]">
                Pemberdayaan Desa
              </h3>
              <p className="text-sm text-neutral-900 leading-relaxed font-sans">
                Pengorganisasian purna buruh migran, solidaritas bersama
                kelompok tani, dan kemandirian ekonomi keluarga di desa agar tak
                terpaksa pergi ke luar negeri lagi.
              </p>
            </div>
            <Link
              href="/kegiatan"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 hover:text-[#012914] transition-colors pt-4"
            >
              Kegiatan Komunitas <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 3. SUARA BURUH MIGRAN & KELUARGA (VOICES SPOTLIGHT)      */}
      {/* ======================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#f3ece0] rounded-3xl p-8 sm:p-14 border border-[#e2d6c3] shadow-sm text-center relative overflow-hidden">
          <Quote className="w-12 h-12 text-[#c8202f]/20 mx-auto mb-4" />

          <blockquote className="text-lg sm:text-2xl md:text-3xl font-serif font-normal text-[#012914] leading-relaxed max-w-3xl mx-auto mb-6">
            “Kami bukan sekadar angka devisa yang dikirim setiap bulan. Kami
            adalah manusia pekerja, ibu, ayah, dan anak yang berhak atas rasa
            aman, upah yang adil, dan perlakuan yang bermartabat di mana pun
            berada.”
          </blockquote>

          <div className="flex flex-col items-center justify-center space-y-1">
            <p className="text-sm font-bold text-black">
              Suara Kawan Buruh Migran
            </p>
            <p className="text-xs text-neutral-800">
              Disuarakan bersama pada Konsolidasi Basis KABAR BUMI di Ponorogo,
              Cilacap, & Hong Kong
            </p>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 4. LAYANAN PENGADUAN (HANGAT, HUMANIS, & MENENANGKAN)   */}
      {/* ======================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#012914] text-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          {/* Aksen Latar Lembut */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

          <div className="max-w-3xl mb-12 space-y-4 text-left">
            <span className="inline-block bg-[#c8202f] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Layanan Advokasi Bebas Biaya
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight">
              Menghadapi Masalah di Luar Negeri? Anda Tidak Berjalan Sendirian.
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
              Tim paralegal dan advokasi KABAR BUMI siap mendampingi Anda dan
              keluarga. Data pribadi Anda dijamin kerahasiaannya dengan enkripsi
              keamanan tinggi.
            </p>
          </div>

          {/* Alur 4 Tahap Berdampingan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10 mb-10">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-2.5">
              <span className="w-8 h-8 rounded-full bg-[#c8202f] text-white flex items-center justify-center font-bold text-xs">
                1
              </span>
              <h3 className="font-bold text-base text-white">Tuliskan Cerita</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Laporkan kronologi kejadian, negara tujuan, dan keluhan melalui
                formulir online kami.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-2.5">
              <span className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs">
                2
              </span>
              <h3 className="font-bold text-base text-white">
                Verifikasi 1x24 Jam
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tim advokasi menghubungi Anda atau keluarga untuk menelaah bukti
                dan opsi langkah hukum.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-2.5">
              <span className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold text-xs">
                3
              </span>
              <h3 className="font-bold text-base text-white">Pendampingan</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Mediasi agensi, koordinasi dengan KBRI/KJRI, kementerian
                terkait, atau mitra serikat di luar negeri.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-2.5">
              <span className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
                4
              </span>
              <h3 className="font-bold text-base text-white">Pemenuhan Hak</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Pencairan sisa upah, pengembalian dokumen paspor, hingga
                pemulangan aman ke kampung halaman.
              </p>
            </div>
          </div>

          {/* Kotak Aksi & Cek Tiket Cepat */}
          <div className="pt-8 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <Link href="/pengaduan" className="w-full sm:w-auto">
                <Button
                  variant="emergency"
                  size="lg"
                  className="w-full sm:w-auto font-bold shadow-lg gap-2 text-sm sm:text-base py-6 px-8 rounded-2xl"
                >
                  <FileText className="w-4 h-4" />
                  Isi Formulir Pengaduan
                </Button>
              </Link>
              <a
                href="https://wa.me/6281930131498"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto font-semibold gap-2 border-white/40 text-white hover:bg-white/10 text-sm sm:text-base py-6 px-6 rounded-2xl"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  WhatsApp: +62 819-3013-1498
                </Button>
              </a>
            </div>

            {/* Quick Track Link */}
            <Link
              href="/pengaduan/tracking"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-200 hover:text-white underline underline-offset-4"
            >
              <Search className="w-4 h-4 text-blue-300" />
              <span>Sudah punya tiket? Cek status laporan Anda di sini →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 5. AGENDA & KEGIATAN LAPANGAN (INSPIRASI OAKHAVEN)      */}
      {/* ======================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 text-left">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-800">
              Kebersamaan di Desa Basis
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914] tracking-tight">
              Agenda Pertemuan & Aksi Lapangan
            </h2>
          </div>
          <Link
            href="/kegiatan"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#012914] hover:text-[#c8202f] transition-colors"
          >
            Lihat Semua Jadwal Kegiatan <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* List Agenda Bergaya Komunitas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Agenda 1 */}
          <div className="bg-white rounded-3xl p-6 border border-[#e6dfd5] shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-[#f4efe6] text-black">
                <Calendar className="w-3.5 h-3.5 text-[#c8202f]" />
                24 Oktober 2026
              </div>
              <h3 className="font-serif font-bold text-lg text-[#012914] leading-snug">
                Rembug Desa: Pencegahan Jeratan Hutang & Bahaya Calo TPPO
              </h3>
              <p className="text-xs text-neutral-900 leading-relaxed font-sans">
                Sosialisasi dan diskusi bersama keluarga calon buruh migran
                mengenai cara memeriksa izin agensi penempatan.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-neutral-800">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                Ponorogo, Jawa Timur
              </span>
              <span className="font-semibold text-[#012914]">Terbuka</span>
            </div>
          </div>

          {/* Agenda 2 */}
          <div className="bg-white rounded-3xl p-6 border border-[#e6dfd5] shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-[#f4efe6] text-black">
                <Calendar className="w-3.5 h-3.5 text-[#4a3fb5]" />
                02 November 2026
              </div>
              <h3 className="font-serif font-bold text-lg text-[#012914] leading-snug">
                Konsolidasi Solidaritas Purna Buruh Migran & Kelompok Tani
              </h3>
              <p className="text-xs text-neutral-900 leading-relaxed font-sans">
                Penguatan ekonomi mandiri desa melalui koperasi bersama dan
                pengelolaan hasil tani lokal.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-neutral-800">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                Cilacap, Jawa Tengah
              </span>
              <span className="font-semibold text-[#012914]">Anggota</span>
            </div>
          </div>

          {/* Agenda 3 */}
          <div className="bg-white rounded-3xl p-6 border border-[#e6dfd5] shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-[#f4efe6] text-black">
                <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                15 November 2026
              </div>
              <h3 className="font-serif font-bold text-lg text-[#012914] leading-snug">
                Kelas Daring: Mengenali Hak Kontrak Kerja di Hong Kong & Taiwan
              </h3>
              <p className="text-xs text-neutral-900 leading-relaxed font-sans">
                Pelatihan paralegal dasar bagi kawan-kawan yang sedang aktif
                bekerja di luar negeri via Zoom.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-neutral-800">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                Online / Daring
              </span>
              <span className="font-semibold text-[#012914]">Pendaftaran</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 6. CATATAN PERJUANGAN & KABAR TERBARU (EDITORIAL JOURNAL)*/}
      {/* ======================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 text-left">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-800">
              Publikasi & Sikap
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914] tracking-tight">
              Catatan Perjuangan & Kabar Terbaru
            </h2>
          </div>
          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#012914] hover:text-[#c8202f] transition-colors"
          >
            Buka Semua Arsip Tulisan <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Artikel 1: Mary Jane */}
          <article className="bg-white rounded-3xl border border-[#e6dfd5] overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group">
            {/* Image Placeholder Frame */}
            <div className="h-48 bg-[#eee7db] relative flex items-center justify-center p-6 text-center text-neutral-900 border-b border-[#e6dfd5]">
              <span className="absolute top-4 left-4 bg-[#c8202f] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                Pernyataan Sikap
              </span>
              <span className="text-xs font-medium text-neutral-800">
                [ Foto Liputan Mary Jane Veloso ]
              </span>
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-slate-400">
                  Advokasi Kebijakan
                </span>
                <h3 className="font-serif font-bold text-lg text-[#012914] group-hover:text-[#c8202f] transition-colors leading-snug">
                  16 Tahun Menanti Keadilan: Pembelaan Korban TPPO Mary Jane
                  Veloso
                </h3>
                <p className="text-xs text-neutral-900 line-clamp-3 leading-relaxed">
                  KABAR BUMI terus mendesak pembebasan penuh bagi Mary Jane yang
                  merupakan korban nyata sindikat perdagangan manusia
                  internasional.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-neutral-800">
                <span>02 Okt 2026</span>
                <Link
                  href="/berita"
                  className="font-bold text-[#012914] group-hover:underline flex items-center gap-1"
                >
                  Baca Selengkapnya <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Artikel 2: Hari Tani */}
          <article className="bg-white rounded-3xl border border-[#e6dfd5] overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group">
            <div className="h-48 bg-[#eee7db] relative flex items-center justify-center p-6 text-center text-neutral-900 border-b border-[#e6dfd5]">
              <span className="absolute top-4 left-4 bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                Kegiatan Daerah
              </span>
              <span className="text-xs font-medium text-neutral-800">
                [ Foto Rembug Tani & Desa ]
              </span>
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-slate-400">
                  Pemberdayaan Desa
                </span>
                <h3 className="font-serif font-bold text-lg text-[#012914] group-hover:text-emerald-700 transition-colors leading-snug">
                  Konsolidasi Hari Tani: Kedaulatan Tanah & Masa Depan Keluarga
                  Buruh
                </h3>
                <p className="text-xs text-neutral-900 line-clamp-3 leading-relaxed">
                  Mengapa isu buruh migran terikat dengan petani? Sulitnya lahan
                  dan lapangan kerja di desa menjadi akar utama migrasi paksa.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-neutral-800">
                <span>24 Sep 2026</span>
                <Link
                  href="/berita"
                  className="font-bold text-[#012914] group-hover:underline flex items-center gap-1"
                >
                  Baca Selengkapnya <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Artikel 3: Edukasi TPPO */}
          <article className="bg-white rounded-3xl border border-[#e6dfd5] overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group">
            <div className="h-48 bg-[#eee7db] relative flex items-center justify-center p-6 text-center text-neutral-900 border-b border-[#e6dfd5]">
              <span className="absolute top-4 left-4 bg-[#4a3fb5] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                Edukasi Aman
              </span>
              <span className="text-xs font-medium text-neutral-800">
                [ Infografis Modus Calo Online ]
              </span>
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-slate-400">
                  Literasi Pra-Berangkat
                </span>
                <h3 className="font-serif font-bold text-lg text-[#012914] group-hover:text-[#4a3fb5] transition-colors leading-snug">
                  Waspada Penipuan Kerja Online Scam & Modus Jalur Non-Resmi
                </h3>
                <p className="text-xs text-neutral-900 line-clamp-3 leading-relaxed">
                  Kenali ciri-ciri lowongan palsu dengan iming-iming gaji tinggi
                  tanpa syarat resmi. Simak cara melindungi diri sebelum tanda
                  tangan.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-neutral-800">
                <span>18 Sep 2026</span>
                <Link
                  href="/berita"
                  className="font-bold text-[#012914] group-hover:underline flex items-center gap-1"
                >
                  Baca Selengkapnya <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 7. SOLIDARITAS & GOTONG ROYONG (DUKUNGAN GERAKAN MANDIRI)*/}
      {/* ======================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#f3ece0] rounded-3xl p-8 sm:p-14 border border-[#e2d6c3] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c8202f] bg-[#f8e1e3] px-3.5 py-1 rounded-full">
              <HeartHandshake className="w-4 h-4 text-[#c8202f]" />
              Gerakan Mandiri Komunitas
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#012914]">
              Dukung Solidaritas & Perlindungan Kemanusiaan
            </h2>
            <p className="text-sm text-neutral-900 leading-relaxed font-sans">
              KABAR BUMI beroperasi mandiri tanpa sponsor komersial. Setiap
              bantuan Anda digunakan langsung untuk biaya operasional advokasi,
              rumah aman, serta pendampingan keluarga buruh migran yang
              menghadapi musibah.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Link href="/donasi" className="w-full sm:w-auto">
              <Button
                variant="default"
                size="lg"
                className="w-full font-bold text-sm sm:text-base px-8 py-6 rounded-2xl bg-[#012914] hover:bg-[#012914]/90 shadow-md"
              >
                Salurkan Donasi
              </Button>
            </Link>
            <Link href="/tentang" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full font-bold text-sm sm:text-base px-7 py-6 rounded-2xl border-slate-300 text-black hover:bg-white"
              >
                Transparansi Penggunaan
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
