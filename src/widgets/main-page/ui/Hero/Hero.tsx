import Image from 'next/image';
import localFont from 'next/font/local';

import { cn } from '@shared/lib/cn';
import { Button } from '@shared/ui/button';

const nauryzRedKeds = localFont({
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
  src: '../../../../assets/fonts/nauryzredkeds.ttf',
  weight: '700',
});

export const Hero = () => (
  <section className="w-full bg-cult-ink text-white" id="about">
    <div className="mx-auto min-h-[calc(100svh-40px)] w-full px-6 py-16 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-6 md:px-8 md:py-0 xl:px-12">
      <div className="max-w-[680px]">
        <h1
          className={cn(
            nauryzRedKeds.className,
            'text-[39px] font-bold leading-[41px] tracking-normal md:text-[clamp(39px,5.6svh,50px)] md:leading-[clamp(41px,5.9svh,53px)]',
          )}
        >
          Бизнес <span className="text-cult-accent">замечают раньше</span>, чем ему пишут
        </h1>
        <p className="mt-5 max-w-[500px] text-base leading-6 text-white md:mt-[clamp(18px,2.8svh,26px)] md:text-[clamp(16px,2.3svh,20px)] md:leading-[clamp(18px,2.8svh,25px)]">
          Создаю контент, который формирует доверие, помогает выделяться среди конкурентов и приводит клиентов.
        </p>
        <Button
          asChild
          className="mt-7 h-[33px] w-[164px] px-0 text-sm md:mt-[clamp(24px,3.5svh,34px)] md:h-[clamp(33px,4.7svh,42px)] md:w-[clamp(164px,15vw,196px)] md:text-[clamp(14px,1.8svh,16px)]"
          data-testid="main-hero-cta-button"
        >
          <a href="#contact">Обсудить проект</a>
        </Button>
      </div>

      <div className="pointer-events-none relative hidden aspect-square max-h-[calc(100svh-40px)] w-full md:block">
        <Image
          alt="Примеры контента для социальных сетей"
          className="object-contain"
          fill
          priority
          sizes="(min-width: 768px) 57vw, 1px"
          src="/images/main/hero-composite.png"
        />
      </div>
    </div>
  </section>
);
