export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  description: string;
  features: string[];
  images: string[];
}