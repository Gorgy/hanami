import { Heart, MessageCircle, Send } from 'lucide-react';
import Image from 'next/image';

import { cn } from '@shared/lib/cn';

import { trustCards } from '../../model/content';

const metrics = [
  { views: '194', comments: '90', likes: '138' },
  { views: '78', comments: '16', likes: '42' },
  { views: '108', comments: '24', likes: '75' },
];

export const TrustSection = () => (
  <section className="bg-white px-6 py-14 md:px-12 md:py-20" id="cases">
    <div className="mx-auto max-w-page">
      <div className="mx-auto max-w-[860px] text-center">
        <h2 className="text-[29px] font-bold uppercase leading-10 text-cult-accent md:text-[40px] md:leading-[1.1]">
          Почему мне доверяют?
        </h2>
        <p className="mx-auto mt-3 max-w-[760px] text-lg leading-7 text-cult-slate md:text-xl">
          Перед запуском изучаю продукт, конкурентов и путь клиента, чтобы контент решал задачи бизнеса, а не просто
          заполнял ленту.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3">
        {trustCards.map((card, index) => (
          <article className="flex justify-center" key={card.src}>
            <div
              className={cn('relative h-[421px] w-[272px] overflow-hidden rounded-[37px] shadow-xl', card.className)}
            >
              <Image alt={card.alt} className="object-cover" fill sizes="272px" src={card.src} />
              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs text-cult-ink shadow-lg backdrop-blur">
                <span className="inline-flex items-center gap-1">
                  <Send aria-hidden size={14} />
                  {metrics[index].views}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MessageCircle aria-hidden size={14} />
                  {metrics[index].comments}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Heart aria-hidden size={14} />
                  {metrics[index].likes}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
