import { getSettings } from "@/lib/settings";
import { getDictionary } from "@/lib/messages";
import Link from "next/link";
import { Brand } from "./brand";
import { Locale } from "@/lib/i18n";
export async function Footer({ locale: l }: { locale: Locale }) {
  const d = await getDictionary(l);
  const settings = await getSettings();
  return (
    <footer>
      <div className="footer-top">
        <Link href={`/${l}`}>
          <Brand />
        </Link>
        <p>
          {d.footer}
          <br />
          VLADIVOSTOK · 43°06′ N 131°53′ E
        </p>
        <Link className="text-link" href={`/${l}/build`}>
          {d.book} ↗
        </Link>
      </div>
      <div className="socials">
        {settings.wechatId && <span>WeChat: {settings.wechatId}</span>}
        {settings.wechatQr &&
          /^\/(uploads|images)\/[a-zA-Z0-9._-]+$/.test(settings.wechatQr) && (
            <img
              src={settings.wechatQr}
              alt="WeChat QR"
              width={100}
              height={100}
            />
          )}{" "}
        {(
          [
            ["Douyin", settings.douyin],
            ["Xiaohongshu", settings.xiaohongshu],
          ] as const
        ).map(([label, url]) =>
          url && url.startsWith("https://") ? (
            <a key={label} href={url} rel="noreferrer" target="_blank">
              {label} ↗
            </a>
          ) : null,
        )}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VOSTOK WAVE</span>
        <div>
          {(["privacy", "terms", "consent"] as const).map((p) => (
            <Link key={p} href={`/${l}/${p}`}>
              {d[p]}
            </Link>
          ))}
          <Link href={`/${l}/credits`}>Photo credits</Link>
        </div>
      </div>
      <p className="fine">{d.legal}</p>
    </footer>
  );
}
