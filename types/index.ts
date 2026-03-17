export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  available: boolean;
}

export interface Product {
  id:             string;
  name:           string;
  tagline:        string;
  description:    string;
  price:          number;
  compareAtPrice: number;
  currency:       string;
  images:         ProductImage[];
  variants:       ProductVariant[];
  features:       string[];
  rating:         number;
  reviewCount:    number;
  deliveryDays:   string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  name: string;
  price: number;
  image: ProductImage;
  quantity: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
