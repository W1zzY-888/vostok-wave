import { getRequestConfig } from "next-intl/server";
import { dict, Locale, locales } from "@/lib/i18n";
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = locales.includes(requested as Locale)
    ? (requested as Locale)
    : "ru";
  return { locale, messages: dict[locale], timeZone: "Asia/Vladivostok" };
});
