export const navigation = [
  { path: "/services", label: "услуги", heading: /^Услуги$/i },
  { path: "/cases", label: "кейсы", heading: /^Кейсы$/i },
  { path: "/about", label: "обо мне", heading: /^Мой подход$/i },
] as const;

export const cases = [
  {
    slug: "comfers",
    brand: "Comfers",
    title: "Запуск и развитие бренда мужской обуви",
    work: "За что я отвечала, собирая мир бренда в единый образ:",
    result: "Что для меня особенно ценно",
    resultImage: "Обувь Comfers и фирменные коробки",
  },
  {
    slug: "eloisa",
    brand: "Элоиса",
    title: "Стоматологическая клиника",
    work: "Что было сделано",
    result: "Что получил клиент",
    resultImage: "Интерьер стоматологической клиники Элоиса",
  },
  {
    slug: "health-tech",
    brand: "Техника здоровья",
    title: "Сеть ортопедических салонов",
    work: "Над чем я работала",
    result: "Моя роль",
    resultImage: "Брендинг сети салонов Техника здоровья",
  },
] as const;

export const publicPages = [
  "/",
  ...navigation.map(({ path }) => path),
  ...cases.map(({ slug }) => `/cases/${slug}`),
  "/details",
  "/privacy",
  "/consent",
];

export const mobileViewport = { width: 390, height: 844 };
export const contactDialogName = "Готовы быть замеченными?";
