import type { Metadata } from "next";

import { AboutPage } from "@widgets/about-page";

export const metadata: Metadata = {
  title: "Мой подход | Ханами",
  description:
    "Подход Елены Беловой к развитию бизнеса, созданию системной коммуникации и работе над проектами агентства Ханами.",
  openGraph: {
    title: "Мой подход | Ханами",
    description:
      "Как Ханами погружается в бизнес и выстраивает коммуникацию, которая помогает проектам расти.",
    type: "website",
  },
};

export default function AboutRoute() {
  return <AboutPage />;
}
