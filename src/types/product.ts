export type ProductAccent = "blue" | "cyan" | "purple" | "green" | "amber";

export interface Product {
  id: string;
  number: string;
  title: string;
  category: string;
  status: string;
  description: string;
  image: string;
  tech: string[];
  accent: ProductAccent;
}
