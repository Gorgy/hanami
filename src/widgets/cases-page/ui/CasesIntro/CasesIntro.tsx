import { casesIntro } from '../../model/content';

import styles from './CasesIntro.module.scss';

export const CasesIntro = () => (
  <section className="w-full px-6 pb-7 pt-11 text-cult-slate md:pb-[6px] md:pt-[43px] xl:px-0">
    <div className="container">
      <div className="mx-auto text-center">
        <h1 className="font-nauryz text-[36px] font-bold uppercase leading-[44px] text-cult-accent-strong md:text-[40px] md:leading-[48px]">
          {casesIntro.title}
        </h1>
        <p
          className={`mt-1 text-xl font-medium italic leading-7 md:mt-0 md:text-[30px] md:leading-[48px] ${styles.subtitle}`}
        >
          {casesIntro.subtitle}
        </p>
      </div>

      <p className="mt-8 max-w-[1057px] text-base leading-[1.45] md:ml-[13px] md:mt-5 md:min-h-[104px] md:text-lg md:leading-normal">
        {casesIntro.description}
      </p>
    </div>
  </section>
);
