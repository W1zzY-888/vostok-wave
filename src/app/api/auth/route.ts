import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { createHash } from "node:crypto";
import { db } from "@/lib/db";
import { createSession, rateLimit, sameOrigin } from "@/lib/auth";
export async function POST(req: Request) {
  if (!sameOrigin(req))
    return NextResponse.json({ error: "origin" }, { status: 403 });
  try {
    const { email, password } = await req.json();
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      password.length > 200
    )
      return NextResponse.json({ error: "invalid" }, { status: 400 });
    const key = createHash("sha256").update(email.toLowerCase()).digest("hex");
    if (!(await rateLimit("login:" + key, 8, 900)))
      return NextResponse.json({ error: "rate limit" }, { status: 429 });
    const user = await db.user.findUnique({
      where: { email: email.toLowerCase() },
    });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return NextResponse.json({ error: "invalid" }, { status: 401 });
    await createSession(user.id);
    await db.audit.create({
      data: { actor: user.email, action: "login", target: user.id },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
export async function DELETE(req: Request) {
  if (!sameOrigin(req))
    return NextResponse.json({ error: "origin" }, { status: 403 });
  (await cookies()).delete("vw_session");
  return NextResponse.json({ ok: true });
}
