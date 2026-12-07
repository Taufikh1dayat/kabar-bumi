import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_SESSION_COOKIE,
  authenticateAdmin,
  signAdminSession,
} from "@/lib/security/adminAuth";

const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Kata sandi minimal 6 karakter"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            parsed.error.issues[0]?.message ||
            "Email dan kata sandi wajib diisi.",
        },
        { status: 400 }
      );
    }

    const user = await authenticateAdmin(
      parsed.data.email,
      parsed.data.password
    );

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Email atau kata sandi pengurus tidak sesuai.",
        },
        { status: 401 }
      );
    }

    const token = signAdminSession(user);
    const response = NextResponse.json({
      success: true,
      user,
    });

    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
