"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Button } from "@shared/ui/button";
import { cn } from "@shared/lib/cn";

import { serviceAccordionItems } from "../../model/content";

const defaultItemId = serviceAccordionItems[0]?.id ?? "";

const getAccordionButtonTestId = (id: string) =>
  `services-accordion-${id}-button`;

export const ServicesAccordion = () => {
  const [activeItemId, setActiveItemId] = useState(defaultItemId);

  return (
    <section aria-label="Основные направления услуг">
      {serviceAccordionItems.map((item) => {
        const isActive = item.id === activeItemId;
        const isAccent = item.variant === "accent";
        const expandedContent = item.expandedContent;
        const contentId = `services-accordion-${item.id}-content`;

        return (
          <article
            className={cn(
              "border-b border-cult-slate/70 px-6 transition-colors duration-200 md:px-12",
              isActive ? "py-10 md:py-0" : "py-8 md:py-0",
              isAccent
                ? "bg-cult-accent text-white"
                : "bg-cult-surface text-cult-slate",
              isActive && isAccent ? "md:bg-[#109f91]" : null,
              isActive && !isAccent ? "md:bg-[#d7e4f8]" : null,
            )}
            key={item.id}
            onMouseEnter={() => setActiveItemId(item.id)}
          >
            <div
              className={cn(
                "mx-auto grid max-w-page gap-8 transition-[min-height] duration-200 md:grid-cols-[1.1fr_0.9fr_72px] md:items-center",
                isActive ? "md:min-h-[360px]" : "md:min-h-[218px]",
              )}
            >
              <button
                aria-controls={contentId}
                aria-expanded={isActive}
                className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
                data-testid={getAccordionButtonTestId(item.id)}
                onClick={() => setActiveItemId(item.id)}
                onFocus={() => setActiveItemId(item.id)}
                type="button"
              >
                <h2 className="max-w-[650px] text-[34px] font-bold leading-[1.12] md:text-[40px] md:leading-[48px] xl:text-[58px] xl:leading-[1.14]">
                  {item.title}
                </h2>
              </button>

              <p className="max-w-[520px] text-lg leading-7 md:text-[22px] md:leading-normal xl:text-[30px] xl:leading-[1.45]">
                {item.description}
              </p>

              {expandedContent ? (
                <ArrowDown
                  aria-hidden
                  className={cn(
                    "hidden justify-self-end transition-transform md:block",
                    isActive ? "rotate-180" : null,
                  )}
                  size={37}
                  strokeWidth={1.8}
                />
              ) : (
                <ArrowRight
                  aria-hidden
                  className="hidden justify-self-end md:block"
                  size={37}
                  strokeWidth={1.8}
                />
              )}
            </div>

            {expandedContent ? (
              <div
                className={cn(
                  "mx-auto grid max-w-page overflow-hidden transition-[grid-template-rows,opacity,margin] duration-200",
                  isActive
                    ? "mt-8 grid-rows-[1fr] opacity-100"
                    : "mt-0 grid-rows-[0fr] opacity-0",
                )}
                id={contentId}
              >
                <div className="min-h-0">
                  <div className="grid gap-8 md:grid-cols-[350px_1fr] md:items-center">
                    <Image
                      alt={expandedContent.image.alt}
                      className="h-auto w-full max-w-[350px] rounded-[28px] object-cover md:rounded-[40px]"
                      height={217}
                      priority
                      src={expandedContent.image.src}
                      width={350}
                    />
                    <div className="max-w-[724px]">
                      <p className="text-lg leading-7 md:text-[22px] md:leading-normal">
                        {expandedContent.description}{" "}
                        <strong className="font-bold">
                          {expandedContent.emphasis}
                        </strong>
                      </p>
                      <Button
                        asChild
                        className="mt-5 bg-white px-8 text-cult-ink hover:bg-white/90"
                        data-testid="services-custom-format-cta-button"
                      >
                        <a href="#contact">Обсудить проект</a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
    </section>
  );
};
