import { Locale, dict, pick } from "@/lib/i18n";
import Link from "next/link";
export function InfoPage({
  locale: l,
  page,
}: {
  locale: Locale;
  page: string;
}) {
  const d = dict[l];
  const title =
    page === "credits"
      ? "Photo credits"
      : d[page as "guide" | "privacy" | "terms" | "consent"];
  const tr = (a: string, b: string, c: string) => pick(l, a, b, c);
  return (
    <main>
      <section className="page-head">
        <div className="eyebrow">VOSTOK WAVE / INFORMATION</div>
        <h1>{title}</h1>
      </section>
      <article className="page-content prose">
        {page === "guide" ? (
          <>
            <p className="notice">
              {tr(
                "Справочная информация. Ссылки проверены 11.12.2026. Конкретные правила въезда и перевозки здесь не подтверждаются: проверяйте их на официальных сайтах перед покупкой билетов.",
                "Reference information. Links checked on 11 December 2026. Specific entry and transport rules are not confirmed here: check official sources before buying tickets.",
                "参考信息。链接核查日期：2026年12月11日。此处不确认具体入境与交通规则，购票前请通过官方渠道核实。",
              )}
            </p>
            {[
              [
                tr("Как добраться", "Getting here", "如何抵达"),
                tr(
                  "Авиарейсы и расписание проверяйте на сайте аэропорта Владивостока. Для поездки из Китая уточните доступные маршруты и режим работы выбранного пункта пропуска у перевозчика и пограничных органов.",
                  "Check flights and schedules with Vladivostok Airport. When travelling from China, verify transport routes and border checkpoint operations with the carrier and border authorities.",
                  "请在海参崴机场官网查询航班与时刻。由中国出发时，请向承运人及边检机构核实交通路线和口岸开放情况。",
                ),
              ],
              [
                tr(
                  "Правила въезда и документы",
                  "Entry rules and documents",
                  "入境规则与证件",
                ),
                tr(
                  "Требования зависят от гражданства, цели и срока поездки. Проверьте визовый режим, действительность паспорта и требования к страхованию в консульстве. Не отправляйте паспортные данные через форму заявки.",
                  "Requirements depend on nationality, purpose and duration of travel. Check visa rules, passport validity and insurance requirements with the consulate. Do not send passport details through the enquiry form.",
                  "要求取决于国籍、出行目的和停留时长。请向领事机构核实签证规定、护照有效期及保险要求。请勿通过咨询表发送护照信息。",
                ),
              ],
              [
                tr("Валюта и оплата", "Currency and payment", "货币与付款"),
                tr(
                  "Рубль — валюта расчётов в России. Проверяйте курсы в банках. Работа иностранных карт и мобильных кошельков зависит от банка и платёжного сервиса; заранее подготовьте доступный законный способ оплаты. На сайте оплаты нет.",
                  "The rouble is Russia’s currency. Check exchange rates with banks. Foreign card and mobile wallet availability depends on the bank and payment provider; arrange a lawful payment option in advance. This site does not accept payments.",
                  "俄罗斯使用卢布。汇率请向银行查询。境外银行卡和电子钱包的可用性取决于银行及支付服务商，请提前准备合法可用的付款方式。本网站不接受付款。",
                ),
              ],
              [
                tr(
                  "Связь и транспорт",
                  "Connectivity and transport",
                  "通信与交通",
                ),
                tr(
                  "Требования к оформлению SIM-карты уточняйте у оператора. Заранее сохраните адрес гостиницы офлайн. Трансфер, детские кресла и доступность транспорта согласуйте с нами перед поездкой.",
                  "Ask the mobile operator about SIM registration requirements. Save your hotel address offline. Agree transfers, child seats and accessibility needs before travel.",
                  "办理SIM卡的要求请咨询运营商。请提前离线保存酒店地址。接送、儿童安全座椅及无障碍需求请在出行前商定。",
                ),
              ],
              [
                tr(
                  "Когда ехать и что взять",
                  "When to travel and what to pack",
                  "旅行季节与行李准备",
                ),
                tr(
                  "На побережье возможны ветер, туман и резкие перемены погоды. Возьмите ветровку, удобную обувь и одежду слоями. Морские прогулки и природные маршруты зависят от сезона и фактической погоды. Прогноз проверяйте перед выездом.",
                  "Coastal weather can bring wind, fog and sudden changes. Pack a windproof jacket, comfortable shoes and layers. Sea trips and nature routes depend on season and actual weather. Check forecasts before departure.",
                  "海岸地区可能出现大风、雾及天气突变。建议携带防风外套、舒适鞋履和便于增减的衣物。出海和自然路线取决于季节及实际天气，出发前请查看预报。",
                ),
              ],
              [
                tr(
                  "Языковая поддержка и помощь",
                  "Language support and assistance",
                  "语言支持与求助",
                ),
                tr(
                  "Русский, английский и китайский — языки заявки. Наличие переводчика согласуется отдельно. В экстренной ситуации в России звоните 112. Для обычных организационных вопросов используйте согласованный контакт сопровождающего.",
                  "Enquiries are available in Russian, English and Chinese. Interpreter availability is agreed separately. In an emergency in Russia, call 112. For routine travel questions, use your agreed coordinator contact.",
                  "咨询支持俄语、英语和中文。翻译服务需另行确认。在俄罗斯遇到紧急情况请拨打112。普通行程问题请联系事先约定的旅行协调人员。",
                ),
              ],
            ].map(([h, p]) => (
              <section key={h}>
                <h2>{h}</h2>
                <p>{p}</p>
              </section>
            ))}
            <h2>
              {tr("Официальные источники", "Official sources", "官方信息来源")}
            </h2>
            <p>
              <a href="https://electronic-visa.kdmid.ru/index_en.html">
                {tr(
                  "МИД России — электронная виза",
                  "Russian MFA — electronic visa",
                  "俄罗斯外交部 — 电子签证",
                )}
              </a>
              <br />
              <a href="https://vvo.aero/">
                {tr(
                  "Аэропорт Владивосток",
                  "Vladivostok Airport",
                  "海参崴机场",
                )}
              </a>
              <br />
              <a href="https://www.cbr.ru/eng/">
                {tr("Банк России", "Bank of Russia", "俄罗斯中央银行")}
              </a>
            </p>
            <div className="actions">
              {["from-china", "from-moscow", "from-saint-petersburg"].map(
                (p, i) => (
                  <Link className="text-link" key={p} href={`/${l}/${p}`}>
                    {
                      [
                        tr("Из Китая", "From China", "从中国出发"),
                        tr("Из Москвы", "From Moscow", "从莫斯科出发"),
                        tr(
                          "Из Петербурга",
                          "From Saint Petersburg",
                          "从圣彼得堡出发",
                        ),
                      ][i]
                    }{" "}
                    ↗
                  </Link>
                ),
              )}
            </div>
          </>
        ) : page === "credits" ? (
          <>
            <p>
              Anton Savenkov — Vladivostok (62954467) —{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Vladivostok_(62954467).jpeg">
                Wikimedia Commons source and author
              </a>
              ,{" "}
              <a href="https://creativecommons.org/licenses/by-sa/3.0/">
                CC BY-SA 3.0
              </a>
              . Cropped and converted to WebP/AVIF; colour treatment applied in
              CSS.
            </p>
            <p>
              travelling_eidolon — Tobizin Cape,{" "}
              <a href="https://commons.wikimedia.org/wiki/File:20220812_Tobizin_cape_Russky_Island.jpg">
                Wikimedia Commons
              </a>
              ,{" "}
              <a href="https://creativecommons.org/licenses/by/2.0/">
                CC BY 2.0
              </a>
              . Resized and converted.
            </p>
            <p>
              Alexxx1979 — Vladivostok Zolotoy Rog Bay P8050527 2200 —{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Vladivostok_Zolotoy_Rog_Bay_P8050527_2200.jpg">
                Author and source: Wikimedia Commons
              </a>
              ,{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>
              . Resized, cropped and converted. Derivatives retain CC BY-SA 4.0.
            </p>
            <p>
              {tr(
                "Три реальных снимка временно используются в нескольких программах. Фотографии ресторанов, яхт, размещения и команды будут добавлены после получения прав и подтверждений.",
                "Three authentic photographs are temporarily reused across programmes. Restaurant, yacht, accommodation and team photographs will be added after rights and details are confirmed.",
                "目前暂在多个行程中使用三张真实照片。餐厅、游艇、住宿及团队照片将在获得使用权并确认内容后补充。",
              )}
            </p>
          </>
        ) : (
          <>
            <p className="notice">
              {tr(
                "Проект документа · версия 1 от 11.12.2026. До публичного сбора заявок необходимо указать оператора персональных данных и контакт для обращений, утвердить текст с юристом. Не заменяет юридическую проверку.",
                "Draft document · version 1, 11 December 2026. Before collecting public enquiries, identify the data controller and contact for requests, and obtain legal approval of this text. This is not a substitute for legal review.",
                "文件草案 · 第1版，2026年12月11日。公开收集咨询前，须填写个人信息处理者及联系渠道，并由法律专业人士审核文本。本草案不能替代法律审核。",
              )}
            </p>
            {page === "terms" ? (
              <>
                <h2>
                  {tr(
                    "Предварительная заявка",
                    "Preliminary enquiry",
                    "初步咨询",
                  )}
                </h2>
                <p>{d.legal}</p>
                <p>
                  {tr(
                    "Отправка заявки не является бронированием или заключением договора. Стоимость, поставщики, состав услуг, даты, отмена и возврат согласуются в отдельном предложении и договоре. Оплата на сайте не принимается.",
                    "Submitting an enquiry does not make a booking or conclude a contract. Price, suppliers, service scope, dates, cancellation and refunds are agreed in a separate proposal and contract. No payment is accepted on this website.",
                    "提交咨询不构成预订或合同。价格、供应方、服务范围、日期、取消与退款将在单独方案及合同中商定。本网站不接受付款。",
                  )}
                </p>
                <h2>
                  {tr(
                    "Сезонность и доступность",
                    "Season and availability",
                    "季节与服务可用性",
                  )}
                </h2>
                <p>
                  {tr(
                    "Программы являются примерами. Погода, расписания и доступность поставщиков могут влиять на маршрут. Все изменения согласуются. Ночные программы — только для совершеннолетних.",
                    "Itineraries are examples. Weather, schedules and supplier availability may affect the route. Changes are agreed with the traveller. Nightlife programmes are for adults only.",
                    "行程为示例。天气、时间安排及供应方可用情况可能影响路线，变更需与游客商定。夜生活项目仅限成年人。",
                  )}
                </p>
              </>
            ) : (
              <>
                <h2>
                  {tr(
                    "Какие данные и зачем",
                    "What data and why",
                    "收集哪些信息及用途",
                  )}
                </h2>
                <p>
                  {tr(
                    "Для ответа на запрос обрабатываем имя, страну и город, контакт, Telegram или WeChat, даты, число участников, бюджет, интересы и комментарий. Технические сведения об источнике и UTM помогают оценивать обращения. Паспортные и платёжные данные не запрашиваем.",
                    "To respond to an enquiry we process name, country, city, contact information, Telegram or WeChat, dates, party size, budget, interests and comments. Referral and UTM information helps us understand enquiries. We do not request passport or payment details.",
                    "为回复咨询，我们处理姓名、国家、城市、联系方式、Telegram或WeChat、日期、人数、预算、兴趣及备注。来源及UTM信息用于了解咨询来源。我们不要求提供护照或支付信息。",
                  )}
                </p>
                <h2>
                  {tr("Доступ и хранение", "Access and storage", "访问与存储")}
                </h2>
                <p>
                  {tr(
                    "Доступ к заявкам предоставляется уполномоченным сотрудникам. В Telegram отправляется краткое уведомление без имени и контактов клиента. Срок хранения и место размещения базы должны быть утверждены оператором до запуска. Технические cookie используются для защищённого входа сотрудников.",
                    "Only authorised staff may access enquiries. Telegram receives a short notification without the client’s name or contact details. The controller must approve retention periods and database location before launch. Technical cookies support secure staff sign-in.",
                    "仅授权员工可访问咨询信息。Telegram仅接收不含客户姓名和联系方式的简要通知。上线前，处理者须确定保存期限及数据库所在地。技术Cookie用于员工安全登录。",
                  )}
                </p>
                <h2>
                  {tr(
                    "Ваше согласие и права",
                    "Your consent and rights",
                    "你的同意与权利",
                  )}
                </h2>
                <p>
                  {tr(
                    "Отметка в форме означает согласие на обработку указанных данных для подготовки ответа и предложения. Вы вправе запросить доступ, исправление, удаление данных и отзыв согласия по контакту оператора, который должен быть опубликован до запуска.",
                    "The checkbox records consent to process the supplied information to prepare a response and proposal. You may request access, correction, deletion and withdraw consent using the controller contact, which must be published before launch.",
                    "勾选表单表示同意为回复及准备方案而处理所提供的信息。你可以通过上线前必须公布的处理者联系渠道，申请访问、更正、删除信息或撤回同意。",
                  )}
                </p>
              </>
            )}
            <p>
              {tr(
                "Оператор: не указан. Контакт для обращений: не указан. Публичный запуск сбора заявок заблокирован до заполнения этих сведений.",
                "Controller: not yet specified. Contact for requests: not yet specified. Public enquiry collection is blocked until these details are supplied.",
                "处理者：尚未填写。联系渠道：尚未填写。在补全相关信息前，公开咨询收集处于关闭状态。",
              )}
            </p>
          </>
        )}
      </article>
    </main>
  );
}
