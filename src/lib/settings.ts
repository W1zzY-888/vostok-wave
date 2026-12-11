import { cache } from "react";
import { db } from "./db";
export type SiteSettings = {
  wechatId?: string;
  wechatQr?: string;
  douyin?: string;
  xiaohongshu?: string;
  controller?: string;
  privacyContact?: string;
};
export const getSettings = cache(async (): Promise<SiteSettings> => {
  const row = await db.content.findUnique({ where: { id: "site" } });
  return row?.published ? (row.data as SiteSettings) : {};
});
export async function collectionEnabled() {
  if (process.env.LEAD_COLLECTION_ENABLED !== "true") return false;
  if (process.env.NODE_ENV !== "production") return true;
  const settings = await getSettings();
  return Boolean(settings.controller && settings.privacyContact);
}
