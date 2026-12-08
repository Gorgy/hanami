import Image from 'next/image';
import Link from 'next/link';

import { publicAssetPath } from '@shared/config/site';
import { cn } from '@shared/lib/cn';

import { caseCards } from '../../model/content';

import styles from './CasesGallery.module.scss';

export const CasesGallery = () => (
  <section aria-label="Проекты" className="w-full px-6 pb-10 md:pb-[39px] xl:px-0">
    <div className="container grid gap-5">
      {caseCards.map((caseCard, index) => (
        <Link
          aria-label={`Открыть кейс ${caseCard.title}`}
          className="group relative block h-[210px] overflow-hidden rounded-[28px] no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent focus-visible:ring-offset-4 md:h-[264px] md:rounded-[40px]"
          data-testid={`case-card-${caseCard.id}`}
          href={`/cases/${caseCard.id}`}
          key={caseCard.id}
        >
          <Image
            alt={caseCard.imageAlt}
            className={cn('object-cover transition-transform duration-500 group-hover:scale-[1.035]', styles.cardImage)}
            fill
            priority={index < 2}
            sizes="(min-width: 1280px) 1202px, calc(100vw - 48px)"
            src={publicAssetPath(caseCard.imageSrc)}
            style={{ objectPosition: caseCard.imagePosition }}
          />
          <div aria-hidden="true" className={cn('absolute inset-0', caseCard.overlayClassName)} />
          <Image
            alt={`${caseCard.title} — логотип`}
            className={cn('absolute top-1/2 h-auto -translate-y-1/2', caseCard.logoClassName)}
            height={caseCard.logoHeight}
            sizes="260px"
            src={publicAssetPath(caseCard.logoSrc)}
            width={caseCard.logoWidth}
          />
        </Link>
      ))}
    </div>
  </section>
);
