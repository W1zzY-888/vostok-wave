import { getDictionary } from "@/lib/messages";
import Link from "next/link";
import Image from "next/image";
import { Locale, pick } from "@/lib/i18n";
import { getTours } from "@/lib/content";
import { Mark } from "@/components/brand";
import { TourCard } from "@/components/tour-card";
import { Reveal } from "@/components/reveal";
import { RouteMap } from "@/components/map";
import { Faq } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
export const dynamic = "force-dynamic";
export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale: l } = await params;
  const d = await getDictionary(l);
  const tours = await getTours();
  return (
    <main>
      <section className="hero">
        <Image
          className="hero-photo"
          src="/images/city.webp"
          alt={pick(
            l,
            "Владивосток и Золотой мост на закате",
            "Vladivostok and Golden Bridge at sunset",
            "落日中的海参崴与金角湾大桥",
          )}
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow">
            <i /> VLADIVOSTOK — FAR EAST — RUSSIA
          </div>
          <h1>{d.hero}</h1>
          <p>{d.intro}</p>
          <div className="actions">
            <Link className="button" href={`/${l}/tours`}>
              {d.choose}
              <span>↗</span>
            </Link>
            <Link className="button outline" href={`/${l}/build`}>
              {d.build}
              <span>↗</span>
            </Link>
          </div>
        </div>
        <div className="hero-stamp">
          <Mark />
          <span>
            BEYOND
            <br />
            THE ORDINARY
          </span>
        </div>
        <div className="hero-bottom">
          <span>43°06′ N &nbsp; 131°53′ E</span>
          <a href="#intro">
            {pick(
              l,
              "ЛИСТАЙ. ЧУВСТВУЙ. ОТКРЫВАЙ.",
              "SCROLL. FEEL. DISCOVER.",
              "向下探索，感受远东。",
            )}{" "}
            <b>↓</b>
          </a>
          <span>01 — PACIFIC STATE OF MIND</span>
        </div>
      </section>
      <section id="intro" className="intro section sand">
        <div className="eyebrow">01 / {d.discover}</div>
        <Reveal className="intro-grid">
          <h2>{d.heading}</h2>
          <div>
            <p className="lead">{d.story}</p>
            <Link className="text-link dark" href={`/${l}/about`}>
              {d.about} ↗
            </Link>
          </div>
        </Reveal>
        <div className="intro-foot">
          <span>LOCAL SOUL. INTERNATIONAL MIND.</span>
          <Mark />
          <span>НА 43-Й ПАРАЛЛЕЛИ / 43° NORTH</span>
        </div>
      </section>
      <section className="section collection">
        <div className="section-head">
          <div>
            <div className="eyebrow">02 / {d.collection}</div>
            <h2>{d.journeys}</h2>
          </div>
          <Link className="text-link" href={`/${l}/tours`}>
            {d.all} ↗
          </Link>
        </div>
        <div className="tour-grid">
          {[
            tours.find((t) => t.id === "wild-east"),
            tours.find((t) => t.id === "city-break"),
            tours.find((t) => t.id === "after-dark"),
            tours.find((t) => t.id === "vostok-private"),
          ]
            .filter(Boolean)
            .map((t, i) => (
              <Reveal key={t!.id}>
                <TourCard tour={t!} locale={l} index={i} />
              </Reveal>
            ))}
        </div>
      </section>
      <section className="local-section">
        <Image
          src="/images/coast.webp"
          alt={pick(
            l,
            "Мыс Тобизина, остров Русский",
            "Cape Tobizina, Russky Island",
            "俄罗斯岛托比津海角",
          )}
          fill
          sizes="100vw"
        />
        <div className="local-overlay" />
        <Reveal className="local-copy">
          <div className="eyebrow">03 / {d.local}</div>
          <h2>{d.localTitle}</h2>
          <p>{d.localText}</p>
          <span className="coordinate">42°56′ N 131°55′ E — CAPE TOBIZINA</span>
        </Reveal>
      </section>
      <section className="section map-section sand">
        <div>
          <div className="eyebrow">04 / EXPLORE THE EDGE</div>
          <h2>{d.map}</h2>
          <p>
            {pick(
              l,
              "Город на сопках. Острова на горизонте. Океан, который всегда рядом. Выберите точку и начните знакомство.",
              "A city of hills. Islands on the horizon. An ocean always close by. Choose a point and start exploring.",
              "山丘上的城市，天边的岛屿，近在身旁的大海。点击地点，开始探索。",
            )}
          </p>
        </div>
        <RouteMap locale={l} />
      </section>
      <section className="experience-strip">
        {["PACIFIC OCEAN", "WILD NATURE", "LOCAL TASTE", "AFTER DARK"].map(
          (x, i) => (
            <Link
              href={`/${l}/tours/${["wild-east", "family-discovery", "taste-of-east", "after-dark"][i]}`}
              key={x}
            >
              <small>0{i + 1}</small>
              <span>{x}</span>
              <b>↗</b>
            </Link>
          ),
        )}
      </section>
      <section className="section build-section">
        <div className="build-mark">
          <Mark />
          <span>
            BUILD
            <br />
            YOUR
            <br />
            <em>WAVE.</em>
          </span>
        </div>
        <Reveal>
          <div className="eyebrow">05 / MADE FOR YOU</div>
          <h2>{d.buildTitle}</h2>
          <p>{d.buildText}</p>
          <Link className="button" href={`/${l}/build`}>
            {d.build} ↗
          </Link>
        </Reveal>
      </section>
      <section className="section concierge-section sand">
        <div className="eyebrow">06 / WAVE CONCIERGE</div>
        <h2>{d.conciergeTitle}</h2>
        <div className="concierge-row">
          <p>{d.conciergeText}</p>
          <Link
            className="circle-link"
            href={`/${l}/concierge`}
            aria-label={d.concierge}
          >
            ↗
          </Link>
        </div>
      </section>
      <section className="section events-preview">
        <div className="section-head">
          <div>
            <div className="eyebrow">07 / WAVE EVENTS</div>
            <h2>{d.eventEmpty}</h2>
          </div>
          <Link className="text-link" href={`/${l}/events`}>
            {d.events} ↗
          </Link>
        </div>
        <p className="narrow">{d.eventText}</p>
      </section>
      <section className="section sand">
        <div className="eyebrow">08 / THE VOSTOK WAY</div>
        <div className="values">
          {[
            [
              pick(l, "Свои на Востоке", "Local at heart", "本地人的视角"),
              pick(
                l,
                "Знаем места, ритм города и нюансы путешествия.",
                "We know the places, the city’s rhythm and the details.",
                "熟悉当地风景、城市节奏和出行细节。",
              ),
            ],
            [
              pick(l, "В вашем ритме", "At your pace", "按你的节奏"),
              pick(
                l,
                "Подбираем маршрут под ваши интересы.",
                "A route shaped around your interests.",
                "根据你的兴趣设计路线。",
              ),
            ],
            [
              pick(l, "Внимание к деталям", "Thoughtful details", "细致安排"),
              pick(
                l,
                "Заранее согласуем состав услуг и условия.",
                "Services and terms agreed in advance.",
                "提前商定服务内容与条件。",
              ),
            ],
          ].map(([h, p], i) => (
            <div key={h}>
              <small>0{i + 1}</small>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
        <div className="process">
          {[
            pick(
              l,
              "Расскажите о себе",
              "Share your wishes",
              "告诉我们你的想法",
            ),
            pick(l, "Согласуйте маршрут", "Agree your route", "商定旅行路线"),
            pick(
              l,
              "Подтвердите условия",
              "Confirm the details",
              "确认具体条件",
            ),
            pick(
              l,
              "Приезжайте за впечатлениями",
              "Come for the experience",
              "出发收获美好体验",
            ),
          ].map((x, i) => (
            <div key={x}>
              <b>0{i + 1}</b>
              <span>{x}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="section founders">
        <div className="eyebrow">09 / OUR PEOPLE, OUR PLACE</div>
        <h2>{d.founders}</h2>
        <div className="founder-bottom">
          <div className="four-marks">
            {[0, 1, 2, 3].map((x) => (
              <Mark key={x} />
            ))}
          </div>
          <p>{d.foundersText}</p>
        </div>
      </section>
      <section className="gallery">
        <Image
          src="/images/coast.webp"
          alt="Cape Tobizina"
          width={1200}
          height={800}
        />
        <Image
          src="/images/vladivostok.webp"
          alt="Vladivostok"
          width={1200}
          height={800}
        />
        <span>POSTCARDS FROM THE EDGE</span>
      </section>
      <section className="section sand faq-section">
        <div>
          <div className="eyebrow">10 / TRAVEL NOTES</div>
          <h2>{d.faq}</h2>
          <Link className="text-link dark" href={`/${l}/guide`}>
            {d.guide} ↗
          </Link>
        </div>
        <Faq locale={l} />
      </section>
      <section className="section final-form" id="enquiry">
        <div>
          <div className="eyebrow">LET YOUR NEXT CHAPTER BEGIN</div>
          <h2>{d.cta}</h2>
          <p>{d.ctaText}</p>
        </div>
        <LeadForm locale={l} />
      </section>
    </main>
  );
}
