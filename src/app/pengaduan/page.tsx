import React from "react";
import Link from "next/link";
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  PhoneCall,
  Search,
  Clock,
  HeartHandshake,
  CheckCircle,
} from "lucide-react";
import { CaseReportWizard } from "@/components/case/CaseReportWizard";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Formulir Pengaduan Kasus Buruh Migran - KABAR BUMI",
  description:
    "Layanan pengaduan dan pendampingan kasus buruh migran Indonesia resmi oleh KABAR BUMI. Perlindungan data dengan enkripsi AES-256 dan pendampingan tanpa dipungut biaya.",
};

export default function PengaduanPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Navigasi Cepat Tracking */}
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-kabar-navy flex items-center justify-center flex-shrink-0">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-kabar-navy">
                Sudah Pernah Melapor Sebelumnya?
              </p>
              <p className="text-xs text-slate-500">
                Gunakan nomor tiket untuk melihat perkembangan penanganan kasus Anda.
              </p>
            </div>
          </div>
          <Link href="/pengaduan/tracking" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              className="w-full sm:w-auto font-semibold gap-2 border-slate-300 text-slate-700 hover:text-kabar-navy"
            >
              <Search className="w-4 h-4" />
              <span>Lacak Kasus via Tiket</span>
            </Button>
          </Link>
        </div>

        {/* Header Layanan */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldAlert className="w-4 h-4 text-kabar-red" />
            <span>Layanan Advokasi Resmi KABAR BUMI</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-kabar-navy tracking-tight mb-4">
            Pengaduan Kasus Buruh Migran
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            KABAR BUMI mendampingi buruh migran dan keluarganya dalam menghadapi berbagai persoalan ketenagakerjaan, penipuan penempatan, overstay, kekerasan, hingga pemulangan jenazah.
          </p>

          {/* Badges Jaminan */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mt-6 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              Enkripsi PII AES-256
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-800 border border-blue-200">
              <HeartHandshake className="w-3.5 h-3.5 text-blue-600" />
              Bebas Biaya (Gratis)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 border border-slate-200">
              <Clock className="w-3.5 h-3.5 text-slate-600" />
              Respons Verifikasi 1x24 Jam
            </span>
          </div>
        </div>

        {/* Form Wizard Multi-Step */}
        <CaseReportWizard />

        {/* Bantuan Hotline Darurat di Bawah Form */}
        <div className="mt-12 bg-kabar-navy text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1.5 text-center md:text-left">
            <p className="text-rose-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center md:justify-start gap-1.5">
              <PhoneCall className="w-4 h-4" />
              Butuh Penanganan Kritis Segera?
            </p>
            <h3 className="text-xl sm:text-2xl font-black">
              Hotline Advokasi Darurat KABAR BUMI
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              Jika buruh migran berada dalam ancaman fisik atau memerlukan bantuan segera, hubungi langsung saluran darurat WhatsApp kami.
            </p>
          </div>

          <a
            href="https://wa.me/6281930131498?text=Halo%20KABAR%20BUMI,%20saya%20memerlukan%20bantuan%20darurat%20terkait%20kasus%20buruh%20migran."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0"
          >
            <Button
              variant="emergency"
              size="lg"
              className="gap-2 font-bold text-sm sm:text-base px-6 py-6 shadow-lg hover:scale-105 transition-transform"
            >
              <PhoneCall className="w-5 h-5" />
              <span>WhatsApp: +62 819-3013-1498</span>
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
