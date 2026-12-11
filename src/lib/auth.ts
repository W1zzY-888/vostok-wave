import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { db } from "./db";
function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32)
    throw Error("SESSION_SECRET must contain at least 32 characters");
  return new TextEncoder().encode(s);
}
export async function session() {
  const token = (await cookies()).get("vw_session")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), {
      issuer: "vostok-wave",
      audience: "admin",
    });
    return await db.user.findUnique({ where: { id: payload.sub } });
  } catch {
    return null;
  }
}
export async function createSession(id: string) {
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(id)
    .setIssuer("vostok-wave")
    .setAudience("admin")
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret());
  (await cookies()).set("vw_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 28800,
  });
}
export function sameOrigin(req: Request) {
  return (
    req.headers.get("origin") === new URL(req.url).origin ||
    req.headers.get("origin") === process.env.NEXT_PUBLIC_SITE_URL
  );
}
export async function rateLimit(key: string, max: number, seconds: number) {
  const now = new Date();
  return db.$transaction(async (tx) => {
    await tx.rateLimit.deleteMany({ where: { key, expiresAt: { lt: now } } });
    const row = await tx.rateLimit.upsert({
      where: { key },
      create: {
        key,
        count: 1,
        expiresAt: new Date(Date.now() + seconds * 1000),
      },
      update: { count: { increment: 1 } },
    });
    return row.count <= max;
  });
}
