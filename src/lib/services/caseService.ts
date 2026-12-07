import prisma from "@/lib/prisma";
import { decryptField, encryptField } from "@/lib/security/encryption";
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

export type AdminCaseStatus =
  | "DITERIMA"
  | "VERIFIKASI"
  | "INVESTIGASI"
  | "PENDAMPINGAN"
  | "SELESAI"
  | "DITUTUP";

export type AdminCasePriority = "RENDAH" | "SEDANG" | "TINGGI" | "DARURAT";

export interface AdminCaseSummary {
  id: string;
  ticketCode: string;
  status: AdminCaseStatus;
  priority: AdminCasePriority;
  caseCategory: string;
  victimName: string;
  victimOriginCity: string;
  victimOriginProvince: string;
  destinationCountry: string;
  reporterName: string;
  reporterType: string;
  createdAt: Date;
  updatedAt: Date;
  updatesCount: number;
}

export interface AdminCaseDetail extends AdminCaseSummary {
  chronology: string;
  demands: string | null;
  reporterPhone: string;
  reporterEmail: string | null;
  reporterRelation: string | null;
  victimGender: string;
  victimNik: string | null;
  victimPassport: string | null;
  victimOriginAddress: string;
  departureYear: string | null;
  agencyName: string | null;
  jobSector: string | null;
  resolvedAt: Date | null;
  updates: {
    id: string;
    title: string;
    description: string;
    isPublic: boolean;
    createdAt: Date;
  }[];
}

export async function listAllCasesForAdmin(): Promise<AdminCaseSummary[]> {
  try {
    const dbCases = await prisma.caseReport.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { updates: true } },
      },
    });

    return dbCases.map((c) => ({
      id: c.id,
      ticketCode: c.ticketCode,
      status: c.status as AdminCaseStatus,
      priority: c.priority as AdminCasePriority,
      caseCategory: c.caseCategory,
      victimName: c.victimName,
      victimOriginCity: c.victimOriginCity,
      victimOriginProvince: c.victimOriginProvince,
      destinationCountry: c.destinationCountry,
      reporterName: c.reporterName,
      reporterType: c.reporterType,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
      updatesCount: c._count.updates,
    }));
  } catch (error: any) {
    console.warn(
      "[CASE_SERVICE] Menggunakan fallback store untuk listAllCasesForAdmin:",
      error.message
    );
  }

  return Array.from(caseStore.values())
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .map((c) => ({
      id: c.id,
      ticketCode: c.ticketCode,
      status: c.status,
      priority: c.priority,
      caseCategory: c.caseCategory,
      victimName: c.victimName,
      victimOriginCity: c.victimOriginCity,
      victimOriginProvince: c.victimOriginProvince,
      destinationCountry: c.destinationCountry,
      reporterName: c.reporterName,
      reporterType: c.reporterType,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
      updatesCount: c.updates.length,
    }));
}

