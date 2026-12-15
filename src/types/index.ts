export interface Product {
  name: string;
  price: string;
  description: string;
  image: string;
  tag: string;
}

export interface Category {
  eyebrow: string;
  title: string;
  intro: string;
  products: Product[];
}

export type CategoryKey = "olahraga" | "kasual" | "safety";

export interface NavItem {
  label: string;
  path: string;
}
