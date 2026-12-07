import crypto from "crypto";
import { cookies } from "next/headers";
import prisma from "@/lib/prisma";

export const ADMIN_SESSION_COOKIE = "kabar_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 jam
const DEV_FALLBACK_SECRET = "kabar_bumi_dev_session_secret_32bytes";

export type AdminRole = "SUPERADMIN" | "ADVOKAT" | "KONTRIBUTOR";

export interface AdminSessionUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  exp: number;
}

function getSessionSecret(): string {
  return (
    process.env.NEXTAUTH_SECRET ||
    process.env.DATA_ENCRYPTION_KEY ||
    DEV_FALLBACK_SECRET
  );
}

/**
 * Hash password using scrypt with random salt. Format: salt:hash
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

/**
 * Verify password against stored scrypt hash (salt:hash) or plain dev hash.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, expectedHex] = storedHash.split(":");
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

/**
 * Create HMAC-SHA256 signed session token.
 */
export function signAdminSession(
  user: Omit<AdminSessionUser, "exp">
): string {
  const payload: AdminSessionUser = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encodedPayload)
    .digest("base64url");
  return `${encodedPayload}.${signature}`;
}

/**
 * Verify HMAC-SHA256 signed session token and check expiration.
 */
export function verifyAdminSessionToken(
  token: string | undefined | null
): AdminSessionUser | null {
  if (!token || !token.includes(".")) return null;
  const [encodedPayload, signature] = token.split(".");
  if (!encodedPayload || !signature) return null;

  try {
    const expectedSig = crypto
      .createHmac("sha256", getSessionSecret())
      .update(encodedPayload)
      .digest("base64url");

    const sigBuf = Buffer.from(signature);
    const expectedBuf = Buffer.from(expectedSig);
    if (
      sigBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(sigBuf, expectedBuf)
    ) {
      return null;
    }

    const decoded = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as AdminSessionUser;

    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

/**
 * Read and verify current admin session from request cookies.
 */
export async function getAdminSession(): Promise<AdminSessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
    return verifyAdminSessionToken(token);
  } catch {
    return null;
  }
}

/**
 * Authenticate admin credentials against Prisma PostgreSQL,
 * with local development fallback when DB is not running.
 */
export async function authenticateAdmin(
  email: string,
  password: string
): Promise<Omit<AdminSessionUser, "exp"> | null> {
  const normalizedEmail = email.trim().toLowerCase();

  try {
    const dbUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (dbUser && verifyPassword(password, dbUser.passwordHash)) {
      return {
        id: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        role: dbUser.role as AdminRole,
      };
    }
    // If user exists in DB but password mismatched, reject immediately
    if (dbUser) return null;
  } catch (err) {
    console.warn("Prisma auth lookup skipped (dev fallback):", err);
  }

  // Fallback dev account when database is not seeded/connected locally
  if (process.env.NODE_ENV !== "production") {
    const devEmail = (
      process.env.DEV_ADMIN_EMAIL || "admin@kabarbumi.or.id"
    ).toLowerCase();
    const devPass = process.env.DEV_ADMIN_PASSWORD || "KabarBumi2026!";

    if (normalizedEmail === devEmail && password === devPass) {
      return {
        id: "dev-admin-1",
        name: "Koordinator Advokasi KABAR BUMI",
        email: devEmail,
        role: "SUPERADMIN",
      };
    }
  }

  return null;
}
