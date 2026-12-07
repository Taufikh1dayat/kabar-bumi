"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Shield,
  LogOut,
  Search,
  Eye,
  Clock,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Lock,
  X,
  Send,
  Loader2,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AdminSessionUser } from "@/lib/security/adminAuth";
import type {
  AdminCaseDetail,
  AdminCasePriority,
  AdminCaseStatus,
  AdminCaseSummary,
} from "@/lib/services/caseService";

interface Props {
  user: AdminSessionUser;
  initialCases: AdminCaseSummary[];
}

const STATUS_OPTIONS: AdminCaseStatus[] = [
  "DITERIMA",
  "VERIFIKASI",
  "INVESTIGASI",
  "PENDAMPINGAN",
  "SELESAI",
  "DITUTUP",
];

const PRIORITY_OPTIONS: AdminCasePriority[] = [
  "DARURAT",
  "TINGGI",
  "SEDANG",
  "RENDAH",
];

function getStatusBadgeClass(status: string) {
  switch (status) {
    case "DITERIMA":
      return "bg-slate-100 text-slate-800 border-slate-300";
    case "VERIFIKASI":
      return "bg-blue-50 text-blue-900 border-blue-200";
    case "INVESTIGASI":
      return "bg-amber-50 text-amber-900 border-amber-200";
    case "PENDAMPINGAN":
      return "bg-purple-50 text-purple-900 border-purple-200";
    case "SELESAI":
      return "bg-emerald-50 text-emerald-900 border-emerald-200";
    case "DITUTUP":
      return "bg-neutral-100 text-neutral-700 border-neutral-300";
    default:
      return "bg-slate-100 text-slate-800 border-slate-200";
  }
}

function getPriorityBadgeClass(priority: string) {
  switch (priority) {
    case "DARURAT":
      return "bg-[#c8202f] text-white";
    case "TINGGI":
      return "bg-amber-100 text-amber-950 border border-amber-300";
    case "SEDANG":
      return "bg-blue-100 text-blue-900";
    default:
      return "bg-neutral-100 text-neutral-800";
  }
}

