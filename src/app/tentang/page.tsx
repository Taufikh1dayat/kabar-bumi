import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  Heart,
  Users,
  Compass,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  BookOpen,
  Scale,
  Handshake,
  Building2,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Tentang Kami | KABAR BUMI",
  description:
    "Mengenal Keluarga Besar Buruh Migran Indonesia (KABAR BUMI). Organisasi massa yang memperjuangkan perlindungan, hak, dan keadilan buruh migran beserta keluarganya.",
};

const SEBARAN_DAERAH = [
  {
    provinsi: "Jawa Timur",
    daerah: "Ponorogo, Blitar, Banyuwangi, Malang, Tulungagung",
    fokus: "Basis serikat purna migran & advokasi kelompok tani keluarga",
    total: "10 Desa",
  },
  {
    provinsi: "Jawa Tengah",
    daerah: "Wonosobo, Cilacap, Kebumen, Banyumas, Brebes",
    fokus: "Pendidikan pra-keberangkatan & pencegahan jeratan calo/TPPO",
    total: "8 Desa",
  },
  {
    provinsi: "Jawa Barat",
    daerah: "Indramayu, Cirebon, Karawang, Cianjur, Sukabumi",
    fokus: "Pendampingan hukum dokumen & penanganan gaji tertahan",
    total: "5 Desa",
  },
  {
    provinsi: "Nusa Tenggara Timur (NTT)",
    daerah: "Flores Timur, Lembata, Belu, Kupang",
    fokus: "Mitigasi kerentanan perdagangan orang & jaringan pemulangan",
    total: "2 Komunitas Basis",
  },
];

const STRUKTUR_ORGANISASI = [
  {
    divisi: "Dewan Pengurus Kolektif Pusat",
    peran: "Pengarah Kebijakan & Strategi Perjuangan",
    deskripsi:
      "Memimpin konsolidasi nasional, menentukan sikap politik organisasi, dan membangun koalisi advokasi buruh migran di tingkat nasional dan internasional.",
    icon: Compass,
  },
  {
    divisi: "Divisi Advokasi & Bantuan Hukum",
    peran: "Pendampingan Kasus Litigasi & Non-Litigasi",
    deskripsi:
      "Menerima laporan darurat, menginvestigasi sengketa ketenagakerjaan, mendampingi korban TPPO, dan berkoordinasi dengan kementerian, BP2MI, serta KBRI/KJRI.",
    icon: Scale,
  },
  {
    divisi: "Divisi Edukasi & Pengorganisasian Basis",
    peran: "Sekolah Buruh Migran & Penguatan Desa",
    deskripsi:
      "Menyelenggarakan pelatihan literasi kontrak kerja, pembekalan hak pekerja perempuan, dan mengorganisir keluarga buruh migran di tingkat rukun desa.",
    icon: BookOpen,
  },
  {
    divisi: "Divisi Pemberdayaan Ekonomi & Kedaulatan",
    peran: "Solidaritas Petani & Usaha Mandiri Purna",
    deskripsi:
      "Menjembatani buruh migran purna dengan pengelolaan lahan pertanian produktif di desa guna memutus rantai ketergantungan migrasi paksa.",
    icon: Handshake,
  },
];

