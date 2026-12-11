import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { session, sameOrigin } from "@/lib/auth";
import { Prisma } from "@prisma/client";
const statuses = [
  "new",
  "in_progress",
  "contacted",
  "preparing",
  "sent",
  "confirmed",
  "completed",
  "cancelled",
] as const;
const localized = z.object({
  ru: z.string().min(1).max(10000),
  en: z.string().min(1).max(10000),
  zh: z.string().min(1).max(10000),
});
const tour = z.object({
  id: z.string(),
  name: z.string().min(1),
  title: localized,
  duration: z.string(),
  season: localized,
  format: localized,
  days: z.object({
    ru: z.array(z.string()),
    en: z.array(z.string()),
    zh: z.array(z.string()),
  }),
  image: z.string().regex(/^\/(images|uploads)\/[a-zA-Z0-9._-]+$/),
  published: z.boolean().optional(),
  price: z
    .object({
      RUB: z.number().nonnegative().nullable(),
      CNY: z.number().nonnegative().nullable(),
      USD: z.number().nonnegative().nullable(),
    })
    .optional(),
});
const event = z.object({
  title: localized,
  description: localized,
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.string().min(1),
  source: z.string().url().startsWith("https://"),
});
export async function GET(req: Request) {
  const user = await session();
  if (!user)
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const leads = await db.lead.findMany({
    orderBy: { createdAt: "desc" },
    take: 1000,
  });
  if (new URL(req.url).searchParams.has("export")) {
    const keys = [
      "id",
      "name",
      "country",
      "city",
      "contact",
      "messenger",
      "tour",
      "travelers",
      "startDate",
      "endDate",
      "budget",
      "currency",
      "language",
      "status",
      "assignedTo",
      "source",
      "createdAt",
    ] as const;
    const cell = (v: unknown) =>
      '"' +
      String(v ?? "")
        .replace(/^[=+@\-\t\r]/, "'$&")
        .replaceAll('"', '""') +
      '"';
    return new Response(
      "\uFEFF" +
        [
          keys.join(","),
          ...leads.map((r) => keys.map((k) => cell(r[k])).join(",")),
        ].join("\r\n"),
      {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": "attachment; filename=vostok-leads.csv",
          "Cache-Control": "no-store",
        },
      },
    );
  }
  const [users, content, audit, notifications, metrics] = await Promise.all([
    db.user.findMany({ select: { id: true, email: true, role: true } }),
    db.content.findMany(),
    db.audit.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    db.notification.count({ where: { sent: false } }),
    db.metric.findMany({ orderBy: { date: "desc" }, take: 300 }),
  ]);
  return NextResponse.json(
    {
      leads,
      users,
      content: user.role === "founder" ? content : [],
      audit,
      notifications,
      metrics,
      user: { id: user.id, email: user.email, role: user.role },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
export async function POST(req: Request) {
  if (!sameOrigin(req))
    return NextResponse.json({ error: "origin" }, { status: 403 });
  const user = await session();
  if (!user)
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  try {
    const raw = await req.text();
    if (raw.length > 150000)
      return NextResponse.json({ error: "size" }, { status: 413 });
    const body = JSON.parse(raw);
    if (body.action === "lead") {
      const v = z
        .object({
          id: z.number().int(),
          status: z.enum(statuses),
          assignedTo: z.string().max(100),
          note: z.string().max(2000).optional(),
        })
        .parse(body);
      await db.$transaction(async (tx) => {
        const lead = await tx.lead.findUniqueOrThrow({ where: { id: v.id } });
        const notes = Array.isArray(lead.notes) ? lead.notes : [];
        await tx.lead.update({
          where: { id: v.id },
          data: {
            status: v.status,
            assignedTo: v.assignedTo,
            ...(v.note
              ? {
                  notes: [
                    ...notes,
                    {
                      text: v.note,
                      author: user.email,
                      date: new Date().toISOString(),
                    },
                  ],
                }
              : {}),
          },
        });
        await tx.audit.create({
          data: {
            actor: user.email,
            action: `lead.update:${v.status}`,
            target: String(v.id),
          },
        });
      });
    } else if (body.action === "content") {
      if (user.role !== "founder")
        return NextResponse.json({ error: "forbidden" }, { status: 403 });
      const v = z
        .object({
          id: z
            .string()
            .regex(/^[a-z0-9-]+$/)
            .max(100),
          kind: z.enum([
            "tour",
            "event",
            "service",
            "partner",
            "finance",
            "translation",
            "settings",
          ]),
          published: z.boolean(),
          data: z.record(z.string(), z.unknown()),
        })
        .parse(body);
      if (v.kind === "tour") tour.parse(v.data);
      if (v.kind === "event") event.parse(v.data);
      if (v.kind === "service" && v.data.regulated === true && v.published)
        return NextResponse.json(
          {
            error:
              "Regulated services require a separate legal release and cannot be published here.",
          },
          { status: 400 },
        );
      await db.$transaction([
        db.content.upsert({
          where: { id: v.id },
          create: { ...v, data: v.data as Prisma.InputJsonValue },
          update: { ...v, data: v.data as Prisma.InputJsonValue },
        }),
        db.audit.create({
          data: { actor: user.email, action: "content.save", target: v.id },
        }),
      ]);
    } else if (body.action === "user") {
      if (user.role !== "founder")
        return NextResponse.json({ error: "forbidden" }, { status: 403 });
      const v = z
        .object({
          email: z.string().email(),
          password: z.string().min(14).max(200),
          role: z.enum(["founder", "manager"]),
        })
        .parse(body);
      await db.user.upsert({
        where: { email: v.email.toLowerCase() },
        create: {
          email: v.email.toLowerCase(),
          password: await bcrypt.hash(v.password, 12),
          role: v.role,
        },
        update: { password: await bcrypt.hash(v.password, 12), role: v.role },
      });
      await db.audit.create({
        data: { actor: user.email, action: "user.save", target: v.email },
      });
    } else return NextResponse.json({ error: "action" }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Проверьте структуру и заполнение полей / Invalid data" },
      { status: 400 },
    );
  }
}
