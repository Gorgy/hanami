"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";

import { Button } from "@shared/ui/button";
import { cn } from "@shared/lib/cn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@shared/ui/accordion";

import { serviceAccordionItems } from "../../model/content";
import type { TServiceExpandedBlock } from "../../model/types";

const getAccordionButtonTestId = (id: string) =>
  `services-accordion-${id}-button`;

const renderExpandedBlock = (block: TServiceExpandedBlock) => {
  if (block.type === "list") {
    return (
      <div className="space-y-1" key={block.title ?? block.items.join("")}>
        {block.title ? <p className="font-bold">{block.title}</p> : null}
        <ul className="list-disc space-y-0 pl-5">
          {block.items.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (block.strongPrefix) {
    return (
      <p key={`${block.strongPrefix}${block.text}`}>
        <strong className="font-bold">{block.strongPrefix}</strong>
        {block.text}
      </p>
    );
  }

  return (
    <p className={block.isStrong ? "font-bold" : undefined} key={block.text}>
      {block.text}
    </p>
  );
};

export const ServicesAccordion = () => (
  <Accordion
    aria-label="Основные направления услуг"
    className="w-full"
    collapsible
    type="single"
  >
    {serviceAccordionItems.map((item) => {
      const expandedContent = item.expandedContent;

      return (
        <AccordionItem
          className={cn(
            "group border-b border-cult-slate/70 px-6 py-10 text-cult-slate transition-colors duration-200 hover:bg-cult-accent hover:text-white md:px-12 md:py-12 xl:px-0",
            "data-[state=open]:bg-cult-accent data-[state=open]:py-12 data-[state=open]:text-white md:data-[state=open]:py-14",
          )}
          key={item.id}
          value={item.id}
        >
          <AccordionTrigger
            className={cn(
              "container grid gap-8 text-left transition-[min-height] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent md:grid-cols-[1.1fr_0.9fr_72px] md:items-center md:min-h-[170px]",
              "data-[state=open]:md:min-h-[300px]",
            )}
            data-testid={getAccordionButtonTestId(item.id)}
          >
            <h2 className="max-w-[650px] text-[34px] font-bold leading-[1.12] md:text-[40px] md:leading-[48px] xl:text-[48px] xl:leading-[48px]">
              {item.title}
            </h2>

            <p className="max-w-[520px] text-lg leading-7 md:text-[22px] md:leading-normal">
              {item.description}
            </p>

            <ArrowRight
              aria-hidden
              className="hidden justify-self-end md:block group-data-[state=open]:hidden"
              size={37}
              strokeWidth={1.8}
            />
            <ArrowDown
              aria-hidden
              className="hidden justify-self-end group-data-[state=open]:md:block"
              size={37}
              strokeWidth={1.8}
            />
          </AccordionTrigger>

          {expandedContent ? (
            <AccordionContent
              className={cn(
                "container transition-[opacity,margin] duration-200 data-[state=closed]:mt-0 data-[state=closed]:opacity-0 data-[state=open]:mt-8 data-[state=open]:opacity-100",
              )}
            >
              <div className="grid gap-8 md:grid-cols-[350px_1fr] md:items-start">
                <Image
                  alt={expandedContent.image.alt}
                  className="h-auto w-full max-w-[350px] rounded-[28px] object-cover md:rounded-[40px]"
                  height={217}
                  priority
                  src={expandedContent.image.src}
                  width={350}
                />
                <div className="max-w-[724px]">
                  <div className="space-y-[5px] text-lg leading-7 md:text-[22px] md:leading-normal">
                    {expandedContent.blocks.map(renderExpandedBlock)}
                  </div>
                  <Button
                    asChild
                    className="mt-5 bg-white px-8 text-cult-ink hover:bg-white/90"
                    data-testid={`services-${item.id}-cta-button`}
                  >
                    <a href="#contact">
                      {expandedContent.buttonLabel ?? "Обсудить проект"}
                    </a>
                  </Button>
                </div>
              </div>
            </AccordionContent>
          ) : null}
        </AccordionItem>
      );
    })}
  </Accordion>
);
