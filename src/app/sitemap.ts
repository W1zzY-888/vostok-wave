import { MetadataRoute } from "next";
import { getTours } from "@/lib/content";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const paths = [
    "",
    "/tours",
    "/about",
    "/concierge",
    "/events",
    "/guide",
    "/from-china",
    "/from-moscow",
    "/from-saint-petersburg",
    ...(await getTours()).map((t) => "/tours/" + t.id),
  ];
  return ["ru", "en", "zh"].flatMap((l) =>
    paths.map((p) => ({
      url: base + "/" + l + p,
      alternates: {
        languages: {
          ru: base + "/ru" + p,
          en: base + "/en" + p,
          "zh-CN": base + "/zh" + p,
        },
      },
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
  );
}
