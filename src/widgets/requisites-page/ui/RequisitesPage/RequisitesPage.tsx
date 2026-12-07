import { Footer, Header } from "@widgets/site-layout";

import { requisitesRows } from "../../model/content";

export const RequisitesPage = () => (
  <>
    <Header />
    <main className="min-h-[calc(100vh-214px)] w-full bg-cult-surface">
      <section className="container px-6 pb-16 pt-10 md:px-8 md:pb-[75px] md:pt-[48px]">
        <h1
          className="mx-auto text-center text-[30px] font-medium italic leading-[48px] text-cult-slate md:max-w-[908px]"
          data-testid="requisites-page-title"
        >
          Реквизиты и контактные данные
        </h1>

        <dl className="mx-auto mt-12 grid max-w-[960px] gap-y-5 text-base leading-[19px] text-cult-slate md:mt-[51px] md:grid-cols-[214px_minmax(0,1fr)] md:gap-x-[32px] md:gap-y-5">
          {requisitesRows.map((row) => (
            <div className="contents" key={row.label}>
              <dt className="font-bold" data-testid="requisites-page-row-label">
                {row.label}
              </dt>
              <dd className="max-w-[712px]" data-testid="requisites-page-row-value">
                {row.value.map((line) => (
                  <p key={line}>
                    {row.href ? (
                      <a
                        className="transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
                        href={row.href}
                      >
                        {line}
                      </a>
                    ) : (
                      line
                    )}
                  </p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
    <Footer id="contact" />
  </>
);
