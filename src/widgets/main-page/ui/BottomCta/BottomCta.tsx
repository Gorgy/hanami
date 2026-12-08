import Image from 'next/image';

import { ContactTrigger } from '@features/contact-request';
import { publicAssetPath } from '@shared/config/site';

export const BottomCta = () => (
  <section className="relative min-h-[360px] w-full overflow-hidden xl:min-h-[416px]" id="contact">
    <Image alt="" className="object-cover" fill sizes="100vw" src={publicAssetPath('/images/main/bottom-cta-design.jpg')} />
    <div className="absolute inset-0 bg-black/60" />
    <div className="container relative z-10 flex min-h-[360px] flex-col justify-center px-6 py-14 text-white md:px-10 xl:min-h-[416px] xl:px-[130px] xl:py-0">
      <div className="max-w-[558px]">
        <h2 className="text-[34px] font-extrabold leading-[38px]">
          Каждый бизнес заслуживает того, чтобы его замечали
        </h2>
        <p className="mt-5 max-w-[488px] text-lg leading-7 text-white xl:text-xl xl:leading-[25px]">
          Работаю с ограниченным количеством проектов одновременно, чтобы глубоко погружаться в задачи и находить лучшие
          решения.
        </p>
      </div>
      <ContactTrigger
        className="mt-8 self-start xl:absolute xl:left-[896px] xl:top-[183px] xl:mt-0"
        data-testid="main-bottom-cta-button"
      />
    </div>
  </section>
);
