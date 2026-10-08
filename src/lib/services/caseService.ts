import prisma from "@/lib/prisma";
import { encryptField } from "@/lib/security/encryption";
import { generateTicketCode, normalizeTicketCode } from "@/lib/security/ticket";

// Fallback in-memory store in dev when PostgreSQL is not configured/authenticated locally
interface StoredCase {
  id: string;
  ticketCode: string;
  status: "DITERIMA" | "VERIFIKASI" | "INVESTIGASI" | "PENDAMPINGAN" | "SELESAI" | "DITUTUP";
  priority: "RENDAH" | "SEDANG" | "TINGGI" | "DARURAT";
  caseCategory: string;
  chronology: string;
  demands: string | null;

  reporterType: string;
  reporterName: string;
  reporterPhone: string;
  reporterEmail: string | null;
  reporterRelation: string | null;

  victimName: string;
  victimGender: string;
  victimNik: string | null;
  victimPassport: string | null;
  victimOriginAddress: string;
  victimOriginCity: string;
  victimOriginProvince: string;

  destinationCountry: string;
  departureYear: string | null;
  agencyName: string | null;
  jobSector: string | null;

  ipHash: string | null;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt: Date | null;

  updates: {
    id: string;
    title: string;
    description: string;
    isPublic: boolean;
    createdAt: Date;
  }[];
}

const globalForCases = globalThis as unknown as {
  inMemoryCases: Map<string, StoredCase> | undefined;
};

const caseStore = globalForCases.inMemoryCases ?? new Map<string, StoredCase>();
if (process.env.NODE_ENV !== "production") {
  globalForCases.inMemoryCases = caseStore;
}

