"use client";
import { useEffect, useState } from "react";
import { Brand } from "./brand";
import { ContentFields } from "./content-fields";
type Lead = {
  id: number;
  name: string;
  country: string;
  city: string;
  contact: string;
  messenger: string;
  tour: string;
  travelers: number;
  startDate: string;
  endDate: string;
  budget: string;
  currency: string;
  language: string;
  comment: string;
  source: string;
  status: string;
  assignedTo: string;
  notes: { text: string; author: string; date: string }[];
  createdAt: string;
  utm: Record<string, string>;
};
type Content = {
  id: string;
  kind: string;
  published: boolean;
  data: Record<string, unknown>;
};
type Data = {
  leads: Lead[];
  users: { id: string; email: string; role: string }[];
  content: Content[];
  audit: {
    id: number;
    actor: string;
    action: string;
    target: string;
    createdAt: string;
  }[];
  notifications: number;
  metrics: { id: string; path: string; date: string; views: number }[];
  user: { id: string; email: string; role: string };
};
const statuses: Record<string, string> = {
  new: "Новая",
  in_progress: "В работе",
  contacted: "Связались с клиентом",
  preparing: "Формируется предложение",
  sent: "Предложение отправлено",
  confirmed: "Подтверждена",
  completed: "Завершена",
  cancelled: "Отменена",
};
const tabs = [
  "Дашборд",
  "Заявки",
  "Клиенты",
  "Туристические программы",
  "Мероприятия",
  "Дополнительные услуги",
  "Партнёры",
  "Фото и видео",
  "Финансы",
  "Переводы",
  "Аналитика",
  "Пользователи",
  "Настройки",
];
const kindMap: Record<string, string> = {
  "Туристические программы": "tour",
  Мероприятия: "event",
  "Дополнительные услуги": "service",
  Партнёры: "partner",
  Финансы: "finance",
  Переводы: "translation",
  Настройки: "settings",
};
const loc = { ru: "", en: "", zh: "" };
function template(kind: string) {
  if (kind === "tour")
    return {
      id: "new-journey",
      name: "NEW JOURNEY",
      title: loc,
      duration: "3 / 2",
      season: loc,
      format: loc,
      days: { ru: [""], en: [""], zh: [""] },
      image: "/images/coast.webp",
      price: { RUB: null, CNY: null, USD: null },
    };
  if (kind === "event")
    return { title: loc, description: loc, date: "", category: "", source: "" };
  if (kind === "service")
    return { title: loc, description: loc, regulated: false };
  if (kind === "finance")
    return {
      leadId: null,
      type: "income",
      amount: 0,
      currency: "RUB",
      date: "",
      description: "",
    };
  if (kind === "partner")
    return { name: "", contact: "", notes: "", confirmed: false };
  if (kind === "settings")
    return {
      wechatId: "",
      wechatQr: "",
      douyin: "",
      xiaohongshu: "",
      controller: "",
      privacyContact: "",
      paymentsEnabled: false,
    };
  return { key: "", ru: "", en: "", zh: "" };
}
export function Admin() {
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("Дашборд");
  const [error, setError] = useState("");
  const [lead, setLead] = useState<Lead | null>(null);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [edit, setEdit] = useState<Content | null>(null);
  const [json, setJson] = useState("");
  const [notice, setNotice] = useState("");
  async function load() {
    const r = await fetch("/api/admin");
    if (r.ok) {
      const d = await r.json();
      setData(d);
      const id = Number(new URLSearchParams(location.search).get("lead"));
      if (id) setLead(d.leads.find((x: Lead) => x.id === id) || null);
    }
    setLoading(false);
  }
  useEffect(() => {
    fetch("/api/admin")
      .then(async (r) => {
        if (r.ok) {
          const d = await r.json();
          setData(d);
          const id = Number(new URLSearchParams(location.search).get("lead"));
          if (id) setLead(d.leads.find((x: Lead) => x.id === id) || null);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError("Сервис временно недоступен");
      });
  }, []);
  async function save(body: unknown) {
    setError("");
    setNotice("");
    const r = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!r.ok) {
      const v = await r.json();
      setError(v.error);
      return false;
    }
    setNotice("Изменения сохранены");
    await load();
    return true;
  }
  if (loading) return <div className="admin-login">Загрузка…</div>;
  if (!data)
    return (
      <main className="admin-login">
        <Brand />
        <h1>
          Ваша волна.
          <br />
          Под контролем.
        </h1>
        <p className="fine">VOSTOK WAVE · PRIVATE WORKSPACE</p>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const r = await fetch("/api/auth", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(Object.fromEntries(f)),
            });
            if (r.ok) {
              setError("");
              await load();
            } else
              setError(
                "Не удалось войти. Проверьте данные или повторите позже.",
              );
          }}
        >
          <label>
            Email
            <input name="email" type="email" required autoComplete="username" />
          </label>
          <label>
            Пароль
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
            />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="button">Войти в систему ↗</button>
        </form>
      </main>
    );
  const rows = data.leads.filter(
    (x) =>
      (!filter || x.status === filter) &&
      `${x.name} ${x.id} ${x.contact} ${x.country} ${x.tour}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const kind = kindMap[tab];
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Brand />
        {tabs.map((x) => (
          <button
            key={x}
            className={tab === x ? "active" : ""}
            onClick={() => {
              setTab(x);
              setLead(null);
              setEdit(null);
              setError("");
              setNotice("");
            }}
          >
            {x}
          </button>
        ))}
      </aside>
      <main className="admin-main">
        <div className="admin-top">
          <span>VOSTOK WORKSPACE / {data.user.email}</span>
          <button
            onClick={async () => {
              await fetch("/api/auth", { method: "DELETE" });
              setData(null);
            }}
          >
            Выйти ↗
          </button>
        </div>
        <h1>{tab}</h1>
        {notice && (
          <p role="status" className="notice">
            {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="notice">
            {error}
          </p>
        )}
        {["Дашборд", "Аналитика"].includes(tab) && (
          <>
            <div className="stats">
              <div>
                <span>Всего заявок</span>
                <strong>{data.leads.length}</strong>
              </div>
              <div>
                <span>Новые обращения</span>
                <strong>
                  {data.leads.filter((x) => x.status === "new").length}
                </strong>
              </div>
              <div>
                <span>Подтверждено</span>
                <strong>
                  {data.leads.filter((x) => x.status === "confirmed").length}
                </strong>
              </div>
            </div>
            <p className="notice">
              Предварительные заявки. Неотправленных уведомлений Telegram:{" "}
              {data.notifications}. Оплата на сайте отключена.
            </p>
            {tab === "Аналитика" && (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Источник / UTM</th>
                      <th>Заявки</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(
                      data.leads.reduce<Record<string, number>>((a, x) => {
                        const k =
                          x.utm.utm_source || x.source || "Прямой переход";
                        a[k] = (a[k] || 0) + 1;
                        return a;
                      }, {}),
                    ).map(([k, v]) => (
                      <tr key={k}>
                        <td>{k}</td>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
        {tab === "Аналитика" && (
          <section className="admin-panel">
            <h2>Посещения страниц</h2>
            <p className="fine">
              Агрегированные просмотры без идентификации посетителей. Это не
              число уникальных людей.
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Дата</th>
                    <th>Страница</th>
                    <th>Просмотры</th>
                  </tr>
                </thead>
                <tbody>
                  {data.metrics.map((m) => (
                    <tr key={m.id}>
                      <td>{m.date}</td>
                      <td>{m.path}</td>
                      <td>{m.views}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {["Дашборд", "Заявки", "Клиенты"].includes(tab) && (
          <>
            <div className="admin-toolbar">
              <input
                aria-label="Поиск заявок"
                placeholder="Поиск по имени, номеру, контакту…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                aria-label="Статус"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="">Все статусы</option>
                {Object.entries(statuses).map(([v, n]) => (
                  <option value={v} key={v}>
                    {n}
                  </option>
                ))}
              </select>
              <a
                className="button outline"
                href="/api/admin?export=csv"
                download
              >
                Экспорт CSV ↓
              </a>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>№</th>
                    <th>Клиент</th>
                    <th>Город</th>
                    <th>Программа</th>
                    <th>Даты</th>
                    <th>Статус</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((x) => (
                    <tr key={x.id} data-click onClick={() => setLead(x)}>
                      <td>
                        <button
                          className="text-link"
                          style={{
                            margin: 0,
                            background: "none",
                            color: "inherit",
                            border: 0,
                          }}
                          onClick={() => setLead(x)}
                        >
                          VW-{String(x.id).padStart(4, "0")}
                        </button>
                      </td>
                      <td>{x.name}</td>
                      <td>{x.city}</td>
                      <td>{x.tour}</td>
                      <td>{x.startDate}</td>
                      <td>{statuses[x.status]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!rows.length && (
                <p className="notice">
                  Заявок пока нет. Новые обращения появятся здесь.
                </p>
              )}
            </div>
          </>
        )}
        {lead && (
          <section className="admin-panel">
            <h2>
              VW-{String(lead.id).padStart(4, "0")} · {lead.name}
            </h2>
            <div className="split">
              <div>
                <p>
                  {lead.country} / {lead.city}
                  <br />
                  {lead.contact}
                  <br />
                  {lead.messenger}
                  <br />
                  {lead.startDate} → {lead.endDate}
                  <br />
                  {lead.travelers} чел. / {lead.language}
                  <br />
                  {lead.budget || "По запросу"} {lead.currency}
                </p>
                <p style={{ marginTop: 20 }}>{lead.comment}</p>
              </div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  if (
                    await save({
                      action: "lead",
                      id: lead.id,
                      status: f.get("status"),
                      assignedTo: f.get("assignedTo"),
                      note: f.get("note"),
                    })
                  )
                    setLead(null);
                }}
              >
                <label>
                  Статус
                  <select
                    aria-label="Статус"
                    name="status"
                    defaultValue={lead.status}
                  >
                    {Object.entries(statuses).map(([v, n]) => (
                      <option key={v} value={v}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Ответственный
                  <select
                    aria-label="Ответственный"
                    name="assignedTo"
                    defaultValue={lead.assignedTo}
                  >
                    <option value="">Не назначен</option>
                    {data.users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.email}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Внутренний комментарий
                  <textarea name="note" />
                </label>
                <button className="button">Сохранить</button>
              </form>
            </div>
            {lead.notes?.map((n, i) => (
              <div className="notice" key={i}>
                <small>
                  {n.author} · {n.date}
                </small>
                <p>{n.text}</p>
              </div>
            ))}
          </section>
        )}
        {kind && (
          <>
            <p className="notice">
              {kind === "tour"
                ? "Редактируйте все три языка. Пустая цена означает «Стоимость по запросу»."
                : kind === "event"
                  ? "Публикуйте только подтверждённые события с официальной ссылкой."
                  : kind === "finance"
                    ? "Внутренний учёт плановых и фактических сумм. Не заменяет бухгалтерию."
                    : kind === "translation"
                      ? "Словарь редакционных переводов. Переводы программ находятся в самих программах."
                      : "Данные хранятся в базе и доступны уполномоченным сотрудникам."}
            </p>
            <button
              className="button"
              onClick={() => {
                const e = {
                  id: "",
                  kind,
                  published: false,
                  data: template(kind),
                };
                setEdit(e);
                setJson(JSON.stringify(e.data, null, 2));
              }}
            >
              Создать запись +
            </button>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Статус</th>
                    <th>Редактирование</th>
                  </tr>
                </thead>
                <tbody>
                  {data.content
                    .filter((c) => c.kind === kind)
                    .map((c) => (
                      <tr key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.published ? "Опубликовано" : "Черновик"}</td>
                        <td>
                          <button
                            className="button outline"
                            onClick={() => {
                              setEdit(c);
                              setJson(JSON.stringify(c.data, null, 2));
                            }}
                          >
                            Открыть ↗
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        {edit && (
          <form
            className="admin-panel"
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                const parsed = JSON.parse(json);
                if (parsed && typeof parsed === "object" && "id" in parsed)
                  parsed.id = edit.id;
                await save({ action: "content", ...edit, data: parsed });
              } catch {
                setError("Некорректный JSON. Проверьте запятые и кавычки.");
              }
            }}
          >
            <h2>Редактор · {edit.kind}</h2>
            <label>
              Идентификатор / URL
              <input
                value={edit.id}
                required
                pattern="[a-z0-9-]+"
                onChange={(e) => setEdit({ ...edit, id: e.target.value })}
              />
            </label>
            <label>
              <input
                style={{ width: 16 }}
                type="checkbox"
                checked={edit.published}
                onChange={(e) =>
                  setEdit({ ...edit, published: e.target.checked })
                }
              />{" "}
              Опубликовать
            </label>
            <ContentFields
              data={edit.data}
              onChange={(next) => {
                setEdit({ ...edit, data: next });
                setJson(JSON.stringify(next, null, 2));
              }}
            />
            <details className="advanced-editor">
              <summary>Расширенный JSON-редактор</summary>
              <label>
                Данные записи
                <textarea
                  aria-label="Данные записи"
                  rows={24}
                  value={json}
                  onChange={(e) => {
                    setJson(e.target.value);
                    try {
                      setEdit({ ...edit, data: JSON.parse(e.target.value) });
                    } catch {}
                  }}
                />
              </label>
            </details>
            <button className="button">Сохранить изменения ↗</button>
          </form>
        )}
        {tab === "Фото и видео" && (
          <section className="admin-panel">
            <h2>Медиатека</h2>
            <p>
              Загрузите изображение с подтверждёнными правами. SVG и исполняемые
              файлы не принимаются. Максимум 8 МБ.
            </p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                const r = await fetch("/api/upload", {
                  method: "POST",
                  body: f,
                });
                const v = await r.json();
                if (r.ok) setNotice("Файл загружен: " + v.url);
                else setError(v.error);
              }}
            >
              <input
                name="file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required
              />
              <button className="button" style={{ marginTop: 20 }}>
                Загрузить
              </button>
            </form>
            <p className="notice">
              Полученный путь укажите в поле image программы. Видео размещайте
              на собственном сервере; поле источника можно хранить в настройках.
              Автоматический транскодинг видео не подключён.
            </p>
          </section>
        )}
        {tab === "Пользователи" && (
          <>
            <div className="table-wrap">
              <table>
                <tbody>
                  {data.users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.user.role === "founder" && (
              <form
                className="admin-panel"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const f = new FormData(form);
                  if (await save({ action: "user", ...Object.fromEntries(f) }))
                    form.reset();
                }}
              >
                <h2>Создать / обновить аккаунт</h2>
                <label>
                  Email
                  <input type="email" name="email" required />
                </label>
                <label>
                  Новый пароль · от 14 символов
                  <input
                    name="password"
                    type="password"
                    minLength={14}
                    required
                    autoComplete="new-password"
                  />
                </label>
                <label>
                  Роль
                  <select name="role">
                    <option value="founder">Основатель</option>
                    <option value="manager">Менеджер заявок</option>
                  </select>
                </label>
                <button className="button">Сохранить аккаунт</button>
              </form>
            )}
          </>
        )}
        {["Дашборд", "Настройки"].includes(tab) && (
          <section className="admin-panel">
            <h2>История действий</h2>
            <div className="table-wrap">
              <table>
                <tbody>
                  {data.audit.slice(0, 20).map((a) => (
                    <tr key={a.id}>
                      <td>{new Date(a.createdAt).toLocaleString("ru")}</td>
                      <td>{a.actor}</td>
                      <td>{a.action}</td>
                      <td>{a.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
