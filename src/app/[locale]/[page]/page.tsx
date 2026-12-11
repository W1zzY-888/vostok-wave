import { getDictionary } from "@/lib/messages";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTours, getEvents } from "@/lib/content";
import { Locale, pick } from "@/lib/i18n";
import { LeadForm } from "@/components/lead-form";
import { TourCard } from "@/components/tour-card";
import { Faq } from "@/components/faq";
import { Events, EventItem } from "@/components/events";
import { InfoPage } from "@/components/info-page";
const pages = [
  "tours",
  "build",
  "about",
  "concierge",
  "events",
  "guide",
  "privacy",
  "terms",
  "consent",
  "credits",
  "from-china",
  "from-moscow",
  "from-saint-petersburg",
];
export const dynamic = "force-dynamic";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; page: string }>;
}) {
  const { locale: l, page } = await params;
  const d = await getDictionary(l);
  const title =
    page in d
      ? d[page as keyof typeof d]
      : page === "build"
        ? d.build
        : page === "from-china"
          ? pick(
              l,
              "Из Китая во Владивосток",
              "From China to Vladivostok",
              "从中国出发，探索海参崴",
            )
          : page === "from-moscow"
            ? pick(
                l,
                "Из Москвы во Владивосток",
                "From Moscow to Vladivostok",
                "从莫斯科前往海参崴",
              )
            : page === "from-saint-petersburg"
              ? pick(
                  l,
                  "Из Петербурга во Владивосток",
                  "From Saint Petersburg to Vladivostok",
                  "从圣彼得堡前往海参崴",
                )
              : "VOSTOK WAVE";
  return {
    title,
    description: title + " — " + d.intro,
    alternates: {
      canonical: `/${l}/${page}`,
      languages: {
        ru: `/ru/${page}`,
        en: `/en/${page}`,
        "zh-CN": `/zh/${page}`,
      },
    },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale; page: string }>;
}) {
  const { locale: l, page } = await params;
  if (!pages.includes(page)) notFound();
  const d = await getDictionary(l);
  if (page === "build")
    return (
      <main className="builder-wrap">
        <div className="eyebrow">YOUR NEXT CHAPTER</div>
        <LeadForm locale={l} builder />
      </main>
    );
  if (["guide", "privacy", "terms", "consent", "credits"].includes(page))
    return <InfoPage locale={l} page={page} />;
  if (page === "tours") {
    const tours = await getTours();
    return (
      <main>
        <section className="page-head">
          <div className="eyebrow">VOSTOK COLLECTION</div>
          <h1>{d.journeys}</h1>
          <p>{d.intro}</p>
        </section>
        <section className="page-content tour-grid">
          {tours.map((t, i) => (
            <TourCard key={t.id} tour={t} locale={l} index={i} />
          ))}
        </section>
      </main>
    );
  }
  if (page === "events") {
    const events = (await getEvents()).map((x) => ({
      ...(x.data as Omit<EventItem, "id">),
      id: x.id,
    }));
    return (
      <main>
        <section className="page-head">
          <div className="eyebrow">THE CITY IS ALIVE</div>
          <h1>WAVE EVENTS</h1>
        </section>
        <section className="page-content">
          <Events locale={l} items={events} />
        </section>
      </main>
    );
  }
  if (page === "about")
    return (
      <main>
        <section className="page-head">
          <div className="eyebrow">LOCAL SOUL. INTERNATIONAL MIND.</div>
          <h1>{d.founders}</h1>
          <p>{d.foundersText}</p>
        </section>
        <section className="section sand">
          <h2>{d.heading}</h2>
          <p className="lead" style={{ marginTop: 35 }}>
            {d.story}
          </p>
          <div className="notice">
            {pick(
              l,
              "Имена, биографии и фотографии основателей появятся после согласования.",
              "Founder names, biographies and photographs will be published after approval.",
              "创始人的姓名、简介与照片将在确认后发布。",
            )}
          </div>
        </section>
        <section className="section">
          <Link className="button" href={`/${l}/build`}>
            {d.book} ↗
          </Link>
        </section>
      </main>
    );
  if (page === "concierge") {
    const services = [
      ["Встреча и трансферы", "Arrival & transfers", "抵达接送"],
      ["Гостиницы", "Accommodation", "酒店安排"],
      ["Личный водитель", "Private driver", "专属司机"],
      ["Гид и переводчик", "Guide & interpreter", "导游与翻译"],
      ["Рестораны", "Restaurant reservations", "餐厅预订"],
      ["Концерты и события", "Concerts & events", "音乐会与活动"],
      ["Дни рождения", "Birthdays", "生日庆祝"],
      ["Романтические сюрпризы", "Romantic surprises", "浪漫惊喜"],
      ["Фото и видео", "Photography & video", "摄影与摄像"],
      ["Морские прогулки", "Boat trips", "海上游览"],
      ["СПА и баня", "Spa & banya", "水疗与俄式桑拿"],
      ["Помощь во время поездки", "Help during your stay", "旅途中的日常协助"],
    ];
    return (
      <main>
        <section className="page-head">
          <div className="eyebrow">WAVE CONCIERGE</div>
          <h1>{d.conciergeTitle}</h1>
          <p>{d.conciergeText}</p>
        </section>
        <section className="page-content service-list">
          {services.map(([ru, en, zh], i) => (
            <div key={en}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              {pick(l, ru, en, zh)}
            </div>
          ))}
        </section>
        <section className="section sand faq-section">
          <h2>{d.faq}</h2>
          <Faq locale={l} />
        </section>
        <section className="section final-form">
          <div>
            <h2>{d.cta}</h2>
            <p>{d.request}</p>
          </div>
          <LeadForm locale={l} tour="concierge" />
        </section>
      </main>
    );
  }
  const origin =
    page === "from-china"
      ? pick(l, "Из Китая", "From China", "从中国出发")
      : page === "from-moscow"
        ? pick(l, "Из Москвы", "From Moscow", "从莫斯科出发")
        : pick(
            l,
            "Из Санкт-Петербурга",
            "From Saint Petersburg",
            "从圣彼得堡出发",
          );
  return (
    <main>
      <section className="page-head">
        <div className="eyebrow">YOUR GATEWAY TO THE PACIFIC</div>
        <h1>
          {origin}
          <br />
          {pick(l, "во Владивосток", "to Vladivostok", "前往海参崴")}
        </h1>
        <p>{d.intro}</p>
        <Link className="button" style={{ marginTop: 30 }} href={`/${l}/build`}>
          {d.build} ↗
        </Link>
      </section>
      <section className="section sand">
        <h2>{d.info}</h2>
        <p className="lead" style={{ marginTop: 30 }}>
          {pick(
            l,
            "Укажите город отправления и удобные даты. Мы согласуем встречу, размещение и маршрут. Международные перевозки, документы и актуальные условия въезда проверяются отдельно до покупки билетов.",
            "Share your departure city and preferred dates. We will agree arrival arrangements, accommodation and your route. Check international transport, documents and current entry conditions separately before buying tickets.",
            "请提供出发城市和期望日期。我们将与你商定接待、住宿及路线。购买机票前，请另行核实国际交通、所需证件及最新入境要求。",
          )}
        </p>
        <Link className="text-link dark" href={`/${l}/guide`}>
          {d.guide} ↗
        </Link>
      </section>
      <section className="section final-form">
        <h2>{d.cta}</h2>
        <LeadForm locale={l} tour={page} />
      </section>
    </main>
  );
}
