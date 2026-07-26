import type { Metadata } from "next";

import { ServicesPage } from "@widgets/services-page";

export const metadata: Metadata = {
  title: "Услуги | Ханами",
  description:
    "Пакеты услуг Hanami: комплексное сопровождение бизнеса, производство контента, ведение социальных сетей и индивидуальные форматы сотрудничества.",
  openGraph: {
    title: "Услуги | Ханами",
    description:
      "Комплексное сопровождение бизнеса, производство контента, ведение социальных сетей и индивидуальные форматы сотрудничества Hanami.",
    type: "website",
  },
};

export default function ServicesRoute() {
  return <ServicesPage />;
}
