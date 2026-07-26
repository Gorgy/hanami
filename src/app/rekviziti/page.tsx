import type { Metadata } from "next";

import { RequisitesPage } from "@widgets/requisites-page";

export const metadata: Metadata = {
  title: "Реквизиты | Ханами",
  description:
    "Реквизиты и контактные данные самозанятого специалиста Ханами: статус, ИНН, email и порядок оплаты.",
  openGraph: {
    title: "Реквизиты | Ханами",
    description:
      "Реквизиты и контактные данные для оплаты услуг и связи с Ханами.",
    type: "website",
  },
};

export default function RequisitesRoute() {
  return <RequisitesPage />;
}
