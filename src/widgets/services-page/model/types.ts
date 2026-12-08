export type TServiceAccordionItem = {
  id: string;
  title: string;
  description: string;
  expandedContent?: {
    image: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    blocks: TServiceExpandedBlock[];
    buttonLabel?: string;
  };
};

export type TServiceExpandedBlock =
  | {
      type: "paragraph";
      text: string;
      strongPrefix?: string;
      isStrong?: boolean;
    }
  | {
      type: "list";
      title?: string;
      items: string[];
    };
