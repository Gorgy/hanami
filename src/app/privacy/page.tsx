import type { Metadata } from "next";

import { PrivacyPolicy } from "@widgets/privacy-policy";
import { Footer, Header } from "@widgets/site-layout";

export const metadata: Metadata = {
  title: "Политика обработки персональных данных | Ханами",
  description:
    "Как обрабатываются персональные данные при обращении через контакты сайта «Ханами».",
};

export default function PrivacyRoute() {
  return (
    <>
      <Header />
      <PrivacyPolicy />
      <Footer id="contact" />
    </>
  );
}
