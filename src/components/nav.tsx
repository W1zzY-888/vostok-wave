"use client";
import { useMessages } from "next-intl";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "./brand";
import { dict, Locale } from "@/lib/i18n";
export function Nav({ locale: l }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const d = useMessages() as typeof dict.ru;
  const path = usePathname();
  return (
    <>
      <header className="header">
        <Link href={"/" + l} aria-label="VOSTOK WAVE">
          <Brand />
        </Link>
        <nav className={open ? "nav open" : "nav"} aria-label="Navigation">
          {[
            ["tours", d.tours],
            ["about", d.about],
            ["concierge", d.concierge],
            ["events", d.events],
          ].map(([p, label]) => (
            <Link onClick={() => setOpen(false)} key={p} href={`/${l}/${p}`}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <div className="languages">
            {(["ru", "en", "zh"] as const).map((x) => (
              <Link
                className={l === x ? "active" : ""}
                key={x}
                href={path.replace(/^\/(ru|en|zh)/, "/" + x)}
              >
                {x === "zh" ? "中文" : x.toUpperCase()}
              </Link>
            ))}
          </div>
          <Link className="nav-book" href={`/${l}/build`}>
            {d.book} <span>↗</span>
          </Link>
          <button
            className="menu"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </header>
      {!path.endsWith("/build") && (
        <Link className="button mobile-book" href={`/${l}/build`}>
          {d.book} ↗
        </Link>
      )}
    </>
  );
}
