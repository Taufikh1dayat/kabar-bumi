"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  AlertCircle,
  Send,
  CheckCircle2,
  Building2,
  Globe,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const SIMPUL_DAERAH = [
  {
    wilayah: "Sekretariat Nasional (Pusat)",
    alamat: "Jl. Raya Kampung Melayu Timur, Jakarta Timur, DKI Jakarta",
    kontak: "+62 812-3456-7890",
    email: "sekretariat@kabarbumi.or.id",
    layanan: "Koordinasi Nasional, Advokasi Kementerian/BP2MI & Rilis Media",
  },
  {
    wilayah: "Simpul Basis Jawa Timur",
    alamat: "Desa Sukorejo, Kec. Sukorejo, Kab. Ponorogo & Kab. Blitar",
    kontak: "+62 813-9012-3456",
    email: "jatim@kabarbumi.or.id",
    layanan: "Pendampingan Purna Migran, Koperasi Desa & Kelompok Tani",
  },
  {
    wilayah: "Simpul Basis Jawa Tengah",
    alamat: "Kec. Kalikajar, Kab. Wonosobo & Kec. Kroya, Kab. Cilacap",
    kontak: "+62 815-7890-1234",
    email: "jateng@kabarbumi.or.id",
    layanan: "Sekolah Buruh Migran, Cek Legalitas P3MI & Advokasi Gaji",
  },
  {
    wilayah: "Simpul Basis NTT (Flobamora)",
    alamat: "Larantuka, Kab. Flores Timur, Nusa Tenggara Timur",
    kontak: "+62 812-6543-2109",
    email: "ntt@kabarbumi.or.id",
    layanan: "Mitigasi TPPO Perbatasan & Solidaritas Pemulangan",
  },
];