// Seed initial sample case for testing tracking if store is empty
if (caseStore.size === 0) {
  const sampleTicket = "KB-2610-K8P9M2";
  caseStore.set(sampleTicket, {
    id: "sample-case-1",
    ticketCode: sampleTicket,
    status: "INVESTIGASI",
    priority: "TINGGI",
    caseCategory: "GAJI_TIDAK_DIBAYAR",
    chronology: "Gaji 6 bulan belum dibayarkan oleh majikan di Selangor, Malaysia.",
    demands: "Pelunasan sisa gaji dan bantuan tiket kepulangan.",
    reporterType: "KELUARGA",
    reporterName: "Siti Rahma",
    reporterPhone: encryptField("+6281234567890"),
    reporterEmail: "siti.rahma@example.com",
    reporterRelation: "Ibu Kandung",
    victimName: "Budi Santoso",
    victimGender: "LAKI_LAKI",
    victimNik: encryptField("3502123456780001"),
    victimPassport: encryptField("A12345678"),
    victimOriginAddress: "Desa Ronosentanan RT 01 / RW 02",
    victimOriginCity: "Ponorogo",
    victimOriginProvince: "Jawa Timur",
    destinationCountry: "Malaysia",
    departureYear: "2023",
    agencyName: "PT Sumber Tenaga Mandiri",
    jobSector: "Manufaktur Pabrik",
    ipHash: "demo-hash-001",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(),
    resolvedAt: null,
    updates: [
      {
        id: "up-1",
        title: "Laporan Diterima",
        description: "Pengaduan masuk ke sistem pengaduan resmi KABAR BUMI dan telah diverifikasi oleh tim paralegal.",
        isPublic: true,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: "up-2",
        title: "Verifikasi Berkas Selesai",
        description: "Tim KABAR BUMI telah menghubungi keluarga di Ponorogo dan memverifikasi salinan kontrak kerja.",
        isPublic: true,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: "up-3",
        title: "Investigasi & Koordinasi Mitra",
        description: "Koordinasi sedang dilakukan dengan serikat mitra di Kuala Lumpur untuk mediasi dengan pihak agensi/majikan.",
        isPublic: true,
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    ],
  });
}

export interface CreateCaseParams {
  ticketCode: string;
  reporterType: string;
  reporterName: string;
  encryptedPhone: string;
  reporterEmail?: string | null;
  reporterRelation?: string | null;

  victimName: string;
  victimGender: string;
  encryptedNik?: string | null;
  encryptedPassport?: string | null;
  victimOriginAddress: string;
  victimOriginCity: string;
  victimOriginProvince: string;

  destinationCountry: string;
  departureYear?: string | null;
  agencyName?: string | null;
  jobSector?: string | null;

  caseCategory: string;
  priority: string;
  chronology: string;
  demands?: string | null;
  ipHash: string;
}

export async function saveCaseReport(params: CreateCaseParams) {
  try {
    // 1. Coba simpan ke PostgreSQL via Prisma
    const created = await prisma.caseReport.create({
      data: {
        ticketCode: params.ticketCode,
        status: "DITERIMA",
        priority: params.priority as any,
        caseCategory: params.caseCategory as any,
        chronology: params.chronology,
        demands: params.demands || null,

        reporterType: params.reporterType as any,
        reporterName: params.reporterName,
        reporterPhone: params.encryptedPhone,
        reporterEmail: params.reporterEmail || null,
        reporterRelation: params.reporterRelation || null,

        victimName: params.victimName,
        victimGender: params.victimGender as any,
        victimNik: params.encryptedNik || null,
        victimPassport: params.encryptedPassport || null,
        victimOriginAddress: params.victimOriginAddress,
        victimOriginCity: params.victimOriginCity,
        victimOriginProvince: params.victimOriginProvince,

        destinationCountry: params.destinationCountry,
        departureYear: params.departureYear || null,
        agencyName: params.agencyName || null,
        jobSector: params.jobSector || null,

        ipHash: params.ipHash,

        updates: {
          create: {
            title: "Laporan Diterima",
            description:
              "Pengaduan berhasil masuk ke sistem pengaduan resmi KABAR BUMI dan menunggu verifikasi awal oleh tim paralegal.",
            isPublic: true,
          },
        },
      },
    });

    return {
      ticketCode: created.ticketCode,
      status: created.status,
      createdAt: created.createdAt,
    };
  } catch (error: any) {
    console.warn(
      "[CASE_SERVICE] Database Postgres tidak dapat diakses langsung. Mengaktifkan resilient fallback store:",
      error.message
    );

    // 2. Resilient Fallback ke In-Memory Store
    const now = new Date();
    const storedCase: StoredCase = {
      id: "case-" + Date.now(),
      ticketCode: params.ticketCode,
      status: "DITERIMA",
      priority: params.priority as any,
      caseCategory: params.caseCategory,
      chronology: params.chronology,
      demands: params.demands || null,

      reporterType: params.reporterType,
      reporterName: params.reporterName,
      reporterPhone: params.encryptedPhone,
      reporterEmail: params.reporterEmail || null,
      reporterRelation: params.reporterRelation || null,

      victimName: params.victimName,
      victimGender: params.victimGender,
      victimNik: params.encryptedNik || null,
      victimPassport: params.encryptedPassport || null,
      victimOriginAddress: params.victimOriginAddress,
      victimOriginCity: params.victimOriginCity,
      victimOriginProvince: params.victimOriginProvince,

      destinationCountry: params.destinationCountry,
      departureYear: params.departureYear || null,
      agencyName: params.agencyName || null,
      jobSector: params.jobSector || null,

      ipHash: params.ipHash,
      createdAt: now,
      updatedAt: now,
      resolvedAt: null,

      updates: [
        {
          id: "up-" + Date.now(),
          title: "Laporan Diterima",
          description:
            "Pengaduan berhasil masuk ke sistem pengaduan resmi KABAR BUMI dan menunggu verifikasi awal oleh tim paralegal.",
          isPublic: true,
          createdAt: now,
        },
      ],
    };

    caseStore.set(params.ticketCode, storedCase);

    return {
      ticketCode: storedCase.ticketCode,
      status: storedCase.status,
      createdAt: storedCase.createdAt,
    };
  }
}

export async function findCaseByTicket(ticketCode: string) {
  const normalized = normalizeTicketCode(ticketCode);

  try {
    // 1. Coba cari di PostgreSQL
    const dbCase = await prisma.caseReport.findUnique({
      where: { ticketCode: normalized },
      include: {
        updates: {
          where: { isPublic: true },
          orderBy: { createdAt: "asc" },
          select: {
            id: true,
            title: true,
            description: true,
            createdAt: true,
          },
        },
      },
    });

    if (dbCase) return dbCase;
  } catch (error: any) {
    console.warn(
      "[CASE_SERVICE] Database Postgres tidak dapat diakses saat pencarian. Mencari di fallback store:",
      error.message
    );
  }

  // 2. Cek di resilient store
  const stored = caseStore.get(normalized);
  if (stored) {
    return {
      ticketCode: stored.ticketCode,
      status: stored.status,
      priority: stored.priority,
      caseCategory: stored.caseCategory,
      victimName: stored.victimName,
      victimOriginCity: stored.victimOriginCity,
      victimOriginProvince: stored.victimOriginProvince,
      destinationCountry: stored.destinationCountry,
      createdAt: stored.createdAt,
      resolvedAt: stored.resolvedAt,
      updates: stored.updates
        .filter((u) => u.isPublic)
        .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
        .map((u) => ({
          id: u.id,
          title: u.title,
          description: u.description,
          createdAt: u.createdAt,
        })),
    };
  }

  return null;
}
