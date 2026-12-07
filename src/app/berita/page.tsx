"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Newspaper,
  Search,
  Calendar,
  Tag,
  ArrowRight,
  FileText,
  AlertCircle,
  Share2,
  Bookmark,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface BeritaItem {
  id: string;
  judul: string;
  kategori: "Pernyataan Sikap" | "Siaran Pers" | "Kabar Daerah" | "Advokasi Kebijakan";
  tanggal: string;
  ringkasan: string;
  kontenLengkap: string[];
  penulis: string;
  relevan: string;
  unggulan?: boolean;
}

const DAFTAR_BERITA: BeritaItem[] = [
  {
    id: "mary-jane-veloso-16-tahun",
    judul:
      "16 Tahun Perjuangan Keadilan untuk Mary Jane Veloso: Korban Perdagangan Orang yang Tidak Boleh Dihukum Mati!",
    kategori: "Pernyataan Sikap",
    tanggal: "12 Oktober 2026",
    penulis: "Divisi Advokasi Internasional KABAR BUMI",
    relevan: "Advokasi TPPO & Korban Jeratan Sindikat Narkotika",
    unggulan: true,
    ringkasan:
      "KABAR BUMI bersama koalisi masyarakat sipil terus mendesak pemerintah Indonesia dan Filipina untuk memberikan keadilan sejati dan kebebasan bagi Mary Jane Veloso, seorang ibu dan buruh migran yang dijebak oleh sindikat TPPO.",
    kontenLengkap: [
      "Mary Jane Veloso telah mendekam di penjara selama lebih dari 16 tahun atas dakwaan yang sesungguhnya menempatkan dirinya sebagai korban tindak pidana perdagangan orang (TPPO), bukan pelaku kejahatan narkotika.",
      "Perekrutnya di Filipina, Maria Cristina Sergio dan Julius Lacanilao, telah divonis bersalah oleh pengadilan Filipina atas tindak pidana penipuan dan perdagangan manusia terhadap perempuan pencari kerja.",
      "KABAR BUMI menegaskan bahwa prinsip 'non-punishment principle' (prinsip tidak menghukum korban perdagangan orang) yang termaktub dalam Konvensi PBB dan hukum internasional wajib dihormati oleh pemerintah Indonesia.",
      "Kami menyerukan solidaritas tak henti dari seluruh keluarga buruh migran Indonesia untuk terus menyuarakan: Bebaskan Mary Jane! Lindungi buruh migran dari jeratan sindikat gelap!",
    ],
  },
  {
    id: "hentikan-overcharging-hongkong-taiwan",
    judul:
      "Hentikan Praktik Pemotongan Gaji Liar (Overcharging) terhadap Pekerja Migran di Hong Kong dan Taiwan",
    kategori: "Siaran Pers",
    tanggal: "28 September 2026",
    penulis: "Sekretariat Nasional KABAR BUMI",
    relevan: "Perlindungan Hak Finansial & Pemotongan Gaji Agensi",
    unggulan: false,
    ringkasan:
      "Masih maraknya agensi penempatan yang memotong gaji buruh migran hingga 70-80% selama 6 bulan pertama merupakan bentuk perbudakan utang modern yang melanggar UU No. 18 Tahun 2017.",
    kontenLengkap: [
      "KABAR BUMI menerima puluhan laporan dari kawan-kawan pekerja migran di Hong Kong dan Taiwan yang gajinya ludes dipotong oleh lembaga keuangan perantara bentukan agensi.",
      "Meskipun aturan biaya penempatan nol (zero placement fee) telah diatur dalam regulasi resmi, di lapangan calon pekerja tetap dipaksa menandatangani surat utang fiktif sebelum paspor diserahkan.",
      "Kami mendesak Kementerian Ketenagakerjaan dan BP2MI untuk mencabut izin operasional P3MI nakal yang terbukti bekerja sama dengan sindikat rentenir agensi luar negeri.",
    ],
  },
  {
    id: "rembug-tani-purna-migran-desa",
    judul:
      "Rembug Akbar Purna Buruh Migran & Kelompok Tani: Membangun Kedaulatan Pangan untuk Hentikan Migrasi Paksa",
    kategori: "Kabar Daerah",
    tanggal: "15 September 2026",
    penulis: "KABAR BUMI Cabang Ponorogo & Wonosobo",
    relevan: "Pemberdayaan Ekonomi & Solidaritas Petani Desa",
    unggulan: false,
    ringkasan:
      "Purna buruh migran bersama keluarga petani di basis desa menyelenggarakan rembug lumbung pangan bersama, memperkuat pengelolaan lahan pertanian agar warga desa tidak lagi terpaksa pergi ke luar negeri.",
    kontenLengkap: [
      "Di Kabupaten Wonosobo dan Ponorogo, ratusan keluarga mantan pekerja migran berkumpul merumuskan model koperasi mandiri pengelolaan komoditas pertanian lokal.",
      "Bagi KABAR BUMI, isu buruh migran tidak dapat dipisahkan dari nasib kaum tani. Migrasi massal ke luar negeri terjadi karena desa-desa kehilangan daya dukung ekonomi dan lahan garapan.",
      "Melalui inisiatif tabungan kolektif purna migran, warga kini mengelola pembibitan organik dan peternakan terpadu yang mempekerjakan puluhan pemuda desa setempat.",
    ],
  },
  {
    id: "evaluasi-sistem-penempatan-siskop2mi",
    judul:
      "Catatan Kritis KABAR BUMI atas Kebijakan Digitalisasi Penempatan: Sistem Online Belum Menjawab Jeratan Calo Lapangan",
    kategori: "Advokasi Kebijakan",
    tanggal: "02 September 2026",
    penulis: "Divisi Riset & Kebijakan Publik KABAR BUMI",
    relevan: "Tata Kelola Kebijakan & Perlindungan Digital",
    unggulan: false,
    ringkasan:
      "Digitalisasi layanan penempatan pekerja migran dinilai belum menyentuh akar masalah percaloan di pedesaan pelosok yang minim akses internet dan minim literasi digital.",
    kontenLengkap: [
      "Sistem verifikasi daring sering kali hanya menjadi formalitas administratif di atas kertas, sementara proses rekrutmen di tingkat dusun tetap dikuasai oleh calo perorangan.",
      "Banyak calon pekerja migran yang akun digitalnya dipegang dan dikendalikan sepenuhnya oleh calo, sehingga mereka tidak mengetahui isi kontrak kerja yang sebenarnya.",
      "KABAR BUMI merekomendasikan pembentukan posko layanan pendampingan tatap muka resmi berbasis desa dengan melibatkan serikat buruh migran lokal.",
    ],
  },
  {
    id: "pemulangan-jenazah-flores-ntt",
    judul:
      "Solidaritas Kemanusiaan: Advokasi Pemulangan Pekerja Migran Non-Prosedural Asal NTT yang Wafat di Malaysia",
    kategori: "Kabar Daerah",
    tanggal: "20 Agustus 2026",
    penulis: "Posko Bantuan KABAR BUMI Flobamora",
    relevan: "Advokasi Kasus Kematian & Pendampingan Hak Ahli Waris",
    unggulan: false,
    ringkasan:
      "Setelah 2 pekan tertahan akibat kendala dokumen, jenazah almarhum pekerja kebun asal Flores Timur akhirnya berhasil dipulangkan ke kampung halaman berkat gotong royong jaringan advokasi.",
    kontenLengkap: [
      "Almarhum mengalami kecelakaan kerja di perkebunan kelapa sawit tanpa perlindungan asuransi resmi karena diberangkatkan melalui jalur ilegal oleh sponsor lokal.",
      "Jaringan relawan KABAR BUMI di Malaysia berkoordinasi intensif dengan perwakilan konsuler dan keluarga di NTT untuk mengurus pembebasan biaya rumah sakit dan kargo jenazah.",
      "KABAR BUMI mengingatkan pemerintah bahwa tragedi kepulangan peti jenazah buruh migran asal NTT harus disikapi dengan tindakan tegas menumpas jaringan mafia perdagangan manusia di jalur penyeberangan laut.",
    ],
  },
];

