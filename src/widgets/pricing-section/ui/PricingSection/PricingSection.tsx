'use client';

import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Button } from '@shared/ui/button';

import { pricingPackages } from "../../model/content";
import type { TPricingPackage } from "../../model/types";

type TPricingCardProps = {
  item: TPricingPackage;
  index: number;
  variant: 'slider' | 'desktop';
  className?: string;
};

const PricingCard = ({ item, index, variant, className = '' }: TPricingCardProps) => (
  <article className={`flex flex-col rounded-[37px] bg-white px-6 py-[27px] text-cult-slate ${className}`}>
    <h3 className="text-[32px] font-bold leading-[31px]">{item.title}</h3>
    {item.intro ? (
      <div className="mt-[9px] space-y-[9px] text-lg leading-[22px]">
        <p className="font-medium text-cult-accent">{item.intro[0]}</p>
        {item.intro.slice(1).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    ) : null}

    <div className="mt-[9px] flex-1 space-y-[9px]">
      {item.sections.map((section) => (
        <div key={section.title}>
          <h4 className="text-lg font-medium leading-[22px] text-cult-accent">{section.title}</h4>
          <ul className="mt-[9px] list-disc space-y-0 pl-5 text-lg leading-[22px]">
            {section.items.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <p className="mt-auto pt-[18px] text-[22px] font-black leading-[22px] text-cult-accent">Стоимость: {item.price}</p>
    <Button
      asChild
      className="mt-8 h-10 w-[208px] min-w-[208px] shrink-0 self-center whitespace-nowrap px-0 text-sm uppercase"
      data-testid={`pricing-section-${variant}-${index + 1}-cta-button`}
    >
      <a href="mailto:raduzhnaya.el@gmail.com">Обсудить проект</a>
    </Button>
  </article>
);

export const PricingSection = () => (
  <section className="bg-cult-surface px-6 pb-16 pt-8 xl:px-0 xl:pt-[34px]" id="services">
    <div className="sr-only">
      <h2>
        Пакеты услуг
      </h2>
    </div>

    <Swiper
      className="pricing-swiper -mx-6 px-6 pb-12 md:-mx-0 md:px-8 xl:hidden"
      modules={[Pagination]}
      pagination={{ clickable: true }}
      slidesPerView={1}
      spaceBetween={24}
    >
      {pricingPackages.map((item, index) => (
        <SwiperSlide className="!h-auto" key={item.title}>
          <PricingCard
            className="mx-auto h-full min-h-[820px] max-w-[380px]"
            index={index}
            item={item}
            variant="slider"
          />
        </SwiperSlide>
      ))}
    </Swiper>

    <div className="mx-auto hidden max-w-page grid-cols-3 items-stretch gap-[25px] px-11 xl:grid">
      {pricingPackages.map((item, index) => (
        <PricingCard
          className="h-full min-h-[820px]"
          index={index}
          item={item}
          key={item.title}
          variant="desktop"
        />
      ))}
    </div>
  </section>
);
