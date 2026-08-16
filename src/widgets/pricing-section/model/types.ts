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
