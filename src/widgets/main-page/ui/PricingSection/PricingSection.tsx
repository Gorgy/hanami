import { pricingPackages } from '../../model/content';

export const PricingSection = () => (
  <section className="bg-white px-6 pb-16 md:px-11 md:pb-24" id="services">
    <div className="mx-auto max-w-page">
      <h2 className="mb-8 text-[32px] font-extrabold leading-[1.1] text-cult-slate md:mb-10 md:text-[44px]">
        Пакеты услуг
      </h2>
    </div>

    <div className="mx-auto grid max-w-page gap-6 lg:grid-cols-3">
      {pricingPackages.map((item) => (
        <article className="flex flex-col rounded-[28px] bg-cult-surface px-6 py-8 text-cult-slate" key={item.title}>
          <h3 className="text-[32px] font-bold leading-[1]">{item.title}</h3>
          {item.intro ? <p className="mt-4 text-lg leading-6">{item.intro}</p> : null}

          <div className="mt-5 flex-1 space-y-5">
            {item.sections.map((section) => (
              <section key={section.title}>
                <h4 className="text-lg font-semibold leading-6 text-cult-accent">{section.title}</h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-6">
                  {section.items.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="mt-7 text-2xl font-black leading-7 text-cult-accent">Стоимость: {item.price}</p>
        </article>
      ))}
    </div>
  </section>
);
