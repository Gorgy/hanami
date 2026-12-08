import Image from 'next/image';

import { publicAssetPath } from '@shared/config/site';
import { cn } from '@shared/lib/cn';

import { trustCards } from '../../model/content';

export const TrustSection = () => (
  <section className="w-full bg-white px-6 py-14 md:pb-24 md:pt-6 xl:px-0" id="cases">
    <div className="container relative">
      <div className="mx-auto max-w-[860px] text-center">
        <h2 className="text-[29px] font-bold uppercase leading-10 text-cult-accent-strong">
          Почему мне доверяют?
        </h2>
        <p className="mx-auto mt-1 max-w-[723px] text-base leading-[25px] text-cult-slate md:text-xl">
          Перед запуском изучаю продукт, конкурентов и путь клиента, чтобы контент решал задачи бизнеса, а не просто
          заполнял ленту.
        </p>
      </div>

      <div className="mt-12 grid justify-items-center gap-y-8 md:mt-14 md:grid-cols-3 md:gap-x-8 md:gap-y-0 xl:px-[54px]">
        {trustCards.map((card) => (
          <article className="flex justify-center" key={card.src}>
            <div
              className={cn(
                'relative h-[397px] w-[272px] overflow-visible shadow-[0_18px_45px_rgba(13,36,55,0.12)] md:h-[397px] md:w-[272px] xl:h-[574px] xl:w-[390px]',
                card.className,
              )}
            >
              <Image alt={card.alt} className="object-contain" fill sizes="(min-width: 1280px) 390px, 272px" src={publicAssetPath(card.src)} />
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
