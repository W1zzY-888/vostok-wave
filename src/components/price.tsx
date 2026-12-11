"use client";
import { useState } from "react";
import { Locale, dict } from "@/lib/i18n";
export function Price({
  locale: l,
  prices,
}: {
  locale: Locale;
  prices?: { RUB: number | null; CNY: number | null; USD: number | null };
}) {
  const [currency, setCurrency] = useState<"RUB" | "CNY" | "USD">(
    l === "zh" ? "CNY" : "RUB",
  );
  return (
    <div className="price">
      <span>
        {prices?.[currency] != null
          ? new Intl.NumberFormat(l, {
              style: "currency",
              currency,
              maximumFractionDigits: 0,
            }).format(prices[currency]!)
          : dict[l].request}
      </span>
      <select
        aria-label={l === "ru" ? "Валюта" : l === "zh" ? "货币" : "Currency"}
        value={currency}
        onChange={(e) => setCurrency(e.target.value as typeof currency)}
      >
        <option>RUB</option>
        <option>CNY</option>
        <option>USD</option>
      </select>
    </div>
  );
}
