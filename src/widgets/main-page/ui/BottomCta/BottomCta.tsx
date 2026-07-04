import Image from 'next/image';

import { Button } from '@shared/ui/button';

export const BottomCta = () => (
  <section className="relative min-h-[468px] overflow-hidden" id="contact">
    <Image alt="" className="object-cover" fill sizes="100vw" src="/images/main/bottom-cta.jpg" />
    <div className="absolute inset-0 bg-black/40" />
    <div className="relative z-10 mx-auto flex min-h-[468px] max-w-page flex-col justify-center gap-8 px-6 py-16 text-white md:flex-row md:items-center md:justify-between md:px-[120px]">
      <div className="max-w-[558px]">
        <h2 className="text-[34px] font-extrabold leading-[38px] md:text-[44px] md:leading-[48px]">
          Каждый бизнес заслуживает того, чтобы его замечали
        </h2>
        <p className="mt-5 max-w-[488px] text-lg leading-7 text-white/90 md:text-xl">
          Работаю с ограниченным количеством проектов одновременно, чтобы глубоко погружаться в задачи и находить лучшие
          решения.
        </p>
      </div>
      <Button asChild className="w-fit px-10 normal-case" data-testid="main-bottom-cta-button">
        <a href="mailto:raduzhnaya.el@gmail.com">Обсудить проект</a>
      </Button>
    </div>
  </section>
);
