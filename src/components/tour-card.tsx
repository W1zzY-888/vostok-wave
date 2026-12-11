import Link from "next/link";
import Image from "next/image";
import { Tour } from "@/lib/content";
import { dict, Locale } from "@/lib/i18n";
export function TourCard({
  tour: t,
  locale: l,
  index = 0,
}: {
  tour: Tour;
  locale: Locale;
  index?: number;
}) {
  return (
    <Link className={"tour-card tour-" + t.id} href={`/${l}/tours/${t.id}`}>
      <div className="tour-image">
        <Image
          src={t.image}
          alt={t.name + " · " + t.title[l]}
          fill
          sizes="(max-width: 700px) 90vw, 45vw"
        />
        <span className="tour-number">0{index + 1} / VOSTOK COLLECTION</span>
        <span className="round-arrow">↗</span>
        <div className="tour-overlay">
          <span>
            {t.format[l]} · {t.duration} {dict[l].days}
          </span>
          <h3>{t.name}</h3>
        </div>
      </div>
      <div className="tour-caption">
        <span>{t.title[l]}</span>
        <small>{dict[l].request}</small>
      </div>
    </Link>
  );
}
