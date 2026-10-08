"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  ShieldCheck,
  Lock,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  MapPin,
  Globe,
  Building,
  User,
  Phone,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface CaseUpdateItem {
  id: string;
  title: string;
  description: string;
  createdAt: string;
}

interface CaseDetails {
  ticketCode: string;
  status: "DITERIMA" | "VERIFIKASI" | "INVESTIGASI" | "PENDAMPINGAN" | "SELESAI" | "DITUTUP";
  priority: string;
  caseCategory: string;
  destinationCountry: string;
  victimOriginCity: string;
  victimOriginProvince: string;
  victimNameMasked: string;
  createdAt: string;
  resolvedAt: string | null;
  updates: CaseUpdateItem[];
}

const STATUS_STEPS = [
  { key: "DITERIMA", label: "Diterima", desc: "Laporan masuk sistem" },
  { key: "VERIFIKASI", label: "Verifikasi", desc: "Pemeriksaan berkas & bukti" },
  { key: "INVESTIGASI", label: "Investigasi", desc: "Koordinasi jejaring & mitra" },
  { key: "PENDAMPINGAN", label: "Pendampingan", desc: "Advokasi hukum & mediasi" },
  { key: "SELESAI", label: "Selesai", desc: "Kasus selesai didampingi" },
];

function getStatusStepIndex(status: string) {
  switch (status) {
    case "DITERIMA":
      return 0;
    case "VERIFIKASI":
      return 1;
    case "INVESTIGASI":
      return 2;
    case "PENDAMPINGAN":
      return 3;
    case "SELESAI":
    case "DITUTUP":
      return 4;
    default:
      return 0;
  }
}

function getCategoryBadgeLabel(cat: string) {
  const map: { [key: string]: string } = {
    TPPO: "Indikasi TPPO / Perdagangan Orang",
    GAJI_TIDAK_DIBAYAR: "Gaji Tidak Dibayar",
    PENAHANAN_DOKUMEN: "Penahanan Paspor / Dokumen",
    KEKERASAN_FISIK: "Kekerasan Fisik / Psikis",
    HILANG_KONTAK: "Hilang Kontak",
    SAKIT_MENINGGAL: "Sakit / Jenazah",
    SENGKETA_KONTRAK: "Sengketa Kontrak Kerja",
    LAINNYA: "Kasus Ketenagakerjaan",
  };
  return map[cat] || cat;
}

