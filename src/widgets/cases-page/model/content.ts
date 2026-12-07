import type { TCaseCard, TCaseDetail } from './types';

export const casesIntro = {
  title: 'Кейсы',
  subtitle: 'Каждый проект - общий труд, а где взять команду я знаю!',
  description:
    'Я работаю с компаниями из разных сфер — от fashion и медицины до розничной торговли. Несмотря на разную специфику бизнеса, цель всегда оставалась одной: выстроить понятную, профессиональную и последовательную коммуникацию с клиентами через все точки контакта — от социальных сетей и сайта до рекламных материалов и офлайн-пространства.',
};

export const caseCards: TCaseCard[] = [
  {
    id: 'comfers',
    title: 'Comfers',
    imageSrc: '/images/cases/comfers.jpg',
    imageAlt: 'Фотосъёмка обуви Comfers',
    logoSrc: '/images/cases/comfers-logo.svg',
    logoWidth: 238,
    logoHeight: 34,
    imagePosition: 'center 58%',
    overlayClassName: 'bg-black/40',
    logoClassName: 'left-[4.83%] w-[190px] md:w-[238px]',
  },
  {
    id: 'eloisa',
    title: 'Элоиса',
    imageSrc: '/images/cases/eloisa.jpg',
    imageAlt: 'Интерьер медицинской клиники Элоиса',
    logoSrc: '/images/cases/eloisa-logo.svg',
    logoWidth: 228,
    logoHeight: 74,
    imagePosition: 'center 18%',
    overlayClassName: 'bg-black/40',
    logoClassName: 'left-[4.83%] w-[175px] md:w-[228px]',
  },
  {
    id: 'health-tech',
    title: 'Техника здоровья',
    imageSrc: '/images/cases/health-tech.jpg',
    imageAlt: 'Оформление сообщества Техника здоровья',
    logoSrc: '/images/cases/health-tech-logo.svg',
    logoWidth: 260,
    logoHeight: 90,
    imagePosition: 'center 36%',
    overlayClassName: 'bg-black/50',
    logoClassName: 'left-[6.07%] w-[195px] md:w-[260px]',
  },
];

