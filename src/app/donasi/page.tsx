"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  HeartHandshake,
  ShieldCheck,
  Copy,
  Check,
  Landmark,
  FileSpreadsheet,
  AlertCircle,
  ArrowRight,
  Users,
  Stethoscope,
  Scale,
  Plane,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const PROGRAM_DONASI = [
  {
    id: "dana-darurat-pemulangan",
    judul: "Dana Darurat Pemulangan & Evakuasi Korban TPPO",
    target: "Rp 50.000.000",
    terkumpul: "Rp 34.250.000",
    persen: 68,
    deskripsi:
      "Biaya tiket kepulangan mendesak, akomodasi shelter aman sementara, dan pengurusan dokumen perjalanan bagi buruh migran yang melarikan diri dari kekerasan atau penyekapan.",
    icon: Plane,
    prioritas: "Mendesak",
  },
  {
    id: "bantuan-hukum-advokasi",
    judul: "Advokasi Hukum & Pendampingan Kasus Gaji Tertahan",
    target: "Rp 35.000.000",
    terkumpul: "Rp 24.800.000",
    persen: 71,
    deskripsi:
      "Operasional tim paralegal desa, penerjemah dokumen kontrak kerja, transportasi sidang, serta koordinasi lintas batas dengan serikat buruh di negara penempatan.",
    icon: Scale,
    prioritas: "Aktif",
  },
  {
    id: "solidaritas-bencana-keluarga",
    judul: "Solidaritas Bencana & Kesehatan Keluarga Buruh Migran",
    target: "Rp 40.000.000",
    terkumpul: "Rp 31.600.000",
    persen: 79,
    deskripsi:
      "Bantuan sembako darurat, obat-obatan, dan pemulihan psikososial bagi keluarga buruh migran di NTT (Flores) dan kantong-kantong desa yang terdampak bencana.",
    icon: Stethoscope,
    prioritas: "Solidaritas",
  },
];

const REKENING_RESMI = [
  {
    bank: "Bank Mandiri",
    nomor: "137-00-1892450-1",
    atasNama: "Perkumpulan Keluarga Besar Buruh Migran Indonesia (KABAR BUMI)",
    kode: "008",
  },
  {
    bank: "Bank Rakyat Indonesia (BRI)",
    nomor: "0412-01-002938-56-4",
    atasNama: "KABAR BUMI - Dana Solidaritas Kemanusiaan",
    kode: "002",
  },
];

const LAPORAN_TRANSPARANSI = [
  {
    periode: "September 2026",
    pos: "Evakuasi & Pemulangan 3 Pekerja Migran Non-Prosedural (Malaysia - NTT)",
    nominal: "Rp 14.500.000",
    status: "Tersalurkan",
  },
  {
    periode: "September 2026",
    pos: "Bantuan Logistik & Air Bersih Keluarga Migran Terdampak Erupsi Flores",
    nominal: "Rp 18.200.000",
    status: "Tersalurkan",
  },
  {
    periode: "Agustus 2026",
    pos: "Pendampingan Hukum & Penerjemahan Berkas Sengketa Gaji (Taiwan)",
    nominal: "Rp 6.800.000",
    status: "Tersalurkan",
  },
  {
    periode: "Agustus 2026",
    pos: "Operasional Rumah Aman (Shelter) & Konseling Psikososial Korban TPPO",
    nominal: "Rp 9.400.000",
    status: "Tersalurkan",
  },
];

const NOMINAL_PILIHAN = [
  { label: "Rp 50.000", value: 50000 },
  { label: "Rp 100.000", value: 100000 },
  { label: "Rp 250.000", value: 250000 },
  { label: "Rp 500.000", value: 500000 },
];

