"use client";
import { useMessages } from "next-intl";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import Link from "next/link";
import { Locale, dict, pick } from "@/lib/i18n";
import { leadSchema, LeadInput } from "@/lib/validation";
export function LeadForm({
  locale: l,
  tour = "custom",
  builder = false,
}: {
  locale: Locale;
  tour?: string;
  builder?: boolean;
}) {
  const d = useMessages() as typeof dict.ru;
  const [step, setStep] = useState(0);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    trigger,
    setError: fieldError,
  } = useForm<LeadInput>({
    defaultValues: {
      tour,
      language: l,
      travelers: 2,
      currency: l === "zh" ? "CNY" : "RUB",
      comfort: "Comfort",
      interests: [],
      format: "Couple",
      country: "",
      city: "",
      budget: "",
      comment: "",
      messenger: "",
      website: "",
      startDate: "",
      endDate: "",
    },
  });
  const values = useWatch({ control });
  const labels = [
    pick(
      l,
      "Откуда начнётся путешествие?",
      "Where does your journey begin?",
      "从哪里出发？",
    ),
    pick(l, "Когда отправимся?", "When shall we go?", "计划什么时候出发？"),
    d.travelers,
    pick(l, "Ваша компания", "Your travel party", "与你同行的人"),
    pick(l, "Что вас вдохновляет?", "What inspires you?", "你喜欢什么？"),
    pick(l, "Ваш уровень комфорта", "Your comfort level", "住宿与服务偏好"),
    pick(l, "Ориентир по бюджету", "Your budget preference", "期望预算"),
    d.comment,
    pick(l, "Останемся на связи", "Let’s stay in touch", "留下联系方式"),
    d.summary,
  ];
  const interests = [
    ["Море", "Ocean", "海洋"],
    ["Природа", "Nature", "自然"],
    ["Рестораны", "Restaurants", "餐厅"],
    ["Ночная жизнь", "Nightlife", "夜生活"],
    ["Концерты", "Concerts", "音乐会"],
    ["СПА", "Spa", "水疗"],
    ["Русская баня", "Banya", "俄式桑拿"],
    ["Яхты", "Yachts", "游艇"],
    ["Активный отдых", "Adventure", "户外运动"],
    ["Шопинг", "Shopping", "购物"],
    ["Фотосессии", "Photography", "旅拍"],
    ["Экскурсии", "City tours", "城市游览"],
  ];
  const formats = [
    ["Solo", "Один путешественник", "Solo traveller", "独自旅行"],
    ["Couple", "Пара", "Couple", "情侣"],
    ["Friends", "Компания друзей", "Friends", "朋友同行"],
    ["Family", "Семья", "Family", "家庭"],
    ["Group", "Организованная группа", "Group", "团队"],
  ];
  const field = (
    key: "name" | "country" | "city" | "contact" | "startDate" | "endDate",
    type = "text",
  ) => (
    <label>
      {d[key === "startDate" ? "start" : key === "endDate" ? "end" : key]}
      <input
        {...register(key, {
          required: true,
          minLength: type === "date" ? undefined : 2,
        })}
        type={type}
        min={
          type === "date" ? new Date().toISOString().slice(0, 10) : undefined
        }
        required={!builder || [0, 1, 8].includes(step)}
        autoComplete={
          key === "name" ? "name" : key === "contact" ? "email" : undefined
        }
      />
    </label>
  );
  const next = async () => {
    const fields: (
      | "country"
      | "city"
      | "startDate"
      | "endDate"
      | "travelers"
      | "name"
      | "contact"
    )[][] = [
      ["country", "city"],
      ["startDate", "endDate"],
      ["travelers"],
      [],
      [],
      [],
      [],
      [],
      ["name", "contact"],
    ];
    if (await trigger(fields[step])) {
      setStep(step + 1);
      setError("");
    } else setError(d.error);
  };
  async function submit(data: LeadInput) {
    setBusy(true);
    setError("");
    const utm = Object.fromEntries(
      [...new URLSearchParams(location.search)].filter(([k]) =>
        k.startsWith("utm_"),
      ),
    );
    const payload = {
      ...data,
      source: document.referrer.slice(0, 500),
      utm,
      consent: !!data.consent,
    };
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      parsed.error.issues.forEach((i) =>
        fieldError(i.path[0] as keyof LeadInput, { message: d.error }),
      );
      setError(d.error);
      setBusy(false);
      return;
    }
    try {
      const r = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await r.json();
      if (!r.ok) throw Error();
      setDone(result.reference);
    } catch {
      setError(d.error);
    } finally {
      setBusy(false);
    }
  }
  if (done)
    return (
      <div className="success" role="status">
        <span>↗</span>
        <h3>{d.success}</h3>
        <p>{done}</p>
        <p>
          {pick(
            l,
            "Сохраните номер заявки. Мы свяжемся с вами по указанным контактам.",
            "Keep your enquiry number. We will use the contact details you provided.",
            "请保存咨询编号。我们将通过你提供的联系方式与你联系。",
          )}
        </p>
      </div>
    );
  return (
    <form className="lead-form" onSubmit={handleSubmit(submit)} noValidate>
      <input
        tabIndex={-1}
        aria-hidden="true"
        className="honeypot"
        {...register("website")}
      />
      {builder && (
        <>
          <div className="step-progress">
            <span>BUILD YOUR WAVE</span>
            <b>{String(step + 1).padStart(2, "0")} / 10</b>
          </div>
          <div className="progress-track">
            <i style={{ width: (step + 1) * 10 + "%" }} />
          </div>
          <h2 className="step-title">{labels[step]}</h2>
        </>
      )}
      {(!builder || step === 0) && (
        <div className="form-grid">
          {field("country")}
          {field("city")}
        </div>
      )}
      {(!builder || step === 1) && (
        <div className="form-grid">
          {field("startDate", "date")}
          {field("endDate", "date")}
        </div>
      )}
      {(!builder || step === 2) && (
        <label>
          {d.travelers}
          <input
            type="number"
            min="1"
            max="100"
            {...register("travelers", {
              valueAsNumber: true,
              required: true,
              min: 1,
              max: 100,
            })}
          />
        </label>
      )}
      {builder && step === 3 && (
        <div className="choices">
          {formats.map(([v, ru, en, zh]) => (
            <label key={v}>
              <input type="radio" value={v} {...register("format")} />
              <span>{pick(l, ru, en, zh)}</span>
            </label>
          ))}
        </div>
      )}
      {builder && step === 4 && (
        <div className="choices">
          {interests.map(([ru, en, zh]) => (
            <label key={en}>
              <input type="checkbox" value={en} {...register("interests")} />
              <span>{pick(l, ru, en, zh)}</span>
            </label>
          ))}
        </div>
      )}
      {builder && step === 5 && (
        <div className="choices">
          {["Standard", "Comfort", "Premium", "Private"].map((x) => (
            <label key={x}>
              <input type="radio" value={x} {...register("comfort")} />
              <span>{x}</span>
            </label>
          ))}
        </div>
      )}
      {builder && step === 6 && (
        <div className="form-grid">
          <label>
            {labels[6]}
            <input type="number" min="0" {...register("budget")} />
          </label>
          <label>
            {pick(l, "Валюта", "Currency", "货币")}
            <select {...register("currency")}>
              <option>RUB</option>
              <option>CNY</option>
              <option>USD</option>
            </select>
          </label>
        </div>
      )}
      {(!builder || step === 7) && (
        <label>
          {d.comment}
          <textarea rows={3} maxLength={2000} {...register("comment")} />
        </label>
      )}
      {(!builder || step === 8) && (
        <>
          <div className="form-grid">
            {field("name")}
            {field("contact")}
          </div>
          <label>
            Telegram / WeChat
            <input {...register("messenger")} />
          </label>
        </>
      )}
      {builder && step === 9 && (
        <div className="trip-summary">
          {[
            [d.country, values.country + " · " + values.city],
            [d.start, values.startDate + " → " + values.endDate],
            [d.travelers, values.travelers],
            [labels[3], values.format],
            [labels[4], values.interests?.join(", ")],
            [labels[5], values.comfort],
            [labels[6], (values.budget || "—") + " " + values.currency],
            [d.name, values.name],
            [d.contact, values.contact],
          ].map(([k, v]) => (
            <div key={k}>
              <span>{k}</span>
              <strong>{v}</strong>
            </div>
          ))}
        </div>
      )}
      {(!builder || step === 9) && (
        <label className="consent">
          <input type="checkbox" {...register("consent")} />
          <span>
            {d.agree}.{" "}
            <Link href={`/${l}/consent`} target="_blank">
              {d.consent} ↗
            </Link>
          </span>
        </label>
      )}
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <div className="form-actions">
        {builder && step > 0 && (
          <button
            type="button"
            className="button outline"
            onClick={() => setStep(step - 1)}
          >
            {d.back}
          </button>
        )}
        {builder && step < 9 ? (
          <button className="button" type="button" onClick={next}>
            {d.next} ↗
          </button>
        ) : (
          <button className="button" disabled={busy} type="submit">
            {busy ? "…" : d.send} ↗
          </button>
        )}
      </div>
      <p className="fine">{d.legal}</p>
    </form>
  );
}
