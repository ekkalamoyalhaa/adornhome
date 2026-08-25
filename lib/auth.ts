import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "fallback-dev-secret-change-me"
);
const EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? "7d";

// ─── JWT ──────────────────────────────────────────────────────────────────────

export async function signToken(payload: Record<string, unknown>) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(EXPIRES_IN)
    .sign(SECRET);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload;
  } catch {
    return null;
  }
}

// ─── Passwords ────────────────────────────────────────────────────────────────

export async function hashPassword(plain: string) {
  return bcrypt.hash(plain, 10);
}

export async function comparePassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}

// ─── Request helpers ──────────────────────────────────────────────────────────

export function getTokenFromRequest(request: Request) {
  const auth = request.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) return auth.slice(7);

  // Also try cookie (for admin UI)
  const cookie = request.headers.get("cookie");
  const match = cookie?.match(/admin_token=([^;]+)/);
  return match?.[1] ?? null;
}

export async function requireAdmin(request: Request) {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  const payload = await verifyToken(token);
  if (!payload) return null;
  if (payload.role !== "ADMIN" && payload.role !== "MANAGER") return null;
  return payload;
}
