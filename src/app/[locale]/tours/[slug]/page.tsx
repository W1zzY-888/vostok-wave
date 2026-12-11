import { getDictionary } from "@/lib/messages";
import { Price } from "@/components/price";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTours } from "@/lib/content";
import { Locale, pick } from "@/lib/i18n";
import { RouteMap } from "@/components/map";
import { Faq } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { TourCard } from "@/components/tour-card";
export const dynamic = "force-dynamic";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale: l, slug } = await params;
  const t = (await getTours()).find((t) => t.id === slug);
  return {
    title: t?.name,
    description: t?.title[l],
    alternates: {
      canonical: `/${l}/tours/${slug}`,
      languages: {
        ru: `/ru/tours/${slug}`,
        en: `/en/tours/${slug}`,
        "zh-CN": `/zh/tours/${slug}`,
      },
    },
  };
}
export default async function Tour({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale: l, slug } = await params;
  const tours = await getTours();
  const t = tours.find((x) => x.id === slug);
  if (!t) notFound();
  const d = await getDictionary(l);
  return (
    <main>
      <section className="tour-hero">
        <Image src={t.image} alt={t.title[l]} fill priority sizes="100vw" />
        <div>
          <div className="eyebrow">VOSTOK COLLECTION / {d.request}</div>
          <h1>{t.name}</h1>
          <p>{t.title[l]}</p>
        </div>
      </section>
      <div className="tour-meta">
        {[
          [d.days, t.duration],
          [d.season, t.season[l]],
          [d.format, t.format[l]],
          [
            d.group,
            pick(l, "По согласованию", "Agreed individually", "按需求商定"),
          ],
        ].map(([k, v]) => (
          <div key={k}>
            <small>{k}</small>
            <strong>{v}</strong>
          </div>
        ))}
      </div>
      <section className="section sand">
        <div className="eyebrow">YOUR JOURNEY, DAY BY DAY</div>
        <h2>{d.itinerary}</h2>
        <p className="notice">
          {pick(
            l,
            "Предварительный маршрут. Расписание, размещение и доступность услуг подтверждаем перед бронированием. Дополнительные дни и активности согласуются индивидуально.",
            "An indicative itinerary. Schedule, accommodation and availability are confirmed before booking. Additional days and activities are agreed individually.",
            "以下为初步路线。预订前将确认时间安排、住宿及服务可用情况。额外天数与活动需另行商定。",
          )}
        </p>
        <div className="timeline">
          {t.days[l].map((day, i) => (
            <details key={day} open={i === 0}>
              <summary>
                <span>0{i + 1}</span>
                {day}
              </summary>
              <p>
                {pick(
                  l,
                  `День ${i + 1}: ${day}. Время начала, остановки, питание и трансферы уточняем с учётом ваших пожеланий, сезона и подтверждений партнёров. Оставляем время для отдыха и самостоятельных открытий.`,
                  `Day ${i + 1}: ${day}. Start times, stops, meals and transfers are tailored to your wishes, the season and supplier confirmations, with time for rest and independent discovery.`,
                  `第${i + 1}天：${day}。出发时间、停留地点、用餐和接送将结合你的需求、季节及供应方确认情况安排，同时预留休息与自由探索时间。`,
                )}
              </p>
            </details>
          ))}
        </div>
      </section>
      <section className="section split">
        <div>
          <h3>{d.included}</h3>
          <ul>
            {[
              pick(
                l,
                "Планирование и согласование маршрута",
                "Itinerary planning and coordination",
                "行程设计与协调",
              ),
              pick(
                l,
                "Организационное сопровождение",
                "Travel coordination",
                "旅行安排支持",
              ),
              pick(
                l,
                "Трансферы и размещение — по согласованному предложению",
                "Transfers and accommodation as agreed in your proposal",
                "接送与住宿以确认方案为准",
              ),
            ].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{d.excluded}</h3>
          <ul>
            {[
              pick(
                l,
                "Билеты до Владивостока и обратно",
                "Travel to and from Vladivostok",
                "往返海参崴的交通",
              ),
              pick(
                l,
                "Страхование, визовые и личные расходы",
                "Insurance, visa and personal expenses",
                "保险、签证及个人开支",
              ),
              pick(
                l,
                "Услуги вне согласованной программы",
                "Services outside the agreed itinerary",
                "已确认行程之外的服务",
              ),
            ].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{d.extras}</h3>
          <p>
            {pick(
              l,
              "Переводчик, фотограф, СПА, частные трансферы и морские прогулки — по запросу и при наличии.",
              "Interpreter, photographer, spa, private transfers and boat trips — on request and subject to availability.",
              "翻译、摄影、水疗、专车及出海活动可按需咨询，具体视可用情况而定。",
            )}
          </p>
        </div>
        <div>
          <h3>{d.info}</h3>
          <p>
            {pick(
              l,
              "Сообщите о пищевых ограничениях и особенностях мобильности. Морские выходы зависят от погоды. AFTER DARK предназначен только для гостей 18+. Условия отмены согласуются в договоре.",
              "Please tell us about dietary and mobility needs. Boat trips depend on weather. AFTER DARK is for adults aged 18+. Cancellation terms are agreed in the contract.",
              "请告知饮食限制及行动便利方面的需求。出海活动受天气影响。AFTER DARK 仅限18岁以上游客。取消条件将在合同中约定。",
            )}
          </p>
        </div>
      </section>
      <section className="section sand map-section">
        <div>
          <h2>{d.map}</h2>
          <p>
            {pick(
              l,
              "Пример географии путешествия. Точный маршрут зависит от выбранной программы.",
              "An illustration of the region. Your exact route depends on the agreed itinerary.",
              "此图展示旅行区域，具体路线以确认行程为准。",
            )}
          </p>
        </div>
        <RouteMap locale={l} />
      </section>
      <div className="gallery">
        <Image
          src="/images/vladivostok.webp"
          alt="Vladivostok"
          width={1200}
          height={800}
        />
        <Image
          src="/images/coast.webp"
          alt="Cape Tobizina"
          width={1200}
          height={800}
        />
      </div>
      <section className="section sand faq-section">
        <h2>{d.faq}</h2>
        <Faq locale={l} />
      </section>
      <section className="section final-form">
        <div>
          <div className="eyebrow">{t.name}</div>
          <h2>{d.cta}</h2>
          <Price locale={l} prices={t.price} />
        </div>
        <LeadForm locale={l} tour={t.id} />
      </section>
      <section className="section">
        <h2>{d.all}</h2>
        <div className="tour-grid" style={{ marginTop: 40 }}>
          {tours
            .filter((x) => x.id !== t.id)
            .slice(0, 2)
            .map((t, i) => (
              <TourCard key={t.id} tour={t} locale={l} index={i} />
            ))}
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name: t.name,
            description: t.title[l],
            touristType: t.format[l],
            inLanguage: l,
          }).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
