import { db } from "@/lib/db";
import { sameOrigin, rateLimit } from "@/lib/auth";
import { createHash } from "node:crypto";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  try {
    const { path } = await req.json();
    if (
      typeof path !== "string" ||
      path.length > 150 ||
      !/^\/(ru|en|zh)(\/[-a-z0-9]+)*$/.test(path)
    )
      return new Response(null, { status: 400 });
    const key = createHash("sha256")
      .update(
        (req.headers.get("x-real-ip") || "local") +
          (process.env.SESSION_SECRET || ""),
      )
      .digest("hex");
    if (!(await rateLimit("metric:" + key, 200, 3600)))
      return new Response(null, { status: 429 });
    const date = new Date().toISOString().slice(0, 10);
    const id = date + ":" + path;
    await db.metric.upsert({
      where: { id },
      create: { id, date, path },
      update: { views: { increment: 1 } },
    });
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
