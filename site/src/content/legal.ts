export type LegalBlock = { h: string; p: string[]; li: string[] };

export type LegalPage = { title: string; eyebrow: string; lede: string; blocks: LegalBlock[] };

export const legal: Record<'en' | 'ru', Record<string, LegalPage>> = {
  en: {
    "company": {
      title: "MELNI APPS, LLC.", eyebrow: "Company & Corporate Details", lede: "Full-cycle product development and applied AI engineering studio founded and led by Leonid Melnichuk (Melnichuk Leonid Igorevich).",
      blocks: [
        { h: "", p: ["Company & Corporate Details", "Full-cycle product development and applied AI engineering studio founded and led by Leonid Melnichuk (Melnichuk Leonid Igorevich).", "Registered in Yerevan, Republic of Armenia.", "Founder & Lead Architect: Leonid Melnichuk (Melnichuk Leonid Igorevich).", "apt. 204, 26A M. Khorenatsi st.", "Yerevan, Republic of Armenia", "Telegram: @rickytickytavylm", "Email: ricksanchezlm7@gmail.com", "Phone: +374 93 864503", "For product development, mobile & web platforms, custom CRMs, and applied AI systems:", "ricksanchezlm7@gmail.com · t.me/rickytickytavylm", "International client agreements and invoices are executed directly with MELNI APPS, LLC (Republic of Armenia).", "For clients domiciled in the Russian Federation (legal entities, sole proprietors, and private individuals), service agreements are concluded directly in RUB with an authorized self-employed specialist of the studio operating under the Professional Income Tax regime (NPD, Federal Law No. 422-FZ), accompanied by official Federal Tax Service receipts and signed closing statements.", "© 2026 MELNI APPS, LLC", "Home Pricing Privacy Terms"], li: [] },
      ],
    },
    "terms": {
      title: "Terms of Use.", eyebrow: "Legal · Revised December 10, 2026", lede: "These Terms govern access to the website, mobile applications, and digital services of MELNI APPS, LLC, as well as the general contracting framework for client commissions.",
      blocks: [
        { h: "1. Use of Services", p: ["You agree to use our website and applications solely for lawful purposes and in accordance with these Terms, without interfering with the security or operation of our infrastructure."], li: [] },
        { h: "2. Intellectual Property", p: ["All website materials, trademarks, logos, and original product assets belong to MELNI APPS, LLC or their respective owners. Exclusive intellectual property rights to custom client deliverables are assigned to the client under the terms of the applicable written service agreement."], li: [] },
        { h: "3. Client Engagements & Contracting Entities", p: ["Custom software engineering, applied AI integration, design, and consulting engagements are governed by written service agreements defining scope, milestones, timeline, and fixed pricing.", "International Clients: engagements with international companies and individuals are contracted directly with MELNI APPS, LLC (Republic of Armenia).", "Clients in the Russian Federation: for Russian legal entities, sole proprietors, and private individuals, service agreements are concluded directly in RUB with an authorized self-employed specialist of the studio registered under the Professional Income Tax regime (NPD, Federal Law No. 422-FZ), accompanied by official Federal Tax Service receipts and signed closing statements."], li: [] },
        { h: "4. Disclaimer of Warranties", p: ["Public informational materials on this website and our standalone consumer apps are provided \"as is\" unless specific SLA or warranty commitments are stipulated in a separate written contract."], li: [] },
        { h: "5. Limitation of Liability", p: ["To the maximum extent permitted by law, MELNI APPS, LLC shall not be liable for indirect or consequential damages arising out of the use or inability to use public website materials."], li: [] },
        { h: "6. Governing Law", p: ["Unless otherwise specified in an executed written service agreement (including RUB contracts with clients in the Russian Federation governed by Russian law), these Terms are governed by the laws of the Republic of Armenia."], li: [] },
        { h: "7. Contact", p: ["For legal or contracting inquiries, write to ricksanchezlm7@gmail.com or message @rickytickytavylm on Telegram."], li: [] },
      ],
    },
    "privacy": {
      title: "Privacy Policy.", eyebrow: "Legal · Effective October 6, 2026", lede: "This Privacy Policy describes how MELNI APPS, LLC (\"we\", \"our\", or \"us\") handles personal information across our website and mobile applications.",
      blocks: [
        { h: "1. Information Collection", p: ["Leo Recovery collects only the data needed to run the application: display name, anonymous account identifier, recovery profile, diary entries, sober-time records, course progress, in-app messages, and a push notification token. Chat messages are transmitted to an AI provider solely to generate replies. Device location is used locally on the device to display nearby support groups and is never stored on our servers.", "We do not sell personal data and our apps contain no advertising. You may request complete account deletion at melniapps.com/delete-account/ . If you submit a callback request for rehabilitation center matching, we store your optional name, phone number, request timestamp, and optional account link strictly to return your call."], li: [] },
        { h: "2. Data Security", p: ["We protect personal data using industry-standard transport encryption, access controls, and organizational safeguards appropriate to the nature of the data processed."], li: [] },
        { h: "3. Third-Party Services", p: ["In-app AI chat messages are processed by our LLM provider solely to generate responses. Callback contact details are used to reach out to you and, only with your explicit consent, may be shared with a partner rehabilitation center to arrange a consultation. To delete a callback request, email rickytickytavy@gmail.com ."], li: [] },
        { h: "4. Contact", p: ["For privacy inquiries or data requests, contact us at rickytickytavy@gmail.com or ricksanchezlm7@gmail.com ."], li: [] },
      ],
    },
    "delete-account": {
      title: "Delete your account.", eyebrow: "Leo Recovery · Account & Data", lede: "Leo Recovery is developed by MELNI APPS. To permanently delete your account and all data linked to it, send a request to our support address below — no web sign-in is required.",
      blocks: [
        { h: "What is deleted", p: [], li: ["Profile & recovery settings", "Emotion journal & sobriety counter records", "Course progress", "In-app messages", "Push notification token"] },
        { h: "How to submit a request", p: ["Email rickytickytavy@gmail.com and include your Short ID shown inside the Leo Recovery app settings so we can locate the exact account."], li: [] },
        { h: "Retention & timing", p: ["Complete deletion requests are processed within 30 days, and encrypted backups expire within 90 days. Minimal security logs required by applicable law may be retained solely for their statutory period and are never used to reconstruct an account. Read more in our Privacy Policy ."], li: [] },
      ],
    },
  },
  ru: {
    "company": {
      title: "MELNI APPS, LLC.", eyebrow: "Компания и реквизиты", lede: "Инженерная студия продуктовой разработки и прикладного искусственного интеллекта под руководством Леонида Мельничука (Мельничук Леонид Игоревич).",
      blocks: [
        { h: "", p: ["Компания и реквизиты", "Инженерная студия продуктовой разработки и прикладного искусственного интеллекта под руководством Леонида Мельничука (Мельничук Леонид Игоревич).", "Зарегистрирована в г. Ереван, Республика Армения.", "Основатель и главный архитектор: Мельничук Леонид Игоревич (Леонид Мельничук).", "кв. 204, ул. М. Хоренаци 26А", "Ереван, Республика Армения", "Telegram: @rickytickytavylm", "Email: ricksanchezlm7@gmail.com", "Телефон: +374 93 864503", "Заказная разработка веб-платформ, мобильных приложений iOS и Android, внутренних CRM и ИИ-решений:", "ricksanchezlm7@gmail.com · t.me/rickytickytavylm", "Международные контракты с зарубежными компаниями и заказчиками заключаются напрямую с юридическим лицом студии MELNI APPS, LLC (Республика Армения).", "Для заказчиков из Российской Федерации (юридических лиц, индивидуальных предпринимателей и физических лиц) договор возмездного оказания услуг заключается напрямую в рублях с уполномоченным самозанятым специалистом студии — плательщиком налога на профессиональный доход (НПД, Федеральный закон № 422-ФЗ) с формированием официальных чеков ФНС и подписанием закрывающих актов.", "© 2026 MELNI APPS, LLC", "Главная Прайс-лист Приватность Условия"], li: [] },
      ],
    },
    "terms": {
      title: "Условия использования.", eyebrow: "Правовая информация · Редакция от 10 декабря 2026", lede: "Настоящие Условия регулируют доступ к сайту, цифровым продуктам и мобильным приложениям MELNI APPS, LLC, а также общий порядок договорной работы студии с заказчиками.",
      blocks: [
        { h: "1. Использование сервисов", p: ["Вы обязуетесь использовать сайт и приложения студии исключительно в законных целях и не предпринимать действий, нарушающих безопасность или стабильную работу инфраструктуры."], li: [] },
        { h: "2. Интеллектуальная собственность", p: ["Все материалы сайта, товарные знаки, логотипы и элементы собственных продуктов принадлежат MELNI APPS, LLC либо соответствующим правообладателям. Исключительные права на результаты заказной разработки передаются заказчику в объёме и порядке, установленных индивидуальным договором."], li: [] },
        { h: "3. Заказная разработка и порядок заключения договоров", p: ["Услуги по разработке программного обеспечения, внедрению систем искусственного интеллекта, дизайну и подготовке цифровых материалов оказываются на основании отдельных письменных договоров с фиксированным объёмом работ, сроками и стоимостью.", "Международные заказчики: договоры с зарубежными юридическими и физическими лицами заключаются напрямую с компанией MELNI APPS, LLC (Республика Армения).", "Заказчики из Российской Федерации: для российских юридических лиц, индивидуальных предпринимателей и физических лиц договор возмездного оказания услуг заключается напрямую в рублях с уполномоченным самозанятым специалистом студии — плательщиком налога на профессиональный доход (НПД в соответствии с Федеральным законом от 27.11.2018 № 422-ФЗ), с предоставлением официальных чеков ФНС и закрывающих актов выполненных работ."], li: [] },
        { h: "4. Ограничение гарантий", p: ["Публичные информационные материалы сайта и собственные приложения студии предоставляются по принципу «как есть» (as is), если иные гарантийные обязательства прямо не закреплены в письменном договоре с заказчиком."], li: [] },
        { h: "5. Ограничение ответственности", p: ["Студия не несёт ответственности за косвенные убытки или упущенную выгоду, возникшие вследствие использования либо невозможности использования открытых материалов сайта."], li: [] },
        { h: "6. Применимое право", p: ["Если иное не предусмотрено отдельным письменным договором оказания услуг (в том числе договорами с заказчиками из Российской Федерации, регулируемыми законодательством РФ), к настоящим Условиям применяется законодательство Республики Армения."], li: [] },
        { h: "7. Контакты", p: ["По вопросам использования сервисов и оформления договоров свяжитесь с нами по почте ricksanchezlm7@gmail.com или в Telegram @rickytickytavylm ."], li: [] },
      ],
    },
    "privacy": {
      title: "Политика приватности.", eyebrow: "Правовая информация · Действует с 6 октября 2026", lede: "Настоящая политика конфиденциальности описывает, как MELNI APPS, LLC («мы») обрабатывает персональные данные пользователей сайта и мобильных приложений.",
      blocks: [
        { h: "1. Сбор информации", p: ["Приложение Leo Recovery собирает только данные, необходимые для его работы: отображаемое имя, анонимный идентификатор аккаунта, профиль восстановления, записи дневника, данные о сроке трезвости, прогресс курса, сообщения в приложении и push-токен. Сообщения чата передаются провайдеру языковой модели исключительно для генерации ответов. Геолокация используется локально на устройстве для отображения ближайших групп поддержки и не сохраняется на сервере.", "Мы не продаём персональные данные, и в наших приложениях нет рекламы. Удаление аккаунта можно запросить на странице melniapps.com/ru/delete-account/ . Если вы оставляете заявку на подбор центра реабилитации, сохраняются необязательное имя, номер телефона, дата и время заявки и (при входе в аккаунт) привязка к аккаунту — исключительно для обратного звонка."], li: [] },
        { h: "2. Безопасность данных", p: ["Мы защищаем данные с применением шифрования при передаче, разграничения прав доступа и необходимых технических и организационных мер."], li: [] },
        { h: "3. Сторонние сервисы", p: ["Сообщения чата передаются провайдеру ИИ только для генерации ответов. Контакты из заявки на подбор центра используются для обратной связи и только с вашего явного согласия могут быть переданы партнёрскому центру реабилитации для организации консультации. Удалить заявку можно по запросу на rickytickytavy@gmail.com ."], li: [] },
        { h: "4. Контакты", p: ["По вопросам конфиденциальности и обработки данных напишите нам на rickytickytavy@gmail.com или ricksanchezlm7@gmail.com ."], li: [] },
      ],
    },
    "delete-account": {
      title: "Удаление аккаунта.", eyebrow: "Leo Recovery · Аккаунт и данные", lede: "Приложение Leo Recovery разработано студией MELNI APPS. Чтобы полностью удалить аккаунт и связанные с ним данные, отправьте запрос в службу поддержки — авторизация на сайте не требуется.",
      blocks: [
        { h: "Какие данные удаляются", p: [], li: ["Профиль и настройки восстановления", "Записи дневника эмоций и счётчика трезвости", "Прогресс прохождения курса", "Сообщения внутри приложения", "Push-токен уведомлений"] },
        { h: "Как отправить запрос", p: ["Напишите на адрес поддержки rickytickytavy@gmail.com и укажите свой Short ID из настроек приложения Leo Recovery — по нему мы точно идентифицируем аккаунт."], li: [] },
        { h: "Сроки обработки", p: ["Запрос обрабатывается в течение 30 дней, резервные копии очищаются в течение 90 дней. Отдельные технические журналы безопасности могут храниться только в срок, прямо предусмотренный законом, и не используются для восстановления профиля. Подробности приведены в Политике приватности ."], li: [] },
      ],
    },
  },
};