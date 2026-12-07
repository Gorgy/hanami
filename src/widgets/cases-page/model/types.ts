export type TCaseCard = {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  imagePosition: string;
  overlayClassName: string;
  logoClassName: string;
};

export type TCaseTextPart = {
  text: string;
  emphasis?: 'medium' | 'italic';
};

export type TCaseParagraph = {
  parts: TCaseTextPart[];
};

export type TCaseMetric = {
  value: string;
  description: string;
};

export type TCaseWorkGroup = {
  title?: string;
  items: string[];
};

export type TCaseDetail = {
  slug: string;
  brand: string;
  title: string;
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  logoClassName?: string;
  introTitle: string;
  introParagraphs: TCaseParagraph[];
  introImages: Array<{
    src: string;
    alt: string;
  }>;
  introMediaVariant?: 'pair';
  introLayoutClassName?: string;
  introMediaClassName?: string;
  workTitle: string;
  workGroups: TCaseWorkGroup[];
  workLayoutClassName?: string;
  workMarginClassName?: string;
  workImage: {
    src: string;
    alt: string;
    className?: string;
    containerClassName?: string;
    priority?: boolean;
  };
  metrics: TCaseMetric[];
  metricValueClassName?: string;
  resultTitle: string;
  resultParagraphs?: string[];
  resultItems?: string[];
  resultImage: string;
  resultImageAlt: string;
  resultTextPosition: 'left' | 'right';
  resultImagePosition: string;
  resultOverlayClassName: string;
};
