import seed from "./tours.json";
import { db } from "./db";
export type Tour = (typeof seed)[number] & {
  price?: { RUB: number | null; CNY: number | null; USD: number | null };
};
export async function getTours(): Promise<Tour[]> {
  try {
    const rows = await db.content.findMany({
      where: { kind: "tour", published: true },
    });
    return rows.map((r) => ({ ...(r.data as Tour), id: r.id }));
  } catch {
    if (process.env.ALLOW_CONTENT_FALLBACK === "true") return seed;
    throw new Error("Content database unavailable");
  }
}
export async function getEvents() {
  return db.content.findMany({
    where: { kind: "event", published: true },
    orderBy: { updatedAt: "desc" },
  });
}
export { seed };
