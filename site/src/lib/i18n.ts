export type Lang = "en" | "ru";

export function other(lang: Lang): Lang {
  return lang === "en" ? "ru" : "en";
}

/** Prefix for internal links: "" for en, "/ru" for ru */
export function base(lang: Lang) {
  return lang === "ru" ? "/ru" : "";
}

export const ui = {
  en: {
    navWork: "Work",
    navPricing: "Pricing",
    navStudio: "Studio",
    navContact: "Contact",
    navMenu: "Menu",
    tgCta: "Message on Telegram",
    heroKicker: "Product development studio",
    heroTitle: "Apps built to change lives",
    heroLead:
      "MELNI APPS is a full-cycle product development and applied AI studio. We design, build and run web platforms, iOS and Android apps, internal CRM systems and AI features.",
    heroPrimary: "Discuss a project",
    heroSecondary: "See the work",
    stats: [
      ["20+", "full-cycle products"],
      ["30,000", "combined audience of our services"],
      ["Prize winners", "international ML / coding championships"],
      ["Top 10", "Product Hunt launch"],
    ],
    workNum: "01 / Work",
    workTitle: "Built for real use.",
    workLede:
      "From original iOS and Android applications to media platforms, private member communities, event platforms, and internal CRM systems.",
    readCase: "Read case study",
    awardsNum: "02 / Recognition",
    awardsTitle: "Recognized on the international stage.",
    awardsLede:
      "First place in an international AI engineering benchmark, an industry product award, and a global top-10 launch on Product Hunt.",
    awards: [
      {
        img: "/img/award-swe-mera.webp",
        top: "1st place · 2026",
        title: "SWE-MERA Challenge",
        text: "Winner among 156 participants and 587 submissions. Paper accepted for review at ICSE 2027.",
      },
      {
        img: "/img/award-kod-very.webp",
        top: "Winner",
        title: "Best Special Project",
        text: "Code of Faith: the Fides et Ratio app won its category.",
      },
      {
        img: "/img/award-product-hunt.webp",
        top: "Product Hunt",
        title: "Top 10 products of the day",
        text: "Leo Recovery among the ten best products of the day worldwide.",
      },
    ],
    craftNum: "03 / Principles",
    craftTitle: "The way we build.",
    craft: [
      ["Performance", "Speed budgeted on day one, not bolted on later."],
      ["The right stack", "Technologies picked for the task, not out of habit."],
      ["UX without friction", "Interfaces thought through to the pixel."],
      ["Online anywhere", "Reliable access from any region, day and night."],
      ["Adaptive by default", "One interface — desktop, tablet and phone."],
    ],
    engNum: "04 / Engineering",
    engTitle: "The interface is only the beginning.",
    engLede:
      "Behind every screen: server architecture, data models, payment flows, and the engineering decisions that keep a product reliable.",
    eng: [
      ["01 / Interface", "Product Experience", "Web platforms, iOS and Android applications, considered user flows, and responsive interfaces."],
      ["02 / Logic", "Backend & Custom CRM", "APIs, authentication, subscriptions, payment flows, and internal management systems built around the workflow."],
      ["03 / Foundation", "Infrastructure & Release", "Database design, server deployment, App Store and Google Play publishing, and ongoing production operation."],
      ["04 / Intelligence", "Applied AI", "LLM integrations grounded in product context, structured dialogue flows, and practical automation."],
    ],
    pricingNum: "05 / Pricing",
    pricingTitle: "Clear starting points.",
    pricingLede:
      "Baseline rates for the studio's key directions. Exact scope, stages and timelines are fixed in the contract before work begins.",
    tiers: [
      {
        num: "01 / Web & Telegram",
        title: "Websites, bots and Mini Apps",
        from: "from 12 000 ₽",
        rows: ["Turn-key landings and multi-page sites", "Telegram bots and Telegram Mini Apps", "Product UI/UX design and identity"],
        link: "All 17 items",
      },
      {
        num: "02 / Platforms & Mobile",
        title: "Web services, apps and MVPs",
        from: "from 25 000 ₽",
        rows: ["Web platforms, accounts and CRM", "iOS and Android applications", "Full-cycle startup MVP launches"],
        link: "Development rates",
      },
      {
        num: "03 / Content & Research",
        title: "Copy, decks and data",
        from: "from 5 000 ₽",
        rows: ["Editorial and commercial copywriting", "Research, analytics and business decks", "Books, publishing and localization"],
        link: "Content rates",
      },
    ],
    pricingAll: "Full price list",
    aboutNum: "06 / Studio",
    aboutTitle: "A full-cycle engineering studio.",
    aboutRole: "Leonid Melnichuk · Founder & chief architect",
    aboutText:
      "MELNI APPS is a product development and applied AI studio led by Leonid Melnichuk. We design, build and operate web platforms, iOS and Android apps, internal CRM systems and AI features.",
    contactNum: "Contact",
    contactTitle: "Have something worth building?",
    contactText:
      "Write to discuss a new product, a mobile or web platform, or a thoughtful AI integration for an existing service.",
    mailCta: "Start a conversation",
    footerCopy: "© 2026 MELNI APPS, LLC",
    footLinks: [
      ["Pricing", "/pricing/"],
      ["Company", "/company/"],
      ["Privacy", "/privacy/"],
      ["Terms", "/terms/"],
    ],
    footTagline: "Full-cycle product development and applied AI studio.",
    footNavTitle: "Menu",
    footLegalTitle: "Company",
    footContactTitle: "Contact",
    footDelete: "Delete account",
    footPdf: "PDF price list",
    caseBack: "All work",
    caseNext: "Next project",
    caseFactsRole: "Role",
    caseFactsStack: "Stack",
    caseFactsStatus: "Status",
    caseFactsYear: "Year",
    priceHeroKicker: "Price list · December 2026",
    priceHeroTitle: "Transparent pricing.",
    priceHeroLead:
      "The studio's baseline rates across eight directions: from mobile platforms and LLM integration to design, research and content. An exact quote is fixed before work starts, after a short brief.",
    pricePdf: "Download PDF price list (107 KB)",
    priceDiscuss: "Discuss a task",
    customTitle: "Something not on the list?",
    customText: "Any bespoke scope — estimated after a short call. Describe your project and we will come back with stages and numbers.",
    customCta: "Write on Telegram",
    notFoundTitle: "Page not found.",
    notFoundBack: "Back to homepage",
  },
  ru: {
    navWork: "Работы",
    navPricing: "Прайс",
    navStudio: "Студия",
    navContact: "Контакт",
    navMenu: "Меню",
    tgCta: "Написать в Telegram",
    heroKicker: "Студия продуктовой разработки",
    heroTitle: "Приложения, которые меняют жизни",
    heroLead:
      "Студия продуктовой разработки и прикладного искусственного интеллекта. Проектируем, дизайним и выводим в эксплуатацию веб-платформы, мобильные приложения для iOS и Android, внутренние CRM и ИИ-функции.",
    heroPrimary: "Обсудить проект",
    heroSecondary: "Смотреть работы",
    stats: [
      ["20+", "продуктов полного цикла"],
      ["30 000", "суммарная аудитория сервисов"],
      ["Призёры", "международных ML/Coding-чемпионатов"],
      ["Топ-10", "запуск на Product Hunt"],
    ],
    workNum: "01 / Проекты",
    workTitle: "Продукты, созданные для дела.",
    workLede:
      "От собственных мобильных приложений в App Store до медиаплатформ, закрытых сообществ, отраслевых платформ и внутренних CRM-систем.",
    readCase: "Подробнее о проекте",
    awardsNum: "02 / Признание",
    awardsTitle: "Признание на международном уровне.",
    awardsLede:
      "Победа в международном инженерном соревновании по ИИ-агентам, профильная премия и выход в мировой топ-10 на Product Hunt.",
    awards: [
      {
        img: "/img/award-swe-mera.webp",
        top: "1 место · 2026",
        title: "SWE-MERA Challenge",
        text: "Победа среди 156 участников и 587 отправок. Статья принята к рассмотрению на ICSE 2027.",
      },
      {
        img: "/img/award-kod-very.webp",
        top: "Победитель",
        title: "Лучший спецпроект",
        text: "«Код веры»: приложение «Вера и разум» победило в номинации.",
      },
      {
        img: "/img/award-product-hunt.webp",
        top: "Product Hunt",
        title: "Топ-10 продуктов дня",
        text: "Leo Recovery в десятке лучших продуктов дня по миру.",
      },
    ],
    craftNum: "03 / Принципы",
    craftTitle: "Как мы работаем.",
    craft: [
      ["Быстродействие", "Скорость закладывается на старте, а не добавляется потом."],
      ["Лучший стек", "Технологии под задачу, а не по привычке."],
      ["UX без трения", "Интерфейсы, продуманные до пикселя."],
      ["Доступность везде", "Стабильная работа из любого региона, день и ночь."],
      ["Адаптивность", "Один интерфейс — десктоп, планшет и телефон."],
    ],
    engNum: "04 / Инженерная работа",
    engTitle: "Интерфейс лишь вершина дела.",
    engLede:
      "За каждым экраном стоит продуманная серверная часть, базы данных, платёжные контуры и связки со внешними сервисами.",
    eng: [
      ["01 / Интерфейс", "Клиентские приложения", "Веб-платформы, мобильные приложения для iOS и Android, выверенный пользовательский путь и чистая вёрстка."],
      ["02 / Логика", "Серверная часть и CRM", "Проектирование API, личные кабинеты, подписки, приём платежей и внутренние рабочие кабинеты для команды."],
      ["03 / Основа", "Инфраструктура и данные", "Архитектура баз данных, развёртывание на серверах, выпуск в App Store и Google Play, сопровождение в работе."],
      ["04 / Интеллект", "Прикладной ИИ", "Встраивание языковых моделей, опора на предметную базу продукта и осмысленные диалоговые сценарии."],
    ],
    pricingNum: "05 / Стоимость",
    pricingTitle: "Понятные базовые ориентиры.",
    pricingLede:
      "Отправные ставки по ключевым направлениям студии. Точная смета, этапы и сроки фиксируются в договоре до начала работ.",
    tiers: [
      {
        num: "01 / Веб и Telegram",
        title: "Сайты, боты и Mini Apps",
        from: "от 12 000 ₽",
        rows: ["Лендинги под ключ и многостраничные сайты", "Telegram-боты и Telegram Mini Apps", "Продуктовый UI/UX-дизайн и айдентика"],
        link: "Все 17 позиций",
      },
      {
        num: "02 / Платформы и мобайл",
        title: "Веб-сервисы, приложения и MVP",
        from: "от 25 000 ₽",
        rows: ["Веб-платформы, личные кабинеты и CRM", "Мобильные приложения для iOS и Android", "Запуск MVP стартапов полного цикла"],
        link: "Тарифы на разработку",
      },
      {
        num: "03 / Контент и ресёрч",
        title: "Тексты, деки и данные",
        from: "от 5 000 ₽",
        rows: ["Редакционный и коммерческий копирайтинг", "Исследования, аналитика и бизнес-деки", "Книги, издательство и локализация"],
        link: "Тарифы на контент",
      },
    ],
    pricingAll: "Полный прайс-лист",
    aboutNum: "06 / Основатель и студия",
    aboutTitle: "Инженерная студия полного цикла.",
    aboutRole: "Леонид Мельничук · Основатель и главный архитектор",
    aboutText:
      "MELNI APPS — студия продуктовой разработки и прикладного искусственного интеллекта под руководством Леонида Мельничука. Проектируем, дизайним и выводим в промышленную эксплуатацию веб-платформы, мобильные приложения для iOS и Android, закрытые CRM-системы и ИИ-решения.",
    contactNum: "Связь",
    contactTitle: "Обсудим будущий продукт?",
    contactText:
      "Напишите, если вам нужен новый цифровой сервис, мобильное приложение или вдумчивое внедрение ИИ в действующий проект.",
    mailCta: "Написать письмо",
    footerCopy: "© 2026 MELNI APPS, LLC",
    footLinks: [
      ["Прайс-лист", "/ru/pricing/"],
      ["Компания", "/ru/company/"],
      ["Приватность", "/ru/privacy/"],
      ["Условия", "/ru/terms/"],
    ],
    footTagline: "Студия продуктовой разработки полного цикла и прикладного ИИ.",
    footNavTitle: "Меню",
    footLegalTitle: "Компания",
    footContactTitle: "Связь",
    footDelete: "Удаление аккаунта",
    footPdf: "Прайс-лист PDF",
    caseBack: "Все работы",
    caseNext: "Следующий проект",
    caseFactsRole: "Роль",
    caseFactsStack: "Стек",
    caseFactsStatus: "Статус",
    caseFactsYear: "Год",
    priceHeroKicker: "Прайс-лист · Декабрь 2026",
    priceHeroTitle: "Прозрачные ориентиры по стоимости.",
    priceHeroLead:
      "Базовые ставки студии по восьми направлениям: от мобильных платформ и внедрения языковых моделей до дизайна, исследований и контента. Точная смета фиксируется до старта работ после короткого брифа.",
    pricePdf: "Скачать PDF-прайс (107 КБ)",
    priceDiscuss: "Обсудить задачу",
    customTitle: "Нет нужного в списке?",
    customText: "Любой индивидуальный объём — оценим после короткого звонка. Опишите проект, и мы вернёмся с этапами и цифрами.",
    customCta: "Написать в Telegram",
    notFoundTitle: "Страница не найдена.",
    notFoundBack: "На главную",
  },
} as const;

export const TG = "https://t.me/rickytickytavylm";
export const MAIL = "mailto:rickytickytavy@gmail.com";
