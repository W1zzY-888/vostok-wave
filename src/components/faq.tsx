import { Locale, pick } from "@/lib/i18n";
export function Faq({ locale: l }: { locale: Locale }) {
  const items = [
    [
      pick(
        l,
        "Можно ли изменить программу?",
        "Can I personalise the itinerary?",
        "可以调整行程吗？",
      ),
      pick(
        l,
        "Да. Маршрут, темп и дополнительные услуги согласуем с вами до подтверждения поездки.",
        "Yes. We agree the route, pace and optional services with you before confirming the trip.",
        "可以。确认旅行前，我们会与你商定路线、节奏及附加服务。",
      ),
    ],
    [
      pick(
        l,
        "Вы помогаете гостям из Китая?",
        "Do you welcome guests from China?",
        "接待来自中国的游客吗？",
      ),
      pick(
        l,
        "Да. Подготовим предложение на китайском языке и согласуем переводчика. Условия въезда проверяются отдельно по официальным источникам.",
        "Yes. We can prepare a Chinese-language proposal and arrange an interpreter. Entry requirements must be checked separately with official sources.",
        "接待。我们可提供中文方案，并协商安排翻译。入境要求需另行向官方机构核实。",
      ),
    ],
    [
      pick(
        l,
        "Что будет, если изменится погода?",
        "What happens if the weather changes?",
        "天气变化怎么办？",
      ),
      pick(
        l,
        "Морские и природные маршруты зависят от погоды. Альтернативу и условия изменения согласуем заранее.",
        "Sea and nature activities depend on weather. We agree alternatives and change conditions in advance.",
        "海上和自然活动受天气影响。我们会提前商定替代方案和变更条件。",
      ),
    ],
    [
      pick(l, "Как оплатить путешествие?", "How do I pay?", "如何付款？"),
      pick(
        l,
        "Сайт принимает предварительные заявки без оплаты. Стоимость, договор и доступные способы оплаты согласуются индивидуально.",
        "This website accepts preliminary enquiries without payment. Prices, contracts and available payment methods are agreed individually.",
        "网站目前仅接受初步咨询，不收取费用。价格、合同及可用付款方式将另行商定。",
      ),
    ],
  ];
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <details key={q}>
          <summary>
            <span>0{i + 1}</span>
            {q}
            <b>+</b>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
