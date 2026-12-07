import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/security/adminAuth";
import {
  getCaseDetailForAdmin,
  updateCaseForAdmin,
} from "@/lib/services/caseService";

const updateSchema = z.object({
  status: z.enum([
    "DITERIMA",
    "VERIFIKASI",
    "INVESTIGASI",
    "PENDAMPINGAN",
    "SELESAI",
    "DITUTUP",
  ]),
  priority: z.enum(["RENDAH", "SEDANG", "TINGGI", "DARURAT"]).optional(),
  noteTitle: z.string().min(3, "Judul catatan minimal 3 karakter").max(120),
  noteDescription: z
    .string()
    .min(5, "Deskripsi perkembangan minimal 5 karakter")
    .max(2000),
  isPublic: z.boolean().default(true),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ ticketCode: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Akses ditolak." },
      { status: 401 }
    );
  }

  const { ticketCode } = await context.params;
  const detail = await getCaseDetailForAdmin(ticketCode, session.id);

  if (!detail) {
    return NextResponse.json(
      { success: false, message: "Tiket pengaduan tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    case: detail,
  });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ ticketCode: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Akses ditolak." },
      { status: 401 }
    );
  }

  if (session.role === "KONTRIBUTOR") {
    return NextResponse.json(
      {
        success: false,
        message: "Peran KONTRIBUTOR tidak memiliki izin mengubah status kasus.",
      },
      { status: 403 }
    );
  }

  try {
    const { ticketCode } = await context.params;
    const body = await req.json();
    const parsed = updateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            parsed.error.issues[0]?.message ||
            "Data pembaruan status tidak valid.",
        },
        { status: 400 }
      );
    }

    const updated = await updateCaseForAdmin({
      ticketCode,
      status: parsed.data.status,
      priority: parsed.data.priority,
      noteTitle: parsed.data.noteTitle,
      noteDescription: parsed.data.noteDescription,
      isPublic: parsed.data.isPublic,
      adminUserId: session.id,
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Tiket pengaduan tidak ditemukan." },
        { status: 404 }
      );
    }

    const refreshedDetail = await getCaseDetailForAdmin(ticketCode, session.id);

    return NextResponse.json({
      success: true,
      case: refreshedDetail,
    });
  } catch (error) {
    console.error("Admin update case error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui status kasus." },
      { status: 500 }
    );
  }
}
