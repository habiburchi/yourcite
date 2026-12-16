export type Product = {
  name: string;
  shape: string;
  finish: string;
  variants?: string[];
  sizes?: string[];
  price: string;
  description: string;
  image?: string;
  custom?: boolean;
};
