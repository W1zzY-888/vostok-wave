"use client";
const labels: Record<string, string> = {
  name: "Название",
  title: "Заголовок",
  description: "Описание",
  duration: "Продолжительность",
  season: "Сезонность",
  format: "Формат",
  days: "Программа по дням — один день на строку",
  image: "Путь к изображению",
  price: "Утверждённая стоимость · оставьте пустым до согласования",
  date: "Дата",
  category: "Категория",
  source: "Официальный источник (https://)",
  ru: "Русский",
  en: "English",
  zh: "简体中文",
  contact: "Контакт",
  notes: "Примечания",
  confirmed: "Подтверждён",
  regulated: "Регулируемая услуга",
  type: "Тип операции",
  amount: "Сумма",
  currency: "Валюта",
  leadId: "Номер заявки",
  wechatId: "WeChat ID",
  wechatQr: "Путь к QR-коду WeChat",
  douyin: "Ссылка Douyin",
  xiaohongshu: "Ссылка Xiaohongshu",
  controller: "Оператор персональных данных",
  privacyContact: "Контакт для обращений",
  paymentsEnabled: "Платежи (отключены)",
  key: "Ключ перевода",
};
export function ContentFields({
  data,
  onChange,
  path = "",
}: {
  data: Record<string, unknown>;
  onChange: (data: Record<string, unknown>) => void;
  path?: string;
}) {
  return (
    <div className="content-fields">
      {Object.entries(data)
        .filter(([k]) => !["id", "published"].includes(k))
        .map(([key, value]) => {
          const title = labels[key] || key;
          const update = (v: unknown) => onChange({ ...data, [key]: v });
          if (value && typeof value === "object" && !Array.isArray(value))
            return (
              <fieldset key={key}>
                <legend>{title}</legend>
                <ContentFields
                  path={path + "." + key}
                  data={value as Record<string, unknown>}
                  onChange={update}
                />
              </fieldset>
            );
          if (typeof value === "boolean")
            return (
              <label key={key} className="field-check">
                <input
                  type="checkbox"
                  checked={value}
                  disabled={key === "paymentsEnabled"}
                  onChange={(e) => update(e.target.checked)}
                />
                {title}
              </label>
            );
          if (Array.isArray(value))
            return (
              <label key={key}>
                {title}
                <textarea
                  rows={Math.max(3, value.length)}
                  value={value.join("\n")}
                  onChange={(e) => update(e.target.value.split("\n"))}
                />
              </label>
            );
          if (typeof value === "number" || value === null)
            return (
              <label key={key}>
                {title}
                <input
                  type="number"
                  min="0"
                  value={value === null ? "" : value}
                  onChange={(e) =>
                    update(
                      e.target.value === "" ? null : Number(e.target.value),
                    )
                  }
                />
              </label>
            );
          return (
            <label key={key}>
              {title}
              {["ru", "en", "zh", "notes", "description"].includes(key) ? (
                <textarea
                  rows={3}
                  value={String(value ?? "")}
                  onChange={(e) => update(e.target.value)}
                />
              ) : (
                <input
                  type={key === "date" ? "date" : "text"}
                  value={String(value ?? "")}
                  onChange={(e) => update(e.target.value)}
                />
              )}
            </label>
          );
        })}
    </div>
  );
}
