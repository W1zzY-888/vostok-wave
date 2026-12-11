import { getDictionary } from "@/lib/messages";
import { Metrics } from "@/components/metrics";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { locales, Locale, dict } from "@/lib/i18n";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  if (!locales.includes(l)) return {};
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(base),
    title: {
      default: "VOSTOK WAVE — " + dict[l].heading.replace("\n", " "),
      template: "%s | VOSTOK WAVE",
    },
    description: dict[l].intro,
    alternates: {
      canonical: `/${l}`,
      languages: { ru: "/ru", en: "/en", "zh-CN": "/zh" },
    },
    openGraph: {
      title: "VOSTOK WAVE",
      description: dict[l].intro,
      images: ["/images/vladivostok.webp"],
      locale: l,
    },
    icons: { icon: "/brand/favicon.svg" },
  };
}
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const l = locale as Locale;
  return (
    <html lang={l === "zh" ? "zh-CN" : l}>
      <body>
        <NextIntlClientProvider locale={l} messages={await getDictionary(l)}>
          <Metrics />
          <Nav locale={l} />
          {children}
          <Footer locale={l} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
