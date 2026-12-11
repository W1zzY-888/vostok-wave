import { cache } from "react";
import { dict, Locale } from "./i18n";
import { db } from "./db";
export const getDictionary = cache(async (l: Locale) => {
  const messages = { ...dict[l] };
  const rows = await db.content.findMany({
    where: { kind: "translation", published: true },
  });
  for (const row of rows) {
    const d = row.data as {
      key?: string;
      ru?: string;
      en?: string;
      zh?: string;
    };
    if (d.key && d.key in messages && typeof d[l] === "string" && d[l])
      messages[d.key as keyof typeof messages] = d[l]!;
  }
  return messages;
});
