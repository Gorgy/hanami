import { Button } from "@shared/ui/button";

import { servicePackages } from "../../model/content";

const getPackageTestId = (title: string) =>
  `services-packages-${title.toLowerCase().replace(/[^a-zа-я0-9]+/gi, "-")}-button`;

export const PackagesSection = () => (
  <section className="bg-cult-surface px-6 py-14 md:px-11 md:py-[74px]">
    <div className="mx-auto grid max-w-page gap-6 lg:grid-cols-3">
      {servicePackages.map((item) => (
        <article
          className="flex min-h-[720px] flex-col rounded-[28px] bg-white px-6 py-8 text-cult-slate md:rounded-cult"
          key={item.title}
        >
          <h2 className="text-[32px] font-bold leading-[1.05]">{item.title}</h2>
          {item.intro ? (
            <p className="mt-4 text-lg leading-[22px]">{item.intro}</p>
          ) : null}

          <div className="mt-3 flex-1 space-y-3">
            {item.sections.map((section) => (
              <div key={section.title}>
                <h3 className="text-lg leading-[22px] text-cult-accent">
                  {section.title}
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-[22px]">
                  {section.items.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[22px] font-black leading-[22px] text-cult-accent">
            Стоимость: {item.price}
          </p>
          <Button
            asChild
            className="mx-auto mt-8 w-[208px] uppercase"
            data-testid={getPackageTestId(item.title)}
          >
            <a href="#contact">Обсудить проект</a>
          </Button>
        </article>
      ))}
    </div>
  </section>
);