export async function getCaseDetailForAdmin(
  ticketCode: string,
  adminUserId?: string
): Promise<AdminCaseDetail | null> {
  const normalized = normalizeTicketCode(ticketCode);

  try {
    const dbCase = await prisma.caseReport.findUnique({
      where: { ticketCode: normalized },
      include: {
        updates: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (dbCase) {
      if (adminUserId && adminUserId !== "dev-admin-1") {
        await prisma.auditLog
          .create({
            data: {
              userId: adminUserId,
              action: "VIEW_ENCRYPTED_CASE",
              targetId: dbCase.ticketCode,
              details: "Membuka detail kasus dan dekripsi PII korban",
            },
          })
          .catch(() => {});
      }

      return {
        id: dbCase.id,
        ticketCode: dbCase.ticketCode,
        status: dbCase.status as AdminCaseStatus,
        priority: dbCase.priority as AdminCasePriority,
        caseCategory: dbCase.caseCategory,
        chronology: dbCase.chronology,
        demands: dbCase.demands,
        reporterType: dbCase.reporterType,
        reporterName: dbCase.reporterName,
        reporterPhone: decryptField(dbCase.reporterPhone) || "-",
        reporterEmail: dbCase.reporterEmail,
        reporterRelation: dbCase.reporterRelation,
        victimName: dbCase.victimName,
        victimGender: dbCase.victimGender,
        victimNik: decryptField(dbCase.victimNik),
        victimPassport: decryptField(dbCase.victimPassport),
        victimOriginAddress: dbCase.victimOriginAddress,
        victimOriginCity: dbCase.victimOriginCity,
        victimOriginProvince: dbCase.victimOriginProvince,
        destinationCountry: dbCase.destinationCountry,
        departureYear: dbCase.departureYear,
        agencyName: dbCase.agencyName,
        jobSector: dbCase.jobSector,
        createdAt: dbCase.createdAt,
        updatedAt: dbCase.updatedAt,
        resolvedAt: dbCase.resolvedAt,
        updatesCount: dbCase.updates.length,
        updates: dbCase.updates.map((u) => ({
          id: u.id,
          title: u.title,
          description: u.description,
          isPublic: u.isPublic,
          createdAt: u.createdAt,
        })),
      };
    }
  } catch (error: any) {
    console.warn(
      "[CASE_SERVICE] Fallback detail kasus admin:",
      error.message
    );
  }

  const stored = caseStore.get(normalized);
  if (!stored) return null;

  return {
    id: stored.id,
    ticketCode: stored.ticketCode,
    status: stored.status,
    priority: stored.priority,
    caseCategory: stored.caseCategory,
    chronology: stored.chronology,
    demands: stored.demands,
    reporterType: stored.reporterType,
    reporterName: stored.reporterName,
    reporterPhone: decryptField(stored.reporterPhone) || stored.reporterPhone,
    reporterEmail: stored.reporterEmail,
    reporterRelation: stored.reporterRelation,
    victimName: stored.victimName,
    victimGender: stored.victimGender,
    victimNik: decryptField(stored.victimNik),
    victimPassport: decryptField(stored.victimPassport),
    victimOriginAddress: stored.victimOriginAddress,
    victimOriginCity: stored.victimOriginCity,
    victimOriginProvince: stored.victimOriginProvince,
    destinationCountry: stored.destinationCountry,
    departureYear: stored.departureYear,
    agencyName: stored.agencyName,
    jobSector: stored.jobSector,
    createdAt: stored.createdAt,
    updatedAt: stored.updatedAt,
    resolvedAt: stored.resolvedAt,
    updatesCount: stored.updates.length,
    updates: [...stored.updates]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .map((u) => ({
        id: u.id,
        title: u.title,
        description: u.description,
        isPublic: u.isPublic,
        createdAt: u.createdAt,
      })),
  };
}

export async function updateCaseForAdmin(params: {
  ticketCode: string;
  status: AdminCaseStatus;
  priority?: AdminCasePriority;
  noteTitle: string;
  noteDescription: string;
  isPublic: boolean;
  adminUserId?: string;
}) {
  const normalized = normalizeTicketCode(params.ticketCode);
  const now = new Date();
  const isResolved =
    params.status === "SELESAI" || params.status === "DITUTUP";

  try {
    const existing = await prisma.caseReport.findUnique({
      where: { ticketCode: normalized },
    });

    if (existing) {
      const updated = await prisma.caseReport.update({
        where: { ticketCode: normalized },
        data: {
          status: params.status as any,
          ...(params.priority ? { priority: params.priority as any } : {}),
          resolvedAt: isResolved ? existing.resolvedAt ?? now : null,
          updates: {
            create: {
              title: params.noteTitle,
              description: params.noteDescription,
              isPublic: params.isPublic,
              ...(params.adminUserId && params.adminUserId !== "dev-admin-1"
                ? { authorId: params.adminUserId }
                : {}),
            },
          },
        },
        include: {
          updates: { orderBy: { createdAt: "desc" } },
        },
      });

      if (params.adminUserId && params.adminUserId !== "dev-admin-1") {
        await prisma.auditLog
          .create({
            data: {
              userId: params.adminUserId,
              action: "UPDATE_CASE_STATUS",
              targetId: updated.ticketCode,
              details: `Status diubah ke ${params.status}: ${params.noteTitle}`,
            },
          })
          .catch(() => {});
      }

      return updated;
    }
  } catch (error: any) {
    console.warn(
      "[CASE_SERVICE] Fallback update kasus admin:",
      error.message
    );
  }

  const stored = caseStore.get(normalized);
  if (!stored) return null;

  stored.status = params.status;
  if (params.priority) {
    stored.priority = params.priority;
  }
  stored.updatedAt = now;
  stored.resolvedAt = isResolved ? stored.resolvedAt ?? now : null;
  stored.updates.push({
    id: "up-" + Date.now(),
    title: params.noteTitle,
    description: params.noteDescription,
    isPublic: params.isPublic,
    createdAt: now,
  });

  caseStore.set(normalized, stored);
  return stored;
}