function CaseTrackingContent() {
  const searchParams = useSearchParams();
  const initialTicket = searchParams.get("ticket") || "";

  const [ticketInput, setTicketInput] = useState(initialTicket);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [caseData, setCaseData] = useState<CaseDetails | null>(null);

  const fetchCaseStatus = async (ticket: string) => {
    const cleanTicket = ticket.trim().toUpperCase();
    if (!cleanTicket) {
      setError("Silakan masukkan nomor tiket pengaduan.");
      return;
    }

    setLoading(true);
    setError(null);
    setCaseData(null);

    try {
      const res = await fetch(`/api/cases/track/${encodeURIComponent(cleanTicket)}`);
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Nomor tiket tidak ditemukan.");
      }

      setCaseData(json.data);
    } catch (err: any) {
      setError(err.message || "Gagal memuat status pengaduan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialTicket) {
      fetchCaseStatus(initialTicket);
    }
  }, [initialTicket]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCaseStatus(ticketInput);
  };

  const currentStepIdx = caseData ? getStatusStepIndex(caseData.status) : 0;

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-kabar-navy text-xs font-bold uppercase tracking-wider mb-4">
            <Search className="w-4 h-4 text-kabar-purple" />
            <span>Sistem Pelacakan Pengaduan Publik</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-kabar-navy tracking-tight mb-3">
            Lacak Status Penanganan Kasus
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Pantau proses verifikasi dan tahapan advokasi buruh migran secara transparan melalui nomor tiket resmi yang Anda miliki.
          </p>
        </div>

        {/* Kotak Input Nomor Tiket */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 mb-10">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={ticketInput}
                onChange={(e) => setTicketInput(e.target.value)}
                placeholder="Masukkan Nomor Tiket (Contoh: KB-2610-A1B2C3)"
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-sm sm:text-base font-mono uppercase tracking-wider text-slate-800 placeholder:normal-case placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-kabar-navy"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="bg-kabar-navy hover:bg-kabar-navy/90 text-white font-bold px-8 py-3.5 rounded-2xl shadow-md h-auto"
            >
              {loading ? "Mencari..." : "Lacak Kasus"}
            </Button>
          </form>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              Data pribadi pelapor dan NIK terlindungi enkripsi.
            </span>
            <Link
              href="/pengaduan"
              className="text-kabar-navy font-semibold hover:underline"
            >
              Belum punya tiket? Buat Laporan Baru →
            </Link>
          </div>
        </div>

        {/* Kondisi Error */}
        {error && (
          <div className="mb-8 p-5 rounded-3xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3.5 animate-in fade-in duration-200">
            <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">Pengaduan Tidak Ditemukan</p>
              <p className="text-xs text-rose-700">{error}</p>
              <p className="text-xs text-slate-600 pt-2">
                Jika Anda merasa nomor tiket sudah benar namun belum terdata, silakan hubungi Hotline Advokasi KABAR BUMI melalui WhatsApp di{" "}
                <a
                  href="https://wa.me/6281930131498"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-kabar-navy underline"
                >
                  +62 819-3013-1498
                </a>
                .
              </p>
            </div>
          </div>
        )}

        {/* Kondisi Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block w-10 h-10 border-4 border-slate-200 border-t-kabar-navy rounded-full animate-spin mb-4" />
            <p className="text-sm font-semibold text-slate-600">
              Menghubungi sistem advokasi KABAR BUMI...
            </p>
          </div>
        )}

        {/* Hasil Pencarian Kasus */}
        {caseData && (
          <div className="space-y-8 animate-in fade-in-50 duration-300">
            {/* Header Informasi Kasus */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Nomor Tiket Kasus
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-mono font-black text-kabar-navy tracking-tight mt-0.5">
                    {caseData.ticketCode}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide ${
                      caseData.status === "SELESAI"
                        ? "bg-emerald-100 text-emerald-800"
                        : caseData.status === "PENDAMPINGAN"
                        ? "bg-indigo-100 text-indigo-800"
                        : caseData.status === "INVESTIGASI"
                        ? "bg-purple-100 text-purple-800"
                        : caseData.status === "VERIFIKASI"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    STATUS: {caseData.status}
                  </span>
                </div>
              </div>

              {/* Ringkasan Data Publik */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 font-semibold block mb-1">
                    Buruh Migran (Korban)
                  </span>
                  <span className="text-sm font-bold text-slate-800">
                    {caseData.victimNameMasked}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 font-semibold block mb-1">
                    Kategori Masalah
                  </span>
                  <span className="text-sm font-bold text-slate-800">
                    {getCategoryBadgeLabel(caseData.caseCategory)}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 font-semibold block mb-1">
                    Negara Penempatan
                  </span>
                  <span className="text-sm font-bold text-slate-800 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-blue-600" />
                    {caseData.destinationCountry}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 font-semibold block mb-1">
                    Daerah Asal
                  </span>
                  <span className="text-sm font-bold text-slate-800 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    {caseData.victimOriginCity}, {caseData.victimOriginProvince}
                  </span>
                </div>
              </div>

              {/* Stepper Progres Alur Advokasi */}
              <div className="pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
                  Tahapan Alur Advokasi KABAR BUMI
                </p>

                <div className="relative">
                  {/* Garis Horizontal Antar Langkah */}
                  <div className="hidden sm:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0" />
                  <div
                    className="hidden sm:block absolute top-1/2 left-0 h-1 bg-kabar-navy -translate-y-1/2 z-0 transition-all duration-500"
                    style={{
                      width: `${(currentStepIdx / (STATUS_STEPS.length - 1)) * 100}%`,
                    }}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative z-10">
                    {STATUS_STEPS.map((step, idx) => {
                      const isCompleted = idx < currentStepIdx;
                      const isCurrent = idx === currentStepIdx;

                      return (
                        <div
                          key={step.key}
                          className={`flex sm:flex-col items-center sm:text-center gap-3 p-2 rounded-xl sm:p-0 ${
                            isCurrent ? "bg-blue-50/70 sm:bg-transparent" : ""
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-colors flex-shrink-0 ${
                              isCompleted
                                ? "bg-emerald-600 text-white"
                                : isCurrent
                                ? "bg-kabar-navy text-white ring-4 ring-blue-100"
                                : "bg-slate-200 text-slate-500"
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : (
                              idx + 1
                            )}
                          </div>
                          <div>
                            <p
                              className={`text-xs font-bold ${
                                isCurrent
                                  ? "text-kabar-navy"
                                  : isCompleted
                                  ? "text-emerald-700"
                                  : "text-slate-500"
                              }`}
                            >
                              {step.label}
                            </p>
                            <p className="text-[11px] text-slate-400 hidden sm:block mt-0.5">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Riwayat Pembaruan / Catatan Advokasi */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200">
              <h3 className="text-lg font-bold text-kabar-navy mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-kabar-red" />
                Catatan & Perkembangan Penanganan
              </h3>

              {caseData.updates && caseData.updates.length > 0 ? (
                <div className="space-y-6 relative pl-6 border-l-2 border-slate-100 ml-2">
                  {caseData.updates.map((update, idx) => (
                    <div key={update.id || idx} className="relative group">
                      {/* Titik Timeline */}
                      <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-kabar-navy group-last:border-emerald-600" />

                      <div className="space-y-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <p className="font-bold text-sm text-slate-800">
                            {update.title}
                          </p>
                          <span className="text-[11px] text-slate-400">
                            {new Date(update.createdAt).toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                          {update.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">
                  Belum ada catatan pembaruan publik untuk kasus ini. Tim kami sedang melakukan penelaahan berkas.
                </p>
              )}
            </div>

            {/* Kontak Advokat untuk Kasus Ini */}
            <div className="bg-gradient-to-r from-kabar-navy to-slate-900 rounded-3xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-bold text-sm sm:text-base">
                  Perlu Koordinasi Langsung dengan Tim Kasus?
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  Sampaikan pertanyaan atau tambahan berkas melalui hotline WhatsApp resmi.
                </p>
              </div>
              <a
                href={`https://wa.me/6281930131498?text=Halo%20KABAR%20BUMI,%20saya%20ingin%20menanyakan%20perkembangan%20kasus%20nomor%20tiket%20${caseData.ticketCode}.`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="emergency"
                  size="default"
                  className="font-bold gap-2 text-xs sm:text-sm whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hubungi via WhatsApp</span>
                </Button>
              </a>
            </div>
          </div>
        )}

        {/* Edukasi Panduan Alur (Saat belum mencari) */}
        {!caseData && !loading && !error && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
            <h3 className="text-base font-bold text-kabar-navy mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Bagaimana Kasus Anda Ditangani oleh KABAR BUMI?
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-blue-100 text-kabar-navy font-bold flex items-center justify-center mb-2">
                  1
                </span>
                <p className="font-bold text-slate-800 mb-1">Verifikasi & Kontak</p>
                <p className="text-slate-500 leading-relaxed">
                  Tim paralegal memeriksa validitas data pengaduan dan menghubungi pelapor/keluarga untuk pendalaman bukti.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-blue-100 text-kabar-navy font-bold flex items-center justify-center mb-2">
                  2
                </span>
                <p className="font-bold text-slate-800 mb-1">Jejaring Advokasi</p>
                <p className="text-slate-500 leading-relaxed">
                  Kami mengkoordinasikan pendampingan dengan cabang daerah KABAR BUMI, mitra serikat di luar negeri, atau perwakilan KBRI.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-blue-100 text-kabar-navy font-bold flex items-center justify-center mb-2">
                  3
                </span>
                <p className="font-bold text-slate-800 mb-1">Penyelesaian Kasus</p>
                <p className="text-slate-500 leading-relaxed">
                  Fokus pada pemenuhan hak buruh migran, pelunasan upah, pemulangan aman, atau langkah hukum jika terindikasi TPPO.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CaseTrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 py-16 text-center">
          <div className="inline-block w-8 h-8 border-4 border-slate-200 border-t-kabar-navy rounded-full animate-spin" />
        </div>
      }
    >
      <CaseTrackingContent />
    </Suspense>
  );
}
