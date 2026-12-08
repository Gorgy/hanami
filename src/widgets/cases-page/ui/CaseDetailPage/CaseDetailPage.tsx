import Image from 'next/image';
import type { CSSProperties } from 'react';

import { publicAssetPath } from '@shared/config/site';
import { cn } from '@shared/lib/cn';
import { Footer, Header } from '@widgets/site-layout';

import type { TCaseDetail, TCaseParagraph } from '../../model/types';

import styles from './CaseDetailPage.module.scss';

type TProps = {
  caseDetail: TCaseDetail;
};

const CaseParagraph = ({ paragraph }: { paragraph: TCaseParagraph }) => (
  <p>
    {paragraph.parts.map((part, index) => {
      if (part.emphasis === 'medium') {
        return <strong className="font-medium" key={`${part.text}-${index}`}>{part.text}</strong>;
      }

      if (part.emphasis === 'italic') {
        return <em className="font-normal" key={`${part.text}-${index}`}>{part.text}</em>;
      }

      return <span key={`${part.text}-${index}`}>{part.text}</span>;
    })}
  </p>
);

export const CaseDetailPage = ({ caseDetail }: TProps) => (
  <>
    <Header />
    <main className={cn('w-full', styles.main)} data-testid={`case-detail-${caseDetail.slug}`}>
      <header className="px-6 pb-8 pt-12 text-center md:h-[185px] md:pb-0 md:pt-[42px]">
        <h1 className="text-[26px] font-medium italic leading-tight md:text-[30px] md:leading-[48px]">
          {caseDetail.title}
        </h1>
        <Image
          alt={`${caseDetail.brand} — логотип`}
          className={cn('mx-auto mt-2 h-auto max-h-[52px] w-auto max-w-[75vw]', caseDetail.logoClassName)}
          height={caseDetail.logoHeight}
          priority
          src={publicAssetPath(caseDetail.logoSrc)}
          width={caseDetail.logoWidth}
        />
      </header>

      <div className={cn('w-full px-6 pb-10 md:pb-[29px] xl:px-0', styles.caseBody)}>
        <section
          className={cn(
            'container grid items-start gap-8 lg:grid-cols-2 xl:mx-0 xl:w-full xl:max-w-none xl:grid-cols-[minmax(0,624fr)_minmax(0,479fr)] xl:gap-[34px] xl:px-12',
            caseDetail.introLayoutClassName,
          )}
        >
          <div className="order-2 text-[17px] leading-[1.24] md:text-[18px] lg:order-1">
            <h2 className="mb-[10px] text-[21px] font-bold leading-tight md:text-[22px]">
              {caseDetail.introTitle}
            </h2>
            <div className="space-y-[10px]">
              {caseDetail.introParagraphs.map((paragraph, index) => (
                <CaseParagraph key={`${caseDetail.slug}-intro-${index}`} paragraph={paragraph} />
              ))}
            </div>
          </div>

          <div
            className={cn(
              'relative order-1 mx-auto w-full max-w-[520px] lg:order-2',
              caseDetail.introMediaVariant === 'pair'
                ? 'grid grid-cols-2 gap-[11px] md:max-w-[479px] xl:max-w-none'
                : 'aspect-[442/324] md:max-w-[442px] xl:max-w-none',
              caseDetail.introMediaClassName,
            )}
          >
            {caseDetail.introImages.map((image, index) => (
              <div
                className={cn(
                  'relative overflow-hidden',
                  caseDetail.introMediaVariant === 'pair' ? 'aspect-[234/330]' : 'size-full',
                )}
                key={image.src}
              >
                <Image
                  alt={image.alt}
                  className={styles.introImage}
                  fill
                  priority={index === 0}
                  sizes={caseDetail.introMediaVariant === 'pair' ? '(min-width: 768px) 234px, 45vw' : '(min-width: 768px) 442px, calc(100vw - 48px)'}
                  src={publicAssetPath(image.src)}
                />
              </div>
            ))}
          </div>
        </section>

        <section
          className={cn(
            'container mt-8 grid items-start gap-8 lg:grid-cols-2 xl:mx-0 xl:w-full xl:max-w-none xl:grid-cols-[minmax(0,627fr)_minmax(0,452fr)] xl:gap-[57px] xl:px-12',
            caseDetail.workLayoutClassName,
            caseDetail.workMarginClassName,
          )}
        >
          <div
            className={cn(
              'order-1 relative min-h-[320px] w-full overflow-hidden md:h-[334px]',
              caseDetail.workImage.containerClassName,
            )}
          >
            <Image
              alt={caseDetail.workImage.alt}
              className={cn(styles.workImage, caseDetail.workImage.className)}
              fill
              priority={caseDetail.workImage.priority}
              sizes="(min-width: 1024px) 627px, calc(100vw - 48px)"
              src={publicAssetPath(caseDetail.workImage.src)}
            />
          </div>

          <div className="order-2 text-[17px] leading-[1.24] md:pt-0 md:text-[18px]">
            <h2 className="mb-[10px] text-[21px] font-bold leading-tight md:text-[22px]">
              {caseDetail.workTitle}
            </h2>
            <div className="space-y-1">
              {caseDetail.workGroups.map((group, index) => (
                <div key={`${caseDetail.slug}-work-${index}`}>
                  {group.title ? <h3>{group.title}</h3> : null}
                  <ul className="list-disc pl-6">
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section
        className={cn(
          'grid w-full bg-white px-6 py-8 text-center md:min-h-[159px] md:items-start md:px-10 md:py-7',
          styles.metrics,
        )}
        style={{ '--metric-columns': caseDetail.metrics.length } as CSSProperties}
      >
        {caseDetail.metrics.map((metric) => (
          <div className="mx-auto mb-7 w-full min-w-0 max-w-[310px] last:mb-0 md:mb-0" key={metric.value}>
            <p
              className={cn(
                'break-words font-nauryz text-[clamp(22px,6.6vw,26px)] font-bold uppercase leading-[1.18] text-cult-accent-strong md:text-[32px]',
                caseDetail.metricValueClassName,
              )}
            >
              {metric.value}
            </p>
            <p className="mt-1 text-[17px] leading-[19px] md:text-[18px]">{metric.description}</p>
          </div>
        ))}
      </section>

      <section className="relative min-h-[337px] w-full overflow-hidden px-6 py-12 text-white md:px-0 md:py-0">
        <Image
          alt={caseDetail.resultImageAlt}
          className={styles.resultImage}
          fill
          sizes="100vw"
          src={publicAssetPath(caseDetail.resultImage)}
          style={{ '--result-image-position': caseDetail.resultImagePosition } as CSSProperties}
        />
        <div aria-hidden="true" className={cn('absolute inset-0', caseDetail.resultOverlayClassName)} />
        <div
          className={cn(
            'relative z-10 max-w-[530px] text-[17px] leading-[1.24] md:absolute md:top-1/2 md:w-[42%] md:-translate-y-1/2 md:text-[18px]',
            caseDetail.resultTextPosition === 'right' ? 'md:right-[4.68%]' : 'md:left-[7%]',
          )}
        >
          <h2 className="mb-[10px] text-[21px] font-bold leading-tight md:text-[22px]">
            {caseDetail.resultTitle}
          </h2>
          {caseDetail.resultParagraphs ? (
            <div className="space-y-[10px]">
              {caseDetail.resultParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          ) : null}
          {caseDetail.resultItems ? (
            <ul className="list-disc pl-6">
              {caseDetail.resultItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ) : null}
        </div>
      </section>
    </main>
    <Footer id="contact" />
  </>
);
