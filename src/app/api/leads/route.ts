import { collectionEnabled } from "@/lib/settings";
import { NextResponse } from "next/server";
import { after } from "next/server";
import { createHash } from "node:crypto";
import { leadSchema } from "@/lib/validation";
import { db } from "@/lib/db";
import { rateLimit, sameOrigin } from "@/lib/auth";
import { deliverNotifications } from "@/lib/telegram";
export async function POST(req: Request) {
  if (!(await collectionEnabled()))
    return NextResponse.json({ error: "collection_disabled" }, { status: 503 });
  if (!sameOrigin(req))
    return NextResponse.json({ error: "origin" }, { status: 403 });
  if (Number(req.headers.get("content-length") || 0) > 20000)
    return NextResponse.json({ error: "size" }, { status: 413 });
  try {
    const raw = await req.text();
    if (raw.length > 20000)
      return NextResponse.json({ error: "size" }, { status: 413 });
    const parsed = leadSchema.safeParse(JSON.parse(raw));
    if (!parsed.success)
      return NextResponse.json(
        {
          error: "validation",
          fields: parsed.error.issues.map((i) => i.path[0]),
        },
        { status: 400 },
      );
    const ip = req.headers.get("x-real-ip") || "local";
    const key = createHash("sha256")
      .update(ip + (process.env.SESSION_SECRET || ""))
      .digest("hex");
    if (!(await rateLimit("lead:" + key, 8, 3600)))
      return NextResponse.json({ error: "rate_limit" }, { status: 429 });
    const { consent, website, ...data } = parsed.data;
    void consent;
    void website;
    const lead = await db.$transaction(async (tx) => {
      const lead = await tx.lead.create({ data });
      await tx.notification.create({ data: { leadId: lead.id } });
      await tx.audit.create({
        data: {
          actor: "visitor",
          action: "consent:v1; lead.created",
          target: String(lead.id),
        },
      });
      return lead;
    });
    after(deliverNotifications);
    return NextResponse.json(
      { reference: `VW-${String(lead.id).padStart(4, "0")}` },
      { status: 201 },
    );
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