const KATEGORI_TABS = [
  "Semua",
  "Pernyataan Sikap",
  "Siaran Pers",
  "Kabar Daerah",
  "Advokasi Kebijakan",
] as const;

export default function BeritaPage() {
  const [selectedKategori, setSelectedKategori] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeBeritaDetail, setActiveBeritaDetail] = useState<BeritaItem | null>(null);

  // Filter berita
  const filteredBerita = useMemo(() => {
    return DAFTAR_BERITA.filter((item) => {
      const matchKategori =
        selectedKategori === "Semua" || item.kategori === selectedKategori;
      const matchQuery =
        searchQuery === "" ||
        item.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ringkasan.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.penulis.toLowerCase().includes(searchQuery.toLowerCase());
      return matchKategori && matchQuery;
    });
  }, [selectedKategori, searchQuery]);

  const beritaUnggulan = DAFTAR_BERITA.find((item) => item.unggulan) || DAFTAR_BERITA[0];

  return (
    <div className="bg-[#fbf9f5] text-black min-h-screen flex flex-col pb-24">
      {/* 1. HERO HEADER: SUARA & SIKAP */}
      <section className="relative pt-12 md:pt-20 pb-16 border-b border-[#eee7db] overflow-hidden">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-[#f3ece0] blur-3xl pointer-events-none opacity-60" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-[#ebe3d5] blur-3xl pointer-events-none opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf3ed] border border-[#a9ceb8] text-xs font-bold text-[#012914]">
              <Newspaper className="w-3.5 h-3.5 text-[#012914]" />
              Kabar, Sikap & Rilis Media
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.15] text-[#012914]">
              Suara Perjuangan, <br className="hidden sm:inline" />
              Sikap Resmi KABAR BUMI.
            </h1>

            <p className="text-base sm:text-lg text-neutral-900 leading-relaxed font-sans">
              Dokumentasi pernyataan sikap politik organisasi, siaran pers kasus
              advokasi buruh migran, dan warta kegiatan dari simpul-simpul desa
              basis di seluruh pelosok.
            </p>

            {/* Kotak Narahubung Media */}
            <div className="p-4 rounded-2xl bg-white border border-[#e6dfd5] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-[#c8202f]" />
                <span className="font-semibold text-neutral-900">
                  Untuk Permohonan Wawancara & Liputan Media:
                </span>
              </div>
              <a
                href="https://wa.me/6281234567890?text=Halo%20Humas%20KABAR%20BUMI,%20saya%20dari%20media%20ingin%20mengonfirmasi%20siaran%20pers"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#012914] underline hover:text-[#c8202f] transition-colors"
              >
                Kontak Humas: +62 812-3456-7890
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BERITA SOROTAN / EDITORIAL UTAMA (HERO STORY) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#e6dfd5] shadow-sm hover:shadow-md transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="px-3 py-1 rounded-full bg-[#c8202f] text-white font-bold">
                  {beritaUnggulan.kategori}
                </span>
                <span className="flex items-center gap-1.5 text-neutral-700">
                  <Calendar className="w-3.5 h-3.5" />
                  {beritaUnggulan.tanggal}
                </span>
                <span className="text-neutral-500">•</span>
                <span className="text-neutral-800">{beritaUnggulan.penulis}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-[#012914] leading-snug">
                {beritaUnggulan.judul}
              </h2>

              <p className="text-sm sm:text-base text-neutral-900 leading-relaxed font-sans">
                {beritaUnggulan.ringkasan}
              </p>

              <div className="pt-2 flex items-center gap-4">
                <Button
                  onClick={() => setActiveBeritaDetail(beritaUnggulan)}
                  variant="default"
                  size="default"
                  className="gap-2 font-bold"
                >
                  Baca Pernyataan Sikap Lengkap
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#f3ece0] rounded-2xl p-6 border border-[#e2d6c3] space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                Poin Kunci Sikap:
              </p>
              <ul className="space-y-2.5 text-xs text-neutral-900">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                  <span>Prinsip non-punishment bagi korban TPPO harus ditegakkan.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                  <span>Pengadilan Filipina telah membuktikan adanya perdagangan orang.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                  <span>Seruan grasi kemanusiaan dari Presiden RI.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FILTER & PENCARIAN BERITA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#eee7db]">
          {/* Tab Kategori */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {KATEGORI_TABS.map((kat) => {
              const isActive = selectedKategori === kat;
              return (
                <button
                  key={kat}
                  onClick={() => setSelectedKategori(kat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#012914] text-white"
                      : "bg-white text-black hover:bg-[#f3ece0] border border-[#e6dfd5]"
                  }`}
                >
                  {kat}
                </button>
              );
            })}
          </div>

          {/* Form Pencarian */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Cari rilis atau isu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white rounded-xl border border-[#e6dfd5] text-xs sm:text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#012914]"
            />
          </div>
        </div>
      </section>

      {/* 4. GRID ARSIP BERITA & RILIS PERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 w-full flex-1">
        {filteredBerita.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#e6dfd5] p-8">
            <p className="text-base font-serif font-bold text-neutral-800">
              Tidak ditemukan berita untuk kata kunci atau kategori tersebut.
            </p>
            <p className="text-xs text-neutral-600 mt-1">
              Coba gunakan istilah pencarian lain atau pilih kategori &apos;Semua&apos;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBerita.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-3xl border border-[#e6dfd5] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold px-3 py-1 rounded-full bg-[#eaf3ed] text-[#012914]">
                      {item.kategori}
                    </span>
                    <span className="text-neutral-600 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.tanggal}
                    </span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#012914] leading-snug hover:text-[#c8202f] transition-colors cursor-pointer"
                      onClick={() => setActiveBeritaDetail(item)}>
                    {item.judul}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-sans line-clamp-3">
                    {item.ringkasan}
                  </p>
                </div>

                <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <span className="text-[11px] text-neutral-600 truncate max-w-[160px]">
                    {item.relevan}
                  </span>
                  <button
                    onClick={() => setActiveBeritaDetail(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#012914] hover:text-[#c8202f] transition-colors"
                  >
                    Selengkapnya
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 5. MODAL DETAIL BACA ARTIKEL / SIKAP */}
      {activeBeritaDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#e6dfd5] my-8 relative max-h-[90vh] overflow-y-auto">
            {/* Header Modal */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#eee7db]">
              <div className="space-y-1">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#eaf3ed] text-[#012914]">
                  {activeBeritaDetail.kategori}
                </span>
                <p className="text-xs text-neutral-600 mt-2">
                  Dipublikasikan: {activeBeritaDetail.tanggal} • {activeBeritaDetail.penulis}
                </p>
              </div>
              <button
                onClick={() => setActiveBeritaDetail(null)}
                className="p-1.5 rounded-xl hover:bg-neutral-100 text-neutral-500 hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Isi Konten */}
            <div className="pt-5 space-y-4">
              <h2 className="text-xl sm:text-2xl font-serif font-black text-[#012914] leading-snug">
                {activeBeritaDetail.judul}
              </h2>

              <div className="space-y-3 text-sm sm:text-base text-neutral-900 leading-relaxed font-sans">
                {activeBeritaDetail.kontenLengkap.map((paragraf, pIdx) => (
                  <p key={pIdx}>{paragraf}</p>
                ))}
              </div>

              {/* Box Aksi Solidaritas */}
              <div className="pt-4 border-t border-[#eee7db] bg-[#faf8f5] p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <span className="text-neutral-700">
                  Ingin bersolidaritas atau butuh bantuan serupa?
                </span>
                <Link href="/pengaduan" onClick={() => setActiveBeritaDetail(null)}>
                  <Button variant="emergency" size="sm" className="font-bold">
                    Laporkan Kasus
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