export const caseDetails: Record<string, TCaseDetail> = {
  comfers: {
    slug: 'comfers',
    brand: 'Comfers',
    title: 'Запуск и развитие бренда мужской обуви',
    logoSrc: '/images/cases/comfers-logo.svg',
    logoWidth: 336,
    logoHeight: 48,
    logoClassName: 'brightness-0',
    introTitle:
      '2,5 года работы внутри команды и дальнейшее сотрудничество в формате агентства',
    introParagraphs: [
      {
        parts: [
          {
            text: 'С этим брендом я работаю уже более 2,5 лет. Первые годы — как часть внутренней команды компании, где отвечала за развитие социальных сетей, создание контента и визуальную коммуникацию бренда.',
          },
        ],
      },
      {
        parts: [
          {
            text: 'За это время проект вырос, а после моего ухода из команды наше сотрудничество не закончилось. Сегодня мы продолжаем работать уже в новом формате — как внешняя команда, сопровождающая развитие бренда.',
          },
        ],
      },
      {
        parts: [
          {
            text: 'Именно такие долгосрочные проекты позволяют не просто создавать отдельные публикации, а выстраивать системную работу, которая становится частью развития бизнеса.',
          },
        ],
      },
    ],
    introImages: [
      {
        src: '/images/cases/comfers/social-left.png',
        alt: 'Социальные сети Comfers в начале работы',
      },
      {
        src: '/images/cases/comfers/social-right.png',
        alt: 'Социальные сети Comfers после развития проекта',
      },
    ],
    introMediaVariant: 'pair',
    workTitle: 'За что я отвечала, собирая мир бренда в единый образ:',
    workGroups: [
      {
        items: [
          'разработка и развитие визуальной концепции бренда от социальных сетей, до сайта и упаковки товара;',
          'организация фото- и видеосъёмок;',
          'создание сценариев и производство контента;',
          'организация и контроль подрядчиков;',
          'планирование и координация контент-производства и еще 1000 мелочей, которые влияют на бизнес.',
        ],
      },
    ],
    workImage: {
      src: '/images/cases/comfers/shoot.png',
      alt: 'Съёмочный процесс Comfers',
      priority: true,
    },
    workMarginClassName: 'md:mt-[29px]',
    metricValueClassName: 'md:text-[40px]',
    metrics: [
      { value: '2,5 года', description: 'непрерывной работы над развитием бренда' },
      { value: '200+', description: 'reels только на тему обуви' },
      { value: '10+', description: 'организованных брендовых и товарных фотосессий' },
      {
        value: '20 000+',
        description: 'подписчиков в социальных сетях с момента запуска проекта',
      },
    ],
    resultTitle: 'Что для меня особенно ценно',
    resultParagraphs: [
      'Этот проект несомненно забрал часть моего сердечка. Сильный результат, слаженная команда и море креатива!',
      'То, что после моего ухода сотрудничество продолжилось уже в формате агентства, — лучшее подтверждение доверия и эффективности совместной работы.',
    ],
    resultImage: '/images/cases/comfers/result.png',
    resultImageAlt: 'Обувь Comfers и фирменные коробки',
    resultTextPosition: 'right',
    resultImagePosition: 'center',
    resultOverlayClassName: 'bg-black/20',
  },
  eloisa: {
    slug: 'eloisa',
    brand: 'Элоиса',
    title: 'Стоматологическая клиника',
    logoSrc: '/images/cases/eloisa/detail-logo.svg',
    logoWidth: 158,
    logoHeight: 51,
    introTitle: 'Запуск социальных сетей с нуля и комплексное сопровождение проекта',
    introParagraphs: [
      {
        parts: [
          {
            text: 'Когда мы начали сотрудничество, у клиники не было социальных сетей. Главной задачей было создать не просто красивые аккаунты, а полноценный канал коммуникации с пациентами, который помогал бы формировать доверие к клинике и привлекать новые обращения.',
          },
        ],
      },
      {
        parts: [
          { text: 'Работу мы начали с анализа проекта, определения позиционирования и упаковки аккаунтов. ' },
          {
            text: 'После запуска я полностью взяла на себя их ведение, чтобы команда клиники могла сосредоточиться на своей работе, не отвлекаясь на организацию контента.',
            emphasis: 'medium',
          },
          { text: ' (Правда врачам все же приходится отвлекаться на съемки)', emphasis: 'italic' },
        ],
      },
    ],
    introImages: [
      {
        src: '/images/cases/eloisa/cover.png',
        alt: 'Оформление сообщества стоматологической клиники Элоиса',
      },
    ],
    introLayoutClassName:
      'xl:grid-cols-[minmax(0,624fr)_minmax(0,442fr)] xl:gap-[13px]',
    workTitle: 'Что было сделано',
    workGroups: [
      {
        items: [
          'анализ проекта и целевой аудитории;',
          'разработка позиционирования;',
          'создание и полная упаковка аккаунтов;',
          'разработка визуальной концепции;',
          'ежемесячная контент-стратегия и контент-план;',
          'сценарии для Reels, Stories и экспертных публикаций;',
          'организация и проведение съёмок;',
          'монтаж видеороликов;',
          'создание дизайна публикаций и Stories;',
          'написание текстов;',
          'публикация контента и сопровождение аккаунтов;',
          'ежемесячная аналитика с отчётами, выводами и рекомендациями;',
          'аудит сайта и рекомендации по его улучшению;',
          'предложения по дальнейшему развитию маркетинга и продвижения клиники.',
        ],
      },
    ],
    workLayoutClassName:
      'xl:grid-cols-[minmax(0,268fr)_minmax(0,594fr)] xl:gap-[53px]',
    workMarginClassName: 'md:mt-[29px]',
    workImage: {
      src: '/images/cases/eloisa/reel.png',
      alt: 'Видеоконтент стоматологической клиники Элоиса',
      className: 'rounded-[32px]',
      containerClassName: 'md:h-[477px] md:rounded-[32px]',
    },
    metricValueClassName: 'md:text-[20px] md:leading-[28px]',
    metrics: [
      { value: 'Запущены социальные сети', description: 'клиники с нуля' },
      {
        value: 'Первые обращения',
        description: 'через социальные сети уже на втором месяце работы',
      },
      {
        value: 'Выстроен',
        description: 'единый визуальный стиль и система регулярного контент-производства',
      },
    ],
    resultTitle: 'Что получил клиент',
    resultItems: [
      'Полностью готовый канал коммуникации с пациентами.',
      'Регулярный выпуск контента без участия владельца в ежедневной операционной работе.',
      'Понятную систему работы с социальными сетями.',
      'Первые обращения уже в первые месяцы после запуска.',
      'Рекомендации по развитию сайта и других каналов привлечения клиентов.',
    ],
    resultImage: '/images/cases/eloisa/result.jpg',
    resultImageAlt: 'Интерьер стоматологической клиники Элоиса',
    resultTextPosition: 'right',
    resultImagePosition: 'center 66%',
    resultOverlayClassName: 'bg-black/60',
  },
  'health-tech': {
    slug: 'health-tech',
    brand: 'Техника здоровья',
    title: 'Сеть ортопедических салонов',
    logoSrc: '/images/cases/health-tech/detail-logo.svg',
    logoWidth: 130,
    logoHeight: 45,
    introTitle: 'Комплексное обновление цифровых и визуальных материалов бренда',
    introParagraphs: [
      {
        parts: [
          {
            text: 'С компанией мы продолжаем работать над развитием цифровых и офлайн-материалов. За время сотрудничества я участвовала в проектах разного масштаба — от обновления сайта и социальных сетей до подготовки материалов для открытия нового салона.',
          },
        ],
      },
      {
        parts: [
          {
            text: 'Главная задача — сохранить единый визуальный стиль бренда во всех точках контакта с клиентом и оперативно решать новые задачи по мере развития компании.',
          },
        ],
      },
    ],
    introImages: [
      {
        src: '/images/cases/health-tech/site.png',
        alt: 'Сайт сети ортопедических салонов Техника здоровья',
      },
    ],
    introLayoutClassName:
      'xl:grid-cols-[minmax(0,792fr)_minmax(0,351fr)] xl:gap-[13px]',
    introMediaClassName: 'aspect-[351/234] xl:max-w-none',
    workTitle: 'Над чем я работала',
    workGroups: [
      {
        title: 'Digital',
        items: ['редизайн сайта;', 'оформление сообщества ВКонтакте;', 'digital-баннеры.'],
      },
      {
        title: 'Контент',
        items: ['товарные фотосъёмки;', 'подготовка визуальных материалов.'],
      },
      {
        title: 'Брендинг',
        items: [
          'оформление нового салона;',
          'навигация;',
          'печатные макеты;',
          'рекламные материалы.',
        ],
      },
    ],
    workLayoutClassName:
      'xl:grid-cols-[minmax(0,512fr)_minmax(0,521fr)] xl:gap-8',
    workMarginClassName: 'md:mt-[5px]',
    workImage: {
      src: '/images/cases/health-tech/store.png',
      alt: 'Интерьер салона Техника здоровья',
      containerClassName: 'md:h-[384px]',
      priority: true,
    },
    metricValueClassName: 'md:text-[20px] md:leading-[28px]',
    metrics: [
      {
        value: 'Современный сайт',
        description: 'с обновлённым дизайном, соответствующим уровню бренда.',
      },
      {
        value: 'Единый визуальный стиль',
        description: 'во всех цифровых и офлайн-точках взаимодействия с клиентом',
      },
      { value: 'Готовые дизайн-макеты', description: 'для открытия нового салона' },
    ],
    resultTitle: 'Моя роль',
    resultParagraphs: [
      'Я подключаюсь к задачам, связанным с визуальной коммуникацией бренда. Это позволяет компании сохранять единый стиль независимо от того, где клиент взаимодействует с брендом: на сайте, в социальных сетях, в рекламных материалах или непосредственно в салоне.',
    ],
    resultImage: '/images/cases/health-tech/result.jpg',
    resultImageAlt: 'Брендинг сети салонов Техника здоровья',
    resultTextPosition: 'left',
    resultImagePosition: 'center 48%',
    resultOverlayClassName: 'bg-black/60',
  },
};

export const caseSlugs = Object.keys(caseDetails);

export const getCaseDetail = (slug: string) => caseDetails[slug];
