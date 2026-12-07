import type { Metadata } from "next";

import { PersonalDataConsent } from "@widgets/personal-data-consent";
import { Footer, Header } from "@widgets/site-layout";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных | Ханами",
  description:
    "Условия согласия на обработку персональных данных при обращении в «Ханами».",
};

export default function ConsentRoute() {
  return (
    <>
      <Header />
      <PersonalDataConsent />
      <Footer id="contact" />
    </>
  );
}
