import { dict } from "../src/lib/i18n";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import tours from "../src/lib/tours.json";
const db = new PrismaClient();
async function main() {
  for (const t of tours)
    await db.content.upsert({
      where: { id: t.id },
      create: { id: t.id, kind: "tour", data: t, published: true },
      update: {},
    });
  for (const key of Object.keys(dict.ru) as (keyof typeof dict.ru)[])
    await db.content.upsert({
      where: { id: "copy-" + key.toLowerCase() },
      create: {
        id: "copy-" + key.toLowerCase(),
        kind: "translation",
        published: true,
        data: { key, ru: dict.ru[key], en: dict.en[key], zh: dict.zh[key] },
      },
      update: {},
    });
  const emails = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (
    emails.length &&
    (!process.env.ADMIN_INITIAL_PASSWORD ||
      process.env.ADMIN_INITIAL_PASSWORD.length < 14)
  )
    throw Error("Provide ADMIN_INITIAL_PASSWORD with 14+ characters");
  for (const email of emails)
    await db.user.upsert({
      where: { email },
      create: {
        email,
        password: await bcrypt.hash(process.env.ADMIN_INITIAL_PASSWORD!, 12),
      },
      update: {},
    });
  console.log(
    `Seed ready: ${tours.length} tours, ${emails.length} admin accounts requested.`,
  );
}
main().finally(() => db.$disconnect());
