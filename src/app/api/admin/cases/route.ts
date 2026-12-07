import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/security/adminAuth";
import { listAllCasesForAdmin } from "@/lib/services/caseService";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Akses ditolak. Silakan login terlebih dahulu." },
      { status: 401 }
    );
  }

  try {
    const cases = await listAllCasesForAdmin();
    return NextResponse.json({
      success: true,
      cases,
    });
  } catch (error) {
    console.error("Failed to list admin cases:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memuat daftar pengaduan." },
      { status: 500 }
    );
  }
}
