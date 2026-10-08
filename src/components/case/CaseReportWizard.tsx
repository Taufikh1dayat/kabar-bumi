"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Shield,
  ShieldCheck,
  Lock,
  User,
  Users,
  Globe,
  FileText,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Copy,
  ExternalLink,
  Phone,
  Building2,
  Calendar,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Pilihan Tipe Pelapor
const REPORTER_TYPES = [
  { value: "KORBAN_SENDIRI", label: "Saya Sendiri (Korban)", desc: "Buruh migran yang sedang mengalami masalah" },
  { value: "KELUARGA", label: "Keluarga Korban", desc: "Orang tua, suami/istri, anak, atau kerabat dekat" },
  { value: "TEMAN", label: "Rekan / Teman Kerja", desc: "Rekan sesama buruh migran atau kenalan" },
  { value: "SERIKAT", label: "Serikat / Mitra Lembaga", desc: "Pendamping organisasi, serikat buruh, atau paralegal" },
  { value: "LAINNYA", label: "Lainnya / Masyarakat Umum", desc: "Pihak lain yang mengetahui terjadinya kasus" },
];

// Pilihan Negara Penempatan Populer
const POPULAR_COUNTRIES = [
  "Malaysia",
  "Taiwan",
  "Hong Kong",
  "Arab Saudi",
  "Singapura",
  "Uni Emirat Arab",
  "Korea Selatan",
  "Jepang",
  "Oman",
  "Qatar",
  "Brunei Darussalam",
  "Lainnya",
];

// Pilihan Kategori Kasus
const CASE_CATEGORIES = [
  { value: "GAJI_TIDAK_DIBAYAR", label: "Gaji Tidak Dibayar / Dipotong Sepihak", icon: "💰" },
  { value: "TPPO", label: "Indikasi TPPO / Perdagangan Orang / Penipuan", icon: "🚨" },
  { value: "PENAHANAN_DOKUMEN", label: "Penahanan Paspor & Dokumen Pribadi", icon: "📄" },
  { value: "KEKERASAN_FISIK", label: "Kekerasan Fisik / Psikis / Pelecehan", icon: "⚠️" },
  { value: "HILANG_KONTAK", label: "Hilang Kontak / Tidak Ada Kabar", icon: "🔍" },
  { value: "SAKIT_MENINGGAL", label: "Kecelakaan Kerja / Sakit / Pemulangan Jenazah", icon: "🏥" },
  { value: "SENGKETA_KONTRAK", label: "Pelanggaran Kontrak / Overstay / Deportasi", icon: "⚖️" },
  { value: "LAINNYA", label: "Masalah Ketenagakerjaan Lainnya", icon: "📌" },
];

