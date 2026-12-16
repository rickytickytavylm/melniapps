export type ProjectSide = {
  name: string;
  badge: string;
  type: string;
  title: string;
  lead: string;
  more: string;
  more2: string;
  pills: string[];
  img: string;
  imgAlt: string;
  links: [string, string][];
};

export type Project = {
  num: string;
  slug: string;
  en: ProjectSide;
  ru: ProjectSide;
};

export const projects: Project[] = [
  {
    num: "01",
    slug: "ruscatholic",
    en: {
      name: "RusCatholic",
      badge: "Russia's #1 Catholic portal",
      type: "Digital Media Platform & AI",
      title: "Twelve years of heritage. A new digital platform.",
      lead: "A complete digital transformation of a Catholic media portal established in 2014. News, multimedia, a digital library, an editorial platform, and an integrated AI assistant in one ecosystem.",
      more: "A portal with a long history, in one modern form.",
      more2: "News, audio, video, the library, and a faith assistant live on a single platform that opens in the browser and installs on a phone like an app.",
      pills: ["Web Platform", "PWA", "Custom CMS", "Multimedia", "AI"],
      img: "/img/ruscatholic-desk.webp",
      imgAlt: "RusCatholic on a laptop",
      links: [
        ["Read case study", "/work/ruscatholic/"],
        ["ruscatholic.org", "https://ruscatholic.org/"],
      ],
    },
    ru: {
      name: "Рускатолик",
      badge: "Католический ресурс № 1 в Рунете",
      type: "Медиаплатформа и ИИ",
      title: "12 лет истории. Новая цифровая платформа.",
      lead: "Масштабная цифровая трансформация католического медиапортала, основанного в 2014 году. Новости, мультимедиа, библиотека, редакционная система и ИИ в единой экосистеме.",
      more: "Портал с долгой историей в единой современной форме.",
      more2: "Новости, аудио, видео, библиотека и помощник по вопросам веры работают на одной платформе: она открывается в браузере и устанавливается на телефон как приложение.",
      pills: ["Веб-платформа", "PWA", "Редакционная система", "Мультимедиа", "ИИ"],
      img: "/img/ruscatholic-desk.webp",
      imgAlt: "Рускатолик на ноутбуке",
      links: [
        ["Подробнее о проекте", "/ru/work/ruscatholic/"],
        ["ruscatholic.org", "https://ruscatholic.org/"],
      ],
    },
  },
  {
    num: "02",
    slug: "loza",
    en: {
      name: "Loza",
      badge: "High-load live chat",
      type: "Web Platform & AI",
      title: "A community, built as a product.",
      lead: "A dedicated web platform for parents of teenagers: psychologist-led lectures, a curated media library, film club, member rooms, and an integrated AI assistant.",
      more: "Lectures, film club, and conversation in one private space.",
      more2: "Parents sign in with Yandex and never leave the platform, while the editors manage access and materials in their own CRM.",
      pills: ["Web Application", "Media Library", "Community Chat", "Custom CRM"],
      img: "/img/loza-phone.webp",
      imgAlt: "Loza on a phone",
      links: [
        ["Read case study", "/work/loza/"],
        ["lozapsy.help", "https://lozapsy.help/"],
      ],
    },
    ru: {
      name: "Лоза",
      badge: "Высоконагруженный чат",
      type: "Веб-платформа и ИИ",
      title: "Платформа родительского клуба.",
      lead: "Закрытая среда для родителей подростков: лекции и разборы психологов, медиатека, киноклуб, живые чаты участников и встроенный ИИ-помощник.",
      more: "Лекции, киноклуб и общение в одном закрытом пространстве.",
      more2: "Родители входят через Яндекс и не покидают платформу, а редакция управляет доступом и материалами в собственной CRM.",
      pills: ["Веб-приложение", "Медиатека", "Чаты", "CRM-система"],
      img: "/img/loza-phone.webp",
      imgAlt: "Лоза на телефоне",
      links: [
        ["Подробнее о проекте", "/ru/work/loza/"],
        ["lozapsy.help", "https://lozapsy.help/"],
      ],
    },
  },
  {
    num: "03",
    slug: "kira-ai",
    en: {
      name: "Kira AI",
      badge: "10,000+ users",
      type: "AI Platform / Web & Telegram",
      title: "Kira AI: intelligence built into the product.",
      lead: "A multipurpose AI assistant for digital platforms and organizations. It handles initial consultations, helps people choose the right program, and supports students through course material.",
      more: "Not a widget bolted on, but part of the product itself.",
      more2: "Kira keeps the context of every conversation, answers in several languages, and hands over to a human coordinator the moment personal attention is needed.",
      pills: ["LLM Integration", "Dialogue Logic", "Program Matching", "Course Context", "Web & Telegram"],
      img: "/img/kira-desk.webp",
      imgAlt: "Kira AI on a laptop",
      links: [
        ["Read case study", "/work/kira-ai/"],
        ["kira-ai.online", "https://kira-ai.online/"],
        ["Telegram", "https://t.me/Shurov_ai_bot"],
      ],
    },
    ru: {
      name: "Kira AI",
      badge: "10 000+ пользователей",
      type: "ИИ-платформа / Веб и Telegram",
      title: "Kira AI: искусственный интеллект внутри сервиса.",
      lead: "Многозадачный ИИ-помощник для цифровых платформ и организаций. Ведёт первичную консультацию, помогает подобрать подходящий формат участия и сопровождает учеников по ходу образовательной программы.",
      more: "Не виджет поверх сервиса, а часть самого продукта.",
      more2: "Кира держит контекст разговора, отвечает по существу и вовремя передаёт собеседника живому куратору, когда нужна личная забота.",
      pills: ["Языковые модели", "Диалоговая логика", "Подбор программ", "Контекст курса", "Веб и Telegram"],
      img: "/img/kira-desk.webp",
      imgAlt: "Kira AI на ноутбуке",
      links: [
        ["Подробнее о проекте", "/ru/work/kira-ai/"],
        ["kira-ai.online", "https://kira-ai.online/"],
        ["Telegram", "https://t.me/Shurov_ai_bot"],
      ],
    },
  },
  {
    num: "04",
    slug: "leo-recovery",
    en: {
      name: "Leo Recovery",
      badge: "Global audience",
      type: "iOS & Android · Top 10 Product Hunt",
      title: "Recovery, one day at a time.",
      lead: "An original mobile companion for addiction recovery: over thirty chapters of theory, an emotion journal, audio practices, and a 24/7 AI assistant.",
      more: "A quiet companion for every day.",
      more2: "The course, emotion journal, and audio practices are always at hand, and the AI assistant is there in the moments when anxiety peaks.",
      pills: [],
      img: "/img/leo-mock.webp",
      imgAlt: "Leo Recovery",
      links: [
        ["Read case study", "/work/leo-recovery/"],
        ["App Store", "https://apps.apple.com/app/leo-recovery/id6752736987"],
        ["Product Hunt", "https://www.producthunt.com/products/leo-recovery"],
      ],
    },
    ru: {
      name: "Leo Recovery",
      badge: "Международная аудитория",
      type: "iOS и Android · Top 10 Product Hunt",
      title: "Опора на пути к трезвости.",
      lead: "Собственное приложение для преодоления зависимостей: тридцать с лишним глав курса, дневник эмоций, аудиопрактики и круглосуточный ИИ-собеседник.",
      more: "Спокойная опора на каждый день.",
      more2: "Курс, дневник эмоций и аудиопрактики всегда под рукой, а ИИ-собеседник рядом в те минуты, когда накрывает тревога.",
      pills: [],
      img: "/img/leo-mock.webp",
      imgAlt: "Leo Recovery",
      links: [
        ["Подробнее о проекте", "/ru/work/leo-recovery/"],
        ["App Store", "https://apps.apple.com/app/leo-recovery/id6752736987"],
        ["Product Hunt", "https://www.producthunt.com/products/leo-recovery"],
      ],
    },
  },
  {
    num: "05",
    slug: "fides-et-ratio",
    en: {
      name: "Fides et Ratio",
      badge: "",
      type: "Mobile Media Platform",
      title: "A digital home for a community.",
      lead: "A Catholic mobile platform in Russian: 500+ audio recordings on the Catechism, daily readings, live Radio Maria broadcast, and AI-assisted study.",
      more: "Prayer, homilies, and radio in a single app.",
      more2: "Listen on the road or read at home: audio keeps playing in the background, there are light and dark themes, and no advertising.",
      pills: [],
      img: "/img/fides-mock.webp",
      imgAlt: "Fides et Ratio",
      links: [
        ["Read case study", "/work/fides-et-ratio/"],
        ["App Store", "https://apps.apple.com/ru/app/fides-et-ratio/id6754965341"],
      ],
    },
    ru: {
      name: "Fides et Ratio",
      badge: "",
      type: "Мобильная медиаплатформа",
      title: "Духовная традиция в современной форме.",
      lead: "Католическое приложение на русском языке: более пятисот аудиозаписей Катехизиса, ежедневные чтения, прямой эфир «Радио Мария» и справочный ИИ.",
      more: "Молитва, проповеди и радио в одном приложении.",
      more2: "Слушать можно в дороге, читать дома: звук играет в фоне, есть светлая и тёмная темы, а рекламы нет.",
      pills: [],
      img: "/img/fides-mock.webp",
      imgAlt: "Fides et Ratio",
      links: [
        ["Подробнее о проекте", "/ru/work/fides-et-ratio/"],
        ["App Store", "https://apps.apple.com/ru/app/fides-et-ratio/id6754965341"],
      ],
    },
  },
  {
    num: "06",
    slug: "teni",
    en: {
      name: "Teni Championship",
      badge: "",
      type: "Event Platform & CRM",
      title: "Beyond the event website.",
      lead: "The public showcase of a national stage-art championship in Moscow, paired with video registration and an internal CRM for the organizers.",
      more: "From a public showcase to the review of applications.",
      more2: "Nominations, rules, and video entries live on one site, and the committee reviews them in a private CRM.",
      pills: [],
      img: "/img/teni.webp",
      imgAlt: "Teni Championship",
      links: [
        ["Read case study", "/work/teni/"],
        ["чемпионат-тень.рф", "https://чемпионат-тень.рф"],
      ],
    },
    ru: {
      name: "Чемпионат «ТЕНЬ»",
      badge: "",
      type: "Платформа события и CRM",
      title: "Больше, чем сайт чемпионата.",
      lead: "Публичная витрина всероссийского первенства в Москве, приём заявок с видеоматериалами и закрытая CRM-система для оргкомитета.",
      more: "От публичной витрины до разбора заявок.",
      more2: "Номинации, правила и видеозаявки собраны на одном сайте, а оргкомитет рассматривает их в закрытой CRM.",
      pills: [],
      img: "/img/teni.webp",
      imgAlt: "Чемпионат «ТЕНЬ»",
      links: [
        ["Подробнее о проекте", "/ru/work/teni/"],
        ["чемпионат-тень.рф", "https://чемпионат-тень.рф"],
      ],
    },
  },
  {
    num: "07",
    slug: "vostok-factory",
    en: {
      name: "Vostok Factory",
      badge: "",
      type: "Corporate Website & Catalog",
      title: "A century of production.",
      lead: "Official website and product catalog for one of Eastern Siberia's oldest confectionery factories, operating in Chita since 1910.",
      more: "A century-old brand with a calm, modern catalog.",
      more2: "Shoppers and wholesale partners browse the range online, while the factory keeps it up to date in its own management system.",
      pills: [],
      img: "/img/vostok.webp",
      imgAlt: "Vostok Factory",
      links: [
        ["Read case study", "/work/vostok-factory/"],
        ["фабрика-восток.рф", "https://фабрика-восток.рф"],
      ],
    },
    ru: {
      name: "Фабрика «Восток»",
      badge: "",
      type: "Корпоративный сайт и каталог",
      title: "Столетняя история в современном облике.",
      lead: "Официальный сайт и каталог старейшей кондитерской фабрики Забайкалья, выпускающей сладости в Чите с 1910 года.",
      more: "Вековой бренд и спокойный современный каталог.",
      more2: "Покупатели и оптовые партнёры изучают ассортимент онлайн, а фабрика сама поддерживает его актуальность в собственной системе управления.",
      pills: [],
      img: "/img/vostok.webp",
      imgAlt: "Фабрика «Восток»",
      links: [
        ["Подробнее о проекте", "/ru/work/vostok-factory/"],
        ["фабрика-восток.рф", "https://фабрика-восток.рф"],
      ],
    },
  },
];
