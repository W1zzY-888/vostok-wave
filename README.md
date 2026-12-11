# VOSTOK WAVE

International Travel & Lifestyle Concierge — Владивосток и Приморье.

Первая рабочая версия: три языка (`/ru`, `/en`, `/zh`), восемь программ, конструктор путешествия, формы с PostgreSQL, собственная CRM (`/admin`), редактор контента, очередь Telegram, локальные фото и шрифты.

## Запуск

Node.js 22+ и PostgreSQL. Скопируйте `.env.example` в `.env`, заполните параметры БД и секрет сессии, затем:

```sh
npm ci
npx prisma generate
npm run db:migrate
npm run db:seed
npm run dev
```

Откройте http://localhost:3000/ru. Сбор заявок включается переменной `LEAD_COLLECTION_ENABLED=true`; в production дополнительно требуются юридические настройки. Пароли и токены не включены в репозиторий.

## Документация

- [Запуск, CRM, аккаунты, Telegram, резервное копирование](docs/OPERATIONS.md)
- [Брендбук](docs/BRAND.md)
- [Проверка из Китая](docs/CHINA.md)
- [Данные для коммерческого запуска](docs/LAUNCH-CHECKLIST.md)
- [Авторы и лицензии фотографий](public/images/credits.json)
- [Скриншоты](docs/screenshots)

Проверены TypeScript, lint, production build и 8 браузерных сценариев Chromium / мобильного WebKit. Docker-развёртывание отложено по запросу владельца. Реальная доставка Telegram, физические устройства WeChat и доступность из материкового Китая требуют отдельной проверки. Платежи не подключены. Юридические тексты — проекты; контакты, тарифы, сотрудники и мероприятия не выдуманы.
