import { NextResponse } from "next/server";
import { session, sameOrigin } from "@/lib/auth";
import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { db } from "@/lib/db";
export async function POST(req: Request) {
  if (!sameOrigin(req))
    return NextResponse.json({ error: "origin" }, { status: 403 });
  const user = await session();
  if (!user || user.role !== "founder")
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (Number(req.headers.get("content-length")) > 8500000)
    return NextResponse.json({ error: "Максимум 8 МБ" }, { status: 413 });
  try {
    const f = (await req.formData()).get("file");
    if (
      !(f instanceof File) ||
      f.size > 8000000 ||
      !["image/jpeg", "image/png", "image/webp"].includes(f.type)
    )
      return NextResponse.json(
        { error: "Недопустимый формат" },
        { status: 400 },
      );
    const buffer = await sharp(Buffer.from(await f.arrayBuffer()), {
      limitInputPixels: 30000000,
    })
      .rotate()
      .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer();
    const name = randomUUID() + ".webp";
    await mkdir("uploads", { recursive: true });
    await writeFile("uploads/" + name, buffer);
    await db.audit.create({
      data: { actor: user.email, action: "media.upload", target: name },
    });
    return NextResponse.json({ url: "/uploads/" + name });
  } catch {
    return NextResponse.json(
      { error: "Не удалось обработать файл" },
      { status: 400 },
    );
  }
}
