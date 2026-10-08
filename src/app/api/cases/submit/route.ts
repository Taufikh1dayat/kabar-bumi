import { NextRequest, NextResponse } from "next/server";
import { CreateCaseReportSchema } from "@/lib/validations/caseReport";
import { encryptField } from "@/lib/security/encryption";
import { generateTicketCode } from "@/lib/security/ticket";
import { checkRateLimit } from "@/lib/security/rateLimit";
import { saveCaseReport } from "@/lib/services/caseService";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    // 1. Dapatkan IP Pelapor untuk Rate Limiting & Audit Hash
    const forwardedFor = req.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    // 2. Proteksi Anti-Spam / Rate Limiting (Maksimal 5 pengaduan per IP per 10 menit)
    const rateCheck = checkRateLimit(`case-submit-${clientIp}`, {
      limit: 5,
      windowMs: 10 * 60 * 1000,
    });

    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Terlalu banyak permintaan pengaduan dalam waktu singkat. Mohon tunggu beberapa saat sebelum mencoba kembali demi keamanan sistem.",
        },
        { status: 429 }
      );
    }

    // 3. Validasi & Sanitasi Data Input (Anti-XSS via Zod)
    const rawBody = await req.json();
    const parseResult = CreateCaseReportSchema.safeParse(rawBody);

    if (!parseResult.success) {
      const fieldErrors = parseResult.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          success: false,
          error: "Terdapat data yang belum sesuai atau belum lengkap.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parseResult.data;

    // 4. Generate Kode Tracking Kasus yang Unik & Non-Enumerable
    const ticketCode = generateTicketCode();

    // 5. Enkripsi PII Sensitif (Field-Level Encryption dengan AES-256-GCM)
    const encryptedPhone = encryptField(data.reporterPhone);
    const encryptedNik = data.victimNik ? encryptField(data.victimNik) : null;
    const encryptedPassport = data.victimPassport
      ? encryptField(data.victimPassport)
      : null;

    // 6. Buat Anon IP Hash untuk Keperluan Deteksi Abuse tanpa Menyimpan Raw IP
    const ipHash = crypto
      .createHash("sha256")
      .update(clientIp + (process.env.DATA_ENCRYPTION_KEY || "kabar-salt"))
      .digest("hex")
      .slice(0, 16);

    // 7. Simpan ke Database / Resilient Layer
    const newCase = await saveCaseReport({
      ticketCode,
      priority: data.priority,
      caseCategory: data.caseCategory,
      chronology: data.chronology,
      demands: data.demands,

      // Data Pelapor
      reporterType: data.reporterType,
      reporterName: data.reporterName,
      encryptedPhone,
      reporterEmail: data.reporterEmail,
      reporterRelation: data.reporterRelation,

      // Data Korban
      victimName: data.victimName,
      victimGender: data.victimGender,
      encryptedNik,
      encryptedPassport,
      victimOriginAddress: data.victimOriginAddress,
      victimOriginCity: data.victimOriginCity,
      victimOriginProvince: data.victimOriginProvince,

      // Data Penempatan
      destinationCountry: data.destinationCountry,
      departureYear: data.departureYear,
      agencyName: data.agencyName,
      jobSector: data.jobSector,

      ipHash,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Laporan pengaduan berhasil dikirim dan diamankan ke sistem KABAR BUMI.",
        data: {
          ticketCode: newCase.ticketCode,
          status: newCase.status,
          createdAt: newCase.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("[API_CASE_SUBMIT_ERROR]", error);

    return NextResponse.json(
      {
        success: false,
        error: "Terjadi gangguan server internal saat menyimpan pengaduan. Silakan coba kembali atau hubungi hotline darurat WhatsApp KABAR BUMI.",
      },
      { status: 500 }
    );
  }
}
