import Image from 'next/image';

import { cn } from '@shared/lib/cn';
import { Button } from '@shared/ui/button';

import { heroCards } from '../../model/content';

export const Hero = () => (
  <section className="bg-cult-ink text-white" id="about">
    <div className="relative mx-auto min-h-[620px] max-w-page overflow-hidden px-6 py-16 md:min-h-[668px] md:px-12 md:py-28">
      <div className="relative z-10 max-w-[520px] pt-16 md:pt-28">
        <h1 className="font-display text-[42px] font-bold leading-[1.05] tracking-normal md:text-[64px] lg:text-[72px]">
          Бизнес <span className="text-cult-accent">замечают раньше</span>, чем ему пишут
        </h1>
        <p className="mt-5 max-w-[430px] text-base leading-6 text-white/90 md:text-xl md:leading-7">
          Создаю контент, который формирует доверие, помогает выделяться среди конкурентов и приводит клиентов.
        </p>
        <Button asChild className="mt-7 h-10 px-8 normal-case" data-testid="main-hero-cta-button">
          <a href="#contact">Обсудить проект</a>
        </Button>
      </div>

      <div className="pointer-events-none absolute inset-y-16 right-0 hidden w-[760px] md:block">
        {heroCards.map((card) => (
          <div
            className={cn('absolute h-[452px] w-[309px] overflow-hidden rounded-[38px] shadow-2xl', card.className)}
            key={card.src}
          >
            <Image alt={card.alt} className="object-cover" fill priority sizes="309px" src={card.src} />
          </div>
        ))}
      </div>
    </div>
  </section>
);