export function AdminDashboardClient({ user, initialCases }: Props) {
  const router = useRouter();
  const [cases, setCases] = useState<AdminCaseSummary[]>(initialCases);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("SEMUA");
  const [selectedDetail, setSelectedDetail] = useState<AdminCaseDetail | null>(
    null
  );
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Form state untuk pembaruan kasus
  const [newStatus, setNewStatus] = useState<AdminCaseStatus>("VERIFIKASI");
  const [newPriority, setNewPriority] =
    useState<AdminCasePriority>("SEDANG");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteDescription, setNoteDescription] = useState("");
  const [isPublicNote, setIsPublicNote] = useState(true);
  const [savingUpdate, setSavingUpdate] = useState(false);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  const stats = useMemo(() => {
    return {
      total: cases.length,
      darurat: cases.filter(
        (c) =>
          (c.priority === "DARURAT" || c.priority === "TINGGI") &&
          c.status !== "SELESAI" &&
          c.status !== "DITUTUP"
      ).length,
      proses: cases.filter(
        (c) =>
          c.status === "DITERIMA" ||
          c.status === "VERIFIKASI" ||
          c.status === "INVESTIGASI" ||
          c.status === "PENDAMPINGAN"
      ).length,
      selesai: cases.filter((c) => c.status === "SELESAI").length,
    };
  }, [cases]);

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      const matchStatus =
        filterStatus === "SEMUA" || c.status === filterStatus;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        c.ticketCode.toLowerCase().includes(q) ||
        c.victimName.toLowerCase().includes(q) ||
        c.destinationCountry.toLowerCase().includes(q) ||
        c.caseCategory.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [cases, filterStatus, searchQuery]);

  const handleRefreshList = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/cases");
      const data = await res.json();
      if (data.success && Array.isArray(data.cases)) {
        setCases(data.cases);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const handleOpenDetail = async (ticketCode: string) => {
    setLoadingDetail(true);
    setUpdateMsg(null);
    try {
      const res = await fetch(`/api/admin/cases/${ticketCode}`);
      const data = await res.json();
      if (data.success && data.case) {
        setSelectedDetail(data.case);
        setNewStatus(data.case.status);
        setNewPriority(data.case.priority);
        setNoteTitle("");
        setNoteDescription("");
        setIsPublicNote(true);
      }
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleSubmitUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDetail) return;
    setSavingUpdate(true);
    setUpdateMsg(null);

    try {
      const res = await fetch(
        `/api/admin/cases/${selectedDetail.ticketCode}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: newStatus,
            priority: newPriority,
            noteTitle,
            noteDescription,
            isPublic: isPublicNote,
          }),
        }
      );

      const data = await res.json();
      if (!res.ok || !data.success) {
        setUpdateMsg(data.message || "Gagal memperbarui status kasus.");
        setSavingUpdate(false);
        return;
      }

      setSelectedDetail(data.case);
      setNoteTitle("");
      setNoteDescription("");
      setUpdateMsg("Perkembangan kasus berhasil disimpan.");
      await handleRefreshList();
    } catch {
      setUpdateMsg("Terjadi gangguan jaringan saat menyimpan pembaruan.");
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const formatTanggal = (isoOrDate: string | Date) => {
    try {
      return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(isoOrDate));
    } catch {
      return String(isoOrDate);
    }
  };

  return (
    <div className="bg-[#fbf9f5] text-black min-h-screen pb-24">
      {/* Header Panel */}
      <section className="bg-[#012914] text-white py-10 border-b border-[#001a0d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-300">
              <Shield className="w-4 h-4" />
              Panel Advokasi Terenkripsi • {user.role}
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-black text-white">
              Dasbor Penanganan Pengaduan Kasus
            </h1>
            <p className="text-xs sm:text-sm text-slate-200">
              Masuk sebagai <strong>{user.name}</strong> ({user.email})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleRefreshList}
              disabled={refreshing}
              className="gap-1.5 bg-white/10 text-white hover:bg-white/20 border border-white/15"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Segarkan Data
            </Button>
            <Button
              type="button"
              variant="emergency"
              size="sm"
              onClick={handleLogout}
              className="gap-1.5 font-bold"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </Button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Ringkasan Statistik */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#e6dfd5] shadow-xs">
            <p className="text-xs font-bold uppercase text-neutral-600">
              Total Laporan Masuk
            </p>
            <p className="text-3xl font-serif font-black text-[#012914] mt-1">
              {stats.total}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-red-200 shadow-xs">
            <p className="text-xs font-bold uppercase text-[#c8202f] flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              Prioritas Tinggi / Darurat
            </p>
            <p className="text-3xl font-serif font-black text-[#c8202f] mt-1">
              {stats.darurat}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#e6dfd5] shadow-xs">
            <p className="text-xs font-bold uppercase text-neutral-600 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Dalam Penanganan
            </p>
            <p className="text-3xl font-serif font-black text-[#012914] mt-1">
              {stats.proses}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-emerald-200 shadow-xs">
            <p className="text-xs font-bold uppercase text-emerald-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Kasus Selesai
            </p>
            <p className="text-3xl font-serif font-black text-emerald-800 mt-1">
              {stats.selesai}
            </p>
          </div>
        </div>

        {/* Filter & Pencarian */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e6dfd5] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {["SEMUA", ...STATUS_OPTIONS].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                  filterStatus === st
                    ? "bg-[#012914] text-white"
                    : "bg-[#faf8f5] text-black border border-[#e6dfd5] hover:bg-[#f3ece0]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari tiket, nama korban, negara..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#e6dfd5] bg-[#faf8f5] text-xs sm:text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#012914]"
            />
          </div>
        </div>

        {/* Tabel Kasus */}
        <div className="bg-white rounded-3xl border border-[#e6dfd5] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#faf8f5] border-b border-[#e6dfd5] text-neutral-700">
                  <th className="py-3.5 px-5 font-bold">Kode Tiket</th>
                  <th className="py-3.5 px-4 font-bold">Korban & Asal</th>
                  <th className="py-3.5 px-4 font-bold">Kategori & Negara</th>
                  <th className="py-3.5 px-4 font-bold">Prioritas</th>
                  <th className="py-3.5 px-4 font-bold">Status</th>
                  <th className="py-3.5 px-4 font-bold">Masuk</th>
                  <th className="py-3.5 px-5 font-bold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eee7db]">
                {filteredCases.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-neutral-600"
                    >
                      Tidak ada laporan kasus yang sesuai dengan filter.
                    </td>
                  </tr>
                ) : (
                  filteredCases.map((item) => (
                    <tr key={item.ticketCode} className="hover:bg-[#faf8f5]/80">
                      <td className="py-4 px-5 font-mono font-bold text-[#012914] whitespace-nowrap">
                        {item.ticketCode}
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-bold text-black">{item.victimName}</p>
                        <p className="text-xs text-neutral-600">
                          {item.victimOriginCity}, {item.victimOriginProvince}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-semibold text-black">
                          {item.caseCategory}
                        </p>
                        <p className="text-xs text-neutral-600">
                          Penempatan: {item.destinationCountry}
                        </p>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${getPriorityBadgeClass(
                            item.priority
                          )}`}
                        >
                          {item.priority}
                        </span>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${getStatusBadgeClass(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-xs text-neutral-700 whitespace-nowrap">
                        {formatTanggal(item.createdAt)}
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handleOpenDetail(item.ticketCode)}
                          className="gap-1.5 text-xs font-bold border-[#012914] text-[#012914] hover:bg-[#012914] hover:text-white"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Kelola
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Loading overlay saat buka detail */}
      {loadingDetail && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 shadow-xl flex items-center gap-3 text-sm font-bold text-[#012914]">
            <Loader2 className="w-5 h-5 animate-spin" />
            Mendekripsi data kasus...
          </div>
        </div>
      )}

      {/* Modal Detail Kasus & Pembaruan Status */}
      {selectedDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-[#e6dfd5] my-8 max-h-[92vh] overflow-y-auto space-y-6">
            {/* Header Modal */}
            <div className="flex items-start justify-between gap-4 border-b border-[#eee7db] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-black text-lg text-[#012914]">
                    {selectedDetail.ticketCode}
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${getPriorityBadgeClass(
                      selectedDetail.priority
                    )}`}
                  >
                    {selectedDetail.priority}
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadgeClass(
                      selectedDetail.status
                    )}`}
                  >
                    {selectedDetail.status}
                  </span>
                </div>
                <p className="text-xs text-neutral-600 mt-1 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-emerald-700" />
                  Data PII telah didekripsi khusus untuk sesi pengurus ini.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/pengaduan/tracking?ticket=${selectedDetail.ticketCode}`}
                  target="_blank"
                  className="text-xs font-bold text-[#012914] hover:underline inline-flex items-center gap-1"
                >
                  Lihat Tracking Publik
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedDetail(null)}
                  className="p-1.5 rounded-xl hover:bg-neutral-100 text-neutral-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Grid Identitas Korban & Pelapor */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-[#faf8f5] rounded-2xl p-5 border border-[#eee7db] space-y-2">
                <h3 className="font-serif font-bold text-[#012914] text-base">
                  Data Pekerja Migran (Korban)
                </h3>
                <p>
                  <strong>Nama:</strong> {selectedDetail.victimName} (
                  {selectedDetail.victimGender})
                </p>
                <p>
                  <strong>NIK:</strong>{" "}
                  <span className="font-mono">
                    {selectedDetail.victimNik || "-"}
                  </span>
                </p>
                <p>
                  <strong>No. Paspor:</strong>{" "}
                  <span className="font-mono">
                    {selectedDetail.victimPassport || "-"}
                  </span>
                </p>
                <p>
                  <strong>Alamat Asal:</strong>{" "}
                  {selectedDetail.victimOriginAddress},{" "}
                  {selectedDetail.victimOriginCity},{" "}
                  {selectedDetail.victimOriginProvince}
                </p>
                <p>
                  <strong>Negara & Sektor:</strong>{" "}
                  {selectedDetail.destinationCountry} (
                  {selectedDetail.jobSector || "-"})
                </p>
                <p>
                  <strong>Agensi / P3MI:</strong>{" "}
                  {selectedDetail.agencyName || "-"}
                </p>
              </div>

              <div className="bg-[#faf8f5] rounded-2xl p-5 border border-[#eee7db] space-y-2">
                <h3 className="font-serif font-bold text-[#012914] text-base">
                  Data Pelapor & Kontak
                </h3>
                <p>
                  <strong>Nama Pelapor:</strong> {selectedDetail.reporterName} (
                  {selectedDetail.reporterType})
                </p>
                <p>
                  <strong>No. WhatsApp / Telp:</strong>{" "}
                  <span className="font-mono font-bold text-[#012914]">
                    {selectedDetail.reporterPhone}
                  </span>
                </p>
                <p>
                  <strong>Email:</strong> {selectedDetail.reporterEmail || "-"}
                </p>
                <p>
                  <strong>Hubungan:</strong>{" "}
                  {selectedDetail.reporterRelation || "-"}
                </p>
                <p>
                  <strong>Tuntutan / Harapan:</strong>{" "}
                  {selectedDetail.demands || "-"}
                </p>
              </div>
            </div>

            {/* Kronologi */}
            <div className="bg-[#f3ece0]/60 rounded-2xl p-5 border border-[#e2d6c3] space-y-2">
              <h3 className="font-serif font-bold text-[#012914] text-sm flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                Kronologi Kejadian
              </h3>
              <p className="text-xs sm:text-sm text-neutral-900 leading-relaxed whitespace-pre-line">
                {selectedDetail.chronology}
              </p>
            </div>

            {/* Form Update Status & Catatan */}
            {user.role !== "KONTRIBUTOR" && (
              <form
                onSubmit={handleSubmitUpdate}
                className="bg-white rounded-2xl p-5 border border-[#012914]/25 space-y-4"
              >
                <h3 className="font-serif font-bold text-[#012914] text-base">
                  Perbarui Status & Tambah Catatan Advokasi
                </h3>

                {updateMsg && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
                    {updateMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-black block">
                      Status Penanganan
                    </label>
                    <select
                      value={newStatus}
                      onChange={(e) =>
                        setNewStatus(e.target.value as AdminCaseStatus)
                      }
                      className="w-full rounded-xl border border-[#e6dfd5] bg-[#faf8f5] px-3 py-2 text-xs sm:text-sm text-black"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-black block">
                      Tingkat Prioritas
                    </label>
                    <select
                      value={newPriority}
                      onChange={(e) =>
                        setNewPriority(e.target.value as AdminCasePriority)
                      }
                      className="w-full rounded-xl border border-[#e6dfd5] bg-[#faf8f5] px-3 py-2 text-xs sm:text-sm text-black"
                    >
                      {PRIORITY_OPTIONS.map((pr) => (
                        <option key={pr} value={pr}>
                          {pr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-black block">
                    Judul Catatan Perkembangan *
                  </label>
                  <input
                    type="text"
                    required
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    placeholder="Contoh: Koordinasi dengan KBRI / Verifikasi Berkas Selesai"
                    className="w-full rounded-xl border border-[#e6dfd5] bg-[#faf8f5] px-3.5 py-2 text-xs sm:text-sm text-black"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-black block">
                    Deskripsi Langkah Advokasi *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={noteDescription}
                    onChange={(e) => setNoteDescription(e.target.value)}
                    placeholder="Jelaskan langkah yang telah diambil tim pendamping..."
                    className="w-full rounded-xl border border-[#e6dfd5] bg-[#faf8f5] px-3.5 py-2 text-xs sm:text-sm text-black"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-neutral-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isPublicNote}
                      onChange={(e) => setIsPublicNote(e.target.checked)}
                      className="rounded border-neutral-300"
                    />
                    Tampilkan catatan ini di halaman tracking publik
                  </label>

                  <Button
                    type="submit"
                    variant="default"
                    size="sm"
                    disabled={savingUpdate}
                    className="gap-1.5 font-bold"
                  >
                    {savingUpdate ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Menyimpan...
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Simpan Pembaruan
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}

            {/* Riwayat Log Pembaruan */}
            <div className="space-y-3">
              <h3 className="font-serif font-bold text-[#012914] text-sm">
                Riwayat Pembaruan ({selectedDetail.updates.length})
              </h3>
              <div className="space-y-2.5">
                {selectedDetail.updates.map((u) => (
                  <div
                    key={u.id}
                    className="p-3.5 rounded-xl bg-[#faf8f5] border border-[#eee7db] text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#012914]">{u.title}</span>
                      <span className="text-[11px] text-neutral-600">
                        {u.isPublic ? "Publik" : "Internal"} •{" "}
                        {formatTanggal(u.createdAt)}
                      </span>
                    </div>
                    <p className="text-neutral-800">{u.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
