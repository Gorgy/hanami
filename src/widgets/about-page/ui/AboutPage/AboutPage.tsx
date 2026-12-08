import Image from "next/image";

import { ContactTrigger } from "@features/contact-request";
import { publicAssetPath } from "@shared/config/site";
import { cn } from "@shared/lib/cn";
import { Footer, Header } from "@widgets/site-layout";

import {
  aboutCta,
  aboutIntroParagraphs,
  aboutValuesParagraphs,
} from "../../model/content";

import styles from "./AboutPage.module.scss";

export const AboutPage = () => (
  <>
    <Header />
    <main className={cn("w-full", styles.main)} data-testid="about-page">
      <section className="w-full px-6 pb-14 pt-10 md:px-10 lg:px-0 lg:pb-[8.36vw] lg:pt-[42px] xl:pb-[107px]">
        <h1 className="text-center font-nauryz text-[34px] font-bold uppercase leading-[1.2] text-cult-accent-strong lg:text-[40px] lg:leading-[48px]">
          Мой подход
        </h1>

        <div className="mt-9 flex flex-col gap-7 lg:mx-auto lg:mt-[39px] lg:grid lg:w-[80.234vw] lg:grid-cols-[44.888%_51.704%] lg:gap-[3.408%] xl:w-[1027px] xl:grid-cols-[461px_531px] xl:gap-[35px]">
          <div className="contents lg:flex lg:flex-col">
            <div className="order-2 space-y-[18px] text-[17px] leading-[1.28] lg:order-none lg:w-[129.068%] lg:text-[18px] lg:leading-normal xl:w-[595px]">
              {aboutIntroParagraphs.map((paragraph) => (
                <p key={paragraph.text}>
                  {paragraph.emphasis ? (
                    <strong className="font-bold">{paragraph.emphasis} </strong>
                  ) : null}
                  {paragraph.text}
                </p>
              ))}
            </div>

            <div className="relative order-3 mx-auto aspect-[461/540] w-full max-w-[461px] overflow-hidden lg:order-none lg:mt-[3.828vw] lg:max-w-none xl:mt-[49px]">
              <Image
                alt="Портрет Елены Беловой"
                className={cn(styles.photo, styles.standingPhoto)}
                fill
                fetchPriority="high"
                loading="eager"
                sizes="(min-width: 1280px) 461px, (min-width: 1024px) 36vw, (min-width: 768px) 50vw, calc(100vw - 48px)"
                src={publicAssetPath("/images/about/portrait-standing.jpg")}
                unoptimized
              />
            </div>
          </div>

          <div className="contents lg:flex lg:flex-col">
            <div className="relative order-1 mx-auto aspect-[393/487] w-full max-w-[393px] overflow-hidden lg:order-none lg:mr-0 lg:w-[74.011%] lg:max-w-none xl:w-[393px]">
              <Image
                alt="Елена Белова работает за ноутбуком"
                className={cn(styles.photo, styles.laptopPhoto)}
                fill
                priority
                sizes="(min-width: 1280px) 393px, (min-width: 1024px) 31vw, (min-width: 768px) 50vw, calc(100vw - 48px)"
                src={publicAssetPath("/images/about/portrait-laptop.jpg")}
              />
            </div>

            <div className="order-4 space-y-[18px] text-[17px] leading-[1.28] lg:order-none lg:mt-[3.516vw] lg:text-[18px] lg:leading-normal xl:mt-[45px]">
              {aboutValuesParagraphs.map((paragraph) => (
                <p key={paragraph.text}>
                  <strong className="font-bold">{paragraph.emphasis} </strong>
                  {paragraph.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative min-h-[416px] w-full overflow-hidden text-white"
        id="contact"
      >
        <Image
          alt=""
          className={styles.ctaPhoto}
          fill
          sizes="100vw"
          src={publicAssetPath("/images/about/cta-background.jpg")}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 mx-auto flex min-h-[416px] w-full max-w-[1280px] flex-col justify-center px-6 py-14 md:px-10 lg:px-[10.16vw] lg:py-0 xl:px-[130px]">
          <div className="max-w-[558px] lg:max-w-[47vw] xl:max-w-[558px]">
            <h2 className="text-[30px] font-extrabold leading-[1.12] lg:text-[34px] lg:leading-[38px]">
              {aboutCta.title}
            </h2>
            <p className="mt-2 max-w-[527px] text-[18px] leading-[1.25] lg:text-[20px] lg:leading-[25px]">
              {aboutCta.description}
            </p>
          </div>
          <ContactTrigger
            className="mt-8 self-start lg:absolute lg:left-[70vw] lg:top-[183px] lg:mt-0 xl:left-[896px]"
            data-testid="about-cta-button"
          />
        </div>
      </section>
    </main>
    <Footer />
  </>
);
