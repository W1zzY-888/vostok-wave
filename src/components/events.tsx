"use client";
import { useMessages } from "next-intl";
import { useState } from "react";
import Link from "next/link";
import { Locale, dict } from "@/lib/i18n";
export type EventItem = {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  date: string;
  category: string;
  source: string;
};
export function Events({
  locale: l,
  items,
}: {
  locale: Locale;
  items: EventItem[];
}) {
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const d = useMessages() as typeof dict.ru;
  const filtered = items.filter(
    (x) => (!date || x.date >= date) && (!category || x.category === category),
  );
  return (
    <>
      <div className="event-filter">
        <label>
          {d.start}
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label>
          {d.filter}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">{d.filter}</option>
            {Array.from(new Set(items.map((x) => x.category))).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      {filtered.length ? (
        filtered.map((x) => (
          <article className="admin-panel" key={x.id}>
            <small>
              {x.date} · {x.category}
            </small>
            <h2>{x.title[l]}</h2>
            <p>{x.description[l]}</p>
            <a
              className="text-link"
              href={x.source}
              target="_blank"
              rel="noreferrer"
            >
              {d.info} ↗
            </a>
            <br />
            <Link className="button" href={`/${l}/build?event=${x.id}`}>
              {d.book} ↗
            </Link>
          </article>
        ))
      ) : (
        <div className="empty-state">
          <h3>{d.eventEmpty}</h3>
          <p>{d.eventText}</p>
          <Link className="button" href={`/${l}/build`}>
            {d.book} ↗
          </Link>
        </div>
      )}
    </>
  );
}