export default function DonasiPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedNominal, setSelectedNominal] = useState<number>(100000);
  const [selectedProgram, setSelectedProgram] = useState<string>(
    "Dana Darurat Pemulangan & Evakuasi Korban TPPO"
  );

  const handleCopy = (text: string, id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text.replace(/-/g, ""));
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const formatRupiah = (angka: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);

  const waKonfirmasiUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(
    `Halo KABAR BUMI, saya ingin mengonfirmasi donasi solidaritas sebesar ${formatRupiah(
      selectedNominal
    )} untuk program: ${selectedProgram}.`
  )}`;

  return (
    <div className="bg-[#fbf9f5] text-black min-h-screen flex flex-col pb-24">
      {/* 1. HERO HEADER: SOLIDARITAS KEMANUSIAAN */}
      <section className="relative pt-12 md:pt-20 pb-16 border-b border-[#eee7db] overflow-hidden">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-[#f3ece0] blur-3xl pointer-events-none opacity-60" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-[#ebe3d5] blur-3xl pointer-events-none opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf3ed] border border-[#a9ceb8] text-xs font-bold text-[#012914]">
              <HeartHandshake className="w-3.5 h-3.5 text-[#c8202f]" />
              Solidaritas Tanpa Batas
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.15] text-[#012914]">
              Gotong Royong Menjaga <br className="hidden sm:inline" />
              Sesama Buruh Migran.
            </h1>

            <p className="text-base sm:text-lg text-neutral-900 leading-relaxed font-sans">
              KABAR BUMI adalah organisasi mandiri yang tidak menerima iklan
              komersial agensi. Setiap rupiah solidaritas Anda disalurkan penuh
              untuk evakuasi darurat korban TPPO, bantuan hukum gratis, dan
              dukungan keluarga di desa.
            </p>

            {/* Jaminan Transparansi */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
              <div className="p-3.5 rounded-2xl bg-white border border-[#e6dfd5] flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#012914] flex-shrink-0" />
                <span className="font-semibold text-neutral-900">
                  100% Transparan & Diaudit Kolektif
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-[#e6dfd5] flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-[#c8202f] flex-shrink-0" />
                <span className="font-semibold text-neutral-900">
                  Pendampingan Bebas Biaya bagi Korban
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-[#e6dfd5] flex items-center gap-2.5">
                <Users className="w-4 h-4 text-[#012914] flex-shrink-0" />
                <span className="font-semibold text-neutral-900">
                  Langsung ke 25 Desa Basis
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KAMPANYE SOLIDARITAS AKTIF */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 w-full">
        <div className="max-w-2xl mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-700">
            Pos Penggalangan Dana
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#012914]">
            Fokus Penyaluran Solidaritas
          </h2>
          <p className="text-sm sm:text-base text-neutral-900">
            Pilih pos kemanusiaan yang ingin Anda dukung hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PROGRAM_DONASI.map((prog) => {
            const IconComp = prog.icon;
            const isSelected = selectedProgram === prog.judul;
            return (
              <div
                key={prog.id}
                onClick={() => setSelectedProgram(prog.judul)}
                className={`bg-white rounded-3xl p-7 border transition-all cursor-pointer flex flex-col justify-between space-y-6 ${
                  isSelected
                    ? "border-[#012914] ring-2 ring-[#012914]/20 shadow-md"
                    : "border-[#e6dfd5] shadow-xs hover:shadow-md"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-[#eaf3ed] text-[#012914] flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                        prog.prioritas === "Mendesak"
                          ? "bg-red-100 text-[#c8202f]"
                          : "bg-[#eaf3ed] text-[#012914]"
                      }`}
                    >
                      {prog.prioritas}
                    </span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#012914] leading-snug">
                    {prog.judul}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-sans">
                    {prog.deskripsi}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-slate-100">
                  <div className="w-full h-2.5 bg-[#eee7db] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#012914] rounded-full"
                      style={{ width: `${prog.persen}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#012914]">
                      {prog.terkumpul}
                    </span>
                    <span className="text-neutral-600">
                      Target {prog.target}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. REKENING RESMI & KONFIRMASI CEPAT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 w-full">
        <div className="rounded-3xl bg-[#012914] text-white p-8 sm:p-12 lg:p-14 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10 items-start">
            {/* Kiri: Daftar Rekening */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                  Saluran Resmi
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white">
                  Rekening Donasi Lembaga
                </h2>
                <p className="text-sm text-slate-200">
                  Pastikan Anda hanya mentransfer ke rekening resmi atas nama
                  perkumpulan KABAR BUMI berikut ini (tidak pernah ke rekening
                  pribadi calo atau perorangan).
                </p>
              </div>

              <div className="space-y-4">
                {REKENING_RESMI.map((rek) => (
                  <div
                    key={rek.bank}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wider">
                        <Landmark className="w-4 h-4" />
                        {rek.bank} (Kode: {rek.kode})
                      </div>
                      <p className="text-xl sm:text-2xl font-mono font-bold text-white tracking-wider">
                        {rek.nomor}
                      </p>
                      <p className="text-xs text-slate-300">a.n. {rek.atasNama}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(rek.nomor, rek.bank)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#012914] font-bold text-xs hover:bg-emerald-50 transition-colors flex-shrink-0"
                    >
                      {copiedId === rek.bank ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" />
                          Tersalin!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Salin Nomor
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Kanan: Kalkulator Niat & Konfirmasi WhatsApp */}
            <div className="lg:col-span-5 bg-white text-black rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
              <div className="space-y-1">
                <h3 className="text-xl font-serif font-bold text-[#012914]">
                  Konfirmasi Solidaritas
                </h3>
                <p className="text-xs text-neutral-700">
                  Pilih nominal rencana donasi untuk memudahkan pencatatan audit
                  kolektif kami via WhatsApp Bendahara.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-800 block">
                  Program Tujuan:
                </label>
                <select
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(e.target.value)}
                  className="w-full rounded-xl border border-[#e6dfd5] bg-[#faf8f5] px-3.5 py-2.5 text-xs font-semibold text-black focus:outline-none focus:ring-2 focus:ring-[#012914]"
                >
                  {PROGRAM_DONASI.map((p) => (
                    <option key={p.id} value={p.judul}>
                      {p.judul}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-800 block">
                  Nominal Solidaritas:
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {NOMINAL_PILIHAN.map((nom) => (
                    <button
                      key={nom.value}
                      type="button"
                      onClick={() => setSelectedNominal(nom.value)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors ${
                        selectedNominal === nom.value
                          ? "bg-[#012914] text-white border-[#012914]"
                          : "bg-[#faf8f5] text-black border-[#e6dfd5] hover:bg-[#f3ece0]"
                      }`}
                    >
                      {nom.label}
                    </button>
                  ))}
                </div>
              </div>

              <a
                href={waKonfirmasiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block pt-2"
              >
                <Button
                  variant="emergency"
                  size="lg"
                  className="w-full gap-2 font-bold shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  Konfirmasi Transfer via WhatsApp
                </Button>
              </a>

              <p className="text-[11px] text-neutral-600 text-center">
                Bukti transfer akan dicatat dalam laporan berkala tanpa
                mempublikasikan nama pribadi bila Anda memilih anonim.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TABEL TRANSPARANSI PENGGUNAAN DANA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e6dfd5] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#eee7db] pb-5">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#012914] flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4" />
                Akuntabilitas Publik
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#012914]">
                Catatan Penyaluran Dana Terbaru
              </h2>
            </div>
            <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#eaf3ed] text-[#012914] self-start sm:self-center">
              Pembaruan Triwulan III 2026
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#eee7db] text-neutral-700">
                  <th className="py-3 pr-4 font-bold">Periode</th>
                  <th className="py-3 pr-4 font-bold">Peruntukan Penyaluran</th>
                  <th className="py-3 pr-4 font-bold">Nominal</th>
                  <th className="py-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eee7db]">
                {LAPORAN_TRANSPARANSI.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#faf8f5]">
                    <td className="py-3.5 pr-4 font-medium text-neutral-800 whitespace-nowrap">
                      {row.periode}
                    </td>
                    <td className="py-3.5 pr-4 text-black font-medium">
                      {row.pos}
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-[#012914] whitespace-nowrap">
                      {row.nominal}
                    </td>
                    <td className="py-3.5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. CTA PENGADUAN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 w-full">
        <div className="rounded-3xl bg-[#f3ece0] p-8 sm:p-10 border border-[#e2d6c3] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#012914]">
              Membutuhkan Bantuan Hukum atau Pendampingan?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-900">
              Seluruh layanan pendampingan kasus buruh migran di KABAR BUMI
              tidak dipungut biaya sepeser pun.
            </p>
          </div>
          <Link href="/pengaduan" className="flex-shrink-0">
            <Button variant="emergency" size="lg" className="gap-2 font-bold">
              <AlertCircle className="w-4 h-4" />
              Buka Form Pengaduan
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
