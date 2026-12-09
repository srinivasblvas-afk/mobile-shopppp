export type ProductCategory =
  | "All"
  | "Flagships"
  | "Foldables"
  | "Audio"
  | "Wearables"
  | "Accessories";

export type DeviceShape =
  | "pro-phone"
  | "compact-phone"
  | "foldable"
  | "earbuds"
  | "watch"
  | "charger";

export interface ColorVariant {
  name: string;
  hex: string;
  accentHex: string;
}

export interface StorageOption {
  label: string;
  priceDelta: number;
}

export interface ProductSpecs {
  display?: string;
  chip?: string;
  camera?: string;
  battery: string;
  connectivity: string;
  weight: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  tagline: string;
  category: Exclude<ProductCategory, "All">;
  shape: DeviceShape;
  basePrice: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  inStock: boolean;
  colors: ColorVariant[];
  storageOptions: StorageOption[];
  specs: ProductSpecs;
  highlights: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  brand: string;
  shape: DeviceShape;
  color: ColorVariant;
  storage: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: "card" | "apple-pay" | "upi";
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  status: "Confirmed" | "Preparing Shipment";
}
