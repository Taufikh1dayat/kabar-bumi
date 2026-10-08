import { NextRequest, NextResponse } from "next/server";
import { normalizeTicketCode } from "@/lib/security/ticket";
import { checkRateLimit } from "@/lib/security/rateLimit";
import { findCaseByTicket } from "@/lib/services/caseService";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ ticketCode: string }> }
) {
  try {
    const { ticketCode } = await params;
    const normalizedTicket = normalizeTicketCode(ticketCode || "");

    // 1. Validasi Format Nomor Tiket
    if (!/^KB-\d{4}-[2-9A-Z]{6}$/.test(normalizedTicket)) {
      return NextResponse.json(
        {
          success: false,
          error: "Format nomor tiket tidak valid. Pastikan format sesuai (Contoh: KB-2610-A1B2C3).",
        },
        { status: 400 }
      );
    }

    // 2. Proteksi Anti-Brute-Force & Enumerasi (Maksimal 20 pencarian per IP per menit)
    const forwardedFor = req.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    const rateCheck = checkRateLimit(`case-track-${clientIp}`, {
      limit: 20,
      windowMs: 60 * 1000,
    });

    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Terlalu banyak permintaan pelacakan status. Mohon tunggu 1 menit sebelum mencoba kembali demi keamanan privasi korban.",
        },
        { status: 429 }
      );
    }

    // 3. Cari Data Kasus di Database / Resilient Layer
    const caseRecord = await findCaseByTicket(normalizedTicket);

    if (!caseRecord) {
      return NextResponse.json(
        {
          success: false,
          error: `Nomor tiket "${normalizedTicket}" tidak ditemukan dalam catatan sistem advokasi KABAR BUMI. Pastikan Anda memasukkan kode dengan benar.`,
        },
        { status: 404 }
      );
    }

    // 4. Samarkan Nama Korban untuk Privasi Publik (Hanya inisial / masked)
    const nameParts = caseRecord.victimName.trim().split(/\s+/);
    const maskedVictimName = nameParts
      .map((part) =>
        part.length > 2
          ? `${part[0]}${"*".repeat(part.length - 2)}${part[part.length - 1]}`
          : `${part[0]}*`
      )
      .join(" ");

    // 5. Kembalikan Data Publik yang Bersih Tanpa Mengekspos PII Sensitif
    return NextResponse.json({
      success: true,
      data: {
        ticketCode: caseRecord.ticketCode,
        status: caseRecord.status,
        priority: caseRecord.priority,
        caseCategory: caseRecord.caseCategory,
        destinationCountry: caseRecord.destinationCountry,
        victimOriginCity: caseRecord.victimOriginCity,
        victimOriginProvince: caseRecord.victimOriginProvince,
        victimNameMasked: maskedVictimName,
        createdAt: caseRecord.createdAt,
        resolvedAt: caseRecord.resolvedAt,
        updates: caseRecord.updates,
      },
    });
  } catch (error: any) {
    console.error("[API_CASE_TRACK_ERROR]", error);

    return NextResponse.json(
      {
        success: false,
        error: "Terjadi kesalahan saat melacak status kasus. Silakan coba kembali nanti.",
      },
      { status: 500 }
    );
  }
}