export default function KontakPage() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [topik, setTopik] = useState("Konsultasi Umum & Informasi");
  const [pesan, setPesan] = useState("");
  const [terkirim, setTerkirim] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !pesan.trim()) return;
    setTerkirim(true);
  };

  return (
    <div className="bg-[#fbf9f5] text-black min-h-screen flex flex-col pb-24">
      {/* 1. HERO HEADER */}
      <section className="relative pt-12 md:pt-20 pb-16 border-b border-[#eee7db] overflow-hidden">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-[#f3ece0] blur-3xl pointer-events-none opacity-60" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-[#ebe3d5] blur-3xl pointer-events-none opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf3ed] border border-[#a9ceb8] text-xs font-bold text-[#012914]">
              <MapPin className="w-3.5 h-3.5 text-[#012914]" />
              Sekretariat & Simpul Cabang
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.15] text-[#012914]">
              Terhubung Langsung <br className="hidden sm:inline" />
              Dengan Kami.
            </h1>

            <p className="text-base sm:text-lg text-neutral-900 leading-relaxed font-sans">
              Apakah Anda ingin berkolaborasi dalam pendidikan desa, mengundang
              narasumber, atau membutuhkan kontak simpul daerah KABAR BUMI?
              Silakan hubungi sekretariat kami di bawah ini.
            </p>

            {/* Banner Pengalihan Kasus Darurat */}
            <div className="p-4 sm:p-5 rounded-2xl bg-red-50 border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3">
                <ShieldAlert className="w-5 h-5 text-[#c8202f] flex-shrink-0 mt-0.5 sm:mt-0" />
                <div className="text-xs sm:text-sm text-red-950">
                  <strong>Khusus Pengaduan Kasus Darurat & TPPO:</strong> Gunakan
                  formulir terenkripsi agar data korban terlindungi dan langsung
                  mendapat nomor tiket.
                </div>
              </div>
              <Link href="/pengaduan" className="flex-shrink-0">
                <Button variant="emergency" size="sm" className="font-bold gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  Form Pengaduan
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GRID KONTAK UTAMA & FORM PESAN UMUM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Kolom Kiri: Info Kontak Cepat */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#012914] text-white rounded-3xl p-7 sm:p-9 shadow-xl space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  Jalur Komunikasi
                </span>
                <h2 className="text-2xl font-serif font-bold text-white">
                  Kantor Pusat & Hotline
                </h2>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">
                      Hotline WhatsApp (24 Jam Darurat)
                    </p>
                    <a
                      href="https://wa.me/6281234567890"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-white hover:text-emerald-300 transition-colors"
                    >
                      +62 812-3456-7890
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">Surel Resmi Lembaga</p>
                    <a
                      href="mailto:sekretariat@kabarbumi.or.id"
                      className="font-bold text-white hover:text-emerald-300 transition-colors"
                    >
                      sekretariat@kabarbumi.or.id
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">
                      Jam Layanan Sekretariat Tatap Muka
                    </p>
                    <p className="font-semibold text-white">
                      Senin – Jumat, 09.00 – 17.00 WIB
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Layanan darurat kasus tetap siaga 24 jam via Hotline.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">Media Sosial Resmi</p>
                    <p className="font-semibold text-white">
                      Facebook: Kabar Bumi Pusat (kabarbumipusat)
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15">
                <a
                  href="https://wa.me/6281234567890?text=Halo%20KABAR%20BUMI,%20saya%20ingin%20bertanya%20seputar%20kegiatan%20atau%20pendampingan"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full gap-2 font-bold bg-white text-[#012914] hover:bg-emerald-50"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat WhatsApp Sekretariat
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Formulir Pesan Umum */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-[#e6dfd5] shadow-sm">
            {terkirim ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#eaf3ed] text-[#012914] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#012914]">
                  Pesan Anda Telah Kami Terima
                </h3>
                <p className="text-sm text-neutral-800 max-w-md mx-auto">
                  Terima kasih, <strong>{nama}</strong>. Pengurus sekretariat
                  KABAR BUMI akan meninjau pesan Anda terkait{" "}
                  <strong>{topik}</strong> dan menghubungi Anda kembali dalam
                  1x24 jam kerja.
                </p>
                <div className="pt-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setTerkirim(false);
                      setNama("");
                      setEmail("");
                      setPesan("");
                    }}
                  >
                    Kirim Pesan Lainnya
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1 border-b border-[#eee7db] pb-4">
                  <h2 className="text-2xl font-serif font-bold text-[#012914]">
                    Kirim Pesan ke Sekretariat
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-700">
                    Untuk keperluan kerja sama jaringan NGO, liputan media,
                    undangan edukasi desa, atau relawan.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="kontak-nama"
                      className="text-xs font-bold text-black block"
                    >
                      Nama Lengkap / Lembaga *
                    </label>
                    <input
                      id="kontak-nama"
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Contoh: Siti Aminah / LBH Desa"
                      className="w-full rounded-xl border border-[#e6dfd5] bg-[#faf8f5] px-4 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#012914]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="kontak-email"
                      className="text-xs font-bold text-black block"
                    >
                      Email atau Nomor WhatsApp *
                    </label>
                    <input
                      id="kontak-email"
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com / 0812..."
                      className="w-full rounded-xl border border-[#e6dfd5] bg-[#faf8f5] px-4 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#012914]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="kontak-topik"
                    className="text-xs font-bold text-black block"
                  >
                    Keperluan
                  </label>
                  <select
                    id="kontak-topik"
                    value={topik}
                    onChange={(e) => setTopik(e.target.value)}
                    className="w-full rounded-xl border border-[#e6dfd5] bg-[#faf8f5] px-4 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#012914]"
                  >
                    <option value="Konsultasi Umum & Informasi">
                      Konsultasi Umum & Informasi
                    </option>
                    <option value="Undangan Edukasi Desa / Sekolah Migran">
                      Undangan Edukasi Desa / Sekolah Migran
                    </option>
                    <option value="Kerja Sama Jaringan NGO & Serikat">
                      Kerja Sama Jaringan NGO & Serikat
                    </option>
                    <option value="Wawancara & Konfirmasi Media">
                      Wawancara & Konfirmasi Media
                    </option>
                    <option value="Pendaftaran Relawan Pendamping">
                      Pendaftaran Relawan Pendamping
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="kontak-pesan"
                    className="text-xs font-bold text-black block"
                  >
                    Isi Pesan *
                  </label>
                  <textarea
                    id="kontak-pesan"
                    required
                    rows={5}
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                    placeholder="Tuliskan pertanyaan, rencana agenda, atau maksud pesan Anda..."
                    className="w-full rounded-xl border border-[#e6dfd5] bg-[#faf8f5] px-4 py-3 text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#012914]"
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  className="w-full sm:w-auto gap-2 font-bold"
                >
                  <Send className="w-4 h-4" />
                  Kirim Pesan Sekarang
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. SIMPUL CABANG DAERAH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 w-full">
        <div className="max-w-2xl mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-700">
            Jaringan Daerah
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
            Titik Simpul & Posko Wilayah
          </h2>
          <p className="text-sm sm:text-base text-neutral-900">
            Untuk mempermudah keluarga di desa menjangkau pendampingan tatap
            muka terdekat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SIMPUL_DAERAH.map((simpul, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-7 border border-[#e6dfd5] shadow-xs space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#012914]" />
                <h3 className="text-lg font-serif font-bold text-[#012914]">
                  {simpul.wilayah}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-900 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#c8202f] flex-shrink-0 mt-0.5" />
                <span>{simpul.alamat}</span>
              </p>
              <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-neutral-800">
                <span className="font-semibold">📞 {simpul.kontak}</span>
                <span className="font-semibold">✉️ {simpul.email}</span>
              </div>
              <p className="text-xs text-neutral-700 italic">
                Fokus: {simpul.layanan}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