export function CaseReportWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [ticketResult, setTicketResult] = useState<{
    ticketCode: string;
    createdAt: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Pelapor
    reporterType: "KELUARGA",
    reporterName: "",
    reporterPhone: "",
    reporterEmail: "",
    reporterRelation: "",

    // Step 2: Korban
    victimName: "",
    victimGender: "PEREMPUAN",
    victimNik: "",
    victimPassport: "",
    victimOriginAddress: "",
    victimOriginCity: "",
    victimOriginProvince: "",

    // Step 3: Penempatan
    destinationCountry: "Malaysia",
    departureYear: "",
    agencyName: "",
    jobSector: "",

    // Step 4: Masalah & Kronologi
    caseCategory: "GAJI_TIDAK_DIBAYAR",
    priority: "SEDANG",
    chronology: "",
    demands: "",
    consentAgreed: false,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const target = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: target.checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  // Validasi Tiap Step Sebelum Lanjut
  const validateStep = (step: number) => {
    const errs: { [key: string]: string } = {};

    if (step === 1) {
      if (!formData.reporterName.trim() || formData.reporterName.trim().length < 3) {
        errs.reporterName = "Nama pelapor wajib diisi (minimal 3 karakter).";
      }
      if (!formData.reporterPhone.trim() || formData.reporterPhone.trim().length < 9) {
        errs.reporterPhone = "Nomor telepon/WhatsApp wajib diisi (minimal 9 digit).";
      }
    }

    if (step === 2) {
      if (!formData.victimName.trim() || formData.victimName.trim().length < 3) {
        errs.victimName = "Nama buruh migran / korban wajib diisi.";
      }
      if (!formData.victimOriginAddress.trim() || formData.victimOriginAddress.trim().length < 5) {
        errs.victimOriginAddress = "Alamat asal (desa/kelurahan) wajib diisi.";
      }
      if (!formData.victimOriginCity.trim()) {
        errs.victimOriginCity = "Kota/Kabupaten asal wajib diisi.";
      }
      if (!formData.victimOriginProvince.trim()) {
        errs.victimOriginProvince = "Provinsi asal wajib diisi.";
      }
    }

    if (step === 3) {
      if (!formData.destinationCountry.trim()) {
        errs.destinationCountry = "Negara penempatan wajib dipilih/diisi.";
      }
    }

    if (step === 4) {
      if (!formData.chronology.trim() || formData.chronology.trim().length < 20) {
        errs.chronology = "Kronologi pengaduan wajib diceritakan (minimal 20 karakter).";
      }
      if (!formData.consentAgreed) {
        errs.consentAgreed = "Anda harus menyetujui pernyataan persetujuan pendampingan advokasi.";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setCurrentStep((prev) => Math.min(4, prev + 1));
    }
  };

  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  // Kirim Pengaduan ke Server
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/cases/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(
          json.error || "Gagal mengirim pengaduan. Silakan periksa isian Anda."
        );
      }

      setTicketResult({
        ticketCode: json.data.ticketCode,
        createdAt: json.data.createdAt,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setSubmitError(err.message || "Terjadi kesalahan pada koneksi server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyTicket = () => {
    if (ticketResult?.ticketCode) {
      navigator.clipboard.writeText(ticketResult.ticketCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  // -------------------------------------------------------------
  // TAMPILAN SUKSES / TIKET KASUS DITERBITKAN
  // -------------------------------------------------------------
  if (ticketResult) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200 text-center max-w-2xl mx-auto animate-in zoom-in-95 duration-200">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600 shadow-inner">
          <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>

        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
          Laporan Berhasil Diterima
        </span>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-kabar-navy tracking-tight mb-2">
          Pengaduan Telah Tercatat Aman
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mb-8 max-w-lg mx-auto">
          Terima kasih telah mempercayakan pengaduan kepada KABAR BUMI. Seluruh data sensitif telah dienkripsi dengan standar keamanan tinggi.
        </p>

        {/* Kotak Nomor Tiket */}
        <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-6 mb-8 text-center relative overflow-hidden">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">
            Nomor Tiket Pelacakan Kasus Anda
          </p>
          <div className="text-2xl sm:text-3xl font-mono font-black text-kabar-navy tracking-widest mb-4">
            {ticketResult.ticketCode}
          </div>

          <Button
            type="button"
            onClick={handleCopyTicket}
            variant="outline"
            className="gap-2 mx-auto font-semibold text-xs sm:text-sm bg-white hover:bg-slate-100"
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Kode Tiket Berhasil Disalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-600" />
                <span>Salin Kode Tiket</span>
              </>
            )}
          </Button>

          <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Simpan kode ini dengan aman untuk mengecek perkembangan kasus.</span>
          </div>
        </div>

        {/* Informasi Langkah Selanjutnya */}
        <div className="text-left bg-blue-50/60 border border-blue-100 rounded-2xl p-5 mb-8 space-y-2.5 text-xs sm:text-sm text-slate-700">
          <p className="font-bold text-kabar-navy flex items-center gap-1.5">
            <Info className="w-4 h-4 text-blue-600" />
            Langkah Selanjutnya dari Tim KABAR BUMI:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-slate-600 pl-1">
            <li>Tim paralegal akan memverifikasi berkas dan kronologi dalam 1x24 jam kerja.</li>
            <li>Anda akan dihubungi melalui nomor WhatsApp pelapor untuk pendalaman informasi.</li>
            <li>Status penanganan kasus dapat Anda pantau secara langsung melalui halaman pelacakan.</li>
          </ul>
        </div>

        {/* Aksi Navigasi */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href={`/pengaduan/tracking?ticket=${ticketResult.ticketCode}`}
            className="w-full sm:w-auto"
          >
            <Button className="w-full sm:w-auto bg-kabar-navy hover:bg-kabar-navy/90 text-white gap-2 font-bold px-6 py-5">
              <span>Lacak Status Kasus Ini</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <a
            href={`https://wa.me/6281930131498?text=Halo%20KABAR%20BUMI,%20saya%20telah%20mengirimkan%20pengaduan%20dengan%20nomor%20tiket%20${ticketResult.ticketCode}.%20Mohon%20bantuan%20konfirmasinya.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button variant="outline" className="w-full sm:w-auto gap-2 font-semibold px-6 py-5 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Konfirmasi via WhatsApp</span>
            </Button>
          </a>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // WIZARD FORM MULTI-STEP
  // -------------------------------------------------------------
  return (
    <div className="bg-white rounded-3xl p-5 sm:p-10 shadow-xl border border-slate-200">
      {/* Stepper Header */}
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-kabar-navy text-white text-xs font-bold flex items-center justify-center">
              {currentStep}
            </span>
            <span className="text-xs sm:text-sm font-bold text-kabar-navy uppercase tracking-wider">
              Langkah {currentStep} dari 4:{" "}
              {currentStep === 1 && "Identitas Pelapor"}
              {currentStep === 2 && "Data Buruh Migran"}
              {currentStep === 3 && "Negara & Penempatan"}
              {currentStep === 4 && "Kronologi & Pengaduan"}
            </span>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {currentStep === 1 && "25%"}
            {currentStep === 2 && "50%"}
            {currentStep === 3 && "75%"}
            {currentStep === 4 && "100%"}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-kabar-navy to-kabar-purple rounded-full transition-all duration-300 ease-out"
            style={{ width: `${(currentStep / 4) * 100}%` }}
          />
        </div>

        {/* Step Indicator Badges (Desktop) */}
        <div className="hidden sm:grid grid-cols-4 gap-2 mt-4 text-xs font-semibold text-slate-500">
          <div className={currentStep >= 1 ? "text-kabar-navy font-bold" : ""}>
            1. Data Pelapor
          </div>
          <div className={currentStep >= 2 ? "text-kabar-navy font-bold" : ""}>
            2. Data Buruh Migran
          </div>
          <div className={currentStep >= 3 ? "text-kabar-navy font-bold" : ""}>
            3. Penempatan & Agensi
          </div>
          <div className={currentStep >= 4 ? "text-kabar-navy font-bold" : ""}>
            4. Kronologi Kasus
          </div>
        </div>
      </div>

      {submitError && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600 mt-0.5" />
          <div>
            <p className="font-bold">Gagal Mengirimkan Pengaduan</p>
            <p className="text-xs mt-0.5">{submitError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* ======================================================= */}
        {/* STEP 1: IDENTITAS PELAPOR                                */}
        {/* ======================================================= */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-kabar-navy mb-1 flex items-center gap-2">
                <Users className="w-5 h-5 text-kabar-red" />
                Siapa yang Mengisi Pengaduan Ini?
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm">
                Pilih hubungan Anda dengan kasus yang dilaporkan. Data pelapor diperlukan untuk verifikasi dan komunikasi advokasi.
              </p>
            </div>

            {/* Pilihan Tipe Pelapor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {REPORTER_TYPES.map((type) => {
                const isSelected = formData.reporterType === type.value;
                return (
                  <label
                    key={type.value}
                    className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? "border-kabar-navy bg-blue-50/50 shadow-sm ring-1 ring-kabar-navy"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="reporterType"
                      value={type.value}
                      checked={isSelected}
                      onChange={handleChange}
                      className="mt-1 text-kabar-navy focus:ring-kabar-navy"
                    />
                    <div>
                      <p className="font-bold text-sm text-slate-800">
                        {type.label}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{type.desc}</p>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Nama Lengkap Pelapor <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="reporterName"
                  value={formData.reporterName}
                  onChange={handleChange}
                  placeholder="Contoh: Siti Rahmawati"
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 ${
                    errors.reporterName
                      ? "border-rose-400 focus:ring-rose-200"
                      : "border-slate-200 focus:ring-blue-100 focus:border-kabar-navy"
                  }`}
                />
                {errors.reporterName && (
                  <p className="text-rose-500 text-xs mt-1">{errors.reporterName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Nomor WhatsApp / HP Aktif <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  name="reporterPhone"
                  value={formData.reporterPhone}
                  onChange={handleChange}
                  placeholder="Contoh: 0812-3456-7890 atau +62..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 ${
                    errors.reporterPhone
                      ? "border-rose-400 focus:ring-rose-200"
                      : "border-slate-200 focus:ring-blue-100 focus:border-kabar-navy"
                  }`}
                />
                {errors.reporterPhone ? (
                  <p className="text-rose-500 text-xs mt-1">{errors.reporterPhone}</p>
                ) : (
                  <p className="text-slate-400 text-[11px] mt-1 flex items-center gap-1">
                    <Lock className="w-3 h-3 text-emerald-600" />
                    Nomor dienkripsi aman untuk koordinasi advokasi.
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Alamat Email (Opsional)
                </label>
                <input
                  type="email"
                  name="reporterEmail"
                  value={formData.reporterEmail}
                  onChange={handleChange}
                  placeholder="nama@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-kabar-navy"
                />
              </div>

              {formData.reporterType !== "KORBAN_SENDIRI" && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Hubungan dengan Korban
                  </label>
                  <input
                    type="text"
                    name="reporterRelation"
                    value={formData.reporterRelation}
                    onChange={handleChange}
                    placeholder="Contoh: Ibu Kandung, Suami, Teman Satu Mess"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-kabar-navy"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================= */}
        {/* STEP 2: DATA BURUH MIGRAN / KORBAN                       */}
        {/* ======================================================= */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-kabar-navy mb-1 flex items-center gap-2">
                <User className="w-5 h-5 text-kabar-red" />
                Data Buruh Migran yang Mengalami Masalah
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm">
                Informasi ini penting untuk pencocokan berkas di perwakilan RI (KBRI/KJRI) atau dinas tenaga kerja.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Nama Lengkap Buruh Migran <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="victimName"
                  value={formData.victimName}
                  onChange={handleChange}
                  placeholder="Nama sesuai KTP / Paspor"
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 ${
                    errors.victimName
                      ? "border-rose-400 focus:ring-rose-200"
                      : "border-slate-200 focus:ring-blue-100 focus:border-kabar-navy"
                  }`}
                />
                {errors.victimName && (
                  <p className="text-rose-500 text-xs mt-1">{errors.victimName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Jenis Kelamin <span className="text-rose-500">*</span>
                </label>
                <select
                  name="victimGender"
                  value={formData.victimGender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-kabar-navy bg-white"
                >
                  <option value="PEREMPUAN">Perempuan</option>
                  <option value="LAKI_LAKI">Laki-laki</option>
                </select>
              </div>
            </div>

            {/* Field Sensitif dengan Perlindungan Enkripsi */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Dokumen Identitas Resmi (Otomatis Dienkripsi AES-256)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Nomor Induk Kependudukan (NIK KTP) (Opsional)
                  </label>
                  <input
                    type="text"
                    name="victimNik"
                    value={formData.victimNik}
                    onChange={handleChange}
                    maxLength={20}
                    placeholder="16 digit NIK jika ada"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-kabar-navy bg-white"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Hanya dapat dibaca tim advokasi internal KABAR BUMI.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Nomor Paspor (Opsional)
                  </label>
                  <input
                    type="text"
                    name="victimPassport"
                    value={formData.victimPassport}
                    onChange={handleChange}
                    maxLength={20}
                    placeholder="Contoh: A 1234567 atau C..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-kabar-navy bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Daerah Asal di Indonesia */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Alamat Asal di Indonesia (Desa / RT / RW / Kecamatan) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="victimOriginAddress"
                value={formData.victimOriginAddress}
                onChange={handleChange}
                placeholder="Contoh: Dusun Krajan RT 02 / RW 01, Desa Ronosentanan, Kec. Siman"
                className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 ${
                  errors.victimOriginAddress
                    ? "border-rose-400 focus:ring-rose-200"
                    : "border-slate-200 focus:ring-blue-100 focus:border-kabar-navy"
                }`}
              />
              {errors.victimOriginAddress && (
                <p className="text-rose-500 text-xs mt-1">{errors.victimOriginAddress}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Kabupaten / Kota Asal <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="victimOriginCity"
                  value={formData.victimOriginCity}
                  onChange={handleChange}
                  placeholder="Contoh: Ponorogo, Cilacap, Kupang, dll."
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 ${
                    errors.victimOriginCity
                      ? "border-rose-400 focus:ring-rose-200"
                      : "border-slate-200 focus:ring-blue-100 focus:border-kabar-navy"
                  }`}
                />
                {errors.victimOriginCity && (
                  <p className="text-rose-500 text-xs mt-1">{errors.victimOriginCity}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Provinsi Asal <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="victimOriginProvince"
                  value={formData.victimOriginProvince}
                  onChange={handleChange}
                  placeholder="Contoh: Jawa Timur, Jawa Tengah, NTT, dll."
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 ${
                    errors.victimOriginProvince
                      ? "border-rose-400 focus:ring-rose-200"
                      : "border-slate-200 focus:ring-blue-100 focus:border-kabar-navy"
                  }`}
                />
                {errors.victimOriginProvince && (
                  <p className="text-rose-500 text-xs mt-1">{errors.victimOriginProvince}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================= */}
        {/* STEP 3: NEGARA PENEMPATAN & AGENSI                       */}
        {/* ======================================================= */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-kabar-navy mb-1 flex items-center gap-2">
                <Globe className="w-5 h-5 text-kabar-red" />
                Negara Penempatan & Informasi Kerja
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm">
                Informasi negara tujuan membantu kami menghubungkan penanganan dengan jejaring advokasi di negara bersangkutan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Negara Penempatan / Kejadian <span className="text-rose-500">*</span>
                </label>
                <select
                  name="destinationCountry"
                  value={formData.destinationCountry}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-kabar-navy bg-white"
                >
                  {POPULAR_COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Tahun Keberangkatan (Opsional)
                </label>
                <input
                  type="text"
                  name="departureYear"
                  value={formData.departureYear}
                  onChange={handleChange}
                  placeholder="Contoh: 2022 atau 2024"
                  maxLength={10}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-kabar-navy"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Nama PT / Agensi Penyalur / Sponsor (Jika Tahu)
                </label>
                <input
                  type="text"
                  name="agencyName"
                  value={formData.agencyName}
                  onChange={handleChange}
                  placeholder="Contoh: PT Sumber Rejeki / Sponsor Pak Joko"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-kabar-navy"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Kosongkan jika tidak mengetahui nama penyalur.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Sektor Pekerjaan (Opsional)
                </label>
                <input
                  type="text"
                  name="jobSector"
                  value={formData.jobSector}
                  onChange={handleChange}
                  placeholder="Contoh: Pekerja Rumah Tangga (PRT), Pabrik, ABK Kapal"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-kabar-navy"
                />
              </div>
            </div>
          </div>
        )}

        {/* ======================================================= */}
        {/* STEP 4: KRONOLOGI & PENGADUAN                           */}
        {/* ======================================================= */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-kabar-navy mb-1 flex items-center gap-2">
                <FileText className="w-5 h-5 text-kabar-red" />
                Detail Kasus & Kronologi Kejadian
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm">
                Ceritakan persoalan yang dialami sejelas mungkin agar tim advokasi dapat menentukan strategi pendampingan terbaik.
              </p>
            </div>

            {/* Kategori Masalah */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Kategori Masalah Utama <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CASE_CATEGORIES.map((cat) => {
                  const isSelected = formData.caseCategory === cat.value;
                  return (
                    <label
                      key={cat.value}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? "border-kabar-navy bg-blue-50/60 shadow-sm ring-1 ring-kabar-navy"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="caseCategory"
                        value={cat.value}
                        checked={isSelected}
                        onChange={handleChange}
                        className="text-kabar-navy focus:ring-kabar-navy"
                      />
                      <span className="text-lg">{cat.icon}</span>
                      <span className="text-xs sm:text-sm font-semibold text-slate-800">
                        {cat.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Tingkat Urgensi */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Tingkat Urgensi / Kondisi Korban
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "SEDANG", label: "Sedang", desc: "Masalah dokumen/gaji tanpa ancaman fisik" },
                  { value: "TINGGI", label: "Tinggi", desc: "Sakit berat / overstay terancam razia" },
                  { value: "DARURAT", label: "Darurat", desc: "Kekerasan fisik aktif / ancaman jiwa" },
                ].map((p) => {
                  const isSelected = formData.priority === p.value;
                  return (
                    <label
                      key={p.value}
                      className={`p-3 rounded-xl border text-center cursor-pointer transition-all ${
                        isSelected
                          ? p.value === "DARURAT"
                            ? "border-rose-600 bg-rose-50 text-rose-800 font-bold ring-1 ring-rose-600"
                            : "border-kabar-navy bg-blue-50 text-kabar-navy font-bold ring-1 ring-kabar-navy"
                          : "border-slate-200 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <input
                        type="radio"
                        name="priority"
                        value={p.value}
                        checked={isSelected}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <p className="text-xs sm:text-sm font-bold">{p.label}</p>
                      <p className="text-[10px] hidden sm:block mt-0.5 opacity-80">{p.desc}</p>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Kronologi Masalah */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Kronologi Lengkap Kejadian <span className="text-rose-500">*</span>
                </label>
                <span className="text-[11px] text-slate-400">
                  Minimal 20 karakter
                </span>
              </div>
              <textarea
                name="chronology"
                rows={5}
                value={formData.chronology}
                onChange={handleChange}
                placeholder="Ceritakan awal mula kejadian: sejak kapan masalah terjadi, di mana lokasinya, bagaimana tindakan majikan/agensi, dan kondisi korban saat ini..."
                className={`w-full px-4 py-3 rounded-2xl border text-sm text-slate-800 focus:outline-none focus:ring-2 ${
                  errors.chronology
                    ? "border-rose-400 focus:ring-rose-200"
                    : "border-slate-200 focus:ring-blue-100 focus:border-kabar-navy"
                }`}
              />
              {errors.chronology && (
                <p className="text-rose-500 text-xs mt-1">{errors.chronology}</p>
              )}
            </div>

            {/* Tuntutan / Harapan */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Tuntutan atau Harapan Penanganan (Opsional)
              </label>
              <textarea
                name="demands"
                rows={2}
                value={formData.demands}
                onChange={handleChange}
                placeholder="Contoh: Menuntut pelunasan gaji tertunggak, pemulangan ke Indonesia, pendampingan lapor polisi..."
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-kabar-navy"
              />
            </div>

            {/* Pernyataan Persetujuan & Kerahasiaan */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="consentAgreed"
                  checked={formData.consentAgreed}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 text-kabar-navy rounded focus:ring-kabar-navy"
                />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-bold text-slate-900 block mb-0.5">
                    Pernyataan Kebenaran Data & Persetujuan Advokasi
                  </span>
                  Saya menyatakan bahwa informasi yang disampaikan adalah benar dan memberikan izin kepada Tim Advokasi KABAR BUMI untuk memproses, memverifikasi, serta melakukan pendampingan kasus ini sesuai kode etik perlindungan buruh migran Indonesia.
                </div>
              </label>
              {errors.consentAgreed && (
                <p className="text-rose-600 text-xs mt-2 font-semibold">
                  {errors.consentAgreed}
                </p>
              )}
            </div>
          </div>
        )}

        {/* ======================================================= */}
        {/* TOMBOL NAVIGASI STEP                                    */}
        {/* ======================================================= */}
        <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-100">
          {currentStep > 1 ? (
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              className="gap-2 font-semibold rounded-xl text-slate-700"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </Button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <Button
              type="button"
              onClick={nextStep}
              className="bg-kabar-navy hover:bg-kabar-navy/90 text-white gap-2 font-bold px-6 py-5 rounded-xl shadow-md"
            >
              <span>Lanjutkan</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-kabar-red hover:bg-kabar-red/90 text-white gap-2 font-bold px-7 py-5 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              {isSubmitting ? (
                <span>Mengenkripsi & Mengirimkan...</span>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Kirim Laporan Pengaduan</span>
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
