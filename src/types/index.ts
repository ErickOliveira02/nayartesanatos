export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  images: string[];
  featured: boolean;
  customizable: boolean;
  inStock: boolean;
}

export type ProductCategory =
  | "casinhas-magicas"
  | "bonecos-biscuit"
  | "cinzeiros"
  | "incensarios"
  | "decorativos"
  | "personalizados";

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  "casinhas-magicas": "Casinhas Mágicas",
  "bonecos-biscuit": "Bonecos de Biscuit",
  cinzeiros: "Cinzeiros Místicos",
  incensarios: "Incensários",
  decorativos: "Peças Decorativas",
  personalizados: "Personalizados",
};

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  notes: string;
  createdAt: string;
  status: "pending" | "confirmed" | "producing" | "done";
}

export interface QuoteRequest {
  id: string;
  customerName: string;
  customerPhone: string;
  description: string;
  references: string[];
  createdAt: string;
  status: "pending" | "answered";
}
