export type TNavItem = {
  label: string;
  href: string;
};

export type TImageCard = {
  src: string;
  alt: string;
  className: string;
};

export type TPricingSection = {
  title: string;
  items: string[];
};

export type TPricingPackage = {
  title: string;
  intro?: string[];
  sections: TPricingSection[];
  price: string;
};
