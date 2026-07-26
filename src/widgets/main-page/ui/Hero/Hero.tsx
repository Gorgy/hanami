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
  <section className="bg-cult-ink text-white" id="about">
    <div className="relative mx-auto min-h-[calc(100svh-40px)] max-w-pageWide overflow-hidden px-6 py-16 md:px-0 md:py-0">
      <div className="relative z-10 md:absolute md:left-[3.28125%] md:top-[34.3%] md:w-[clamp(486px,38vw,680px)]">
        <h1
          className={cn(
            nauryzRedKeds.className,
            'text-[39px] font-bold leading-[41px] tracking-normal md:text-[clamp(39px,5.6svh,50px)] md:leading-[clamp(41px,5.9svh,53px)]',
          )}
        >
          Бизнес <span className="text-cult-accent">замечают раньше</span>, чем ему пишут
        </h1>
        <p className="mt-5 max-w-[430px] text-base leading-6 text-white md:mt-[clamp(18px,2.8svh,26px)] md:w-[clamp(422px,36vw,500px)] md:text-[clamp(16px,2.3svh,20px)] md:leading-[clamp(18px,2.8svh,25px)]">
          Создаю контент, который формирует доверие, помогает выделяться среди конкурентов и приводит клиентов.
        </p>
        <Button
          asChild
          className="mt-7 h-[33px] w-[164px] px-0 text-sm normal-case md:mt-[clamp(24px,3.5svh,34px)] md:h-[clamp(33px,4.7svh,42px)] md:w-[clamp(164px,15vw,196px)] md:text-[clamp(14px,1.8svh,16px)]"
          data-testid="main-hero-cta-button"
        >
          <a href="#contact">Обсудить проект</a>
        </Button>
      </div>

      <div className="pointer-events-none absolute left-[39.3%] top-0 hidden h-[99.5%] w-[60.7%] md:block">
        <Image
          alt="Примеры контента для социальных сетей"
          className="object-contain"
          fill
          priority
          sizes="(min-width: 1920px) 1165px, (min-width: 1280px) 61vw, 61vw"
          src="/images/main/hero-composite.png"
        />
      </div>
    </div>
  </section>
);
