export type TServiceAccordionItem = {
  id: string;
  title: string;
  description: string;
  variant: "light" | "accent";
  expandedContent?: {
    image: {
      src: string;
      alt: string;
    };
    description: string;
    emphasis: string;
  };
};

export type TPackageSection = {
  title: string;
  items: string[];
};

export type TServicePackage = {
  title: string;
  intro?: string;
  sections: TPackageSection[];
  price: string;
};
