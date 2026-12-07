"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Button } from "@shared/ui/button";
import { cn } from "@shared/lib/cn";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@shared/ui/accordion";

import { serviceAccordionItems } from "../../model/content";
import type { TServiceExpandedBlock } from "../../model/types";

import styles from "./ServicesAccordion.module.scss";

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

export const ServicesAccordion = () => {
  const [openItemId, setOpenItemId] = useState("");

  return (
    <Accordion
      aria-label="Основные направления услуг"
      className="w-full"
      collapsible
      onValueChange={setOpenItemId}
      type="single"
      value={openItemId}
    >
      {serviceAccordionItems.map((item) => {
        const expandedContent = item.expandedContent;

        return (
          <AccordionItem
            className={cn(
              "group border-b border-cult-slate/70 px-6 py-10 text-cult-slate transition-colors duration-200 hover:bg-cult-accent-strong hover:text-white md:px-12 md:py-12",
              "data-[state=open]:bg-cult-accent-strong data-[state=open]:text-white",
            )}
            key={item.id}
            value={item.id}
          >
            <AccordionHeader asChild>
              <h2>
                <AccordionTrigger
                  aria-describedby={`service-${item.id}-description`}
                  aria-labelledby={`service-${item.id}-title`}
                  className="container grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:min-h-[170px] md:grid-cols-[1.1fr_0.9fr_72px] md:gap-8"
                  data-testid={getAccordionButtonTestId(item.id)}
                >
                  <span
                    className="max-w-[650px] text-[34px] font-bold leading-[1.12] md:text-[40px] md:leading-[48px] xl:text-[48px] xl:leading-[48px]"
                    id={`service-${item.id}-title`}
                  >
                    {item.title}
                  </span>

                  <span
                    className="col-span-2 row-start-2 max-w-[520px] text-lg font-normal leading-7 md:col-span-1 md:row-start-auto md:text-[22px] md:leading-normal"
                    id={`service-${item.id}-description`}
                  >
                    {item.description}
                  </span>

                  <ArrowRight
                    aria-hidden
                    className="col-start-2 row-start-1 size-6 justify-self-end transition-transform duration-200 group-data-[state=open]:rotate-90 motion-reduce:transition-none md:col-start-3 md:size-[37px]"
                    strokeWidth={1.8}
                  />
                </AccordionTrigger>
              </h2>
            </AccordionHeader>

            {expandedContent ? (
              <AccordionContent
                className={cn("container", styles.content)}
                inert={openItemId !== item.id}
              >
                <div className="grid gap-8 pt-8 md:grid-cols-[minmax(0,350px)_minmax(0,1fr)] md:items-start">
                  <Image
                    alt={expandedContent.image.alt}
                    className="h-auto w-full max-w-[350px] rounded-[28px] object-cover md:rounded-[40px]"
                    height={217}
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
};