export default function TentangPage() {
  return (
    <div className="bg-[#fbf9f5] text-black min-h-screen flex flex-col pb-24">
      {/* 1. HERO HEADER: IDENTITAS & SLOGAN */}
      <section className="relative pt-12 md:pt-20 pb-16 border-b border-[#eee7db] overflow-hidden">
        {/* Soft atmospheric background lights */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-[#f3ece0] blur-3xl pointer-events-none opacity-60" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-[#ebe3d5] blur-3xl pointer-events-none opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf3ed] border border-[#a9ceb8] text-xs font-bold text-[#012914]">
              <Sparkles className="w-3.5 h-3.5 text-[#012914]" />
              Mengenal Gerakan KABAR BUMI
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.15] text-[#012914]">
              Rumah Solidaritas, <br className="hidden sm:inline" />
              Suara Sejati Buruh Migran.
            </h1>

            <p className="text-base sm:text-lg text-neutral-900 leading-relaxed font-sans">
              <strong>KABAR BUMI</strong> (Keluarga Besar Buruh Migran
              Indonesia) adalah organisasi massa mandiri yang lahir dari rahim
              perjuangan para buruh migran, purna migran, serta keluarganya di
              desa-desa penyuplai tenaga kerja.
            </p>

            {/* Slogan Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#e6dfd5] shadow-sm flex items-start sm:items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#012914] text-white flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Slogan Perjuangan Kami
                </p>
                <p className="text-sm sm:text-base font-serif font-bold text-[#012914]">
                  &ldquo;Akhiri Migrasi Paksa! Ciptakan Lapangan Kerja Layak di
                  Indonesia.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LATAR BELAKANG & SEJARAH SINGKAT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Kolom Kiri: Narasi Sejarah */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-700">
                Latar Belakang
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
                Mengapa Kami Berdiri dan Bergerak?
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-900 leading-relaxed">
              Selama puluhan tahun, buruh migran Indonesia diposisikan sekadar
              sebagai &ldquo;pahlawan devisa&rdquo; yang menyumbang ratusan
              triliun rupiah bagi perekonomian negara. Namun di balik gelar
              tersebut, buruh migran dan keluarganya kerap menghadapi jeratan
              utang calo ilegal, manipulasi kontrak kerja, tindak kekerasan,
              hingga ancaman Tindak Pidana Perdagangan Orang (TPPO).
            </p>

            <p className="text-sm sm:text-base text-neutral-900 leading-relaxed">
              KABAR BUMI percaya bahwa <strong>migrasi keluar negeri bukan pilihan bebas</strong>,
              melainkan bentuk keterpaksaan akibat sempitnya lapangan pekerjaan
              yang layak, hilangnya tanah produktif, dan minimnya perlindungan
              sosial di desa-desa Indonesia.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white border border-[#e6dfd5]">
                <div className="text-2xl font-serif font-black text-[#012914]">
                  Organisasi Mandiri
                </div>
                <p className="text-xs text-neutral-800 mt-1">
                  Bebas dari iklan komersial agensi dan kepentingan politik praktis.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#e6dfd5]">
                <div className="text-2xl font-serif font-black text-[#c8202f]">
                  Berakar di Desa
                </div>
                <p className="text-xs text-neutral-800 mt-1">
                  Bergerak langsung bersama komunitas petani dan keluarga migran.
                </p>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Bingkai Foto Kebersamaan */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden bg-[#eee7db] border-4 border-white shadow-xl aspect-[4/5] group">
              <Image
                src="/images/kegiatan/imigran-utama.jpeg"
                alt="Pertemuan Paguyuban Buruh Migran KABAR BUMI"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md text-black shadow-lg">
                <p className="text-xs font-bold text-[#012914]">
                  Konsolidasi Ranting Desa
                </p>
                <p className="text-[11px] text-neutral-800 mt-0.5">
                  Pertemuan berkala rembug desa purna buruh migran dan keluarga
                  untuk saling menjaga.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISI & MISI RESMI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-28 w-full">
        <div className="rounded-3xl bg-[#012914] text-white p-8 sm:p-14 lg:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Arah & Tujuan
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white">
              Visi & Misi Perjuangan
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Pedoman langkah KABAR BUMI dalam memperjuangkan kedaulatan dan
              martabat kaum buruh migran Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
            {/* Kartu Visi */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/15 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-serif font-bold text-lg">
                  V
                </div>
                <h3 className="text-xl font-serif font-bold text-white">
                  Visi Organisasi
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                Terwujudnya perlindungan sejati, pemenuhan hak asasi, dan
                kehidupan bermartabat bagi buruh migran Indonesia serta
                keluarganya, menuju berakhirnya pemaksaan migrasi melalui
                penciptaan lapangan kerja yang berkeadilan di tanah air.
              </p>
            </div>

            {/* Kartu Misi */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/15 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-serif font-bold text-lg">
                  M
                </div>
                <h3 className="text-xl font-serif font-bold text-white">
                  Misi Utama
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>
                    Memberikan pendampingan hukum dan psikososial bebas biaya bagi
                    buruh migran korban sengketa dan TPPO.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>
                    Membangun pendidikan kritis dan literasi hukum bagi calon buruh
                    migran dan keluarganya di desa basis.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>
                    Menggalang solidaritas bersama gerakan tani dan serikat pekerja
                    untuk mendorong reforma agraria dan kedaulatan ekonomi.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STRUKTUR & PEMBAGIAN KERJA KOLEKTIF */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-28 w-full">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-700">
            Pengorganisasian
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
            Struktur Kerja Kolektif
          </h2>
          <p className="text-sm sm:text-base text-neutral-900">
            Dikelola secara gotong royong oleh para purna buruh migran dan aktivis
            pendamping kemanusiaan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STRUKTUR_ORGANISASI.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 sm:p-8 border border-[#e6dfd5] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#eaf3ed] text-[#012914] flex items-center justify-center">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#c8202f]">
                      {item.peran}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-[#012914] mt-0.5">
                      {item.divisi}
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-900 leading-relaxed font-sans">
                    {item.deskripsi}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. SEBARAN BASIS DESA & KOMUNITAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-28 w-full">
        <div className="bg-[#f3ece0] rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#e2d6c3] shadow-sm">
          <div className="max-w-3xl mb-10 space-y-2 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-800">
              Akar Rumput
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
              25 Desa Basis di 4 Provinsi
            </h2>
            <p className="text-sm sm:text-base text-neutral-900">
              KABAR BUMI hadir langsung di desa-desa penyuplai buruh migran terbesar
              untuk memberikan perlindungan langsung dari titik awal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SEBARAN_DAERAH.map((wilayah, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#e6dfd5] space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-serif font-bold text-[#012914] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#c8202f]" />
                    {wilayah.provinsi}
                  </h3>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#eaf3ed] text-[#012914]">
                    {wilayah.total}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-700">
                    Daerah Operasi:
                  </p>
                  <p className="text-sm text-neutral-900 font-medium">
                    {wilayah.daerah}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs text-neutral-800 italic">
                    Fokus: {wilayah.fokus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION: BERSAMA MEMBELA HAK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-24 w-full">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e6dfd5] shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#012914]">
              Butuh Pendampingan Kasus atau Ingin Bergabung?
            </h3>
            <p className="text-sm sm:text-base text-neutral-900">
              Pintu KABAR BUMI selalu terbuka bagi seluruh pekerja migran dan
              keluarga di tanah air maupun di perantauan.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <Link href="/pengaduan" className="w-full sm:w-auto">
              <Button
                variant="emergency"
                size="lg"
                className="w-full sm:w-auto gap-2 font-bold shadow-md"
              >
                <AlertCircle className="w-4 h-4" />
                Layanan Pengaduan
              </Button>
            </Link>
            <Link href="/kontak" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto gap-2 border-neutral-300 text-black hover:bg-neutral-100 font-semibold"
              >
                Hubungi Sekretariat
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
