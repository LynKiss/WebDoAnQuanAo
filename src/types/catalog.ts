export type ProductImage = {
  id: string;
  src: string;
  alt: string;
};

export type ProductVariant = {
  id: string;
  color: string;
  size: string;
  stock: number;
};

export type ProductBadge = {
  label: string;
  tone?: "default" | "accent" | "success" | "danger";
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  category: string;
  collection: string;
  gender: "nam" | "nu" | "unisex";
  price: number;
  compareAtPrice?: number;
  description: string;
  badges?: ProductBadge[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  colors: string[];
  sizes: string[];
  rating?: number;
  reviewCount?: number;
  images: ProductImage[];
  variants: ProductVariant[];
};

export type CartItem = {
  id: string;
  productId: string;
  variantId: string;
  quantity: number;
};

export type ResolvedCartItem = CartItem & {
  product?: Product | null;
  variant?: ProductVariant | null;
};
