import { db } from "./db";
export async function deliverNotifications() {
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) return;
  const items = await db.notification.findMany({
    where: { sent: false, attempts: { lt: 10 } },
    take: 20,
  });
  for (const item of items) {
    const lead = await db.lead.findUnique({ where: { id: item.leadId } });
    if (!lead) continue;
    try {
      const r = await fetch(
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: process.env.TELEGRAM_CHAT_ID,
            text: `VOSTOK WAVE — НОВАЯ ЗАЯВКА\nНомер: VW-${String(lead.id).padStart(4, "0")}\nСтрана: ${lead.country}\nГород: ${lead.city}\nТур: ${lead.tour}\nКоличество: ${lead.travelers}\nДаты: ${lead.startDate} — ${lead.endDate}\nБюджет: ${lead.budget || "по запросу"} ${lead.currency}\nЯзык: ${lead.language}`,
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: "Открыть заявку",
                    url: `${process.env.NEXT_PUBLIC_SITE_URL}/admin?lead=${lead.id}`,
                  },
                ],
              ],
            },
          }),
          signal: AbortSignal.timeout(8000),
        },
      );
      await db.notification.update({
        where: { id: item.id },
        data: { sent: r.ok, attempts: { increment: 1 } },
      });
    } catch {
      await db.notification.update({
        where: { id: item.id },
        data: { attempts: { increment: 1 } },
      });
    }
  }
}
