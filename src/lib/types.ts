export type ProductCategory = 'semua' | 'atasan' | 'tunik' | 'bawahan' | 'outer';

export interface ProductColor {
  name: string;
  swatchClass: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProductCategory, 'semua'>;
  categoryLabel: string;
  badge: string;
  badgeAccent?: boolean;
  subtitle: string;
  price: number;
  rating: number;
  reviewCount: number;
  description: string;
  materialCare: string;
  shippingNote: string;
  sizes: string[];
  colors: ProductColor[];
  images: {
    src: string;
    alt: string;
  }[];
}

export interface CartItem {
  id: string;
  productId: string;
  color: string;
  size: string;
  quantity: number;
}

export interface CourierOption {
  id: 'jne' | 'sicepat';
  name: string;
  price: number;
  estimate: string;
}

export type PaymentMethod = 'qris' | 'va';

export type OrderStatus =
  | 'menunggu_pembayaran'
  | 'dibayar'
  | 'diproses'
  | 'dikirim'
  | 'selesai'
  | 'dibatalkan';

export interface SavedAddress {
  id: string;
  label: string;
  recipientName: string;
  whatsapp: string;
  address: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

export interface UserAccount {
  name: string;
  email: string;
  phone?: string;
  addresses?: SavedAddress[];
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  recipientName: string;
  whatsapp: string;
  address: string;
  city: string;
  postalCode: string;
  courier: CourierOption;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  items: Array<{
    productId: string;
    name: string;
    color: string;
    size: string;
    quantity: number;
    unitPrice: number;
    image: string;
  }>;
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shippingCost: number;
  total: number;
}

export type SellerProductStatus = 'aktif' | 'draft' | 'habis';

export interface SellerProduct {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  stock: number;
  sold: number;
  status: SellerProductStatus;
}

export type SellerOrderStatus = 'baru' | 'dikemas' | 'dikirim' | 'selesai';

export interface SellerOrder {
  id: string;
  customer: string;
  createdAt: string;
  itemCount: number;
  total: number;
  courier: string;
  status: SellerOrderStatus;
}
